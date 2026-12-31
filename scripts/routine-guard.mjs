// Keeps the listing routines working until they reach their targets.
//
// The cloud routines used to finish after 3–6 minutes with only a few listings added,
// even though routines/listing-rules.md tells them not to stop early. This script is
// a Claude Code Stop hook (see .claude/settings.json): when a routine run tries to
// finish, it checks today's numbers and, if they are short, sends the run back to work
// with the reason. It always lets the run stop once the time limit is reached.
//
// It does nothing unless the run has started it, so ordinary sessions in this repo are
// never affected:
//   node scripts/routine-guard.mjs start daily     (first step of the daily run)
//   node scripts/routine-guard.mjs start subject A|B   (first step of each subject run)
//   node scripts/routine-guard.mjs status          (prints what is still missing)
// The hook itself runs `node scripts/routine-guard.mjs stop`.
import fs from 'fs'
import { execSync } from 'child_process'
import { tonight, perField } from './timetable.mjs'

const root = new URL('..', import.meta.url)
const MARKER = new URL('.routine-run.json', root)
const LISTINGS = new URL('src/data/listings-auto.js', root)

// Targets per run kind. `minutes` is the time limit after which the run may always stop:
// the daily run starts at 23:00 UTC and must finish before the UTC date changes, and the
// subject runs start an hour apart.
// Claude Code allows 200 WebSearch calls per run. Once they are used up the run cannot
// check new calls, so it may finish instead of waiting out the time limit.
const SEARCH_BUDGET = 195

const KINDS = {
  daily: { minutes: 50, searches: 90, newRows: 0 },
  subject: { minutes: 45, searches: 70, newRows: 8 },
  // Listing-details backfill: write the call-specific `about` for 40 listings per run.
  backfill: { minutes: 45, searches: 0, details: 40 },
}

