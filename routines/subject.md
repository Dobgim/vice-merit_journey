# Subject search run (early morning, 02:00 and 03:00 UTC, before the daily run)

Read `routines/listing-rules.md` first and follow it. There are two subject runs a morning, **A** and
**B**, and two in the evening. The routine's prompt says which one this is. Find the day's fields in the
timetable below, using the UTC weekday from `date -u +%A`, and stay on them. A separate daily run
covers everything else.

## Weekly timetable of fields of study

The owner set this timetable. Follow it in detail. (`scripts/timetable.mjs` holds the same table for the
guard; change both together.) Runs A and B start at 02:00 and 03:00 UTC, and again in the evening.

| Day | Run A | Run B |
|---|---|---|
| Monday | **Engineering, manufacturing and construction:** Chemical engineering; Environmental protection; Electricity and energy; Electronics and automation; Mechanics and metal; Motor vehicles, ships and aircraft; Food processing; Materials; Textiles; Mining; Architecture and town planning; Civil engineering | **Health and welfare:** Dentistry; Medicine; Nursing and midwifery; Medical diagnostics; Therapy and rehabilitation; Pharmacy; Traditional medicine; Elderly and disability care; Child and youth services; Social work |
| Tuesday | **Natural sciences, maths and statistics:** Biology; Biochemistry; Environmental sciences; Wildlife; Chemistry; Earth sciences; Physics; Mathematics; Statistics | **Business, administration and law:** Accounting and tax; Finance, banking and insurance; Management; Marketing; Wholesale and retail; Work skills; Law |
| Wednesday | **Agriculture and veterinary:** Crops and livestock; Horticulture; Forestry; Fisheries; Veterinary | **ICT:** Computer use; Databases and networks; Software development; AI and data science |
| Thursday | **Social sciences and journalism:** Economics; Politics; Psychology; Sociology and culture; Journalism; Library and information | **Education:** Education science; Pre-school teaching; General teacher training; Subject teacher training |
| Friday | **Arts and humanities:** Media production; Design; Fine arts; Handicrafts; Music and performing arts; Religion; History and archaeology; Philosophy; Languages; Literature and linguistics | **Services:** Hotel and catering; Sports; Travel and tourism; Sanitation; Occupational health and safety; Military and defence; Security; Transport |
| Saturday | **Engineering and environment (second pass):** Civil engineering; Electricity and energy; Environmental protection; Architecture and town planning; Environmental sciences; Earth sciences | **Health (second pass):** Medicine; Public health; Nursing and midwifery; Pharmacy; Medical diagnostics |
| Sunday | **Business and economics (second pass):** Economics; Finance, banking and insurance; Management; Accounting and tax; Law | **ICT (second pass):** Software development; AI and data science; Databases and networks |

On a second-pass night, look for calls that the first pass of the week missed.

1. `git pull --rebase origin main`, then **`node scripts/routine-guard.mjs start subject A`** (or
   `B`). This is required: it holds the run open until it has added at least 8 listings, searched every field that has no listing yet and run 70 searches, or 45 minutes have
   passed. It prints the day's fields and which have no listing yet. `node scripts/routine-guard.mjs status` shows what is still missing.
2. Note today's UTC date with `date -u +%Y-%m-%d`.
3. Run `node scripts/today-counts.mjs`.
4. **Aim for at least one listing from every detailed field** (each name between semicolons in the
   table). Start with the fields that have none yet today, and make at least 3 searches that name the
   field before moving on without one. After that a field can have as many good listings as you find.
   If a field really has no call that meets the rules, leave it empty and say so in the final report;
   never add a weak call to fill it.
   For each field, one at a time:
   - **Scholarships first:** at least 2 queries for master's and bachelor's scholarships in that
     field (3 on a night with 7 fields or fewer), and make at least a third of all scholarship queries about fully funded ones, for example:
     - "<field> master's scholarship 2027 international students"
     - "<field> undergraduate scholarship 2027"
     - "<sub-field> Erasmus Mundus"
     - "<field> scholarship <country> 2027"
     Search every region (Europe, Asia, Middle East, Americas, Africa, Oceania).
   - **Then the other types:** at least 6 queries each across the night (not per field) for
     fellowships, grants, internships and competitions in tonight's fields (for example "<field> fellowship 2027", "<field> research
     grant 2027", "<field> paid internship 2027 international", "<field> competition 2027
     prize").
   - Use each field's specialisms too. For example, for building and civil engineering also search
     structural, geotechnical, transport, construction and water.
   - Search for **fully funded** scholarships first. Strong partially funded ones are allowed after
     that, up to 5 a day for all runs together (see the rules file).
   - Respect the country limits in the rules file.
   - **When the day's fields are used up:** once every field has had its 3 searches and the run still
     has fewer than 8 new listings, add good calls from any other field too.
5. Commit and push after each field group of 3 or 4 fields, so nothing is lost.

**Commit message:** `Subject search A|B YYYY-MM-DD (<broad field>): add N open calls`, plus a list of names,
fields, levels and deadlines.

**First tag of each row:** the detailed field, spelled exactly as in the table (for example `'Dentistry'`),
never a code. Use it only when the call is really for that field, or its official page names that field
among those it funds. A good call from another field counts towards the 8, but its first tag is its own
real field (or 'Any subject') and its commit message names its real field, not the day's.

**Final report**, grouped by field:
- each added call (name, type, level, country, deadline, link);
- every detailed field of the day, with its number of searches and listings, and why any has none;
- what you skipped and why;
- today's totals from `node scripts/today-counts.mjs`;
- the number of queries and candidates checked.
