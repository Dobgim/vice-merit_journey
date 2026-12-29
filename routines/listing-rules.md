# Rules for the listing routines

Every routine that adds opportunities to meritleaders.com follows this file. The routine's own
prompt says which run it is (daily or subject search) and points to its run file in this folder.
The site owner changes these rules by editing this file; always use the version in the repo.

## The goal: have every scholarship the other sites have

The owner wants meritleaders.com to list **every** open scholarship that other scholarship sites
and consultancies post, and more. If another site has it and we don't, that's a gap to fix.

- Include anything **international applicants** can apply for, from any country, at any level. Don't
  skip a call because of the applicant's nationality or region, as long as it is open to
  international or foreign applicants.
- Skip only calls that no foreign applicant can join (for example, citizens-only national awards, or
  awards only for a university's current students).

## Daily targets (all of today's runs together, UTC)

Scholarships come first. They are the owner's top priority.

| Type | At least per day |
|---|---|
| Scholarships | 12 (10 to 15; only strong ones; see "Strong listings only" below) |
| Fellowships | 5 |
| Grants | 5 |
| Internships | 5 |
| Competitions | 5 |

**Scholarship level mix per day:**
- **At least 6 master's.**
- **At least 3 bachelor's / undergraduate.**
- **At most 6 that are PhD only.**

A scholarship open to several levels counts for each of them.

**Fully funded:** aim for **all 12 of the day's scholarships to be fully funded**, and never fewer than
10 of 12. Search for government scholarships, Erasmus Mundus, foundation and named university
scholarships that cover tuition and living costs. A day with no partly funded scholarship is a good
day. Partly funded ones are a last resort (see "Strong listings only"). Mark a
call `Fully Funded` only if the official page says it covers full tuition and a living allowance or
stipend. If you can't find 10 real ones, don't relabel partial awards; say so in the final report.

**Strong listings only.** The owner wants powerful listings, not weak ones. Fewer strong listings
are better than many weak ones, so the 12 is a goal, never a reason to add a weak call.
- **Partially funded scholarships are a last resort: 0 is the aim, 1 or 2 a day at most**, across all
  runs. Add one only when all of these are true:
  - this is the **daily run**, at its last step (subject runs never add them; they name good
    candidates in their final report instead);
  - the run has made at least 20 searches aimed at fully funded calls, in every region, and has
    read the fully funded list pages in "Sources for each type";
  - today still has fewer than 12 scholarships.
  Then add the strongest one or two (a full tuition waiver or a monthly stipend first).
- A partially funded scholarship qualifies only if it gives **at least one** of:
  - a **full tuition waiver**;
  - **at least 50% of tuition**;
  - **at least US$10,000 a year** (or the same in another currency, for example €9,000, £8,000);
  - a **monthly stipend or living allowance**.
- **Skip:** small fee discounts (10–30%), one-off awards under US$5,000, "up to" awards with no
  minimum, early-payment or alumni discounts, and awards that only reduce a fee the university set
  high on purpose. If the official page gives no amount, skip it.
- Put the real value in `amount` (for example "50% tuition waiver, about €9,000 a year"), so
  visitors can see why it is worth applying.
- The same standard applies to fellowships and grants (a real stipend or a meaningful sum), and
  internships must be **paid** or come with a stipend.

**The other types count too:** fellowships, grants, internships and competitions have their own
time in every run (see the run files). Don't spend the whole run on scholarships. For internships,
look for paid programmes with a fixed application window (UN agencies, international organisations,
development banks, central banks, research institutes, large companies' international programmes).

**Country spread per day (all types):**
- **At most 5 new listings from any one country.**
- **At most 4 from the United Kingdom.**
- Multi-country or worldwide calls (Erasmus Mundus, international organisations, online) don't
  count towards any country.

When a country is full, move on to another one.

Check the counts with `node scripts/today-counts.mjs` **at the start of the run and again before each
addition.**

## Where to look: every region, every day

Search **all regions in every run**, not one region per day:

| Region | Countries |
|---|---|
| Europe | Germany, France, Italy, Spain, Portugal, Netherlands, Belgium, Sweden, Finland, Norway, Denmark, Austria, Switzerland, Ireland, Hungary, Poland, Czech Republic, Romania, Greece, Cyprus, Malta, the UK |
| Asia | China, Japan, South Korea, Taiwan, Hong Kong, Malaysia, Singapore, Thailand, Indonesia, Brunei, India, Pakistan |
| Middle East | Türkiye, Saudi Arabia, UAE, Qatar, Kuwait, Oman, Israel |
| Americas | Canada, the United States, Latin America |
| Africa | South Africa, Rwanda, Ghana, Kenya, Egypt, Morocco, Tunisia, Mauritius, Nigeria, Cameroon |
| Oceania | Australia, New Zealand |
| Multi-country | Erasmus Mundus, World Bank, AfDB, OFID, Mastercard Foundation, Commonwealth, WAHO, African Union |

**Good sources by level:**
- **Bachelor's:**
  - government scholarships (Türkiye Bursları, Korea GKS undergraduate, MEXT undergraduate,
    Stipendium Hungaricum, Brunei Darussalam, Chinese Government and Chinese university
    scholarships, Romanian, Czech, Mauritius and Gulf state scholarships);
  - international undergraduate scholarships at universities in the USA, Canada, Europe and Asia;
  - Mastercard Foundation partner universities.
- **Master's:**
  - the Erasmus Mundus catalogue;
  - DAAD (EPOS, In-Region and others) and the Swedish Institute;
  - Eiffel and French university scholarships;
  - Holland, Orange Tulip and Dutch university excellence scholarships;
  - Belgian (VLIR-UOS, ARES), Italian (university and DSU), Spanish and Swiss scholarships;
  - Qatar (HBKU, Doha Institute) and Saudi scholarships;
  - Japanese (MEXT university recommendation), Korean, Chinese, Taiwanese and Malaysian scholarships;
  - Australian and New Zealand university scholarships;
  - Oxford, Cambridge and other UK named scholarships.
- **PhD:** funded PhD positions and doctoral schools, after the master's and bachelor's minimums.

## Sources for each type

These list pages opened and were current on 29 December 2026. Read them with WebFetch to find calls,
then check and link the funder's own page. Read page 2 and 3 of a list when page 1 has nothing new.

| Type | List pages |
|---|---|
| Grants | `https://fundsforindividuals.fundsforngos.org/`, `https://www.globalsouthopportunities.com/`, `https://opportunitydesk.org/category/grants/`, `https://opportunitiesforyouth.org/` |
| Internships | `https://opportunitiescorners.com/category/internships/`, `https://www.opportunitiesforafricans.com/category/internships/`, `https://opportunitydesk.org/category/internships/`, `https://opportunitiesforyouth.org/` |
| Fellowships | `https://www.opportunitiesforafricans.com/category/fellowships/`, `https://opportunitydesk.org/category/fellowships/`, `https://www.globalsouthopportunities.com/`, `https://euraxess.ec.europa.eu/jobs/search` |
| Competitions | `https://www.contestwatchers.com/`, `https://opportunitiesforyouth.org/`, `https://www.globalsouthopportunities.com/` |
| Fully funded scholarships | `https://opportunitiescorners.com/`, `https://scholarshiproar.com/`, `https://www.scholarshipregion.com/`, `https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en` |

Also search the funders themselves (WebSearch with `allowed_domains`), a few different ones each run:
- **Internships:** UN agencies, World Bank, regional development banks, central banks, OECD, CERN,
  ESA, EMBL, Max Planck and other research institutes, large companies' international programmes.
- **Grants:** national research councils, embassies' small-grant funds, conservation funds,
  journalism funds, arts councils, learned societies, university seed funds open to outsiders.

If a site blocks reading, move on to the next one. Don't retry it.

## Coverage check against other scholarship sites (every daily run)

Look at the newest posts on these sites and add every qualifying call we don't have yet:
- scholarshipsads.com (its "latest scholarships" page)
- opportunitydesk.org
- scholars4dev.com
- opportunitiesforafricans.com
- afterschoolafrica.com
- scholarshipregion.com
- wemakescholars.com

Use WebSearch, for example with `allowed_domains: ["scholarshipsads.com"]` and a query like "latest
scholarships 2027". For each scholarship they list:
1. `grep` our data for it.
2. If it's missing, find the funder's own page and check it there (see "Checking official pages").
3. Add it if it qualifies.

**These sites are for finding calls only. The link we publish is always the funder's own page.**

## Run length: don't stop early

Earlier runs stopped after about 4 minutes and 40 searches. That is not acceptable. Every listing
run now starts `scripts/routine-guard.mjs` (see the run files), which sends the run back to work if
it tries to finish before the targets below are met or its time limit is reached.

**When there is really nothing left:** each time the guard sends the run back it names a different
source group to try. Work through that group, then try to finish again. Once every group has been
tried with no new listing, the guard lets the run end. Don't answer the guard with only a repeat of
your last report.

**Stop re-checking famous programmes.** Most well-known scholarships (Chevening, Swedish Institute,
KTH, EPFL, Pearson, Commonwealth, Erasmus Mundus flagships) are already listed. `grep` first, and
spend the run on calls we don't have: the newest aggregator posts, named university scholarships
country by country, faculty and department awards, government scholarships of smaller countries,
and calls closing in January–March 2027.

**Minimum effort per run:**
- **Daily run:** at least 60 WebSearch queries: at least 30 for scholarships (including the
  coverage check, and at least 20 aimed at fully funded calls) and **at least 8 for each** of
  fellowships, grants, internships and competitions. At least 25 candidate calls checked on the
  funder's own site.
- **Subject run:** at least 70 queries: at least half for scholarships, and **at least 6 across the night
  for each** of fellowships, grants, internships and competitions. At least 20 candidates checked.

Keep a running tally. When a search only finds calls that are already listed, change the angle and
keep going. **Ending a run before these minimums is a failure.** The final report must state the
number of queries and candidates checked, per type.

## What qualifies (all must be true)

1. **Open now** to new applicants: not "opening soon", not closed, not invitation-only.
2. **A deadline**, one of two kinds:
   - **A specific closing date** (YYYY-MM-DD), at least 3 days from today, confirmed on the funder's
     own domain. If sources disagree, use the earliest date and say so in `note`.
   - **No single date, but open now** (deadline varies by course, rounds, or rolling). Examples: Gates
     Cambridge, DAAD In-Region, MEXT university recommendation. Set `deadline: null` and explain the
     timing in `note` (for example "Deadline depends on your course: 3 December 2026 or 7 January
     2027"). The site shows this note in place of a date.
3. **The funder's own link.** `url` is the funder's own page for this call. Never an aggregator,
   a general index or a search link.
4. **Open to international applicants** (see the goal above).
5. **Not already on the site.** Run `grep -ri` on the programme name, its key words (search the
   distinctive words, not the full title: "Earth Prize", "Social Justice", "Global Talent"), **and
   the official URL** across `src/data/*.js`, and check `retiredSlugs` in
   `src/data/fixes-oct21-2026.js`. The same call is often already listed under a slightly
   different name. `node scripts/today-counts.mjs` lists any of today's rows that match an
   existing listing: **before every commit, delete each of today's rows it flags as the same
   call** (update the existing row instead if something changed).
6. **Funded** (fully, or partly at the level in "Strong listings only"), or, for a competition, a
   prize. If applying costs money, put the fee in `note` and add 'Application fee' to `tags`.

**The quality rules always win over the numbers.** Never invent a date or a requirement.

## Checking official pages in the sandbox

Since 3 December 2026 the routine environment has full network access, so **read the funder's own
page with WebFetch** whenever a search summary doesn't give the deadline, amount or eligibility.
Don't skip a call just because a search summary was vague: open the official page and check it.

1. Find the official page with WebSearch, using `allowed_domains` set to the funder's domain (for
   example `["tudelft.nl"]`).
2. Open that page (or its PDF call) with WebFetch and read the deadline, funding and eligibility.
3. If WebFetch fails for a site (some block automated readers), the WebSearch summary from the
   funder's own domain still counts as checking the official page.

Only publish a URL on the funder's own domain.

**Search budget: 200 WebSearch calls per run, then searching stops for good.** The 3 December test
run used all 200 in 28 minutes and spent its last 20 minutes unable to add anything. So:
- Use WebFetch (no limit) to read aggregator list pages directly, for example
  `https://opportunitydesk.org/category/fellowships-and-scholarships/`, the scholars4dev and
  opportunitiesforafricans home pages, and `https://www.scholarshipsads.com/` latest posts. One
  fetched page lists 10–30 calls; that is far cheaper than one search per call.
- Use WebFetch to read the funder's page once you know its address (from the aggregator post or
  an earlier result). Use WebSearch only to find an official page you can't reach any other way.
- Don't spend searches on calls `grep` shows we already have.

## How to add a listing

Append rows to the right array in `src/data/listings-auto.js` (`scholarshipRows`, `fellowshipRows`,
`grantRows`, `internshipRows`, `competitionRows`). Follow the existing rows exactly.

**Fields:** `name`, `org`, `country`, `flag`, `level`, `funding` (scholarships) or `category` (others),
`focus`, `who`, `amount`, `summary`, `deadline`, `opens` (only if known), `note`, `url`, `logoDomain`,
`tags`, `added`, `eligibility`, `documents`, `benefits`, `howToApply`, `about`, `aboutOrg`,
`process`, `selection`, `tips`.

**List fields are arrays.** `eligibility`, `documents`, `benefits`, `howToApply`, `about`, `aboutOrg`,
`process`, `selection` and `tips` must each be an array of strings, even with one item:
`selection: ['One paragraph.']`, never `selection: 'One paragraph.'`. A plain string breaks the
site build and stops every deploy. `node scripts/today-counts.mjs` warns about any such row; fix it
before committing.

**Every listing must describe that specific call, from its official page.** The owner does not
want generic text: without these fields the page falls back to the same template for every
listing. Read the funder's page (WebFetch) and write all of them for every row you add.

- **`funding`:** exactly `'Fully Funded'` or `'Partially Funded'`, spelled and capitalised like
  that. The site's filters and badges match this text exactly, so anything else (for example
  "Partial Funding" or "Fully funded") hides the listing from the funding filters.
  `node scripts/today-counts.mjs` warns about any other value; fix it before committing.

