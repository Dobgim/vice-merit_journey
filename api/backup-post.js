/**
 * Backup posts for Make.com, used when no new listings reach the site.
 *
 * The nightly listing routines run on Claude; if they stop (for example when the
 * weekly usage limit is reached), the new-opportunities feed runs dry. When
 * nothing new has been added for 24 hours this returns already-listed open
 * opportunities instead, otherwise `post: false` and Make sends nothing.
 *
 * - Default (social scenario, every 2 hours): one listing with flyer and caption.
 *   The 2-hour time slot picks it from a fixed shuffled pool, so a listing
 *   isn't repeated until the whole pool has been posted.
 * - `?digest=1` (WhatsApp email, daily): `text` holds DIGEST_SIZE listings in
 *   the WhatsApp format, a different set each day.
 * - `?force=1` returns listings even when new ones are arriving, for testing.
 *
 * Listings come from /feeds/backup.json, written by build-seo.js.
 */
const IDLE_HOURS = 24
const SLOT_MS = 2 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000
const DIGEST_SIZE = 12

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const host = req.headers['x-forwarded-host'] ?? req.headers.host
    const feed = await fetch(`https://${host}/feeds/backup.json`, { cache: 'no-store' })
    if (!feed.ok) throw new Error(`backup.json: HTTP ${feed.status}`)
    const { newestAdded, items = [] } = await feed.json()

    const idleHours = newestAdded ? (Date.now() - Date.parse(newestAdded)) / 36e5 : Infinity
    const due = items.length > 0 && (req.query?.force === '1' || idleHours >= IDLE_HOURS)
    const status = { post: due, idleHours: Math.round(idleHours * 10) / 10, newestAdded }

    if (req.query?.digest === '1') {
      const start = (Math.floor(Date.now() / DAY_MS) * DIGEST_SIZE) % Math.max(items.length, 1)
      const picked = Array.from({ length: Math.min(DIGEST_SIZE, items.length) }, (_, i) => items[(start + i) % items.length])
      const text = picked.map((it) => it.whatsapp).join('\n\n━━━━━━━━━━━━━━━━━━━━\n\n')
      return res.status(200).json({ ...status, ...(due ? { count: picked.length, text } : {}) })
    }

    const item = items[Math.floor(Date.now() / SLOT_MS) % Math.max(items.length, 1)]
    return res.status(200).json({ ...status, ...(due ? { url: item.url, title: item.title, description: item.description, image: item.image } : {}) })
  } catch (err) {
    return res.status(200).json({ post: false, error: err.message })
  }
}
