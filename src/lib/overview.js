/**
 * The long overview on every detail page, in four parts:
 *   About this {type} · About the host · How it works · Tips for a strong application
 * Well-known programmes use hand-written content (src/data/overviews.js).
 * Everything else is assembled from the listing's own data (summary, value,
 * who can apply, documents, dates), a profile of the host organisation
 * (data/orgs.js), practical background on the destination
 * (data/destinations.js) and clearly-framed general application advice.
 */
import { overviews } from '../data/overviews'
import { orgProfiles } from '../data/orgs'
import { destinationFor } from '../data/destinations'
import { daysLeft, formatDate } from './deadline'

const NOTE = 'This listing comes from public opportunity listings.'

const lowerFirst = (s = '') =>
  /^International (applicants|students)/.test(s) ||
  (/^[A-Z][a-z]/.test(s) && !/^(African|Asian|Commonwealth|International|PhD|SADC|South|West|Namibian|Kenyan|Indian|US|UK|EU|English|French|Spanish|German|Japanese|Korean|Arabic|Chinese|Mandarin|Portuguese|Russian|Catholic|Ghanaian|Kenyan|Nigerian|Cameroonian|Woman|Women)\b/.test(s))
    ? s[0].toLowerCase() + s.slice(1)
    : s

function aboutFromData(item, config) {
  const summary = (item.overview ?? [])[0] ?? item.summary ?? ''
  const seen = summary.toLowerCase()
  const has = (text) => text && seen.includes(text.toLowerCase().slice(0, 24))

  const facts = []
  if (item.nationalities && !has(item.nationalities)) facts.push(`It is open to ${lowerFirst(item.nationalities)}.`)
  if (config.key === 'scholarships' && item.level && !/^All levels$/.test(item.level) && !has(item.level)) {
    facts.push(`It is for ${lowerFirst(item.level)} study.`)
  }
  if (item.amount && item.amount !== 'See the official call' && !has(item.amount)) facts.push(`Value: ${lowerFirst(item.amount)}.`)
  if (item.duration) facts.push(`It runs for ${lowerFirst(item.duration)}.`)
  if (item.fields && !has(item.fields) && item.fields !== item.nationalities) facts.push(`Focus: ${lowerFirst(item.fields)}.`)
  facts.push(
    item.deadline
      ? `Applications close on ${formatDate(item.deadline)}${item.deadlineNote ? ` — ${lowerFirst(item.deadlineNote)}` : '.'}`
      : `There is no single closing date. ${item.deadlineNote ?? ''}`.trim()
  )

  // Hand-written listings (the original set) keep all their own paragraphs.
  const own = (item.overview ?? []).slice(1).filter((p) => !p.startsWith(NOTE) && p !== item.deadlineNote)
  return [summary, ...own, facts.join(' ')].filter(Boolean)
}

function hostFromData(item) {
  // Only text written for this host: from the official site (aboutOrg) or a hand-written profile.
  if (item.aboutOrg?.length) return item.aboutOrg
  return item.org ? orgProfiles[item.org] ?? null : null
}

const list = (items = []) => {
  const xs = items.map((x) => lowerFirst(x.replace(/\.$/, '')))
  return xs.length > 1 ? `${xs.slice(0, -1).join('; ')}; and ${xs.at(-1)}` : xs[0] ?? ''
}

/** "Who it is for" and "what it offers", from the listing's own requirements and benefits. */
function whoAndWhat(item, config) {
  const out = []
  const elig = (item.eligibility ?? []).filter((e) => !/^(Open to|Level):/.test(e))
  if (elig.length) out.push(`Who it is for: ${list(elig.slice(0, 4))}.`)
  const benefits = (item.benefits ?? []).filter((b) => b && b !== item.amount)
  if (benefits.length) out.push(`What it offers: ${list(benefits.slice(0, 4))}.`)
  else if (item.amount && item.amount !== 'See the official call')
    out.push('The official call sets out exactly what is covered — for example tuition, living costs, travel or research costs — and any conditions attached.')
  if (config.key === 'scholarships' && item.funding === 'Fully Funded')
    out.push('As a fully funded award, it is designed so that money is not what stops a strong candidate from taking up the place.')
  return out.length ? [out.join(' ')] : []
}