- **`level`:** write the real levels plainly, so the counts work. Examples: "Master’s",
  "Bachelor’s", "Bachelor’s and Master’s", "PhD".
- **`country`:** the host country's plain name (for example "Germany", "United Kingdom").
- **`added`:** the exact UTC time from `date -u +%Y-%m-%dT%H:%M:00Z`, run when you write the row. Never a
  round, guessed or future time (not 05:00 at 04:40): the site's "Last 24 hours" count depends on it.
  `node scripts/today-counts.mjs` prints a WARNING for any row with a future `added` time; rewrite
  those rows with the real time from `date -u` before you commit.
- **`summary`:** one plain sentence.
- **`eligibility`:** 3 to 8 short items from the official call (nationality or region, level and
  degree, age, grades, language, work experience, other conditions).
  - **Always include the English requirement as the call states it**, with every alternative it
    accepts, for example "English: IELTS 6.5, TOEFL 90 or Duolingo 120; exempt if your degree was
    taught in English (MOI letter)". Students search for scholarships without IELTS, and the site's
    "Scholarships without IELTS" page is built from this line. Only write an alternative the
    official call actually names.
- **`documents`:** everything the call asks applicants to submit.
- **`benefits`:** what the award gives, one item each (tuition, monthly amount, flights, insurance,
  housing, prize money), with the amounts the call states.
