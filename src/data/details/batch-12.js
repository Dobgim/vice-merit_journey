/**
 * 13 Dec 2026 backfill (second batch): re-exported so the entries also reach listings that
 * have a hand-written entry in data/requirements.js, which would otherwise replace them.
 */
import { backfill2026Dec13v, backfill2026Dec13w, backfill2026Dec13x } from '../requirements-auto.js'

export const batch = { ...backfill2026Dec13v, ...backfill2026Dec13w, ...backfill2026Dec13x }
