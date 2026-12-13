/**
 * Listing details from the one-off backfill batches (one file per batch, so batches
 * running at the same time never edit the same file). Merged per field into
 * data/requirements.js, so an entry here only adds or replaces the fields it has.
 */
import { batch as b01 } from './batch-01.js'
import { batch as b02 } from './batch-02.js'
import { batch as b03 } from './batch-03.js'
import { batch as b04 } from './batch-04.js'
import { batch as b05 } from './batch-05.js'
import { batch as b06 } from './batch-06.js'
import { batch as b07 } from './batch-07.js'
import { batch as b08 } from './batch-08.js'
import { batch as b09 } from './batch-09.js'
import { batch as b10 } from './batch-10.js'
import { batch as b11 } from './batch-11.js'
import { batch as b12 } from './batch-12.js'

// Merged per field, so two batches that cover the same listing keep each other's fields.
export const details = {}
for (const b of [b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12]) {
  for (const [slug, d] of Object.entries(b)) details[slug] = { ...details[slug], ...d }
}
