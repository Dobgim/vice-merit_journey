# Daily run (last run of the day, 04:00 UTC = 05:00 Cameroon time)

Read `routines/listing-rules.md` first and follow it.

1. `git pull --rebase origin main`, then **`node scripts/routine-guard.mjs start daily`**. This is
   required: it holds the run open until today's targets are met or 50 minutes have passed. Run
   `node scripts/routine-guard.mjs status` at any time to see what is still missing.
2. Note today's UTC date with `date -u +%Y-%m-%d`. Keep using it for the whole run.
3. Run `node scripts/today-counts.mjs`. This is what today's earlier runs (the subject searches)
   already added.
4. **Start with the type that is furthest behind.** `today-counts.mjs` prints the order on its
   "Work in this order" line. Take the types in that order, and commit and push after each one. For
   each type, read its list pages from "Sources for each type" in the rules file before searching.
   - **Fellowships, grants, internships, competitions:** bring each up to 5, with at least 8 queries
     for each type even if it is already at 5.
   - **Scholarships:** go through the newest posts on the scholarship sites in the rules file, then
     search all regions for fully funded calls until today has 12 (10 at the very least). The day needs 12 in total
     (10 to 15), all fully funded if possible, at least 6 master's and 3 bachelor's, and at most 6
     PhD-only.
5. Respect the country limits throughout. Run `today-counts.mjs` again after each type.
6. **Last step, only if needed:** if today still has fewer than 12 scholarships after the long search
   for fully funded calls set out in "Strong listings only" in the rules file, add the strongest 1
   or 2 partially funded ones (at most 2 today, all runs together). Otherwise add none. In the
   final report, say what you searched before adding any.

**Commit message:** `Daily update YYYY-MM-DD (<type>): add N open calls with fixed deadlines`, plus
a list of the names and deadlines.

**Final report:**
- today's totals per type, the scholarship levels and the fully funded count (from
  `node scripts/today-counts.mjs`), and which targets were missed and why;
- each added call (name, type, level, country, deadline, link);
- what you skipped and why;
- the number of queries and candidates checked, per type.
