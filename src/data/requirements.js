import { autoRequirements } from './requirements-auto.js'
import { details } from './details/index.js'

/**
 * Who can apply and what to prepare, for every listing that was imported with
 * only a summary. Written from each programme's official rules (Oct 2026);
 * exact scores, ages and document formats change between rounds, so the
 * detail page still points applicants to the official call.
 *
 * slug → { eligibility: [], documents: [] }. Applied in useOpportunities to
 * any listing whose own eligibility/documents were not edited in the dashboard.
 */

/* ------------------------------------------------------------ Shared parts */

const PASSPORT = 'Passport (photo page)'
const CV = 'CV or résumé'
const TRANSCRIPTS = 'Academic transcripts and degree certificates (with certified translations if not in English)'
const ENGLISH = 'English test results (IELTS, TOEFL or equivalent) unless exempt'
const REFS2 = 'Two academic reference letters'
const REFS3 = 'Three reference letters'
const MOTIVATION = 'Motivation letter / statement of purpose'
const PROPOSAL = 'Research proposal'

const masters = (extra = [], docs = []) => ({
  eligibility: [
    "A bachelor's degree (or final-year student) with strong grades",
    ...extra,
    'English (or the language of instruction) at the level the programme requires',
  ],
  documents: [TRANSCRIPTS, CV, MOTIVATION, REFS2, ENGLISH, PASSPORT, ...docs],
})

const phd = (extra = [], docs = []) => ({
  eligibility: [
    "A master's degree, or a very good bachelor's degree (usually 2:1/upper-second or equivalent) where the programme allows direct entry",
    ...extra,
    'English language proficiency at the level the university requires',
  ],
  documents: [TRANSCRIPTS, CV, PROPOSAL, REFS2, ENGLISH, PASSPORT, ...docs],
})

const undergrad = (extra = [], docs = []) => ({
  eligibility: ['Completing (or recently completed) secondary school with excellent grades', ...extra],
  documents: ['Secondary-school transcripts and certificates', 'Admission application to the university', 'Personal essay(s)', 'Teacher or counsellor recommendation', PASSPORT, ...docs],
})

const unSecretariatIntern = (focus) => ({
  eligibility: [
    "Enrolled in a master's or higher degree, in the final year of a bachelor's, or graduated within the past year",
    `Studying ${focus} or a closely related subject`,
    'Fluent in English or French (other UN languages are an asset)',
    'Available full-time for at least two months; you pay your own travel and need health insurance',
  ],
  documents: ['Online profile and application on UN Careers (careers.un.org)', 'Cover note explaining your interest in the post', 'Proof of enrolment or degree certificate', 'Academic transcripts', 'Proof of medical insurance (once selected)'],
})

const agencyIntern = (agency, focus, extra = []) => ({
  eligibility: [
    "Enrolled in a university degree (often master's level) or graduated within the past one to two years",
    `Studies or experience in ${focus}`,
    `Fluent in English; French, Spanish or another ${agency} working language is an asset`,
    'Not a close relative of a staff member',
    ...extra,
  ],
  documents: [`Online application on the ${agency} careers site`, CV, 'Cover letter', 'Proof of enrolment or recent degree', 'Academic transcripts', 'Proof of health insurance (once selected)'],
})

const ngoIntern = (org) => ({
  eligibility: ['Current student or recent graduate', `Strong interest in ${org}'s mission and relevant studies`, 'Right to work or volunteer in the country of the post (or eligible for remote roles)', 'Good written and spoken English (local languages often needed for field posts)'],
  documents: [CV, 'Cover letter for the specific vacancy', 'References (usually two)', 'Proof of enrolment or degree where requested'],
})

const techIntern = (extra = []) => ({
  eligibility: ["Enrolled in a bachelor's, master's or PhD programme (usually returning to study after the internship)", 'Studying computer science, engineering, data science or a related field', 'Coding experience in at least one programming language', ...extra],
  documents: ['Online application with your CV/résumé', 'Unofficial transcript (sometimes requested)', 'Links to projects, GitHub or portfolio (recommended)', 'Technical interviews and online coding assessment'],
})

const researchGrant = (extra = [], docs = []) => ({
  eligibility: ['Researchers holding a PhD (or equivalent experience) at an eligible university or research institution', ...extra],
  documents: ['Project proposal with aims, methods and expected impact', 'Detailed budget and justification', 'CVs of the lead researcher and team', 'Letter of support from your institution', ...docs],
})

const ngoGrant = (extra = [], docs = []) => ({
  eligibility: ['Registered non-profit organisation, NGO or community group', ...extra, 'A clear project with measurable results and a realistic budget'],
  documents: ['Registration certificate of the organisation', 'Project proposal or concept note', 'Budget', 'Latest annual report or financial statements', ...docs],
})

const fellow = (eligibility, documents) => ({ eligibility, documents })

/* ------------------------------------------------------------- Listings */

