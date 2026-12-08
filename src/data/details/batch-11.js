/**
 * 8 Dec 2026 backfill: sections written from the official pages for listings that also have a
 * hand-written entry in data/requirements.js (which would otherwise replace the entry in
 * requirements-auto.js). Same text as backfill2026Dec08 in requirements-auto.js.
 */
import { backfill2026Dec08 as all } from '../requirements-auto.js'

const slugs = ['commonwealth-shared-scholarships-2027', 'epfl-excellence-fellowships', 'mbzuai-scholarship']
export const batch = Object.fromEntries(slugs.map((s) => [s, all[s]]))