- **`howToApply`:** 3 to 7 steps specific to this call, in order: where to apply (portal or
  email), any separate scholarship form or box to tick, documents and who sends them (referees,
  testing agencies), fees, interviews, result dates. Never the generic "read the call, check you
  qualify, prepare documents, submit" steps.
- **`about`:** 2 or 3 short paragraphs (40–90 words each) about this call: who runs it and why,
  who it is for, what makes it different (field, region, selection), and the key dates. Plain,
  confident adviser voice; no "we checked" or "the page says".
- **`aboutOrg`:** 1 or 2 paragraphs (40–90 words each) about the organisation that runs this call,
  from its own site (mission, who it serves, what it has funded). Not "read their website".
- **`process`:** 1 or 2 paragraphs on how this call works from application to result: stages,
  who reviews, interviews or tests, when results come, what the award letter or contract requires.
- **`selection`:** 1 paragraph on what this funder says it looks for or scores, from the official
  call (criteria, weights, priorities). If the call states none, leave the field out.
- **`tips`:** 3 to 5 short bullets specific to this call (its essay question, its quirks,
  its common rejection reasons, its fees or portal traps), taken from the official guidance.
  Never "start early / proofread" generic advice.
- The page hides any of these four sections that has no text, so leave a field out rather than
  write filler. Same rule as above: official sources only.
- See the KAIST entry in `src/data/requirements-auto.js` for an example of `about`, `benefits` and
  `howToApply` written from the official pages.
- Write only what the official call states. Never guess. Leave out a fact you can't confirm
  rather than writing a vague placeholder.
- Use ’ or double quotes for apostrophes.
- Do not edit any other data file.

## Check, commit, push

1. Try `npm install` then `npm run build`. If npm can't download packages, re-read your edits for
   JavaScript syntax.
2. Never commit `package-lock.json`. Revert it with `git checkout package-lock.json`.
3. Commit only `src/data/listings-auto.js`, after each type (scholarships first), so nothing is lost
   if the run is cut short. Use the commit message format given in the run file.
4. Run `git pull --rebase origin main`, then push to main. If pushing is refused, push a branch and
   open a pull request.
