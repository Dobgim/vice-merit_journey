// Counts the listings added today (UTC) in src/data/listings-auto.js, so the routines
// can keep to the daily mix: by type, scholarships by study level, and by country.
// Usage: node scripts/today-counts.mjs [YYYY-MM-DD]
import fs from 'fs'

const day = process.argv[2] ?? new Date().toISOString().slice(0, 10)
const text = fs.readFileSync(new URL('../src/data/listings-auto.js', import.meta.url), 'utf8')

const field = (line, name) => (line.match(new RegExp(`${name}: (['"])(.*?)\\1`)) ?? [])[2] ?? ''
const levelOf = (level) => {
  const l = level.toLowerCase()
  const ug = /undergrad|bachelor/.test(l)
  const ms = /master|graduate|postgrad|mba|llm/.test(l.replace(/undergrad\w*/g, ''))
  const phd = /phd|doctor/.test(l)
  if (phd && !ug && !ms) return 'PhD only'
  return [ug && 'Bachelor', ms && 'Master', phd && 'PhD'].filter(Boolean).join(' + ') || `other (${level || 'no level'})`
}
const MULTI = /international|worldwide|online|europe\b|multiple|various|global|africa\b|asia\b/i
const countryOf = (c) => (/united kingdom|\buk\b|england|scotland|wales/i.test(c) ? 'United Kingdom' : /united states|\busa\b/i.test(c) ? 'United States' : c.split(/[(,]/)[0].trim())

let type = '?'
const types = {}
const levels = {}
const countries = {}
const funding = {}
for (const line of text.split('\n')) {
  const head = line.match(/^const (\w+)Rows = \[/)
  if (head) type = head[1]
  if (!line.includes(`added: '${day}`)) continue
  types[type] = (types[type] ?? 0) + 1
  if (type === 'scholarship') {
    const lv = levelOf(field(line, 'level'))
    levels[lv] = (levels[lv] ?? 0) + 1
    const f = field(line, 'funding')
    funding[f] = (funding[f] ?? 0) + 1
  }
  const c = field(line, 'country')
  if (c && !MULTI.test(c)) countries[countryOf(c)] = (countries[countryOf(c)] ?? 0) + 1
}

// Any funding label other than these two is missed by the site's funding filters and badges.
const badFunding = text
  .split('\n')
  .filter((line) => line.includes(`added: '${day}`))
  .map((line) => [field(line, 'funding'), field(line, 'name')])
  .filter(([f]) => f && f !== 'Fully Funded' && f !== 'Partially Funded')

// Today's rows that repeat a listing already on the site (in any data file), matched by
// the official link or by the name without years, brackets and filler words.
const dataDir = new URL('../src/data/', import.meta.url)
const normName = (n) =>
  n.toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[’'`]/g, '').replace(/\b(20\d\d)(\s*[–/-]\s*(20)?\d\d)?\b/g, ' ')
    .replace(/\b(the|of|for|and|in|at|programme|program|scholarships?|fellowships?|awards?|round|call|intake|entry|university|school)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ').trim()
const normUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase()
const existing = []
for (const file of fs.readdirSync(dataDir).filter((f) => /^(listings|scholarships|grants|internships|opportunities|updates)/.test(f) && f.endsWith('.js'))) {
  fs.readFileSync(new URL(file, dataDir), 'utf8').split('\n').forEach((line, i) => {
    const name = field(line, 'name')
    if (!name || line.includes(`added: '${day}`)) return
    existing.push({ at: `${file}:${i + 1}`, name, key: normName(name), url: normUrl(field(line, 'url')) })
  })
}
const duplicates = []
for (const line of text.split('\n')) {
  if (!line.includes(`added: '${day}`)) continue
  const name = field(line, 'name')
  const key = normName(name)
  const url = normUrl(field(line, 'url'))
  const hit = existing.find((e) => (key && e.key === key) || (url && url.length > 20 && e.url === url))
  if (hit) duplicates.push(`  "${name}"\n    already listed as "${hit.name}" (${hit.at})`)
}

const MAX_PARTIAL = 5 // partially funded scholarships per day, all runs together
const count = (o, k) => o[k] ?? 0
const sum = (pred) => Object.entries(levels).filter(([k]) => pred(k)).reduce((n, [, v]) => n + v, 0)
// One-off note for the owner's extra run on 31 December 2026; it stops printing at 11:00 UTC that day.
if (new Date().toISOString() < '2026-12-31T11:00') {
  console.log('OWNER, extra scholarship run of 31 December 2026, these rules are firm and add to your prompt:')
  console.log('  - Search public health, epidemiology and civil engineering FIRST, for master’s and bachelor’s; other fields after that.')
  console.log('  - NO scholarships in the United Kingdom. NO Chinese Government Scholarship (CSC) Type A or Type B at any university; a university’s own, provincial or city award is fine.')
  console.log('  - Fully funded only. No PhD-only calls. If you already added a call that breaks these rules in this run, remove it.')
}
console.log(`Added on ${day} (UTC)`)
console.log('By type:', ['scholarship', 'fellowship', 'grant', 'internship', 'competition'].map((t) => `${t} ${count(types, t)}`).join(', '))
console.log('Scholarships by level:', JSON.stringify(levels))
console.log(`  master's: ${sum((k) => k.includes('Master'))} (need 8+), bachelor's: ${sum((k) => k.includes('Bachelor'))} (need 5+), PhD only: ${count(levels, 'PhD only')} (max 6)`)
const full = Object.entries(countries).filter(([c, n]) => n >= (c === 'United Kingdom' ? 4 : 5)).map(([c]) => c)
console.log(`Scholarships fully funded: ${count(funding, 'Fully Funded')} (need 20+), partially funded: ${count(funding, 'Partially Funded')} (max ${MAX_PARTIAL})`)
if (count(funding, 'Partially Funded') >= MAX_PARTIAL) console.log('Partially funded limit reached for today: add only fully funded scholarships now.')
const short = ['fellowship', 'grant', 'internship', 'competition'].filter((t) => count(types, t) < 5)
console.log('Other types still under 5:', short.length ? short.join(', ') : 'none')
// Furthest behind first, as a share of the day's target.
const TARGETS = { internship: 5, grant: 5, fellowship: 5, competition: 5, scholarship: 25 }
const share = (t) => Math.min(1, count(types, t) / TARGETS[t])
const order = Object.keys(TARGETS).sort((a, b) => share(a) - share(b))
console.log('Work in this order:', order.map((t) => `${t} (${count(types, t)}/${TARGETS[t]})`).join(', '))
// These fields are lists. A plain string breaks the build, so every one must be an array: ['…', '…'].
const notArrays = text
  .split('\n')
  .filter((line) => line.includes(`added: '${day}`))
  .flatMap((line) =>
    ['eligibility', 'documents', 'benefits', 'howToApply', 'about', 'aboutOrg', 'process', 'selection', 'tips']
      .filter((k) => new RegExp(`\\b${k}: ['"\`]`).test(line))
      .map((k) => [k, field(line, 'name')]),
  )
if (notArrays.length) {
  console.log("WARNING: these fields must be arrays, for example selection: ['One paragraph.'], not a string. Fix these rows:")
  for (const [k, name] of notArrays) console.log(`  ${k}: ${name}`)
}
if (badFunding.length) {
  console.log("WARNING: funding must be 'Fully Funded' or 'Partially Funded'. Fix these rows:")
  for (const [f, name] of badFunding) console.log(`  ${f}: ${name}`)
}
if (duplicates.length) {
  console.log('WARNING: possible duplicates. Open both rows; if it is the same call, delete today’s row (update the old one instead):')
  console.log(duplicates.join('\n'))
}
console.log('By country:', JSON.stringify(countries))
console.log('Countries already full for today (skip them):', full.length ? full.join(', ') : 'none')

// `added` must be the real UTC time from `date -u`; a future time hides the row from "Last 24 hours".
{
  const now = Date.now()
  const future = [...text.matchAll(/added: '(\d{4}-\d{2}-\d{2}T[^']*)'/g)].filter((m) => new Date(m[1]).getTime() > now + 5 * 60_000)
  if (future.length) console.log(`WARNING: ${future.length} rows have an \`added\` time in the future (newest ${future.map((m) => m[1]).sort().at(-1)}). Rewrite them with the real time from \`date -u +%Y-%m-%dT%H:%M:00Z\`.`)
}
