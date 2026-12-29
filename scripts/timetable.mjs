// The owner's weekly timetable of fields of study for the two subject searches. The weekday is
// the UTC one; the morning and evening runs of a day share it. `name` is what goes in a listing's
// first tag. `words` recognises searches for that field, and older tags for it.
// Keep the table in routines/subject.md the same as this one.
const f = (name, words) => ({ name, words })
const CIVIL = f('Civil engineering', /civil engineer|structural engineer|geotechnic|construction|building/i)
const ENERGY = f('Electricity and energy', /electric|energy|power system|solar|hydrogen|nuclear/i)
const ENVPROT = f('Environmental protection', /environmental (protection|engineer|tech)|pollution|waste|water (treatment|engineer|management|resource)|climate/i)
const ARCH = f('Architecture and town planning', /architect|town planning|urban/i)
const ENVSCI = f('Environmental sciences', /environmental scien|environment and|ecology|sustainab|climate/i)
const EARTH = f('Earth sciences', /earth scien|geolog|geoscien|geophys|ocean|meteorolog|atmospher/i)
const MED = f('Medicine', /medicine|medical (school|student|research|degree)|clinical|biomedic|surgery/i)
const NURSE = f('Nursing and midwifery', /nurs|midwi/i)
const DIAG = f('Medical diagnostics', /diagnostic|radiolog|radiograph|medical imaging|laboratory (science|medicine)|medical technolog/i)
const PHARM = f('Pharmacy', /pharm|drug (discovery|develop)/i)
const FIN = f('Finance, banking and insurance', /financ|bank|insurance|actuar|fintech/i)
const MGMT = f('Management', /manage|mba\b|business admin|entrepreneur|leadership/i)
const ACC = f('Accounting and tax', /account|\btax|audit/i)
const LAW = f('Law', /\blaw\b|\bllm\b|legal|human rights|justice/i)
const ECON = f('Economics', /econom/i)
const DBNET = f('Databases and networks', /database|network(s|ing| design| admin| engineer| secur)|cyber|telecom|cloud/i)
const SOFT = f('Software development', /software|programming|web develop|app develop|coding|hackathon|computer science/i)
const AI = f('AI and data science', /artificial intelligence|\bai\b|data scien|machine learning|robotic/i)