// Listing details written so far: each finished entry carries an `about` list.
const DETAIL_FILES = ['src/data/requirements-auto.js', ...['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map((n) => `src/data/details/batch-${n}.js`)]
function details() {
  let n = 0
  for (const f of DETAIL_FILES) {
    try {
      n += (fs.readFileSync(new URL(f, root), 'utf8').match(/["']?about["']?\s*:\s*\[/g) ?? []).length
    } catch {}
  }
  return n
}
// Each time a run tries to finish short of its targets it is sent to the next of these source
// groups. A new listing starts the list again; once all have been worked through without one, the
// run may end. A round with fewer than ROUND_WORK new searches or pages opened does not count, and
// the same group is given again. Claude Code itself ends a run after 9 blocked stops in a row, so
// keep both lists at 8 or fewer, and the same length.
const ROUND_WORK = 10
const ANGLES = [
  'the list pages for the types that are furthest behind, in "Sources for each type" in routines/listing-rules.md (pages 1 to 3)',
  'the newest posts on the scholarship sites in the coverage check in routines/listing-rules.md, fully funded calls first',
  'funders searched directly with allowed_domains: UN agencies, development banks, research institutes, research councils, foundations',
  'government and university scholarships of smaller countries that have few listings on the site so far',
  'calls that close in the next one to three months, by type and region',
  'the Erasmus Mundus catalogue, DAAD, and Asian and Middle Eastern government and university scholarships, page by page',
  'bachelor’s scholarships and full-ride awards at universities in the USA, Canada, Asia and Europe',
  'pages 2 to 5 of the aggregator lists already read, for older posts whose deadline is still open',
]

// The same for the subject runs, which stay on the day's fields of study.
const FIELD_ANGLES = [
  'master’s and bachelor’s scholarships and Erasmus Mundus programmes in each field named above',
  'fellowships, grants, paid internships and competitions in each field named above',
  'the learned societies, professional bodies and specialist institutes of each field named above, searched directly',
  'good open calls in ANY field: the newest posts on the scholarship sites in routines/listing-rules.md, fully funded first',
  'good open calls in ANY field: government and university scholarships, fellowships, grants, paid internships and competitions closing in the next three months',
  'named university and faculty awards in each field named above, country by country',
  'narrower specialisms and other names for each field named above',
  'funded PhD positions, doctoral schools and research institutes in each field named above',
]
// A field with no listing today counts as searched after this many WebSearch queries about it.
const FIELD_SEARCHES = 3

// Whole-day targets from routines/listing-rules.md (all runs together, UTC).
const DAY = { scholarship: 25, fellowship: 5, grant: 5, internship: 5, competition: 5 }
// One-off scholarship targets set by the owner for a single day. Keep in step with today-counts.mjs.
const SCHOLARSHIP_TARGET = { '2026-12-31': 50 }

const today = () => new Date().toISOString().slice(0, 10)

function counts(day) {
  const text = fs.readFileSync(LISTINGS, 'utf8')
  const types = { scholarship: 0, fellowship: 0, grant: 0, internship: 0, competition: 0 }
  let type = null
  for (const line of text.split('\n')) {
    const head = line.match(/^const (\w+)Rows = \[/)
    if (head) type = head[1]
    if (type in types && line.includes(`added: '${day}`)) types[type]++
  }
  return types
}

const total = (c) => Object.values(c).reduce((a, b) => a + b, 0)

// Counts WebSearch calls in this session's transcript (JSON lines written by Claude Code).
function searches(transcriptPath) {
  try {
    const text = fs.readFileSync(transcriptPath, 'utf8')
    return (text.match(/"type":"tool_use"[^{}]{0,80}"name":"WebSearch"/g) ?? []).length
  } catch {
    return null
  }
}

// Searches plus pages opened in this session: how much real work a round did.
function lookups(transcriptPath) {
  try {
    const text = fs.readFileSync(transcriptPath, 'utf8')
    return (text.match(/"type":"tool_use"[^{}]{0,80}"name":"Web(Search|Fetch)"/g) ?? []).length
  } catch {
    return null
  }
}

// The WebSearch queries of this session, to see which fields of study were really searched.
function queries(transcriptPath) {
  try {
    const out = []
    for (const line of fs.readFileSync(transcriptPath, 'utf8').split('\n')) {
      if (!line.includes('"WebSearch"')) continue
      try {
        for (const part of [].concat(JSON.parse(line).message?.content ?? [])) {
          if (part?.type === 'tool_use' && part.name === 'WebSearch') out.push(String(part.input?.query ?? ''))
        }
      } catch {}
    }
    return out
  } catch {
    return null
  }
}

/** How the day's fields stand: listings today, and searches in this run (null when unknown). */
function fieldState(marker, transcriptPath) {
  const plan = tonight(marker.day, marker.run)
  const today = perField(fs.readFileSync(LISTINGS, 'utf8'), marker.day, plan.fields)
  const asked = queries(transcriptPath)
  const rows = plan.fields.map(({ name, words }) => ({ name, listed: today[name], searched: asked && asked.filter((q) => words.test(q)).length }))
  return {
    plan,
    rows,
    empty: rows.filter((r) => !r.listed).map((r) => r.name),
    unsearched: rows.filter((r) => !r.listed && r.searched !== null && r.searched < FIELD_SEARCHES).map((r) => r.name),
  }
}

function uncommitted() {
  try {
    const status = execSync('git status --porcelain -- src/data', { cwd: root, encoding: 'utf8' }).trim()
    const ahead = execSync('git rev-list --count @{u}..HEAD', { cwd: root, encoding: 'utf8' }).trim()
    return { status, ahead: Number(ahead) || 0 }
  } catch {
    return { status: '', ahead: 0 }
  }
}

function readMarker() {
  try {
    return JSON.parse(fs.readFileSync(MARKER, 'utf8'))
  } catch {
    return null
  }
}

/** What the run still owes, as plain sentences. Empty when it may stop. */
function missing(marker, transcriptPath) {
  const kind = KINDS[marker.kind]
  const c = counts(marker.day)
  const out = []
  if (marker.kind === 'daily') {
    const day = { ...DAY, scholarship: SCHOLARSHIP_TARGET[marker.day] ?? DAY.scholarship }
    for (const [t, need] of Object.entries(day)) if (c[t] < need) out.push(`${t}s: ${c[t]} today, target ${need}`)
  } else if (marker.kind === 'backfill') {
    const written = details() - (marker.detailsBase ?? 0)
    if (written < kind.details) out.push(`this run has written details for ${written} listings, target ${kind.details}`)
  } else {
    const state = fieldState(marker, transcriptPath)
    const added = total(c) - marker.baseline
    if (added < kind.newRows) out.push(`this run has added ${added} listings, target ${kind.newRows}`)
    if (state.unsearched.length) out.push(`fields with no listing today and fewer than ${FIELD_SEARCHES} searches: ${state.unsearched.join(', ')}`)
  }
  const n = searches(transcriptPath)
  if (n !== null && n < kind.searches) out.push(`${n} WebSearch queries so far, minimum ${kind.searches}`)
  return out
}

const [cmd, arg, letter] = process.argv.slice(2)

if (cmd === 'start') {
  if (!KINDS[arg]) {
    console.error('Usage: node scripts/routine-guard.mjs start daily|subject A|subject B|backfill')
    process.exit(1)
  }
  const day = today()
  const marker = { kind: arg, day, started: Date.now(), baseline: total(counts(day)), detailsBase: details(), tried: 0, lastRows: total(counts(day)), lastDetails: details() }
  if (arg === 'subject') {
    // Without a letter, go by the start time: run B starts at 03:00 and 20:00 UTC, run A an hour earlier.
    const given = /^[AB]$/i.test(letter ?? '')
    marker.run = given ? letter.toUpperCase() : [3, 4, 20, 21].includes(new Date().getUTCHours()) ? 'B' : 'A'
    const state = fieldState(marker, null)
    console.log(`Run ${marker.run}, ${state.plan.field}. Today’s fields: ${state.plan.fields.map((x) => x.name).join('; ')}.`)
    console.log(`No listing yet today, start with these: ${state.empty.join('; ') || 'none'}.`)
    if (!given) console.log(`The run letter was worked out from the time. If your prompt says run ${marker.run === 'A' ? 'B' : 'A'}, start again with \`start subject ${marker.run === 'A' ? 'B' : 'A'}\`.`)
  }
  fs.writeFileSync(MARKER, JSON.stringify(marker))
  console.log(`Routine guard on: ${arg} run, ${KINDS[arg].minutes}-minute limit. You cannot finish before the targets are met or the limit is reached.`)
  process.exit(0)
}

if (cmd === 'status') {
  const marker = readMarker()
  if (!marker) {
    console.log('No routine run in progress.')
    process.exit(0)
  }
  const left = Math.max(0, KINDS[marker.kind].minutes - (Date.now() - marker.started) / 60000)
  const owed = missing(marker, null)
  console.log(`${marker.kind} run, ${left.toFixed(0)} minutes left.`)
  if (marker.kind === 'subject') {
    console.log('Listings today by field:', fieldState(marker, null).rows.map((r) => `${r.name} ${r.listed}`).join('; '))
  }
  console.log(owed.length ? `Still missing: ${owed.join('; ')}.` : 'Listing targets met.')
  process.exit(0)
}

if (cmd === 'stop') {
  const marker = readMarker()
  if (!marker) process.exit(0) // not a routine run: never interfere

  let input = {}
  try {
    input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}')
  } catch {}

  const minutes = (Date.now() - marker.started) / 60000
  const limit = KINDS[marker.kind].minutes
  const git = uncommitted()
  const block = (reason) => {
    process.stdout.write(JSON.stringify({ decision: 'block', reason }))
    process.exit(0)
  }

  // Unpushed work is never left behind (allow 10 extra minutes to commit and push).
  if ((git.status || git.ahead) && minutes < limit + 10) {
    block(
      marker.kind === 'backfill'
        ? 'You have listing details that are not committed and pushed. Run `npm run build`, commit src/data/requirements-auto.js with the usual message, run `git pull --rebase origin main` and push. Then finish.'
        : 'You have listing changes that are not committed and pushed. Run `node scripts/today-counts.mjs`, fix any warnings, commit src/data/listings-auto.js with the usual message, run `git pull --rebase origin main` and push. Then finish.'
    )
  }

  if (minutes >= limit) {
    fs.rmSync(MARKER, { force: true })
    process.exit(0)
  }

  const owed = missing(marker, input.transcript_path)
  const used = searches(input.transcript_path)
  if (!owed.length || (used !== null && used >= SEARCH_BUDGET)) {
    fs.rmSync(MARKER, { force: true })
    process.exit(0)
  }

  // Count the attempts to finish since the last new listing (or listing detail).
  const rows = total(counts(marker.day))
  const written = details()
  const progress = marker.kind === 'backfill' ? written > (marker.lastDetails ?? written) : rows > (marker.lastRows ?? rows)
  // `tried` counts the groups worked through; a round that did too little is given its group again.
  const looked = lookups(input.transcript_path)
  const thin = !progress && marker.kind !== 'backfill' && marker.tried > 0 && looked !== null && looked - (marker.lastLooked ?? 0) < ROUND_WORK
  const tried = progress ? 0 : (marker.tried ?? 0) - (thin ? 1 : 0)
  const searchedEnough = used === null || used >= KINDS[marker.kind].searches
  const state = marker.kind === 'subject' ? fieldState(marker, input.transcript_path) : null
  if (searchedEnough && !state?.unsearched.length && tried >= (marker.kind === 'backfill' ? 2 : ANGLES.length)) {
    fs.rmSync(MARKER, { force: true })
    process.exit(0)
  }
  fs.writeFileSync(MARKER, JSON.stringify({ ...marker, tried: tried + 1, lastLooked: looked ?? 0, lastRows: rows, lastDetails: written }))

  if (marker.kind === 'backfill') {
    block(
      `Do not finish yet: ${Math.round(limit - minutes)} minutes of this run remain and the target is not met (${owed.join('; ')}). ` +
        'Take the next listings from `node scripts/missing-requirements.mjs 60`, read each official page with WebFetch and write its entry. ' +
        'Skip a listing only if its official page cannot be found. Commit and push every 10 listings, then try to finish again. ' +
        'If the script prints no listings at all, the backfill is complete: say so and finish.'
    )
  }

  if (state) {
    const anyField = !state.unsearched.length && tried >= 3
    const first = state.unsearched.length ? state.unsearched : state.empty.length ? state.empty : state.plan.fields.map((x) => x.name)
    block(
      `Do not finish yet: ${Math.round(limit - minutes)} minutes of this run remain (${owed.join('; ')}). ` +
        `${anyField ? 'Today’s fields have been searched, so calls from any field are welcome now.' : 'Stay on today’s fields.'} Listings today / searches in this run: ${state.rows.map((r) => `${r.name} ${r.listed}/${r.searched ?? '?'}`).join('; ')}. ` +
        (anyField ? '' : `Work on these fields next: ${first.join(', ')}. `) +
        `Look for ${FIELD_ANGLES[tried % FIELD_ANGLES.length]}. ` +
        'Tag each listing with the field it is really about; one from another field keeps its own field name. ' +
        `Make at least ${ROUND_WORK} new searches or page reads in this round; a shorter round does not count. ` +
        'Add only calls that meet the rules, commit and push, then try to finish again. Do not reply with only a repeat of your last report.'
    )
  }

  block(
    `Do not finish yet: ${Math.round(limit - minutes)} minutes of this run remain and the targets are not met (${owed.join('; ')}). ` +
      `Work through this source group next (${(tried % ANGLES.length) + 1} of ${ANGLES.length}): ${ANGLES[tried % ANGLES.length]}. ` +
      `Make at least ${ROUND_WORK} new searches or page reads in this round; a shorter round does not count. ` +
      'Skip programmes that are already listed. Add every call that meets the rules, commit and push after each type, ' +
      'then try to finish again. Do not reply with only a repeat of your last report.'
  )
}