/** What to prepare, and a working timeline back from the deadline. */
function preparation(item, config) {
  const docs = item.documents ?? []
  const out = []
  if (docs.length) out.push(`To apply you will typically prepare: ${list(docs)}. Gather official documents early — certified copies, translations and test results can take weeks.`)
  const left = item.deadline ? daysLeft(item.deadline) : null
  if (left !== null && left > 0) {
    out.push(
      left > 56
        ? `With about ${Math.round(left / 7)} weeks until the deadline (${formatDate(item.deadline)}), a sensible plan is: confirm your eligibility and ask your referees now, draft your essays over the next month, and submit at least a week early.`
        : left > 14
          ? `About ${Math.round(left / 7)} weeks remain until the deadline (${formatDate(item.deadline)}). Start now: confirm you are eligible, ask your referees this week, and plan to submit at least a few days early.`
          : `The deadline is close (${formatDate(item.deadline)}, ${left} day${left === 1 ? '' : 's'} away). Contact your referees today, focus on the required documents first, and submit a few days early in case the portal is busy.`
    )
  } else if (!item.deadline) {
    out.push(`There is no single deadline for this ${config.singular}, but strong applications take time: build your documents now so you can apply as soon as a suitable call or vacancy opens.`)
  }
  return out
}

const DEST_VERB = { scholarships: 'Studying in', fellowships: 'Life in', internships: 'Life in' }

/** [{ heading, paragraphs?, bullets? }] for the Overview section.
 *  Sections with no text written for this call are left out, never filled with template text. */
const arr = (v) => (v == null || v === '' ? [] : Array.isArray(v) ? v : [String(v)])

export function buildOverview(rawItem, kind, config) {
  // Routines sometimes write about/selection/tips/process/aboutOrg as one string: treat it as one paragraph.
  const item = { ...rawItem }
  for (const k of ['about', 'selection', 'tips', 'process', 'aboutOrg']) if (k in item) item[k] = arr(item[k])
  // Hand-written overview first, then paragraphs written from the official call (`about`).
  const curated = overviews[item.slug] ?? (item.about?.length ? { about: item.about } : null)
  const dest = DEST_VERB[kind] ? destinationFor(item.country) : null
  const host = curated?.host ?? hostFromData(item)
  const how = [...(curated?.how ?? item.process ?? []), ...preparation(item, config)]
  const selection = curated?.selection ?? item.selection
  const tips = curated?.tips ?? item.tips
  const sections = [
    { heading: `About this ${config.singular}`, paragraphs: [...(curated?.about ?? aboutFromData(item, config)), ...whoAndWhat(item, config)] },
    ...(host?.length ? [{ heading: item.org ? `About ${item.org}` : 'About the host', paragraphs: host }] : []),
    ...(dest ? [{ heading: `${DEST_VERB[kind]} ${dest.name}`, paragraphs: dest.paragraphs }] : []),
    ...(how.length ? [{ heading: 'How it works', paragraphs: how }] : []),
    ...(selection?.length ? [{ heading: 'What the selectors look for', paragraphs: selection }] : []),
    ...(tips?.length ? [{ heading: 'Tips for a strong application', bullets: tips }] : []),
  ]
  // Curated entries: keep the listing's own deadline notes in the first part too.
  if (curated && item.deadline) {
    sections[0].paragraphs = [
      ...sections[0].paragraphs,
      `Applications close on ${formatDate(item.deadline)}${item.deadlineNote ? ` — ${lowerFirst(item.deadlineNote)}` : '.'}`,
    ]
  }
  return sections
}