const handwritten = {
  /* Scholarships — first import */
  'daad-scholarships-selected-programmes': masters(['Usually at least two years of professional experience for development-related programmes', 'Degree completed no more than six years ago (for most DAAD postgraduate programmes)'], ['DAAD application form via the DAAD portal', 'Employer letter confirming your work experience']),
  'paie-scholars-programme': phd(['Enrolled in or admitted to a PhD in Africa or Asia', 'Research in public administration, economics or policy (including AI evaluation)']),
  'bank-of-namibia-undergraduate-bursary': undergrad(['Namibian citizen (some awards open to SADC citizens)', 'Admitted to a full-time degree in an eligible field (economics, finance, accounting, IT, statistics, law)'], ['Certified copy of ID', 'Proof of admission']),
  'abcd-future-environmental-leaders-scholarships': phd(['Enrolled PhD student working on environment or climate', 'A host supervisor in Germany for the research stay']),
  'inpex-foundation-scholarship-2027': masters(['Citizen of a country listed in the INPEX call', 'Admitted to (or applying for) a master’s at a Japanese university', 'Under the age limit stated in the call'], ['INPEX application form', 'Health certificate']),
  'aci-foundation-fellowships-and-scholarships': masters(['Full-time student in concrete, civil engineering or construction', 'Recommended by a faculty member']),
  'brand-south-africa-play-your-part-bursary': { eligibility: ['South African citizen aged 18–30', 'Active in community, leadership or social-impact work', 'Able to attend the One Young World Summit in Cape Town (3–6 Nov 2026)'], documents: ['Online application form', 'Short essays about your impact work', 'South African ID'] },
  'commonwealth-master-s-scholarships': {
    eligibility: ['Citizen of, or refugee in, an eligible low- or middle-income Commonwealth country, and permanently resident there', 'A first degree of at least upper second-class (2:1) honours, or a lower second plus a relevant postgraduate qualification', 'Unable to afford to study in the UK without the scholarship', 'Available to start in the UK in September/October 2027'],
    documents: ['Online CSC application (up to three UK course choices)', TRANSCRIPTS, 'Two references, uploaded by the deadline', 'Development impact statement and personal statements in the form', PASSPORT],
  },
  'schlumberger-faculty-for-the-future': phd(['Woman from a developing or emerging economy', 'Admitted to a PhD or postdoc in science, technology, engineering or maths at a top university abroad', 'Plan to return home to teach and strengthen STEM'], ['Admission letter from the host university']),
  'russian-government-scholarship-open-doors-quota': { eligibility: ['International citizen (not a Russian national)', "Previous degree for the level you apply to: school certificate for bachelor's, bachelor's for master's, master's for PhD", 'Ready to take a preparatory Russian-language year if your programme is taught in Russian'], documents: ['Online application on education-in-russia.com (or Open Doors portfolio)', 'Diplomas and transcripts', PASSPORT, 'Motivation letter', 'Medical certificate (once selected)'] },
  'ubc-international-scholars-program-2027': undergrad(['International student (not a Canadian citizen or permanent resident)', 'Finishing secondary school and applying to UBC for the first time', 'Leadership and community involvement; some awards need a nomination from your school and proof of financial need'], ['UBC financial aid application (for need-based awards)']),
  'edinburgh-x-mastercard-foundation-online-learning-scholars': masters(['Citizen of and resident in a Sub-Saharan African country', 'Admitted to an eligible University of Edinburgh online master’s', 'Unable to pay fees without support; commitment to giving back to your community']),
  'hong-kong-phd-fellowship-scheme': phd(['Any nationality; applying for full-time PhD study at a Hong Kong university', 'Outstanding academic record, research ability and communication skills'], ['HKPFS registration on the RGC portal (gives your reference number)', 'Separate PhD application to up to two Hong Kong universities']),
  'cgs-china-link-short-term-research-exchange-sysu': { eligibility: ['Student or faculty member at a CSC partner university', 'Research project that fits a Sun Yat-sen University host', 'Good health and a valid passport'], documents: ['CSC application form', 'Research plan', 'Two recommendation letters', 'Invitation from a SYSU host', PASSPORT] },
  'university-of-toronto-international-scholarships': undergrad(['International student applying to a first undergraduate degree at U of T', 'Outstanding academic record and leadership'], ['School nomination (for the Lester B. Pearson award)']),
  'full-international-master-on-wine-tourism-innovation': masters(["Bachelor's in tourism, business, oenology or a related field"], ['Europass CV']),
  'ma-in-european-public-health-scholarships': masters(["Bachelor's in health, social sciences or a related field", 'Some experience in public health is an advantage']),
  'margaret-mcnamara-educational-grants-usa-canada': { eligibility: ['Woman from an eligible developing country, aged 25 or over', 'Enrolled at an accredited university in the USA or Canada', 'Studying to improve the lives of women and children in a developing country, and planning to return'], documents: ['MMEG online application', TRANSCRIPTS, 'Essays', 'Recommendation letters', 'Proof of enrolment and budget'] },
  'washington-college-of-law-human-rights-essay-award': { eligibility: ['Law graduate (first law degree completed)', 'Essay written in English, Spanish or French on the year’s human-rights topic', 'Original, unpublished work within the word limit'], documents: ['Essay', CV, 'Proof of law degree', 'Entry form'] },
  'gates-cambridge-scholarship': { eligibility: ['Citizen of any country outside the UK', 'Applying for a full-time postgraduate degree at Cambridge (PhD, MPhil, MSc, MASt, LLM, MBA and others)', 'Outstanding intellectual ability, leadership potential and commitment to improving others’ lives'], documents: ['Cambridge graduate application with the Gates Cambridge section ticked', 'Gates Cambridge statement', 'References (three, including a Gates reference)', TRANSCRIPTS, CV, 'Research proposal (for PhD)'] },
  'fulbright-foreign-student-program': masters(['Citizen of a participating country (apply through the Fulbright commission or US embassy in your country)', "Bachelor's degree completed before starting", 'Not holding US citizenship or permanent residence'], ['Fulbright online application', 'GRE/GMAT scores if your commission requires them']),
  'global-korea-scholarship-2027-undergraduate': undergrad(['Not a Korean citizen (parents also not Korean citizens)', 'Under 25 on 1 March 2027', 'High-school graduate by the start date, with a grade average of at least 80% or top 20% of class', 'Apply through the Korean embassy or a partner university'], ['GKS application forms (personal statement, study plan)', 'Health certificate', 'Apostilled diploma and transcripts']),
  'daad-in-country-and-in-region-scholarships': masters(['Citizen of a Sub-Saharan African (or other eligible) country, studying in your country or region', "Bachelor's degree completed (master's for PhD) and admitted to a partner institution"], ['DAAD application form', 'Admission letter from the host institution']),
  'kaad-master-and-phd-scholarships-germany': masters(['From a developing country in Africa, Asia, the Middle East or Latin America', 'Active Catholic (or of another faith for some programmes) with a church or community reference', 'Admitted to a German university or applying through a KAAD partner'], ['Recommendation from your local church or partner', 'Research proposal (PhD)']),
  'humber-scholarships-canada': undergrad(['International student with an offer from Humber Polytechnic', 'Strong academic record'], ['Scholarship application in the Humber portal']),
  'macquarie-university-africa-scholarships': masters(['Citizen of an African country', 'Offer for an undergraduate or postgraduate coursework degree at Macquarie', 'Meets the academic merit requirement in the call']),
  'eni-oxford-mba-scholarships': { eligibility: ['Citizen of an eligible African country', 'Admitted to the Oxford MBA', 'Intends to return to Africa to work after the MBA'], documents: ['Oxford MBA application (GMAT/GRE or Executive Assessment, essays, two references)', CV, TRANSCRIPTS] },
  'master-scholarships-in-africa-kenya-ethiopia-ghana-zimbabwe': masters(['Citizen of an African country', 'Admitted to an eligible master’s at a university in Kenya, Ethiopia, Ghana or Zimbabwe']),
  'master-scholarships-in-agricultural-food-and-environmental-policy-analysis': masters(["Bachelor's in agriculture, economics, environmental science or a related field", 'African citizen planning a career in policy analysis']),
  'llm-scholarships-in-the-usa-for-african-women': masters(['African woman with a law degree and qualified to practise in your country', 'Several years of experience in women’s rights or human rights work', 'Commitment to return home after the LLM']),
  'columbia-university-scholarships-for-displaced-students': undergrad(['Refugee, asylum seeker, or displaced person with temporary or no status', 'Admitted to an undergraduate or graduate programme at Columbia', 'Unable to pay without support'], ['Proof of displaced status', 'Columbia admission application']),
  'us-community-college-scholarships': undergrad(['International student admitted to a US community college', 'English proficiency for the college'], ['Financial documents for the I-20']),
  'catholic-scholarships-in-kenya': undergrad(['Kenyan citizen in financial need', 'Admitted to an eligible Kenyan university or college'], ['Recommendation from a parish priest', 'Proof of financial need']),
  'church-development-service-scholarships': masters(['From a developing country, with at least two years of work experience in development', 'Recommended by a church or partner organisation of Brot für die Welt', 'Plan to return and work in development'], ['Recommendation from your church or partner organisation']),
  'scholarships-for-developing-countries-in-italy': masters(["Citizen of a country listed in the call, with a bachelor's degree", 'Admitted to (or applying for) an eligible English-taught master’s in Italy', 'English at B2 level or higher'], ['Application on the “Study in Italy” portal']),
  'ruforum-graduate-teaching-assistantships': masters(['African graduate in agriculture or a related field', 'Admitted to a master’s or PhD at a RUFORUM member university', 'Willing to teach as a graduate assistant']),

  /* Scholarships — Global Opportunities list */
  'commonwealth-phd-scholarships-2027-28': {
    eligibility: ['Citizen of, or refugee in, an eligible least-developed or fragile Commonwealth country, and permanently resident there', "A first degree of at least upper second-class (2:1) honours, and usually a relevant master's", 'A PhD proposal and contact with a potential UK supervisor', 'Unable to afford UK study without the scholarship'],
    documents: ['Online CSC application', PROPOSAL, TRANSCRIPTS, 'Two references, uploaded by the deadline', PASSPORT],
  },
  'commonwealth-shared-scholarships-2027': {
    eligibility: ['Citizen of, or refugee in, an eligible low- or middle-income Commonwealth country, and permanently resident there', 'A first degree of at least upper second-class (2:1) honours', 'Applying to one of the specific master’s courses offered by participating UK universities', 'Unable to afford UK study; not previously studied for a year or more in a high-income country'],
    documents: ['Application to the UK university (which nominates candidates to the CSC)', 'CSC online application', TRANSCRIPTS, 'Two references', PASSPORT],
  },
  'university-of-manchester-global-futures-scholarships': masters(['International (overseas fee-paying) student', 'Offer for an eligible taught master’s starting in 2027']),
  'university-of-manchester-equity-merit-scholarships': masters(['Citizen of and resident in an eligible developing country', 'Offer for an eligible one-year master’s at Manchester', 'Unable to fund your studies and committed to returning home'], ['Scholarship application with financial-need statement']),
  'imperial-college-president-s-phd-scholarships': phd(['First-class honours degree or equivalent (or an outstanding master’s)', 'Applying for a PhD at Imperial with a supervisor willing to nominate you'], ['Supervisor nomination (arranged with your prospective supervisor)']),
  'wales-graduate-school-for-the-social-sciences-esrc-studentships': phd(['UK or international applicant (international places are limited)', 'Social-science research topic matching a WGSSS pathway']),
  'white-rose-dtp-studentships': phd(['UK or international applicant (international places are limited)', 'Research topic in the social sciences, arts or humanities at Leeds, Sheffield or York']),
  'loughborough-university-sanctuary-phd-scholarships': phd(['Refugee, asylum seeker or person with humanitarian protection, or a scholar at risk', 'Admitted (or applying) to a PhD at Loughborough'], ['Evidence of your status']),
  'university-of-huddersfield-computer-science-phd-scholarships': phd(['Degree in computer science, engineering or a related field', 'Research interest that fits a Huddersfield computing group']),
  'mastercard-foundation-scholars-program-at-cambridge': masters(['Citizen of a Sub-Saharan African country', 'Academically talented with financial need', 'Leadership and a commitment to giving back to Africa', 'Applying to an eligible Cambridge master’s'], ['Mastercard Foundation section of the Cambridge application', 'Statement on leadership and community impact']),
  'university-of-edinburgh-mastercard-foundation-scholars-program': masters(['Citizen of a Sub-Saharan African country', 'Academically talented with financial need', 'Leadership and a commitment to giving back to Africa', 'Offer for an eligible Edinburgh master’s'], ['Scholarship application and essays']),
  'university-of-lausanne-master-s-grants': masters(["Bachelor's degree from a foreign university", 'Admitted to a UNIL master’s'], ['UNIL grant application', 'Proof of admission']),
  'eth-zurich-excellence-scholarship-opportunity-programme': masters(["Outstanding bachelor's results — usually in the top 10% of your class", 'Applying to an ETH master’s at the same time'], ['ESOP application (submitted with the master’s application)', 'Description of a project or thesis']),
  'epfl-excellence-fellowships': masters(['Excellent academic record (top of your class)', 'Applying to an EPFL master’s — the fellowship is requested in the same application']),
  'fmi-international-phd-program': phd(["Master's degree (or completing one) in biology, chemistry, physics, computer science or related field", 'Research interest in biomedical science at FMI']),
  'friedrich-naumann-foundation-scholarships': masters(['International student admitted to or enrolled at a German university', 'Excellent grades and active commitment to liberal values (freedom, democracy, rule of law)', 'Usually German language skills, depending on your programme'], ['Online application with essays on your social and political engagement']),
  'university-of-bremen-daad-marine-biology-scholarship': masters(['Citizen of a developing country', "Bachelor's in biology, marine or environmental science", 'Usually two years of related work experience'], ['DAAD application form']),
  'imprs-is-phd-positions': phd(["Master's (or excellent bachelor's) in computer science, machine learning, robotics or a related field", 'Strong maths and programming skills']),
  'university-of-erfurt-doctoral-scholarships': phd(["Master's in the humanities or social sciences", 'Research project that fits an Erfurt graduate school']),
  'heinrich-boll-foundation-scholarships': masters(['International student enrolled at (or admitted to) a German university', 'Excellent academic record', 'Social or political engagement in line with the foundation’s values (ecology, democracy, human rights)'], ['Online application with essays', 'Proof of German or English level required by the foundation']),
  'aithyra-international-phd-programme': phd(["Master's in AI, computer science, biology or a related field", 'Interest in AI for life sciences and health']),
  'yenching-academy-scholarship-peking-university': { eligibility: ["Bachelor's degree completed before September 2027 (any field)", 'Strong academic record and interest in China', 'English proficiency (test score if English is not your first language)'], documents: ['Online application with essays', REFS3, TRANSCRIPTS, CV, 'English test score (if required)', 'Interview (if shortlisted)'] },
  'university-of-macau-doctoral-scholarships': phd(['Admitted to a full-time PhD at the University of Macau']),
  'university-of-macau-master-s-scholarships': masters(['Admitted to a master’s at the University of Macau']),
  'sultan-qaboos-university-scholarship': masters(['Admitted to a postgraduate programme at Sultan Qaboos University']),
  'ntu-singapore-research-scholarship': phd(["Bachelor's with honours (or master's) with strong results", 'Applying to a full-time NTU research degree'], ['GRE/GMAT if your school requires it']),
  'taiwanicdf-higher-education-scholarship': undergrad(['Citizen of a TaiwanICDF partner country', 'Admitted to an eligible English-taught programme at a Taiwanese university', 'Good health; not already holding a Taiwanese scholarship'], ['TaiwanICDF online application', 'Recommendation letters', 'English certificate', 'Health certificate']),
  'getfund-local-scholarships-2026-27': { eligibility: ['Ghanaian citizen', 'Admitted to an accredited tertiary institution in Ghana (diploma to PhD)', 'Financial need'], documents: ['GETFund online application', 'Ghana Card', 'Admission letter', 'Results slip or transcripts'] },
  'unisa-ma-and-phd-in-public-policy-international-affairs': phd(['African citizen with a relevant honours or master’s degree', 'Research interest in public policy or international affairs']),
  'kaust-scholarship': masters(["Bachelor's (for MS) or master's/bachelor's (for PhD) in science or engineering", 'Strong GPA and research potential', 'English test score (TOEFL/IELTS)'], ['Statement of purpose', 'Three letters of recommendation']),
  'doha-institute-for-graduate-studies-scholarship': masters(['Strong academic record in a relevant field', 'Most programmes are taught in Arabic — check the language of your programme']),
  'mbzuai-scholarship': masters(["Bachelor's (for MSc) or master's (for PhD) in computer science, engineering, maths or similar", 'A strong GPA (around 3.2/4 or equivalent)', 'English test score (TOEFL/IELTS)'], ['Statement of purpose', 'Research proposal (PhD)']),
  'umea-university-doctoral-positions': phd(["Master's degree, or at least four years of higher education including one year at advanced (master's) level"], ['Cover letter for the advertised position']),
  'copenhagen-business-school-phd-in-auditing': phd(["Master's degree in accounting, auditing, finance or business"], ['Cover letter for the advertised position']),
  'university-college-cork-ai-phd-studentships': phd(['Honours degree (2:1 or higher) or master’s in computer science, maths or engineering']),
  'university-of-galway-robotics-ai-phd': phd(['Honours degree (2:1 or higher) or master’s in engineering, computer science or a related field']),
  'erasmus-mundus-master-in-public-policy-mundus-mapp': masters(["Bachelor's in social sciences, economics, politics or a related field", 'English at C1 level'], ['Europass CV', 'Proof of residence (for the scholarship category)']),
  'pierre-elliott-trudeau-foundation-doctoral-scholarship': phd(['Enrolled (or admitted) full-time in a doctoral programme at a Canadian university', 'Research in the social sciences or humanities linked to the foundation’s themes', 'Nominated by your university (each university can nominate a limited number)'], ['University nomination']),
  'university-of-guelph-vaccarino-president-s-scholarship': undergrad(['International student entering first year at Guelph', 'High academic average and strong leadership and community involvement'], ['President’s Scholarship application with essay and references']),
  'jefferson-scholarship-university-of-virginia': undergrad(['Final-year secondary-school student nominated by a participating school', 'Exceptional leadership, scholarship and citizenship', 'Applying to the University of Virginia'], ['School nomination', 'Interviews (if selected)']),
  'university-of-cincinnati-cincinnatus-scholarship': undergrad(['Incoming first-year student applying to UC by the priority date', 'Strong academic record (award level depends on it)'], []),
  'mastercard-foundation-scholars-program-at-asu': masters(['Citizen of a Sub-Saharan African country', 'Academically talented with financial need', 'Leadership and a commitment to giving back to Africa', 'Admitted to an eligible ASU master’s'], ['Scholarship application and essays']),
  'elks-most-valuable-student-scholarship': undergrad(['US citizen in the final year of high school', 'Plans to study full-time at a US college or university'], ['Online application with essays', 'Financial information']),
  'chick-fil-a-community-scholars': undergrad(['Student in the United States', 'Strong record of leadership, community service and academics'], []),
  'college-board-bigfuture-scholarships': { eligibility: ['US high-school student (class of 2027 or 2028) with a free BigFuture account', 'Completing college-planning steps (building a college list, exploring scholarships, etc.)'], documents: ['No essay, no minimum GPA — just complete the steps on BigFuture'] },
  'brazil-pec-pg-sandwich-phd-scholarship': phd(['Citizen of a country with a cultural or educational agreement with Brazil (not a Brazilian national or resident)', 'Enrolled in a PhD in your home country', 'A Brazilian host supervisor for the sandwich period'], ['Acceptance letter from the Brazilian supervisor', 'Work plan for the stay in Brazil', 'Proof of PhD enrolment']),
  'university-of-melbourne-graduate-research-scholarships': phd(['Applying for a master’s by research or PhD at Melbourne — you are considered automatically', 'Research experience (honours or master’s thesis)']),
  'adelaide-university-research-scholarships': phd(['Applying for a higher-degree-by-research at Adelaide University', 'A supervisor who agrees to support your application']),
  'university-of-tasmania-priority-phd-scholarships': phd(['Applying for a PhD in a UTAS priority research area', 'A supervisor who agrees to support your application']),
  'manaaki-new-zealand-scholarships': masters(['Citizen of and living in an eligible country', 'At least 18; usually two years of work experience for postgraduate awards', 'Meets the university’s entry requirements', 'Commits to return home for at least two years after study'], ['Online application on the Manaaki portal', 'National ID']),
  'iaea-marie-sk-odowska-curie-fellowship-programme': masters(['Woman from an IAEA member state', "Enrolled in or admitted to a nuclear-related master's at an accredited university", 'Excellent academic record'], ['Proof of enrolment or admission']),
  'unesco-china-great-wall-fellowship': { eligibility: ['Postgraduate or visiting scholar from a developing country', 'A research project in a field Chinese universities can host', 'Good health'], documents: ['Chinese Government Scholarship application form', 'Study or research plan', 'Two recommendation letters', 'Highest diploma and transcripts', 'Foreigner physical examination form', PASSPORT] },
  'islamic-development-bank-merit-scholarship': phd(['Citizen of an IsDB member country (or member of a Muslim community in a non-member country)', 'Admitted to an eligible postgraduate programme', 'Age limits as set in the call'], ['IsDB online application', 'Admission letter']),
  'aga-khan-foundation-international-scholarship-programme': masters(['From a country where the programme operates (e.g. Pakistan, India, Bangladesh, Afghanistan, Tajikistan, Kenya, Tanzania, Uganda, Mozambique, Madagascar, Egypt, Syria)', 'Strong academic record and genuine financial need', 'Admitted to (or applying for) a reputable postgraduate programme'], ['AKF application form (from the AKF office in your country)', 'Financial information']),

  /* Grants */
  'disability-empowerment-fund-eastern-cape': ngoGrant(['Disability-focused organisation or project in the Eastern Cape, South Africa']),
  'lisa-jardine-grant-scheme': researchGrant(['Early-career researcher (PhD or within a few years of it) working on the history of science, technology or medicine', 'Research using archives or collections such as the Royal Society’s']),
  'brain-awareness-week-grants': ngoGrant(['Organisation planning a Brain Awareness Week outreach event'], ['Event plan']),
  'agnes-intra-africa-mobility-grants': researchGrant(['Junior researcher (PhD student or early-career) at an African institution', 'Planning a research stay at another African institution'], ['Invitation from the host institution']),
  'aasm-foundation-strategic-research-grant-program': researchGrant(['Sleep-medicine researcher (US-based investigators for most schemes)'], ['Letter of intent']),
  'ifra-nigeria-research-grants': researchGrant(['Master’s, PhD student or early-career researcher working on Nigeria or West Africa', 'Social sciences or humanities project']),
  'whitley-award': ngoGrant(['Conservation leader from the Global South running a grassroots project', 'Several years of results on the ground and community support'], ['Application form and project budget', 'References']),
  'hinrich-foundation-trade-research-grants': researchGrant(['Researcher working on international trade and its benefits']),
  'energy-efficient-and-climate-friendly-cooling-solutions-in-ghana': { eligibility: ['Company, start-up or organisation working in Ghana', 'Cooling solution that cuts energy use and climate impact'], documents: ['Proposal', 'Business registration', 'Budget'] },
  'neurology-international-travel-award': { eligibility: ['Neurology trainee or professional from an eligible country', 'Accepted abstract or registration for the meeting'], documents: ['Application form', CV, 'Abstract (if presenting)', 'Letter from your supervisor'] },
  'eeem-foundation-community-impact-grant-program': ngoGrant(['Community organisation working on education, health, equality, entrepreneurship or infrastructure']),
  'uneca-continental-call-for-african-ai-innovations': { eligibility: ['African innovator, start-up or organisation', 'Working AI solution that addresses an African development challenge'], documents: ['Online submission describing the solution', 'Demo or pitch deck', 'Team information'] },
  'make-thesis-grants': { eligibility: ['Student working on a graduation film or thesis in animation'], documents: ['Project description', 'Storyboard or visual samples', 'Budget', 'Letter from your school'] },
  'optimizing-enzyme-innovation-for-industrial-plant-based-processing': { eligibility: ['Researchers, universities or companies with enzyme or biotech expertise'], documents: ['Technical proposal', 'Team CVs', 'Budget and timeline'] },
  'yrv-global-teachers-grants': { eligibility: ['Practising teacher', 'Classroom or school project that improves learning'], documents: ['Application form', 'Project plan', 'Letter from your school'] },
  'research-seed-money-grants-open-call': researchGrant(['Early-stage research idea that fits the call']),
  'un-youth-townhall-funding': { eligibility: ['Young person aged 18–35', 'Selected or applying to attend the UN Youth Townhall'], documents: ['Application form', 'Motivation statement'] },
  'ai-and-the-workforce-faculty-research-grants': researchGrant(['University faculty member researching AI and work']),
  'us-embassy-self-help-funding-in-kenya': ngoGrant(['Kenyan community group with a small, self-help development project', 'Community contributes labour or materials'], ['Quotations for items to buy']),
  'maypole-fund-small-grants': { eligibility: ['Woman working for peace, against militarism or for women’s rights'], documents: ['Short application describing what the grant will pay for'] },
  'trisong-grants': { eligibility: ['Individuals or organisations working on Buddhist studies, translation or education'], documents: ['Application form', 'Project description', 'Budget', 'References'] },
  'disability-rights-fund': ngoGrant(['Organisation led by persons with disabilities in an eligible country', 'Project advancing rights under the UN CRPD']),
  'international-foundation-for-science-individual-research-grants': researchGrant(['Early-career scientist from an eligible developing country, working at a local research institution', "At least a master's degree (PhD holders under the age limit set in the call)"]),
  'grants-in-aid-of-research-giar': { eligibility: ['Undergraduate or graduate student in science or engineering (any country)', 'Faculty adviser supports the project'], documents: ['Online application', 'Research proposal', 'Budget', 'Letter from your adviser'] },
  'bes-student-training-and-travel-grants': { eligibility: ['Student member of the British Ecological Society (membership is cheap or free in many countries)', 'Training or conference travel in ecology'], documents: ['Application form', 'Budget', 'Supervisor statement'] },
  'spencer-foundation-conference-grants': researchGrant(['Researchers planning a conference or meeting on education research'], ['Conference agenda and participant list']),
  'wwf-professional-development-grants': { eligibility: ['Citizen of an eligible country working in conservation', 'At least two years of conservation work experience', 'A short course, conference or training that builds your skills'], documents: ['Online application', 'Proof of admission or registration', 'Budget', 'Two references'] },
  'mohamed-bin-zayed-species-conservation-fund': { eligibility: ['Individual conservationist or organisation working anywhere in the world', 'Project focused on one or more threatened species (IUCN Red List status helps)', 'Small, well-defined budget'], documents: ['Online application', 'Species and threat details', 'Project plan and budget', 'Photos of the species (recommended)'] },
  'john-templeton-foundation-grants': researchGrant(['Research in the foundation’s funding areas (science, philosophy, religion, character)'], ['Online funding inquiry (first stage)']),
  'africa-young-entrepreneur-support': { eligibility: ['Young African entrepreneur with a start-up'], documents: ['Business plan', 'Pitch deck', 'ID'] },
  'grofin': { eligibility: ['Small or growing business in Africa or the Middle East', 'Trading business with growth potential'], documents: ['Business plan', 'Financial records', 'Business registration'] },
  'african-women-development-fund': ngoGrant(['Women-led organisation in Africa working on women’s rights']),
  'fonds-suez': ngoGrant(['Project improving access to water, sanitation or waste services in developing countries']),
  'funds-for-women-journalists-iwmf-relief-fund-rainforest-journalism-fund': { eligibility: ['Journalist (women journalists for IWMF funds)', 'A reporting project or urgent need covered by the fund'], documents: ['Application form', 'Story pitch (for reporting grants)', 'Budget', 'Work samples'] },
  'national-endowment-for-democracy': ngoGrant(['Non-governmental organisation working on democracy, human rights or civil society outside the US']),
  'coca-cola-foundation-grants': ngoGrant(['Non-profit working on water, women’s empowerment, education or community well-being']),
  'draper-richards-kaplan-foundation': { eligibility: ['Early-stage social enterprise (non-profit or for-profit) with a proven model', 'Full-time founder ready to scale'], documents: ['Short online inquiry', 'Business plan or strategy', 'Financial information'] },
  'abilis-foundation': ngoGrant(['Organisation run by persons with disabilities in an eligible country']),
  'civicus-solidarity-fund': ngoGrant(['Civil society group or activist network working for civic freedoms']),
  'africa-digital-rights-fund': ngoGrant(['African organisation working on digital rights']),
  'roddenberry-foundation-catalyst-fund': { eligibility: ['Individual or organisation with an early-stage idea for social change'], documents: ['Online application', 'Project description', 'Budget'] },
  'karibu-foundation-grants': ngoGrant(['Organisation in the Global South working on the foundation’s themes']),
  'wallace-global-fund': ngoGrant(['Organisation working on environment, human rights or corporate accountability'], ['Letter of inquiry']),
  'german-embassy-funding-for-ngos': ngoGrant(['Local NGO in the embassy’s country with a small, one-off project', 'Project can be completed within the budget year']),
  'wphf-short-term-women-grants': ngoGrant(['Women-led or women’s rights organisation in a crisis or conflict country']),
  'urgent-action-fund-and-emhrf-urgent-grants': { eligibility: ['Women or human-rights defender facing an urgent risk or opportunity'], documents: ['Short urgent-grant request', 'Budget'] },
  'sophie-danforth-fund-wild-planet-trust-and-minor-foundation': { eligibility: ['Individual conservationist or organisation (each fund sets its own focus)', 'Field conservation project with clear outcomes'], documents: ['Application form', 'Project proposal', 'Budget', 'References'] },
  'warc-travel-grants-art-moves-africa-and-africa-india-mobility-fund': { eligibility: ['African researcher or artist travelling for research, residencies or exchanges'], documents: ['Application form', 'Invitation from the host', 'Budget', CV] },
  'searca-travel-grants': { eligibility: ['Researcher or graduate student in Southeast Asia working on agriculture'], documents: ['Application form', 'Paper or abstract accepted at a conference', 'Budget'] },
  'khoj-support-grants': { eligibility: ['Early-career artist based in India'], documents: ['Portfolio', 'Project proposal', 'Budget'] },
  'noel-buxton-trust-africa-grants': ngoGrant(['Small organisation working in eligible African countries (registered with turnover limits)']),
  'toshiba-international-foundation-grants': ngoGrant(['Non-profit organisation running a programme about Japan (culture, research or education)'], ['Event programme or project plan']),
  'amazon-research-awards-multilingual-contextual-ai': researchGrant(['Faculty at a university or research non-profit (Global South researchers encouraged)', 'Project in multilingual or contextual AI']),
  'conservation-food-health-foundation-grants': ngoGrant(['Organisation based in a developing country in Africa, Asia, Latin America, the Caribbean or the Middle East', 'Project in conservation, food and agriculture, or health'], ['Concept application (first stage)']),
  'global-eba-fund-medium-size-grants': ngoGrant(['NGO, government body or research institution', 'Ecosystem-based adaptation project with community benefits']),
  'humanity-ai-open-call': ngoGrant(['US-based non-profit or community organisation', 'Project on AI and education, work, the humanities, arts or culture']),
  'icgeb-research-grants': researchGrant(['Scientist in an ICGEB member state', 'Project in biotechnology, health, agriculture or bioenergy']),
  'twas-research-grants': researchGrant(['Scientist with a PhD from a developing country (least developed countries prioritised)', 'Working at a university or research institution in a developing country']),
  'gates-foundation-grand-challenges': researchGrant(['Researchers, NGOs or companies anywhere (each challenge sets its own rules)'], ['Short proposal (most challenges start with a two-page idea)']),
  'wellcome-research-funding': researchGrant(['Researchers at eligible organisations in the UK, Ireland or low- and middle-income countries (by scheme)']),
  'nih-r01-research-grants': researchGrant(['Researchers at eligible institutions — some calls accept foreign institutions'], ['Registration in eRA Commons and Grants.gov']),
  'nsf-research-grants': researchGrant(['Researchers at US universities or organisations (international partners can collaborate)']),
  'ukri-research-grants': researchGrant(['Researchers at eligible UK organisations; international co-investigators can join many calls']),
  'australian-research-council-grants': researchGrant(['Researchers at eligible Australian universities (international partners can join some schemes)']),
  'canada-tri-agency-research-grants-sshrc-nserc-cihr': researchGrant(['Researchers at eligible Canadian institutions (international collaborators can join)']),
  'idrc-research-funding': researchGrant(['Researchers and organisations in the Global South (by call)']),
  'eu-development-horizon-europe-grants': researchGrant(['Organisations in eligible countries, usually in a consortium (African partners can join many calls)'], ['Registration on the EU Funding & Tenders portal']),
  'uk-international-development-funding': ngoGrant(['NGOs and research organisations eligible for each call']),
  'ford-foundation-grants': ngoGrant(['Organisation working on inequality in the foundation’s programme areas'], ['Grant inquiry (first stage)']),
  'open-society-foundations-grants': ngoGrant(['Organisations or individuals working on justice, rights or education (by open call)']),
  'rotary-foundation-global-grants': ngoGrant(['Project sponsored by a local Rotary club and an international partner club', 'Fits one of Rotary’s areas of focus'], ['Community needs assessment']),
  'un-trust-fund-to-end-violence-against-women': ngoGrant(['Civil society or women’s rights organisation working to end violence against women and girls']),
  'un-democracy-fund-grants': ngoGrant(['Civil society organisation strengthening democracy']),
  'cartier-women-s-initiative': { eligibility: ['Woman founder (or co-founder) of a for-profit business with strong social or environmental impact', 'Business already operating, at the stage the call describes', 'Full-time on the business'], documents: ['Online application', 'Business description and financials', 'Pitch video'] },
  'explorers-club-student-grants': { eligibility: ['Student, postdoc or early-career researcher planning fieldwork or exploration'], documents: ['Online application', 'Project proposal', 'Budget', 'Letter of recommendation'] },
  'elsevier-foundation-grants': ngoGrant(['Organisation working on inclusive research or health in the foundation’s programmes']),
  'l-oreal-unesco-for-women-in-science': researchGrant(['Woman scientist (PhD student or postdoc for national/regional fellowships)', 'Eligible country for the national or regional programme']),
  'unesco-international-fund-for-cultural-diversity': ngoGrant(['Public body or NGO from a developing country party to the 2005 Convention', 'Project strengthening the creative sectors'], ['Application submitted through your national commission']),
  'gsma-innovation-fund': { eligibility: ['Start-up or organisation in a low- or middle-income country', 'Digital solution that fits the open challenge'], documents: ['Online application', 'Business plan', 'Financial information'] },
  'global-innovation-fund': { eligibility: ['Social enterprise, NGO, researcher or government agency', 'Innovation with evidence of impact for people living on low incomes'], documents: ['Online application', 'Evidence of impact', 'Budget'] },

  /* Internships */
  'imf-paid-internships': agencyIntern('IMF', 'economics or finance', ['Enrolled in a PhD or master’s in economics or a related field']),
  'un-world-food-programme-internships': agencyIntern('WFP', 'food security, logistics, nutrition or related fields'),
  'opec-fund-for-international-development-internship': agencyIntern('OPEC Fund', 'development finance, economics or law', ['Citizen of an OPEC Fund partner or member country (see the call)']),
  'paid-voluntary-service-in-germany': { eligibility: ['Any age after finishing compulsory schooling', 'A placement offer from a recognised host organisation in Germany', 'Basic German is usually needed'], documents: ['Application to the host organisation', CV, 'Motivation letter', 'Visa documents (for non-EU applicants)'] },
  'teach-for-india-youth-fellowships': { eligibility: ['Graduate (or final-year student) committed to two years of full-time teaching in India', 'Strong leadership potential'], documents: ['Online application', 'Essays', 'Interview and assessment centre'] },
  'oist-research-internship': { eligibility: ["Undergraduate or master's student in science or technology", 'Interest in a research unit at OIST', 'No IELTS or TOEFL needed'], documents: ['Online application', CV, 'Statement of research interest', 'Academic transcripts', 'One or two reference letters'] },
  'who-internship-ethics-team-foresight-leadership-ethics': agencyIntern('WHO', 'bioethics, public health, law or philosophy', ['Aged 20 or over', 'Enrolled in a degree, or graduated within the last 6 months']),
  'who-internship-programme': agencyIntern('WHO', 'public health, medicine or a related field', ['Aged 20 or over', 'Enrolled in a degree, or graduated within the last 6 months']),
  'undp-washington-representation-office-internship': agencyIntern('UNDP', 'development, economics, communications or policy'),
  'unhcr-internship-programme': agencyIntern('UNHCR', 'protection, humanitarian policy, communications or law'),
  'unesco-internship-programme': agencyIntern('UNESCO', 'education, science, culture or communications'),
  'unfpa-internship-programme': agencyIntern('UNFPA', 'reproductive health, population or gender'),
  'un-women-internship-programme': agencyIntern('UN Women', 'gender equality, policy or communications'),
  'fao-internship-programme': agencyIntern('FAO', 'agriculture, food security, forestry or fisheries', ['Aged 21–30 for most FAO internships']),
  'ifad-internship-programme': agencyIntern('IFAD', 'rural development, agriculture or finance', ['Citizen of an IFAD member state']),
  'ilo-internship-programme': agencyIntern('ILO', 'labour, employment, economics or law'),
  'unido-internship-programme': agencyIntern('UNIDO', 'industrial development, engineering or business'),
  'unep-internship-programme': unSecretariatIntern('environment, climate or sustainability'),
  'un-habitat-internship-programme': unSecretariatIntern('urban development, architecture or planning'),
  'unodc-internship-programme': unSecretariatIntern('law, criminology or international relations'),
  'unctad-internship-programme': unSecretariatIntern('economics, trade or development'),
  'un-human-rights-ohchr-internship': unSecretariatIntern('human rights, law or international relations'),
  'unops-internship': agencyIntern('UNOPS', 'project management, infrastructure or procurement'),
  'un-escap-internship': unSecretariatIntern('economics, development or policy'),
  'un-eca-internship': unSecretariatIntern('economics, development or policy'),
  'iaea-internship-programme': agencyIntern('IAEA', 'nuclear science, engineering or a related field', ['Citizen of an IAEA member state']),
  'icao-internship-programme': agencyIntern('ICAO', 'aviation, engineering, law or a related field'),
  'imo-internship-programme': agencyIntern('IMO', 'maritime affairs, law or environment'),
  'itu-internship-programme': agencyIntern('ITU', 'telecommunications, ICT or engineering', ['Citizen of an ITU member state']),
  'wipo-internship-programme': agencyIntern('WIPO', 'intellectual property, law or science'),
  'wmo-internship-programme': agencyIntern('WMO', 'meteorology, climate or science'),
  'world-bank-group-internship-program': agencyIntern('World Bank', 'economics, finance, health, education or a related field', ["Enrolled full-time in a master's or PhD (and returning to study after the internship)", 'Fluent English; a second language is an asset']),
  'asian-development-bank-internship-program': agencyIntern('ADB', 'economics, infrastructure, climate or a related field', ["Enrolled in a master's or PhD", 'Citizen of an ADB member country']),
  'african-development-bank-internship': agencyIntern('AfDB', 'finance, economics, engineering or a related field', ['Citizen of an AfDB member country', 'Under 30 and enrolled in (or recently finished) a master’s']),
  'inter-american-development-bank-internship': agencyIntern('IDB', 'economics, finance, engineering or a related field', ['Citizen of an IDB member country', "Enrolled in a master's or PhD", 'Fluent English or Spanish']),
  'google-step-software-engineering-internships': techIntern(['STEP is for first- and second-year undergraduates; SWE internships for later years']),
  'microsoft-software-engineering-internships': techIntern(),
  'meta-software-engineering-product-internships': techIntern(),
  'amazon-internships': techIntern(['Non-technical roles (operations, finance, business) also open to business students']),
  'council-of-europe-traineeship': { eligibility: ['Citizen of a Council of Europe member state', 'University degree (at least three years of study)', 'Very good English or French; working knowledge of the other is an asset'], documents: ['Online application', CV, 'Motivation letter', 'Degree certificate'] },
  'african-union-internship': { eligibility: ['Citizen of an African Union member state (age limits in the call)', "Enrolled in or recently completed a bachelor's or master's", 'Fluent in an AU working language (English, French, Arabic or Portuguese)'], documents: ['Online application on the AU jobs portal', CV, 'Motivation letter', 'Proof of enrolment or degree', 'Recommendation letter'] },
  'asean-secretariat-internship': { eligibility: ['Citizen of an ASEAN member state', 'University student or recent graduate', 'Good English'], documents: ['Application form', CV, 'Motivation letter', 'Transcripts', 'Recommendation letter'] },
  'commonwealth-secretariat-internship': { eligibility: ['Citizen of a Commonwealth country', 'Postgraduate student or recent graduate in a relevant field', 'Right to work in the UK for London posts'], documents: ['Online application', CV, 'Cover letter'] },
  'gates-foundation-internships': ngoIntern('the Gates Foundation'),
  'open-society-foundations-internships': ngoIntern('Open Society'),
  'ford-foundation-internships': ngoIntern('the Ford Foundation'),
  'rockefeller-foundation-internships': ngoIntern('the Rockefeller Foundation'),
  'giz-internships': { eligibility: ['Enrolled at a university (most GIZ internships are compulsory internships during studies)', 'Studies related to the department you apply to', 'German is often required for posts in Germany; English or French for many country offices'], documents: ['Online application on the GIZ jobs portal', CV, 'Cover letter', 'Proof of enrolment'] },
  'jica-internships': { eligibility: ['Graduate student (master’s or PhD) in development-related fields', 'Japanese or English, depending on the post'], documents: ['Application form', CV, 'Research or motivation statement', 'Proof of enrolment'] },
  'koica-internships': ngoIntern('KOICA'),
  'mercy-corps-internships': ngoIntern('Mercy Corps'),
  'oxfam-internships': ngoIntern('Oxfam'),
  'save-the-children-internships': ngoIntern('Save the Children'),
  'plan-international-internships': ngoIntern('Plan International'),
  'care-international-internships': ngoIntern('CARE'),
  'msf-doctors-without-borders-internships': ngoIntern('MSF'),
  'red-cross-red-crescent-ifrc-internships': ngoIntern('the Red Cross and Red Crescent'),

  /* Fellowships */
  'yali-mandela-washington-fellowship': fellow(['Citizen of and resident in a Sub-Saharan African country, aged 25–35', 'Proven leadership in your community, business or the public sector', 'Fluent in English; not a US citizen or permanent resident'], ['Online application with essays', CV, 'Interview (if shortlisted)']),
  'yali-west-africa-emerging-leaders-program-for-business': fellow(['Young business leader from West Africa, aged 18–35', 'Running or working in a business with growth potential'], ['Online application', 'Business description']),
  'adina-talve-goodman-fellowship': fellow(['Writer who has not yet published a book', 'Writer with a chronic illness or disability (as defined in the call)'], ['Writing sample (fiction or nonfiction)', 'Short statement']),
  'smithsonian-institution-fellowship-program': fellow(['Pre-doctoral, postdoctoral or senior researcher (any nationality)', 'Research that uses Smithsonian collections or staff expertise', 'Contact with a Smithsonian adviser before applying'], ['Research proposal', 'Budget', CV, 'Reference letters', 'Transcripts (pre-doctoral)']),
  'ias-school-of-social-science-membership': fellow(['Scholar with a PhD at the time of application', 'Research related to the year’s theme (or general social science)'], ['Online application', 'Research proposal', CV, 'Writing sample', 'Reference letters']),
  'princeton-in-africa-nexus-fellowships': fellow(['Recent graduate of a US college or university (or an African university for some programmes)', 'Commitment to a year of work in Africa'], ['Online application', 'Essays', 'Transcripts', 'Reference letters']),
  'un-global-compact-business-and-human-rights-accelerator': fellow(['Company that is a participant of the UN Global Compact', 'Commitment of staff time for the 6-month programme'], ['Company application form']),
  'twas-research-professors-in-least-developed-countries': fellow(['Senior scientist willing to teach and do research at a host institution in a least-developed country', 'Invited by the host institution'], ['Invitation from the host', CV, 'Teaching and research plan']),
  'uongozi-institute-emerging-leaders-programme': fellow(['Mid-level executive from the public or private sector in Africa', 'Several years of management experience'], ['Online application', 'Nomination or letter from your employer', CV]),
  'onx-seeds-program': fellow(['Emerging artist or creator working with new media and technology'], ['Portfolio', 'Project proposal', CV]),
  'nasa-hubble-fellowship-program': fellow(['PhD in astronomy, physics or a related field within the past few years (or expected before the start)', 'Research proposal to carry out at a US host institution'], ['Research proposal', CV, 'Three reference letters', 'Publication list']),
  'african-female-artist-mentorship-program': fellow(['African woman artist (early career)'], ['Portfolio', 'Artist statement', 'Application form']),
  'nvidia-graduate-fellowship': fellow(['PhD student in computer science, engineering or a related field', 'Research in AI, graphics, computer vision, robotics or high-performance computing', 'Nominated by your professor'], ['Research summary', CV, 'Professor nomination letter']),
  'equality-fund-journalism-fellowship': fellow(['Journalist covering gender equality and women’s rights'], ['Application form', 'Work samples', 'Story pitch']),
  'dalai-lama-fellowship-programme': fellow(['Emerging leader (students and young professionals) with a social project'], ['Application with project proposal', 'Reference letter']),
  'itu-gender-champions-programme': fellow(['Young woman interested in digital technology and gender equality'], ['Online application', 'Motivation statement']),
  'berenson-fellowship-program': fellow(['Scholar with a PhD (usually within the past 10 years)', 'Research on the Italian Renaissance in its global context'], ['Research proposal', CV, 'Reference letters', 'Writing sample']),
  'fellowship-in-the-digital-humanities': fellow(['Scholar with a PhD working on a digital humanities project'], ['Project proposal', CV, 'Reference letters']),
  'mo-ibrahim-foundation-leadership-fellowships': fellow(['African national with 7–10 years of professional experience', "Master's degree", 'Under the age limit in the call; fluent English (French or Portuguese an asset)'], ['Online application', 'Essay on African governance', CV, 'Two references']),
  'yale-maurice-r-greenberg-world-fellows': fellow(['Mid-career leader (usually 10+ years of experience) from outside the US', 'Strong English; able to spend four months at Yale'], ['Online application with essays', CV, 'Reference letters']),
  'imf-economist-program': fellow(['PhD in economics (completed or near completion)', 'Strong macroeconomics and quantitative skills'], ['Online application', CV, 'Transcripts', 'Job-market paper']),
  'mopga-visiting-fellowship-program': fellow(['Early-career researcher (PhD student or recent PhD) in climate, energy or Earth sciences', 'A host laboratory in France'], ['Application on the Campus France platform', 'Research project', 'Letter from the French host', CV]),
  'open-call-for-emerging-african-storytellers': fellow(['African storyteller (writer, filmmaker, podcaster, creator)', 'A story project that challenges stereotypes about Africa'], ['Project pitch', 'Work samples', 'Budget']),
  'neville-shulman-challenge-award': fellow(['Individual or small group planning an expedition or challenge that furthers geographical knowledge'], ['Application form', 'Project plan', 'Budget', 'Reference']),
  'kleinhans-fellowship-for-community-forestry-research': fellow(["Master's or PhD student in Latin America researching community forestry"], ['Research proposal', 'Budget', 'Reference letters', CV]),
  'japan-africa-youth-program': fellow(['Young African professional in the field named in the call'], ['Application form', 'Portfolio or work samples', 'Motivation statement']),
  'commonwealth-professional-fellowships': fellow(['Mid-career professional from an eligible Commonwealth country', 'Nominated by a UK host organisation that holds a CSC award'], ['Nomination by the UK host', 'CSC online application', CV]),
  'chevening-fellowships': fellow(['Mid-career professional (usually 7–10+ years of experience) from an eligible country', 'Role and experience matching the fellowship’s theme', 'Return home for at least two years afterwards'], ['Online application with essays', 'Two references', 'Degree certificate', PASSPORT]),
  'rotary-peace-fellowship': fellow(["Bachelor's degree and at least three years of related full-time experience (five for the certificate)", 'Proficient in English (a second language is recommended)', 'Committed to peacebuilding'], ['Online application with essays', 'Two reference letters', TRANSCRIPTS, 'Interview with a Rotary district']),
  'atlantic-fellows': fellow(['Leader working on equity in the programme’s field (each programme sets its own rules)'], ['Online application', 'Essays', 'References']),
  'echoing-green-fellowship': fellow(['Founder of an early-stage social enterprise (under about two years old)', 'Full-time leader of the organisation'], ['Online application with essays', 'Interview (if shortlisted)']),
  'acumen-fellowship': fellow(['Emerging leader working on poverty or social change in the regional programme’s country', 'Several years of work experience'], ['Online application', 'Essays', 'References']),
  'ashoka-fellowship': fellow(['Social entrepreneur with a new idea for systemic change already showing results', 'Usually nominated, but self-nominations are accepted'], ['Nomination form', 'Interviews and site visit']),
  'reuters-institute-journalist-fellowship-oxford': fellow(['Working journalist, usually with at least five years of experience', 'A research project on journalism to complete at Oxford'], ['Application form', 'Research proposal', CV, 'Employer support letter', 'Work samples']),
  'knight-foundation-fellowships': fellow(['Journalist or media innovator (each Knight fellowship sets its own rules)'], ['Online application', 'Work samples', 'References']),
  'mandela-rhodes-scholarship': fellow(['Citizen of an African country, aged 19–29', "Bachelor's degree with strong results, admitted to postgraduate study at a South African university", 'Leadership, reconciliation and entrepreneurship qualities'], ['Online application with essays', TRANSCRIPTS, 'References']),
  'african-leadership-centre-peace-security-fellowship': fellow(["Young African with a master's degree (or completing one)", 'Interest in peace, security and development research'], ['Application', CV, 'Research concept note', 'References']),
  'insa-visiting-scientist-fellowship': fellow(['Scientist from abroad invited by an Indian institution'], ['Invitation from the Indian host', CV, 'Research plan']),
  'humboldt-research-fellowship': fellow(['Postdoc (PhD within the last 4 years) or experienced researcher (PhD within the last 12 years)', 'A host researcher in Germany who agrees to support you', 'Publications in recognised journals'], ['Online application', 'Research proposal agreed with the host', 'Host’s statement', 'Two expert reviews (references)', 'Publication list']),
  'wellcome-early-career-awards': fellow(['Early-career researcher with a PhD (or equivalent), within the time limits of the scheme', 'Host organisation in an eligible country'], ['Online application in Wellcome’s grant system', 'Research proposal', 'Host support letter', CV]),
  'msca-postdoctoral-fellowships': fellow(['PhD holder with up to 8 years of post-PhD experience', 'Mobility rule: not lived or worked in the host country for more than 12 months in the past 3 years', 'A host organisation and supervisor in Europe'], ['Proposal written with your supervisor (Part B)', 'Online submission on the EU Funding & Tenders portal']),
  'nih-ruth-l-kirschstein-fellowships-f-series': fellow(['Doctoral or postdoctoral researcher with a sponsor at a US institution', 'Most F awards require US citizenship or permanent residence'], ['Research plan', 'Sponsor statement', 'Reference letters', 'Training plan']),
  'global-health-corps-fellowship': fellow(['Young professional (usually under 30) with a degree', 'Commitment to health equity'], ['Online application', 'Essays', 'Interviews']),
  'one-young-world-scholarships': fellow(['Young leader aged 18–30', 'Proven impact in your community or organisation'], ['Online application with impact story', 'Reference']),
  'global-good-fund-fellowship': fellow(['Social entrepreneur leading an impact organisation'], ['Online application', 'Interviews']),
  'eisenhower-fellowships': fellow(['Mid-career leader with a strong record of achievement', 'Nominated through your country’s Eisenhower Fellowships network'], ['Nomination', 'Application with project proposal', 'Interview']),
  'hansen-leadership-institute': fellow(['Undergraduate or graduate student, or recent graduate, aged 20–25', 'Leadership potential and interest in international understanding'], ['Online application', 'Essays', 'Two letters of recommendation', 'Interview (if shortlisted)']),

  /* Competitions */
  'traderoots-africa-x-international-chamber-of-commerce': { eligibility: ['African small or medium business that exports or is ready to export'], documents: ['Online application', 'Business registration', 'Export plan'] },
  'international-compost-awareness-week-poster-and-bookmark-contests': { eligibility: ['Students and artists (age categories in the rules)'], documents: ['Artwork on the year’s theme', 'Entry form'] },
  'royal-entomological-society-photography-competitions': { eligibility: ['Amateur or professional photographers (age categories in the rules)'], documents: ['Photos of insects or other arthropods', 'Entry form with captions'] },
  'pulitzer-center-writing-contest': { eligibility: ['Students in K-12 (age bands in the rules)'], documents: ['Essay responding to the contest prompt', 'Teacher sponsor (if required)'] },
  'aacr-june-l-biedler-prize-for-cancer-journalism': { eligibility: ['Journalists who published cancer-related reporting in the eligible period'], documents: ['Published work (articles, broadcasts or multimedia)', 'Entry form'] },
  'unesco-al-fozan-international-prize': { eligibility: ['Young scientist (under 40) in STEM', 'Nominated by a government (UNESCO member state) or eligible organisation'], documents: ['Nomination form', CV, 'Publications and achievements'] },
  'sci-innovation-award': { eligibility: ['Innovators and companies in chemistry-based industries'], documents: ['Entry form', 'Description of the innovation and its impact'] },
  '81st-college-photographer-of-the-year': { eligibility: ['College or university student studying photography or photojournalism'], documents: ['Photo entries in the competition categories', 'Entry fee and captions'] },
  'kohli-foundation-sociology-on-stage': { eligibility: ['Arts and cultural institutions staging work that brings sociology to audiences'], documents: ['Project description', 'Budget'] },
  'international-kids-owl-art-contest': { eligibility: ['Children within the age groups in the rules'], documents: ['Owl artwork', 'Entry form signed by a parent or teacher'] },
  'planet-forward-storyfest-awards': { eligibility: ['College or university student'], documents: ['Environmental story (video, writing, photo or audio)', 'Entry form'] },
  'biopage-storytelling-writing-contest': { eligibility: ['Writers (check the rules for age and nationality)'], documents: ['Story within the word limit', 'Entry form'] },
  'international-schools-essay-competition-and-debate': { eligibility: ['Secondary-school students (age bands in the rules)'], documents: ['Essay on the set topic', 'School details'] },
  'sillerman-first-book-prize-for-african-poets-2027': { eligibility: ['Born in Africa, a national or resident of an African country, or with African parents', 'Has not published a book-length collection of poetry (self-published books that were sold count; editing an anthology does not)', 'Poems written in English, or translated into English', 'Not a past or present employee of the University of Nebraska Press, Akashic Books or Amalion Press, or a current Brown University student or employee'], documents: ['Poetry manuscript of at least 50 pages, submitted on Submittable', 'Cover page with the title only — your name must not appear anywhere in the manuscript', 'Optional acknowledgements page listing where poems were first published', 'No entry fee and no application form'] },
  'arso-continental-essay-competition': { eligibility: ['African university or secondary students (categories in the rules)'], documents: ['Essay on the year’s standardisation theme', 'Proof of enrolment', 'Entry form'] },
}

// Lists written for the listings the daily runs added (data/requirements-auto.js), then
// the hand-written ones above, which win if both cover the same listing. Details from the
// backfill batches (data/details/) are newest, written from the official call, and are
// merged per field on top.
const merged = { ...autoRequirements, ...handwritten }
for (const [slug, d] of Object.entries(details)) merged[slug] = { ...merged[slug], ...d }
export const requirements = merged
