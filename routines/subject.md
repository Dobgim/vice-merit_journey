# Subject search run (early morning, 02:00 and 03:00 UTC, before the daily run)

Read `routines/listing-rules.md` first and follow it. There are two subject runs a morning, **A** and
**B**. The routine's prompt says which one this is. Find tonight's fields in the rotation below, using
the UTC weekday from `date -u +%A`, and stay on them. A separate daily run covers everything else.

## Weekly rotation of fields of study

Each line below is one field. Search every field listed for tonight.

| Night | Run A | Run B |
|---|---|---|
| Monday | **Engineering, manufacturing and construction:** chemical engineering and processes; environmental protection technology; electricity and energy; electronics and automation; mechanics and metal trades; motor vehicles, ships and aircraft; food processing; materials (glass, paper, plastic and wood); textiles (clothes, footwear and leather); mining and extraction; architecture and town planning; building and civil engineering | **Health and welfare:** dental studies; medicine; nursing and midwifery; medical diagnostic and treatment technology; therapy and rehabilitation; pharmacy; traditional and complementary medicine and therapy; care of the elderly and of disabled adults; child care and youth services; social work and counselling |
| Tuesday | **Natural sciences, mathematics and statistics:** biology; biochemistry; environmental sciences; natural environments and wildlife; chemistry; earth sciences; physics; mathematics; statistics | **Business, administration and law:** accounting and taxation; finance, banking and insurance; management and administration; marketing and advertising; wholesale and retail sales; work skills; law |
| Wednesday | **Agriculture, forestry, fisheries and veterinary:** crop and livestock production; horticulture; forestry; fisheries; veterinary | **Information and Communication Technologies:** computer use; database and network design and administration; software and applications development and analysis; artificial intelligence and data science |
| Thursday | **Social sciences, journalism and information:** economics; political sciences and civics; psychology; sociology and cultural studies; journalism and reporting; library, information and archival studies | **Education:** education science; training for pre-school teachers; teacher training without subject specialisation; teacher training with subject specialisation |
| Friday | **Arts and humanities:** audio-visual techniques and media production; fashion, interior and industrial design; fine arts; handicrafts; music and performing arts; religion and theology; history and archaeology; philosophy and ethics; language acquisition; literature and linguistics | **Services:** hotel, restaurants and catering; sports; travel, tourism and leisure; community sanitation; occupational health and safety; military and defence; protection of persons and property; transport services |
| Saturday | **Engineering and environment (second pass):** building and civil engineering; electricity and energy; environmental protection technology; architecture and town planning; environmental sciences; earth sciences | **Health (second pass):** medicine; public health; nursing and midwifery; pharmacy; medical diagnostic and treatment technology |
| Sunday | **Business and economics (second pass):** economics; finance, banking and insurance; management and administration; accounting and taxation; law | **ICT (second pass):** software and applications development and analysis; artificial intelligence and data science; database and network design and administration |

On a second-pass night, look for calls that the first pass of the week missed.

1. `git pull --rebase origin main`, then **`node scripts/routine-guard.mjs start subject`**. This is
   required: it holds the run open until it has added at least 8 listings and run 70 searches, or
   45 minutes have passed. `node scripts/routine-guard.mjs status` shows what is still missing.
2. Note today's UTC date with `date -u +%Y-%m-%d`.
3. Run `node scripts/today-counts.mjs`.
4. For each field tonight, one at a time:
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
   - Add only **fully funded** scholarships. Name any strong partially funded one in the final report;
     the daily run decides whether it is needed.
   - Respect the country limits in the rules file.
5. Commit and push after each field group of 3 or 4 fields, so nothing is lost.

**Commit message:** `Subject search A|B YYYY-MM-DD (<broad field>): add N open calls`, plus a list of names,
fields, levels and deadlines. Add the field as the first tag of each row, in plain words (never a code).

**Final report**, grouped by field:
- each added call (name, type, level, country, deadline, link);
- what you skipped and why;
- today's totals from `node scripts/today-counts.mjs`;
- the number of queries and candidates checked.
