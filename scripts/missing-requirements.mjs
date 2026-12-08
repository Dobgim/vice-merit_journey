/**
 * Open listings whose page still uses generic text, nearest deadline first, as
 * tab-separated lines: kind, slug, deadline, name, official link, what is missing.
 * "Missing" can be: documents (no list of required documents), about (no
 * paragraphs written from the official call), steps (no call-specific how-to-apply),
 * sections (none of aboutOrg, process, selection, tips written from the official site).
 *
 *   node scripts/missing-requirements.mjs [limit]
 *
 * Add an entry for each one to src/data/requirements-auto.js (written from the
 * official call); the last lines print how many are left.
 */
import { createServer } from 'vite'

// `--batch k/n` keeps only the listings in batch k of n. A listing's batch comes from its
// slug, so it never moves between batches while other batches finish their work.
const args = process.argv.slice(2)
const batchArg = args.find((a) => a.startsWith('--batch'))
const batchSpec = batchArg?.includes('=') ? batchArg.split('=')[1] : batchArg ? args[args.indexOf(batchArg) + 1] : null
const [batchK, batchN] = batchSpec ? batchSpec.split('/').map(Number) : [0, 0]
const inBatch = (slug) => {
  if (!batchN) return true
  let h = 0
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return (h % batchN) + 1 === batchK
}
const limit = Number(args.find((a) => /^\d+$/.test(a) && a !== batchSpec)) || Infinity
const GENERIC_STEP = 'Open the official call and read the eligibility rules and required documents.'
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
try {
  const { kinds } = await server.ssrLoadModule('/src/data/opportunities.js')
  const { requirements } = await server.ssrLoadModule('/src/data/requirements.js')
  const { overviews } = await server.ssrLoadModule('/src/data/overviews.js')
  const { hasFixedDeadline, isOpenYet } = await server.ssrLoadModule('/src/lib/deadline.js')
  const { retiredSlugs } = await server.ssrLoadModule('/src/data/fixes-oct21-2026.js')
  const today = new Date().toISOString().slice(0, 10)

  const gaps = (item) => {
    const r = requirements[item.slug] ?? {}
    const steps = r.howToApply ?? item.howToApply
    return [
      !(item.documents?.length || r.documents?.length) && 'documents',
      !(overviews[item.slug] || item.about?.length || r.about?.length) && 'about',
      !(steps?.length && steps[0] !== GENERIC_STEP) && 'steps',
      !(overviews[item.slug] || ['aboutOrg', 'process', 'selection', 'tips'].some((f) => item[f]?.length || r[f]?.length)) && 'sections',
    ].filter(Boolean)
  }

  const missing = Object.entries(kinds)
    .flatMap(([kind, c]) => c.items.map((item) => ({ kind, item })))
    .filter(({ item }) => !retiredSlugs.has(item.slug) && hasFixedDeadline(item) && isOpenYet(item) && item.deadline >= today)
    .filter(({ item }) => inBatch(item.slug))
    .map((e) => ({ ...e, gaps: gaps(e.item) }))
    .filter((e) => e.gaps.length)
    .sort((a, b) => a.item.deadline.localeCompare(b.item.deadline))

  for (const { kind, item, gaps: g } of missing.slice(0, limit))
    console.log([kind, item.slug, item.deadline, item.name, item.officialUrl, g.join(',')].join('\t'))
  const count = (g) => missing.filter((e) => e.gaps.includes(g)).length
  console.log(`# ${missing.length} open listings still use generic text: ${count('documents')} without documents, ${count('about')} without an about section, ${count('steps')} without how-to-apply steps, ${count('sections')} without host/process/selection/tips`)
} finally {
  await server.close()
}