export const TIMETABLE = {
  Monday: {
    A: { field: 'Engineering, manufacturing and construction', fields: [
      f('Chemical engineering', /chemical (engineer|process)|process engineer|cataly/i), ENVPROT, ENERGY,
      f('Electronics and automation', /electronic|automation|mechatronic|robotic|semiconductor|control engineer/i),
      f('Mechanics and metal', /mechanic|metal|manufactur|welding/i),
      f('Motor vehicles, ships and aircraft', /vehicle|automotive|naval|\bships?\b|shipbuild|marine engineer|aircraft|aerospace|aeronaut|aviation/i),
      f('Food processing', /food/i),
      f('Materials', /material|polymer|glass|ceramic|plastic|wood|paper/i),
      f('Textiles', /textile|cloth|footwear|leather|garment/i),
      f('Mining', /mining|mineral|petroleum|extracti/i), ARCH, CIVIL] },
    B: { field: 'Health and welfare', fields: [
      f('Dentistry', /dent(al|ist)|oral health|orthodon/i), MED, NURSE, DIAG,
      f('Therapy and rehabilitation', /therap|rehabilit|prosthe/i), PHARM,
      f('Traditional medicine', /traditional|complementary|ayurved|herbal|acupunct/i),
      f('Elderly and disability care', /elder|ag(e)?ing|gerontolog|disabilit|geriatric/i),
      f('Child and youth services', /child|youth (work|service|care)|early years/i),
      f('Social work', /social (work|care|service|welfare)|counsel/i)] },
  },
  Tuesday: {
    A: { field: 'Natural sciences, maths and statistics', fields: [
      f('Biology', /biolog|life scien|genetic|microbio|neurosci/i), f('Biochemistry', /biochem|molecular/i), ENVSCI,
      f('Wildlife', /wildlife|conservation|biodivers|natural environment|zoolog|marine/i),
      f('Chemistry', /chemistry|chemical scien/i), EARTH, f('Physics', /physic|astronom|astrophys|quantum/i),
      f('Mathematics', /math/i), f('Statistics', /statistic|biostat/i)] },
    B: { field: 'Business, administration and law', fields: [ACC, FIN, MGMT,
      f('Marketing', /marketing|advertis|brand/i), f('Wholesale and retail', /wholesale|retail|sales|commerce|supply chain/i),
      f('Work skills', /work skills|employab|vocational|workplace|career skills|professional skills/i), LAW] },
  },
  Wednesday: {
    A: { field: 'Agriculture and veterinary', fields: [
      f('Crops and livestock', /crop|livestock|agricultur|agronom|animal (science|production)|farm|soil/i),
      f('Horticulture', /horticult|garden|viticult|plant scien/i), f('Forestry', /forest/i),
      f('Fisheries', /fisher|aquacult|marine/i), f('Veterinary', /veterin|animal health/i)] },
    B: { field: 'ICT', fields: [
      f('Computer use', /computer use|digital (skills|literacy)|computer literacy|\bict\b/i), DBNET, SOFT, AI] },
  },
  Thursday: {
    A: { field: 'Social sciences and journalism', fields: [ECON,
      f('Politics', /politic|government|international relations|public policy|diplom|civic|peace/i),
      f('Psychology', /psycholog|behaviou?ral/i), f('Sociology and culture', /sociolog|cultur|anthropolog|gender|migration/i),
      f('Journalism', /journalis|report(er|ing)|media|storytell/i),
      f('Library and information', /librar|archiv|information (science|studies|management)/i)] },
    B: { field: 'Education', fields: [
      f('Education science', /education (science|research|policy|studies|master|phd|leadership)|(master|phd|doctorate).{0,12} education|pedagog|\bm\.?ed\b|education$/i),
      f('Pre-school teaching', /pre-?school|early childhood|kindergarten|nursery/i),
      f('General teacher training', /teacher (training|education)|primary (teacher|education|school)|teaching (qualification|degree|fellow)|pgce/i),
      f('Subject teacher training', /(math\w*|science|stem|language|english|history|music|physics|secondary|subject|tesol|tefl).{0,25}(teach|education)|tesol|tefl/i)] },
  },
  Friday: {
    A: { field: 'Arts and humanities', fields: [
      f('Media production', /media production|film|audio|animation|photograph|broadcast|video/i),
      f('Design', /design|fashion/i), f('Fine arts', /fine art|visual art|paint|sculpt|artist|art (prize|school|history)/i),
      f('Handicrafts', /craft|ceramic|jewel/i), f('Music and performing arts', /music|perform|theat|dance|opera/i),
      f('Religion', /relig|theolog|divinity|islamic stud/i), f('History and archaeology', /histor|archaeolog|heritage|museum/i),
      f('Philosophy', /philosoph|ethic/i), f('Languages', /language|translat|interpret/i),
      f('Literature and linguistics', /literature|linguist|writing|poetry|creative writ/i)] },
    B: { field: 'Services', fields: [
      f('Hotel and catering', /hotel|hospitality|cater|culinary|restaurant/i), f('Sports', /sport|athlet|olympic|football/i),
      f('Travel and tourism', /travel|touris|leisure/i), f('Sanitation', /sanitation|hygiene|\bwash\b/i),
      f('Occupational health and safety', /occupational|workplace safety|health and safety/i),
      f('Military and defence', /militar|defen[cs]e|war stud|strategic stud/i),
      f('Security', /security|polic(e|ing)|crimin|fire (service|safety)|disaster|emergency/i),
      f('Transport', /transport|logistic|aviation|maritime|shipping|railway/i)] },
  },
  Saturday: {
    A: { field: 'Engineering and environment (second pass)', fields: [CIVIL, ENERGY, ENVPROT, ARCH, ENVSCI, EARTH] },
    B: { field: 'Health (second pass)', fields: [MED, f('Public health', /public health|global health|epidemiolog|health policy/i), NURSE, PHARM, DIAG] },
  },
  Sunday: {
    A: { field: 'Business and economics (second pass)', fields: [ECON, FIN, MGMT, ACC, LAW] },
    B: { field: 'ICT (second pass)', fields: [SOFT, AI, DBNET] },
  },
}

/** The day's entry for a run: { field, fields }. `day` is YYYY-MM-DD (UTC), `run` is A or B. */
export const tonight = (day, run) =>
  TIMETABLE[new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' })][run]

/** Listings added on `day` for each of the given fields, by the listing's first tag. */
export function perField(text, day, fields) {
  const out = Object.fromEntries(fields.map((x) => [x.name, 0]))
  for (const line of text.split('\n')) {
    if (!line.includes(`added: '${day}`)) continue
    const tag = (line.match(/\btags: \[\s*(['"])(.*?)\1/) ?? [])[2] ?? ''
    const hit = fields.find((x) => x.name.toLowerCase() === tag.toLowerCase()) ?? fields.find((x) => x.words.test(tag))
    if (hit) out[hit.name]++
  }
  return out
}
