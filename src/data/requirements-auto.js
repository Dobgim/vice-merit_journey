/**
 * Who can apply and what to prepare, for listings added by the daily runs with
 * only a one-line summary. Each entry is written from the official call
 * (the listing's own link) on the date in its comment.
 *
 * slug → { eligibility: [], documents: [], benefits?: [], howToApply?: [], about?: [] }.
 * `about` (2–3 paragraphs) and `howToApply` (call-specific steps) replace the generic
 * template text on the listing page. Merged into data/requirements.js;
 * a hand-written entry there wins if both cover the same listing.
 * scripts/missing-requirements.mjs lists the open listings that still need one.
 */

/* ------------------------------------------- Chinese Government Scholarship */

// The documents the China Scholarship Council asks for in every Type B application.
const CSC_FORM = 'Chinese Government Scholarship application form, filled in on campuschina.org, printed and signed'
const CSC_DEGREE = 'Highest degree certificate, notarised (or a certificate of enrolment if you have not graduated yet)'
const CSC_TRANSCRIPTS = 'Academic transcripts, notarised (with a certified Chinese or English translation)'
const CSC_PLAN = 'Study plan (master’s) or research proposal (PhD), in Chinese or English'
const CSC_REFS = 'Two recommendation letters from professors or associate professors'
const CSC_MEDICAL = 'Foreigner Physical Examination Form, completed in Chinese or English (valid for six months)'
const CSC_POLICE = 'Police clearance certificate (non-criminal record), usually issued within the last six months'
const CSC_PASSPORT = 'Passport photo page'
const CSC_LANGUAGE = 'Language certificate: HSK for Chinese-taught programmes, or IELTS/TOEFL (or proof of English-medium study) for English-taught ones'

const CSC_DOCS = [CSC_FORM, CSC_PASSPORT, CSC_DEGREE, CSC_TRANSCRIPTS, CSC_PLAN, CSC_REFS, CSC_LANGUAGE, CSC_MEDICAL, CSC_POLICE]

const AGES = [
  'Master’s: a bachelor’s degree and under 35',
  'PhD: a master’s degree and under 40',
]
const NOT_CHINESE = 'Not a Chinese citizen, and in good health'
const NO_OTHER = 'Not holding any other Chinese government scholarship'
const ONE_SCHOOL = 'Type B: you may apply to only one university in the CSC system'

const cscB = (extra = [], docs = []) => ({
  eligibility: [NOT_CHINESE, ...AGES, NO_OTHER, ONE_SCHOOL, ...extra],
  documents: [...CSC_DOCS, ...docs],
})

export const autoRequirements = {
  // Checked 19 Nov 2026 against each university's 2027 notice.
  'chinese-government-scholarship-csc-type-b-at-shanghai-jiao-tong-university-2027': cscB(
    ['Applying through SJTU (Type B) or through a Chinese embassy (Type A), not both'],
    ['SJTU online programme application']
  ),
  'chinese-government-scholarship-csc-type-b-at-zhejiang-university-2027': cscB(
    [],
    ['Zhejiang University online application (agency number 10335 in the CSC system)']
  ),
  'chinese-government-scholarship-youth-of-excellence-scheme-of-china-at-zhejiang-university-2027': {
    eligibility: [NOT_CHINESE, 'A bachelor’s degree', 'Applying for one of the three English-taught master’s programmes: China Studies, Chinese Economy, or Energy and Power Engineering', NO_OTHER],
    documents: [CSC_PASSPORT, CSC_DEGREE, CSC_TRANSCRIPTS, 'Study plan and personal statement', CSC_REFS, 'English proficiency (IELTS/TOEFL or proof of English-medium study)', CSC_MEDICAL, CSC_POLICE, 'Zhejiang University online application'],
  },
  'cas-anso-scholarship-2027-master-s-and-phd-at-ucas-ustc-and-cas-institutes': {
    eligibility: [
      'Not a Chinese citizen, with a valid passport',
      'Master’s: born on or after 1 January 1997',
      'PhD: born on or after 1 January 1992',
      'A high level of English; Chinese-taught programmes need HSK 5 (180+)',
      'Not currently studying in China at the level you apply for',
      'Apply to UCAS or USTC, not both, in the same year',
    ],
    documents: [
      'Online application at UCAS or USTC, choosing “CAS-ANSO Scholarship”',
      CSC_PASSPORT,
      CSC_DEGREE,
      CSC_TRANSCRIPTS,
      'Research proposal / study plan',
      'Recommendation letters submitted online by your referees before 28 February 2027',
      'English test result (or HSK 5 for Chinese-taught programmes)',
      CSC_MEDICAL,
      CSC_POLICE,
    ],
  },
  'chinese-government-scholarship-at-tsinghua-university-2027-type-a-and-type-b': {
    eligibility: [NOT_CHINESE, ...AGES, 'Pre-admitted and recommended by a Tsinghua school or department before the scholarship is considered', NO_OTHER],
    documents: ['Tsinghua graduate online application (round one closes 15 December 2026)', ...CSC_DOCS],
  },
  // Checked 2026-12-05 against each call’s official page.
  'chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-tongji-university-2027': {
    ...cscB(
      [],
      ['Supervisor acceptance letter (applications without one are not reviewed)', 'Tongji online application and the RMB 600 application fee']
    ),
    benefits: [
      "Full tuition",
      "Free comprehensive medical insurance",
      "Living allowance of RMB 3,000 a month (master’s) or RMB 3,500 a month (doctoral)",
      "Free on-campus accommodation, or an off-campus subsidy of RMB 700 a month (master’s) or RMB 1,000 a month (doctoral) if the dorms are full",
    ],
    howToApply: [
      "Apply on Tongji’s online application system (study-info.tongji.edu.cn) and pay the non-refundable RMB 600 application fee.",
      "Complete your application on the CSC system (studyinchina.csc.edu.cn), choosing Tongji (organisation code 10247) and programme type B, then download the Application Form for Chinese Government Scholarship.",
      "Upload the materials listed in your programme’s enrolment brochure and in the annex “List of Chinese Government Scholarship Application Materials”. Only electronic copies are needed now; bring the originals when you arrive.",
      "Submit before 23:59 Beijing time on 20 December 2026. No changes or extra files are accepted after that.",
      "Tongji reviews your file and may hold a written exam or interview through the college. Then the CSC reviews the recommended list.",
      "When your status changes to “Waiting for Admission”, the school issues an electronic admission notice. Upload it to the CSC system within the period Tongji sets.",
    ],
    about: [
      "The High-Level Postgraduate Program is a Chinese Government Scholarship type B award, run by the China Scholarship Council and offered through Tongji University in Shanghai. It supports international students who want to study for a master’s or doctoral degree at Tongji.",
      "It is open to non-Chinese citizens in good health, aged under 35 for a master’s and under 40 for a doctorate. You cannot hold another Chinese government scholarship, and students in joint development programmes are not eligible.",
      "Applications ran from 25 October to 20 December 2026 (23:59 Beijing time). Tongji reviews files, colleges may test or interview you, and the CSC confirms the final list. Applicants who miss the scholarship can ask to be considered for other scholarships or a self-funded place.",
    ],
  },
  'chinese-government-scholarship-csc-type-b-at-beijing-institute-of-technology-2027': cscB(
    [],
    ['BIT online application (agency number 10007 in the CSC system)']
  ),
  'chinese-government-scholarship-csc-type-b-at-harbin-institute-of-technology-2027': cscB(
    ['Not applying for an HIT scholarship at the same time'],
    ['HIT online application']
  ),
  'chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-zhejiang-normal-university-2027': cscB(
    [],
    ['ZJNU admission portal application, after passing the first review (agency number 10345)']
  ),
  'chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-east-china-normal-university-2027': cscB(
    [],
    ['ECNU online application and the RMB 800 application fee', 'Health certificate issued within the last six months']
  ),
  'chinese-government-scholarship-silk-road-program-csc-type-b-at-east-china-normal-university-2027': cscB(
    ['A national of a Belt and Road partner country'],
    ['ECNU online application and the RMB 800 application fee', 'Health certificate issued within the last six months']
  ),
  'chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-china-university-of-geosciences-wuhan-2027': cscB(
    ['A GPA of 3.5/4.0 (85%) or above'],
    ['Only the CSC online application (agency number 10491); no separate CUG application and no fee']
  ),
  'chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-china-agricultural-university-2027': cscB(
    [],
    ['CAU online application']
  ),
  'chinese-government-scholarship-bilateral-program-csc-type-a-at-xi-an-jiaotong-university-2027-pre-admission-letter': {
    eligibility: [NOT_CHINESE, ...AGES, 'Applying for the Chinese Government Scholarship through the Chinese embassy or scholarship office in your country (Type A)', NO_OTHER],
    documents: ['XJTU pre-admission letter request (by 28 February 2027)', ...CSC_DOCS, 'Your embassy or scholarship office may ask for extra documents and set its own deadline'],
  },
  // From Chang'an University's notice of 9 Nov 2026.
  'chinese-government-scholarship-university-program-csc-type-b-at-chang-an-university-2027': {
    eligibility: [
      NOT_CHINESE,
      'Bachelor’s: a high school diploma and under 25, plus a CSCA score by 31 May 2027',
      ...AGES,
      'An average grade of 80 or above (78 with strong research or published papers)',
      'English-taught: TOEFL iBT 80, IELTS 6.0 or Duolingo 100 (exempt with proof of English-medium study)',
      'Chinese-taught: HSK 4 (bachelor’s) or HSK 5 (master’s and PhD) with 180 or more',
      'Second batch (March 2027) only for Communication and Transportation, Computer Science, Mechanical, Civil and Vehicle Engineering',
    ],
    documents: [
      'CSC application form (uploaded in the university system)',
      'Highest diploma, original and notarised translation (or a certificate of enrolment)',
      'Transcripts, original and notarised translation',
      'Motivation letter of at least 500 words (in Chinese for Chinese-taught programmes, English for English-taught)',
      'Research proposal for master’s and PhD (introduction, research questions, literature review, methodology, expected results, references)',
      'Two recommendation letters from professors or associate professors',
      'Conditional Acceptance Letter (2027 version) from your future Chang’an supervisor, for master’s and PhD',
      'HSK or English test results',
      CSC_MEDICAL,
      CSC_POLICE,
      'Certificates of academic achievements and activities (optional but strongly advised)',
      'Online application at is.chd.edu.cn and the RMB 600 application fee',
    ],
  },

  // Checked 2026-11-19 against each call’s official page.
  'ucl-laws-global-centre-for-democratic-constitutionalism-phd-studentships-2027-28': {
    eligibility: [
      'You need at least an upper second-class UK bachelor’s degree and a master’s degree (or an overseas degree of the same standard) in Law or a relevant subject',
      'Applicants with equivalent research or professional experience may also be considered',
      'If English is not your first language, you need IELTS 7.5 overall with at least 7 in each part (or the PTE equivalent)',
      'You apply for the UCL Laws MPhil/PhD and say in your application that you want the Centre’s studentship',
      'You should have a research project idea and have contacted a suitable supervisor before applying',
    ],
    documents: [
      'Online UCL Laws MPhil/PhD application, marking your interest in the Centre’s studentship',
      'Academic transcript in English, in electronic form',
      'Proof of English language level',
      'Research proposal',
      'Two academic references, sent in by your referees',
      'Personal statement (not compulsory, but strongly recommended)',
    ],
  },
  'un-dpoa-mid-term-review-journalism-fellowship-2027-doha': {
    eligibility: [
      'You must be a national of one of the 44 Least Developed Countries',
      'You must be at least 18 years old',
      'You must be a working journalist whose work is regularly published or broadcast by a recognised outlet',
      'You need at least two years of professional journalism experience',
      'You must show an interest in sustainable development, especially the priorities of the Doha Programme of Action',
      'You must be able to travel to Doha for the whole review (25–27 March 2027)',
    ],
    documents: [
      'Online application through the fellowship portal (no fee)',
      'Short biography, maximum 300 words',
      'Two published work samples, at least one on development issues',
      'Reporting proposal, maximum 400 words',
    ],
  },
  'mozilla-human-scale-ai-incubator-call-2026': {
    eligibility: [
      'Your team must be able to receive Mozilla Foundation grant funds, through a US 501(c)(3) route if needed',
      'You do not have to be a nonprofit, but your project must have a charitable purpose',
      'AI must be a core part of your solution',
      'You must already have working technology that people can use, not just an idea or wireframe',
      'The project must be mainly technical and your team must be able to carry out the work',
      'Your submission must be in English',
    ],
    documents: [
      'Initial Project Proposal, submitted through the “Apply to the Incubator” link on the Mozilla Foundation site',
      'Full application, only if you are shortlisted and invited after the first stage',
    ],
  },
  'eni-award-2027-young-talents-from-africa-prize': {
    eligibility: [
      'You must be a citizen of an African country listed in the UN World Population Prospects 2024',
      'You must be under 40 during 2027 (born in or after 1986)',
      'You must hold a bachelor’s degree and a master’s degree or equivalent',
      'You must be enrolled in the first or second year of a PhD at an institution in a listed African country',
      'Your research must relate to energy and the environment, with benefit for Africa',
      'Your PhD supervisor or programme director must act as your guarantor and write a presentation letter',
    ],
    documents: [
      'Application form (research summary and how you would use the prize)',
      'CV form with your publications, and your master’s thesis',
      'Motivation letter',
      'PhD project description of about two pages',
      'Presentation letter from your PhD supervisor or programme director (guarantor)',
      'Budget of no more than €25,000',
      'Copy of your master’s certificate',
      'Letter from your institution confirming your PhD enrolment',
      'Short video of under 3 minutes (recommended, not required)',
      'Signed “Summary of the Candidature Proposal”, returned by email before the deadline',
    ],
  },
  'eni-award-2027-main-prizes-energy-transition-energy-frontiers-advanced-environmental-solutions': {
    eligibility: [
      'You must be the corresponding author of at least one publication',
      'Your results must be from the last ten years before the Official Announcement',
      'You need at least three reference letters (maximum five), written in English',
      'Two main authors can apply together as a double candidature',
      'You can apply up to three times',
      'You apply through a personal account on the Eni Award platform, which you request from eniaward@feem.it',
    ],
    documents: [
      'Application form',
      'CV form',
      'One to five peer-reviewed publications in PDF',
      'Three to five reference letters in English',
      'Up to three patents (optional)',
      'Graphical abstract (optional)',
      'Signed “Summary of the Candidature Proposal”, returned by the deadline',
    ],
  },
  'rotary-global-grant-scholarship-district-5890-houston': {
    eligibility: [
      'You must study at graduate level in a country other than your own, for at least one academic year',
      'You must start in the 2027–28 Rotary year and have already chosen your university',
      'Your field of study must fit one of Rotary’s Seven Areas of Focus',
      'You cannot be a Rotarian, a Rotary employee or a close relative of one',
      'You must attend the district interview in Houston on 5 December 2026',
      'If total costs are $30,000 or less, you must do a service project abroad and present it at the interview',
    ],
    documents: [
      'District 5890 scholarship application with all supplementary sheets, sent through a District 5890 club',
      'Detailed budget of your expected costs, including other funding sources',
      'Plan for your service project abroad (if total costs are $30,000 or less)',
      'Separate Rotary Foundation Global Grant application on rotary.org, filed with your sponsoring club once you are endorsed',
    ],
  },
  'aerc-industrial-policy-and-growth-in-africa-research-grants': {
    eligibility: [
      'The lead applicant and every co-applicant must hold a PhD in economics or a closely related field',
      'The PhD must have been awarded in 2016 or later',
      'You must already hold the data you need, or have confirmed access to it',
      'Your proposal must address one of the seven listed themes',
      'Teams are preferred to single authors; teams pairing African and international institutions are welcome',
      'Each study must aim for publication in a CABS-AJG 2 (or equivalent) journal and produce a policy brief',
    ],
    documents: [
      'Research proposal of no more than 2,000 words, in English or French',
      'Short section of descriptive statistics showing your data are suitable',
      'CVs of all applicants',
      'Budget table (up to USD 10,000; primary data collection and field travel are not funded)',
      'References',
    ],
  },
  'a-s-hornby-educational-trust-scholarship-med-tesol-exeter-2027-28': {
    eligibility: [
      'You must live and work in a country on the OECD DAC list of low, lower-middle or upper-middle income countries',
      'You need at least three years of full-time TESOL teaching or related experience after your first degree',
      'You need a UK upper second-class honours degree or above (or equivalent), or a relevant postgraduate degree',
      'You must not already hold a doctorate in TESOL, applied linguistics, English or a related area, or a UK master’s in those fields',
      'You must meet Exeter’s MEd TESOL entry requirements',
      'The award is for the MEd only, not the PGCert or PGDip',
    ],
    documents: [
      'Hornby Scholarship application form on the University of Exeter award page',
      'Two-part cover letter: one initiative you have led, and how being a Hornby Scholar would help your future impact',
      'MEd TESOL programme application, only if you are shortlisted',
    ],
  },
  'crg-international-phd-programme-2027': {
    eligibility: [
      'Open to all nationalities',
      'You need a bachelor’s and a master’s in biomedical sciences (at least 300 ECTS), or an equivalent degree that allows a PhD in Spain',
      'You can apply if you will finish your degree by September 2027',
      'You need an excellent academic record, research experience and good English',
      'You cannot apply if you were invited to interview in a previous CRG call, are doing your master’s at the CRG, or worked at the CRG for more than 3 months before the deadline',
      'You can choose a maximum of two CRG labs',
    ],
    documents: [
      'Online application (email applications are not accepted)',
      'Academic transcripts (translated into Catalan, Spanish or English if needed)',
      'Details of scholarships, prizes and awards, research experience and scientific interests',
      'Two reference letters, requested automatically from the referees you name',
    ],
  },
  'govai-uk-summer-fellowship-2027-research-track': {
    eligibility: [
      'Open to applicants from anywhere in the world who want to contribute to GovAI’s mission',
      'There are no strict degree requirements; strong applicants usually have graduate study, research or policy experience',
      'You must be able to be in London from 7 June to 27 August 2027',
      'You will go through a written application, a short abstract reasoning test, a paid work test in January and an interview with reference checks in February',
    ],
    documents: [
      'Written application on the GovAI website',
      'Short automated abstract reasoning test (about 20 minutes), if selected',
      'Paid remote work test in January, if selected',
      'Contact details for references, checked at the final stage',
    ],
  },
  'tarbell-fellowship-2027-28-ai-journalism': {
    eligibility: [
      'You must be at least 18 years old by the start date, 7 June 2027',
      'You should have the right to work in the countries of the partner newsrooms (US, UK and Hong Kong); visa sponsorship is possible but uncommon',
      'You do not need a university degree',
      'Applicants with at least seven years of relevant AI or journalism experience and a record of excellence are considered for the Senior Fellowship',
      'The writing in your application must be your own; AI-generated writing samples are disqualified',
    ],
    documents: [
      'Online application form (takes 1–3 hours)',
      'CV',
      'Short written answers',
      'One to three writing samples, at least one in prose (not a script)',
      'Work test of 3–5 hours, if you pass the first stage (late December to early January)',
      'Interviews with Tarbell and possible placement newsrooms (January to March 2027)',
    ],
  },
  'kingston-university-international-merit-based-scholarship-january-2027-entry': {
    eligibility: [
      'You must already have an offer for an undergraduate or taught postgraduate course at Kingston University',
      'You must be an international student',
      'You cannot be currently enrolled on a Kingston degree or foundation course',
      'Awards are based on why you want to study at Kingston and your ability to be a champion for the university',
    ],
    documents: [
      'Online scholarship application form',
      'Your Kingston offer email, uploaded',
      'Personal statement of 300 words: why you want to study at Kingston, how you will use what you learn, and why you would be a good champion for the university',
    ],
  },
  'acu-edward-boyle-medical-elective-bursaries': {
    eligibility: [
      'You must be a UK citizen',
      'You must be studying medicine at a UK member university of the Association of Commonwealth Universities (ACU)',
      'Your elective must take place in a low or middle-income Commonwealth country',
      'Your elective must run between 1 March 2027 and 31 January 2028',
      'Six grants of up to £1,000 each are available',
    ],
    documents: [
      'Online application form, reached through a MyACU account (register first if you do not have one)',
      'Letter of support from your current university',
      'Letter from the host institution abroad',
    ],
  },
  'acu-writing-for-the-media-training': {
    eligibility: [
      'You must be a PhD candidate or hold a PhD',
      'You must be an early career academic at an ACU member university, within seven years of starting your research or teaching career (career breaks do not count)',
      'There are 20 places, with only one per ACU member university',
      'You must be able to join group sessions in early to mid 2027, then one-to-one sessions, over about six months',
    ],
    documents: [
      'Online application form, reached through a MyACU account (register first if you do not have one)',
      'Media pitch of 250–350 words, written during the course (not part of the application)',
    ],
  },
  'beihang-university-chinese-government-scholarship-high-level-postgraduate-program-2027': {
    eligibility: [
      'You must not be a Chinese citizen, and you must be in good health',
      'For a master’s you need a bachelor’s degree and must be under 35',
      'For a doctorate you need a master’s degree and must be under 40',
      'Chinese-taught programmes need HSK level 5 or above; English-taught programmes need English test scores',
      'Applicants from QS or ARWU top-500 universities are especially welcome',
      'Your passport must be valid beyond September 2027',
    ],
    documents: [
      'Scholarship application form',
      'Passport information page',
      'Highest diploma, notarised',
      'Transcripts',
      'Language certificates (HSK or English)',
      'Acceptance letter from a Beihang supervisor',
      'Study plan of more than 1,000 characters',
      'Two recommendation letters from professors or associate professors',
      'Foreigner physical examination form',
      'Non-criminal record certificate',
      'Integrity commitment letter',
      'Resume',
    ],
  },
  'chile-anid-national-doctoral-scholarship-2027-beca-doctorado-nacional': {
    eligibility: [
      'You need a bachelor’s degree (licenciatura) or professional title, or the equivalent if earned abroad',
      'You must be applying to, admitted to, or already studying in an accredited doctoral programme at a Chilean university by the closing date',
      'You must show academic excellence: an undergraduate average of 5.0 or higher (scale 1 to 7), or a place in the top 30% of your graduating class',
    ],
    documents: [
      'Proof of your bachelor’s degree or professional title',
      'Proof of academic excellence (grades average or class ranking), as listed in the official rules',
      'Proof of your doctoral application: a letter from the programme or the ANID-format form',
      'Certificate from the Chilean Treasury (Tesorería General de la República), valid up to 30 days, showing you have no overdue CAE debt, before signing the agreement if you are selected',
    ],
  },
  'robotx-phd-fellowship-2027-eth-zurich': {
    eligibility: [
      'You need a master’s degree finished by August 2027 in mechanical or electrical engineering, computer science, robotics, bioengineering, materials science or a close field',
      'You need an excellent record in both your bachelor’s and master’s degrees',
      'You need strong programming skills',
      'You must apply through the online portal; emails and postal applications are not considered',
    ],
    documents: [
      'One merged PDF (ideally under 10 MB), in this order:',
      'Cover letter: your research motivation and the groups you want to join',
      'CV, listing any publications or preprints',
      'Bachelor’s and master’s transcripts in English, with the local grading scale',
      'Contact details for three references',
      'One publication, thesis or project report',
    ],
  },
  'cardiff-university-red-dragon-scholarship-january-2027-entry-round-2': {
    eligibility: [
      'You must live in Mainland China or Türkiye and be an international fee-paying student',
      'You must hold an offer for a full-time, campus-based taught master’s course starting January 2027',
      'You must accept your offer and submit the scholarship form by the round deadline',
      'You must meet all conditions of your offer, including English language, by 11 December 2026',
      'You cannot receive other external scholarships, bursaries, funding or discounts',
    ],
    documents: [
      'Scholarship application form (a link is emailed to eligible offer holders; about 10 minutes)',
      'Your Cardiff application number',
      'Your current or most recent institution',
      'Your average CGPA and percentile mark',
    ],
  },
  'mpiib-international-summer-internship-isi-2027': {
    eligibility: [
      'You must be enrolled at a university for the whole internship (1 September to 30 November 2027)',
      'If you have no bachelor’s degree yet, you need at least 4 semesters (2 years) of study',
      'The internship must be voluntary; you cannot need it for course credit',
      'You need a relevant background, a strong academic record and good English',
      'The programme is aimed at students whose access to education is limited by personal, financial, regional or social issues; students from low- and middle-income countries are strongly encouraged',
    ],
    documents: [
      'CV, maximum two pages',
      'Motivation letter on the institute’s template: study background, past projects, motivation for up to two ISI projects, and factors limiting your access to higher education',
      'Reference letter from a professor or postdoc',
      'Transcripts of all undergraduate and graduate records (unofficial copies are fine; current semester not needed)',
      'Diploma, if you already have a bachelor’s degree',
      'Application through the online portal',
    ],
  },
  'dean-of-southampton-business-school-mba-global-talent-award-round-1': {
    eligibility: [
      'You must be a permanent resident of an eligible country and a self-funded student',
      'You need an offer (conditional or unconditional) for the full-time, on-campus MBA, and must exceed the course entry requirements',
      'You must pass an interview that assesses business excellence',
      'It is not open to PGCert, PGDip, distance learning, partner-institution or CPD students',
      'Up to 11 awards of £17,000 to £25,000 are given, in three rounds',
    ],
    documents: [
      'Application to study the MBA at Southampton',
      'Online scholarship application form',
      'Supporting statement of up to 500 words: why you chose the course, how it links to your experience and goals, and how your goals help build a more sustainable and inclusive world',
    ],
  },
  'university-of-bath-ursa-phd-studentships-in-engineering-design-october-2027-entry': {
    eligibility: [
      'You need at least an upper second-class (2:1) UK honours degree, or the international equivalent, in a subject suited to your project; some projects need a first or a master’s',
      'Open to home and international students',
      'International applicants must meet visa rules, including ATAS clearance where required',
      'You must be based at the University of Bath in person from the start (except during placements)',
      'Funding lasts up to three and a half years',
    ],
    documents: [
      'Online doctoral application, choosing “University of Bath URSA” under “Funding your studies”',
      'Doctoral Student Statement Form, submitted with your online application',
      'Your own research proposal, only if you are not applying to an advertised project',
    ],
  },
  'strathclyde-business-school-international-masters-scholarships-january-2027': {
    eligibility: [
      'You must be self-funded (no other scholarship or employer sponsorship) and have international fee status',
      'You must hold an offer for a full-time MSc at Strathclyde Business School starting January 2027',
      'Eligible subjects: accounting and finance, business, data analytics, management, management science and marketing',
      'Online and blended learning programmes are not eligible',
      'You can receive only one University of Strathclyde scholarship per academic year',
    ],
    documents: [
      'No separate scholarship form: the award (£7,000 to £9,000) is made automatically once you hold an offer',
      'Accept your offer and pay the deposit by 30 November 2026',
    ],
  },
  'eth-zurich-excellence-scholarship-opportunity-programme-esop-2027': {
    eligibility: [
      'You must be in the top 10% of your bachelor’s degree programme (grade A), shown by self-assessment',
      'You must apply for an ETH Master’s programme starting in autumn semester 2027',
      'You cannot already be an ETH Master’s student or hold a master’s degree',
      'You must apply in the first application window (1–30 November 2026)',
    ],
    documents: [
      'Online application through ETH eApply',
      'The standard ETH Master’s admission documents',
      'Pre-proposal for your master’s thesis, written by you',
      'Two recommendation letters from professors (one professor and one non-professor letter is accepted if you work in industry)',
    ],
  },
  'daad-scholarship-for-trophee-tropical-hydrogeology-and-environmental-engineering-2027-28': {
    eligibility: [
      'You need a B.Sc. certificate with above-average results, not older than 6 years',
      'You must not have completed a master’s degree yet',
      'You need at least 2 years of professional experience, mainly in the water field and preferably outside a university',
      'You need proof of English: IELTS or TOEFL (institutional TOEFL is not accepted), or proof of English as the language of instruction',
    ],
    documents: [
      'DAAD application form, signed by hand and currently dated',
      'DAAD checklist, signed by hand and currently dated',
      'All documents listed on the DAAD checklist',
      'Proof of English (IELTS, TOEFL or medium of instruction)',
      'Everything sent by email as one PDF file, in the order of the DAAD checklist',
    ],
  },
  'berea-college-international-student-admission-fall-2027-no-tuition-college': {
    eligibility: [
      'You must meet the university entrance requirements of your home country and have strong secondary school results',
      'You cannot have earned a bachelor’s degree before',
      'You must send one English test score: TOEFL (68 internet-based), IELTS (6 overall, 5 in each part), Duolingo (95), ACT (19) or SAT (980); there are no exceptions',
      'Test scores should not be more than two years old',
      'There is no minimum GPA, but admission is competitive',
      'New international students start only in the fall term',
    ],
    documents: [
      'Online application',
      'Official copy of your secondary school records',
      'Personal essay',
      'One teacher recommendation',
      'Financial resource recommendation',
      'Official English test scores (TOEFL, IELTS, Duolingo, ACT or SAT)',
      'International Financial Questionnaire',
      'Passport photo page and medical history form (after admission, before the I-20 is issued)',
    ],
  },
  'german-missions-micro-projects-scheme-2027-south-africa-lesotho-eswatini': {
    eligibility: [
      'You must be a registered civic organisation (community-based, non-governmental, non-profit or faith-based) in South Africa, Lesotho or Eswatini',
      'The project must be one you cannot fund yourself, and no other government or partner funding should be available',
      'You must contribute money or labour yourself (self-help)',
      'Up to EUR 25,000 can be approved per project',
      'The project must be finished within the calendar year of the grant agreement',
      'Vehicles, private business start-ups, admin and project management costs, travel, stipends and running costs are not funded',
      'Priority areas: just energy transition, local economic development, women’s rights and anti-discrimination; Mpumalanga and Limpopo get extra consideration',
    ],
    documents: [
      'Application form signed by two project leads',
      'Three independent quotations for each item',
      'Financial statements',
      'Tax clearance',
      'Proof of non-profit registration',
      'Valid Form 30 for each person in contact with children (if the project involves children)',
      'Everything emailed to microprojects@pret.diplo.de with the subject “MPF 2027: name of your organisation” (applicants in the Northern, Eastern and Western Cape email ez-s@kaps.diplo.de)',
    ],
  },
  'samaritan-s-purse-summer-2027-global-internship': {
    eligibility: [
      'You need a personal, active Christian faith and a consistent witness for Christ',
      'You need a bachelor’s degree from a four-year college or university, or a trade-related technical degree; you can apply if you are still finishing one',
      'You need fluent English and strong organisation, communication and networking skills',
      'You must agree with the Samaritan’s Purse Statement of Faith',
      'The internship runs 24 May to 6 August 2027, full-time and in person',
    ],
    documents: [
      'Online application on the Samaritan’s Purse careers site',
      'Resume',
      'Cover letter',
    ],
  },
  'daad-rise-weltweit-2027-summer-research-internships-abroad': {
    eligibility: [
      'You must be a student enrolled at a German university or university of applied sciences, from the 2nd semester on (the programme is for bachelor’s students and is not open to graduates)',
      'You must stay enrolled until the internship ends',
      'Fields: biology, chemistry, physics, earth sciences, engineering, medicine, pharmacy, applied mathematics, applied computer science or related subjects',
      'Non-German students may qualify under certain conditions',
      'You can apply to up to three projects',
      'You need English at about B2 level',
    ],
    documents: [
      'CV',
      'Motivation letter for each project, maximum 2 pages',
      'Transcript of records',
      'List of relevant courses',
      'Language certificate (DAAD, Cambridge, IELTS, TELC, TOEFL or TOEIC; a school certificate does not count)',
      'Reference from a lecturer in your field (can arrive until 15 December)',
      'Everything in English, as PDF files, uploaded in the online portal',
    ],
  },
  'max-planck-institute-for-the-study-of-societies-internship-2027': {
    eligibility: [
      'You must study economics or social sciences',
      'You must be in at least the 5th semester of a bachelor’s or in any semester of a master’s',
      'You must be enrolled at a university during the internship',
      'You need a strong interest in social science research and very good grades',
      'You cannot join the projects of directors, emeriti or visiting researchers',
      'Voluntary internships last up to 12 weeks, with an allowance of EUR 450 per month',
    ],
    documents: [
      'Motivation letter, stating how long you want to stay and which current MPIfG projects interest you',
      'CV',
      'Copies of transcripts and certificates',
      'Current proof of enrolment',
      'Excerpt of up to 10 pages from a relevant seminar paper',
      'Everything uploaded online as one PDF (no post or email)',
    ],
  },

  // Checked 2026-11-20 against each call’s official page.
  'sabanc-university-engineering-and-natural-sciences-graduate-programmes-spring-2027-term': {
    eligibility: [
      'You apply for a thesis master’s or a PhD programme at Sabancı University’s Faculty of Engineering and Natural Sciences',
      'You must finish your previous degree by 29 January 2027',
      'Thesis master’s applicants need an entrance exam score: ALES, GRE or GAT',
      'PhD applicants need entrance exam scores (for example ALES numerical 80 or GRE quantitative 160 if you hold a bachelor’s degree)',
      'You need proof of English: for example TOEFL iBT 80 or PTE 69 for a thesis master’s (Sabancı graduates within two years may be exempt)',
    ],
    documents: [
      'Online application (applications sent by email are not evaluated)',
      'CV',
      'Passport-sized photo, uploaded online',
      'Statement of purpose (reasons for applying, career goals and expectations) for thesis programmes',
      'Two faculty recommenders, whose emails you enter online (letters you upload yourself are not valid)',
      'Official transcripts (required for PhD)',
      'Entrance exam score (ALES, GRE or GAT)',
      'English language certificate',
    ],
  },
  'summer-epfl-research-fellowships-2027': {
    eligibility: [
      'You are enrolled in a BSc, BTech, MSc, MTech or equivalent programme',
      'Your field is computer science, computer engineering, telecommunications or electrical engineering',
      'You are at least in the 2nd year of a bachelor’s',
      'PhD students are not eligible',
      'You must still be enrolled in a bachelor’s or master’s programme at the time of the fellowship',
    ],
    documents: [
      'Online registration where you choose up to three research domains',
      'CV (PDF)',
      'Transcripts of all your university studies (PDF). A printout from your university website is accepted if official ones are not ready',
      'Letter of motivation, ideally one page and no more than two (PDF)',
      'For transcripts not in English: the originals plus an English translation',
    ],
  },
  'east-west-center-graduate-degree-fellowship-2027': {
    eligibility: [
      'You are a citizen or permanent resident of the United States, or a citizen of a country in Asia or the Pacific (including Russia)',
      'You hold a 4-year bachelor’s degree or equivalent from a recognised institution',
      'You normally need a GPA of at least 3.0 out of 4.0 (or equivalent) over your last four semesters and any later study',
      'You must be admitted to a University of Hawai‘i graduate degree programme',
      'If English is not your first language, you need a TOEFL of 79, Duolingo of 95 or IELTS of 6.5',
    ],
    documents: [
      'East-West Center fellowship application form with cover letter, résumé and essays (long-range goals, biography, civic engagement, readiness for an intercultural environment)',
      'Copy of your University of Hawai‘i application acknowledgement, if you apply to UH at the same time',
      'Passport biodata page (international applicants)',
      'Three reference letters: two on academic ability and goals, one on community service or civic engagement',
      'Official transcripts from every institution you attended, in sealed envelopes from the issuing school',
      'English test scores, if required',
    ],
  },
  'ikea-foundation-switzerland-scholarships': {
    eligibility: [
      'You must not have finished your 28th year when you apply',
      'You already hold a bachelor’s degree or equivalent, and have some practical experience',
      'You live in Switzerland or have a clear link to it (for example your basic training was in Switzerland)',
      'Foreign nationals can apply only after finishing a full bachelor’s degree in Switzerland (at least three years there)',
      'For a semester abroad in a master’s, you must be enrolled at a Swiss university',
      'You apply at least four months before the programme starts, and the programme must be abroad in design, architecture or crafts',
    ],
    documents: [
      'Covering letter or letter of motivation',
      'Completed application form (online)',
      'One PDF of at most 20 pages: study description, portfolio, budget, CV, diplomas or certificates, and work references',
      'Budget with tuition, living and travel costs, the amount you ask for, and other foundations you also apply to',
    ],
  },
  'ron-brown-scholar-program': {
    eligibility: [
      'You are Black or African American',
      'You are a U.S. citizen or permanent resident',
      'You are a current high school senior (current college students cannot apply)',
      'The programme looks for academic excellence, leadership potential and community service, and considers financial need',
    ],
    documents: [
      'Online application',
      'Three essays of about 500 words each (two answer set questions, the third is on any topic)',
      'Two recommendation letters: at least one from a high school counsellor, teacher or principal, the other not from a family member',
      'High school transcript',
      'Parents’ tax returns and income details (verification is needed for semifinalists)',
      'SAT or ACT scores are not required',
    ],
  },
  'leiden-university-excellence-scholarship-lexs-2027': {
    eligibility: [
      'You hold a passport from outside the EEA or EFTA (UK passports count) and cannot get Dutch student finance',
      'You apply to a Leiden master’s programme (not a non-advanced LLM or MSc at Leiden Law School, and not one starting in February)',
      'You are among the top 10% of graduates of your previous programme (proof of ranking is not required)',
      'Your earlier study is relevant to the master’s you apply for',
      'You do not already hold a Leiden master’s degree',
    ],
    documents: [
      'Motivation letter in PDF, maximum 500 words, explaining why you should get the award',
      'Uploaded in the scholarship section of your online Leiden application (you cannot change it afterwards)',
      'A separate letter for each programme you apply to',
    ],
  },
  'tu-delft-justus-louise-van-effen-excellence-scholarship-2027': {
    eligibility: [
      'You are an international student (conditionally) admitted to a regular two-year TU Delft MSc programme',
      'You are among the top 10% of graduates of your previous programme (proof of ranking is not required)',
      'You are no older than 35 on 1 September of your first year at TU Delft',
      'Current TU Delft students and applicants with a Dutch bachelor’s degree are excluded',
      'To keep the scholarship in year two you must pass at least 48 of 60 ECTS in year one',
    ],
    documents: [
      'Complete MSc application at TU Delft',
      'Scholarship Application Form (maximum 2 A4 pages, with short essay answers)',
      'Reference letter(s) (the pages disagree on one or two, so check the current page)',
      'English test certificate, if required',
      'Everything submitted together before the scholarship deadline of 1 December 2026',
    ],
  },
  'ernst-mach-grant-worldwide-2027-28': {
    eligibility: [
      'You are a PhD student, a recent graduate (finished after 30 September 2025 at a non-Austrian university) or a postdoc at a university outside Austria',
      'You are no older than 35 when your research stay starts',
      'You are not a current student at an Austrian university',
      'You do not live permanently in Austria and did not mainly study in Austria',
      'An Austrian professor agrees to supervise you, and the project can be done in English',
    ],
    documents: [
      'Online application with every section filled in (the research proposal is written there, not uploaded separately)',
      'Written confirmation of supervision from an Austrian professor, on the OeAD template',
      'Recommendation letters on letterhead, dated, signed and stamped, no more than six months old',
      'Valid biometric passport (an ID card is accepted only for EU citizens)',
      'Documents not in English: a copy of the original plus a translation',
    ],
  },
  'hku-presidential-phd-scholar-programme-2027-28': {
    eligibility: [
      'You apply for a full-time PhD at the University of Hong Kong (every full-time PhD applicant is considered, no separate application)',
      'You hold at least an honours bachelor’s degree, plus any extra requirement of your programme',
      'Main-round applications run from 1 September to 1 December 2026',
      'HKU encourages you to also apply to the Hong Kong PhD Fellowship Scheme, through a separate online form on the RGC system by 1 December 2026',
    ],
    documents: [
      'Online PhD application to HKU',
      'Identity document: Hong Kong or Mainland ID, or passport photo page',
      'Transcripts and certificates, uploaded online (certified copies may be asked for later)',
      'Your CGPA or average mark, entered in the form',
      'Research proposal or statement of research interest',
      'Abstract of your master’s thesis and a sample research paper of up to 15 pages in English',
      'Proof of language ability is optional, or a written statement of your language ability',
    ],
  },
  'wageningen-university-scholarship-programme-and-africa-scholarship-programme-2027-28': {
    eligibility: [
      'Africa Scholarship Programme: you are a citizen of an African country',
      'You submit a complete application for an MSc programme at Wageningen by 1 December 2026',
      'You have a high GPA of 80% or more, or a First Class Honours bachelor’s degree or equivalent',
      'You must be unconditionally admitted and meet the English requirement before 1 December 2026',
      'Preference goes to students without a master’s degree. Current WUR students, pre-master’s, online MSc and double-degree students cannot apply',
    ],
    documents: [
      'Complete online MSc application with all supporting files',
      'English test result, uploaded before 1 December 2026',
      'Bachelor’s diploma, uploaded before 1 December 2026',
      'After admission: your qualifying diploma and final transcript',
      'Certified translation of your diploma if it is not in English, Dutch or German',
    ],
  },
  'rockefeller-university-phd-programme-2027': {
    eligibility: [
      'You hold a bachelor’s or master’s degree in arts or sciences, an MD, or an equivalent foreign qualification',
      'You show strong achievement in the biological, chemical, mathematical or physical sciences',
      'GRE and TOEFL scores are not requested',
    ],
    documents: [
      'Online application',
      'Statement of purpose in three parts: most meaningful research experience (750 words), scientific interests and matching faculty (250 words), how your background would enrich the community (250 words)',
      'Official transcripts from every institution attended (non-encrypted PDFs)',
      'Recommendations from three or four research sponsors',
      'CV or résumé',
      'Application fee of $50',
    ],
  },
  'neurasmus-erasmus-mundus-joint-master-in-neuroscience-2027-29-scholarship-round': {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Open the online application via the Apply now button on the Neurasmus site.",
      "Fill in your personal details, education and contact information.",
      "Upload your CV, motivation letter, transcripts, English proof and any recommendation letters.",
      "Submit before 12:00 CET on 15 December for the scholarship round. Late, paper or emailed applications are rejected.",
      "Shortlisted candidates are interviewed in mid-February and results come in March.",
    ],
    about: [
      "Neurasmus is an Erasmus Mundus Joint Master in Neuroscience coordinated through the University of Bordeaux. The 2027-29 cohort has a scholarship round and a later self-funded round.",
      "It is for graduates in natural sciences or related fields with a strong base in biology, chemistry and maths. All courses are taught in English.",
      "The scholarship round opens on 1 September and closes at 12:00 CET on 15 December. The self-funded round closes on 20 February 2027. Interviews are in mid-February and final results in March.",
    ],
    eligibility: [
      'You hold a bachelor’s degree (or equivalent) in natural sciences or a related field',
      'You understand the basics of biology, chemistry and mathematics',
      'English proof: IELTS 6.5 with no part below 6, or TOEFL iBT 93 (exempt if you studied in Canada, the USA, the UK, Ireland, New Zealand, South Africa or Australia)',
      'Applications are ranked on grades, motivation, references and English; scholarship candidates are interviewed in late January or early February',
    ],
    documents: [
      'Online application on the Neurasmus platform',
      'CV',
      'Motivation letter',
      'Academic transcripts',
      'Two recommendation letters from professors or professionals who know your work',
      'Proof of English (unless exempt)',
      'Original or certified copies of documents at final registration',
    ],
  },
  'king-s-business-school-doctoral-research-studentships-2027-28-round-1': {
    eligibility: [
      'You apply for the full-time PhD at King’s Business School (home, EU and international students can apply)',
      'You hold, or are finishing, a master’s with Merit or higher, and a 2:1 bachelor’s in a relevant subject (or overseas equivalent)',
      'A supervisor must be willing to supervise you, and you should say in the interview that you want the studentship',
      'You must live in the UK during your studies (short fieldwork trips abroad are fine)',
      'Round 1 closes 1 December 2026 at 17:00; round 2 closes 1 June 2027',
    ],
    documents: [
      'Application through King’s Apply',
      'Research proposal of 1,500 words',
      'Name of your preferred supervisor',
      'Personal statement of 500 words',
      'One recent academic reference',
      'Sample of written work, usually your master’s dissertation',
      'Degree transcripts with module marks',
      'English test certificate, unless exempt',
      'Details of how you will fund your studies',
    ],
  },
  'university-of-pennsylvania-biomedical-graduate-studies-phd-2027-incl-epidemiology': {
    eligibility: [
      'You hold, or will hold by the time you start, a bachelor’s degree',
      'Applicants with an MD, PhD or other professional degree can apply but get no BGS funding',
      'You choose one graduate group within Biomedical Graduate Studies',
      'GRE scores are not required or accepted',
      'If English is not your first language, you need TOEFL, IELTS or Duolingo (no minimum score), unless your degree is from a US or approved English-taught institution',
    ],
    documents: [
      'Online application, submitted by 1 December at 11:59 PM ET',
      'Personal statement of about 500 words',
      'Research statement of about 1,000 words',
      'Community statement of 150 to 200 words',
      'Résumé or CV (without GPA or Latin honours)',
      'Three letters of recommendation, at least one from a research mentor',
      'Transcripts from all institutions attended',
      'English test score, if required',
    ],
  },
  'university-of-michigan-seas-phd-in-environment-and-sustainability-fall-2027': {
    eligibility: [
      'You apply to the PhD at the School for Environment and Sustainability for Fall 2027 (deadline 1 December 2026)',
      'There is no minimum GPA and no required coursework, but your background must fit your topic and methods',
      'A master’s degree is not required, though most admitted students have one',
      'GRE scores are not required or accepted',
      'Non-native English speakers need TOEFL or IELTS unless they qualify for a Rackham exemption',
      'SEAS strongly recommends contacting faculty before you apply',
    ],
    documents: [
      'Online application through Rackham Graduate School',
      'Statement of purpose of about 1,000 words',
      'Personal statement (optional)',
      'CV',
      'Transcripts for each degree finished or in progress',
      'Three letters of recommendation',
      'Writing sample of about 30 pages that you wrote yourself',
      'English test scores, if required',
      'Application fee (reduced to $50 for international applicants; none for domestic)',
    ],
  },
  'university-of-notre-dame-phd-in-sustainable-development-fall-2027': {
    eligibility: [
      'You apply for the PhD in Sustainable Development for a Fall 2027 start (deadline 1 December 2026)',
      'You show a strong academic base in relevant fields',
      'You show commitment to global challenges in sustainable development',
      'Non-native English speakers need TOEFL, IELTS or Duolingo scores',
      'The programme is fully funded for five years',
    ],
    documents: [
      'Online application through the Notre Dame Graduate School portal',
      'Statement of purpose',
      'Academic transcripts',
      'GRE scores (listed on the page; check with the programme whether they are waived)',
      'TOEFL, IELTS or Duolingo scores, if English is not your first language',
      'Writing sample',
      'Three letters of recommendation',
    ],
  },
  'imperial-college-london-computing-phd-studentships-april-october-2027-entry': {
    eligibility: [
      'You normally hold a First Class or Distinction master’s degree (or equivalent) in computer science, mathematics or a related field',
      'A bachelor’s alone is not normally enough, but you can apply to do an MSc in the Department first',
      'Your bachelor’s is also assessed, normally at 2:1 UK equivalent or above',
      'You meet Imperial’s Standard English language requirement',
      'You choose the “Computing Research” degree when you apply',
    ],
    documents: [
      'Online application (no application fee)',
      'Full transcripts for your bachelor’s and master’s degrees with subject results',
      'CV, with web links to any publications',
      'At least two reference letters about your suitability for research',
      'Personal statement of 1 to 2 pages',
      'Research statement of 3 to 4 pages',
      'Proposed research topic and supervisor (listing 3 to 4 supervisors is recommended)',
      'Statements must be written by you without generative AI tools',
    ],
  },
  'ikea-foundation-switzerland-project-and-work-grants': {
    eligibility: [
      'You are no older than 35 when you apply',
      'You apply within seven years of finishing your bachelor’s degree',
      'You live in Switzerland or can show a close link to the country',
      'The project must be in architecture, design, or arts and crafts',
      'Work already started or finished is not considered; apply at least four months before it starts',
      'Not funded: bachelor projects, doctoral research, fashion collections and interior fit-outs',
    ],
    documents: [
      'Covering letter or letter of motivation',
      'Completed application form with project description, a reference person and your Swiss link',
      'One PDF of at most 20 pages: project description, portfolio, budget, CV, reports or diplomas, and work references',
      'Full project budget, showing the amount you ask for and any other foundations you applied to',
    ],
  },
  'iea-research-policy-grant-for-early-career-researchers-2027': {
    eligibility: [
      'You are a current PhD candidate (with a supervisor’s support), or you earned your first doctorate in the last five years',
      'Doctorate holders need at least one published paper that uses data from IEA’s large-scale studies (TIMSS, PIRLS, ICCS, ICILS)',
      'You can do quantitative secondary analysis of IEA data',
      'Your project uses data from several EU countries and is relevant to EU policy',
      'You can show English proficiency. All nationalities may apply',
    ],
    documents: [
      'Online application on IEA’s Grants Platform (stage one closes 1 December 2026, 23:59 CET)',
      'Structured abstract of up to 500 words',
      'CV with your publication record',
      'Proof of your degree or doctoral enrolment',
      'Supervisor letter, if you are a PhD candidate',
      'Evidence of English proficiency',
    ],
  },
  'climate-intervention-environmental-impact-fund-cieif-2026-grants': {
    eligibility: [
      'You study the environmental impact of a proposed climate intervention field test (no basic research or implementation funding)',
      'The technology is ready for field testing and could scale to a global level',
      'Not covered: stratospheric solar radiation management, carbon capture and storage, direct air capture, and adaptation, clean energy or emissions reduction projects',
      'Nonprofits, including universities, get top priority. Businesses can apply. Individuals and student projects are not funded',
      'You commit to publishing the results',
    ],
    documents: [
      'Proposal of at most 20 single-spaced pages in English (no standard form)',
      'Contact details and short biographies of all personnel, and a description of the applying organisation with its website',
      'Full description of the field test, earlier research, siting and expected technical, environmental, economic, social and health challenges',
      'The government permits or approvals needed',
      'List of your earlier publications on feasibility and scale-up',
      'At least two independent consulting firms able to support the impact analysis',
      'Plan and rough budget for the $75,000 grant',
      'All other funding sources for the work',
      'Description of any insurance that may cover the field test',
      'Confirmation that you will publish the results',
    ],
  },
  'turtle-conservation-fund-grants-december-2026-round': {
    eligibility: [
      'Your project is about tortoises or freshwater turtles (not marine turtles)',
      'Priority goes to Critically Endangered and Endangered species; Data Deficient and Not Evaluated species can also apply',
      'Organisations and individuals can apply',
      'Grants are up to US $5,000; requests of $3,000 or less are encouraged for pilot surveys and new conservationists from developing countries',
      'Overhead costs are not funded, and you must get all permits before work starts',
    ],
    documents: [
      'Proposal on the TCF Proposal Template, about 15 pages without literature cited, 12-point type, in English',
      'CV of each applicant, at most 5 pages each',
      'Total file size under 5 MB',
      'Declaration that you will obtain all required permits',
    ],
  },
  'japan-foundation-japanese-studies-fellowship-2027-28': {
    eligibility: [
      'Your research is in the humanities or social sciences and relates to Japan (natural sciences, medicine and engineering are excluded)',
      'You are a doctoral candidate who finished or will finish coursework (4 to 12 month stay), or a researcher with a PhD or equivalent experience',
      'You are a citizen or permanent resident of a country with diplomatic relations with Japan, and live there',
      'You have a host in Japan arranged by the deadline, and arrive between 20 June 2027 and 20 March 2028',
      'Master’s and undergraduate students are excluded; Southeast Asia–based applicants use the JF-JSA-ASEAN programme',
      'Priority goes to applicants under 35 and those who can research in Japanese',
      'Past Japan Foundation fellows must wait three years (one year after a short stay)',
    ],
    documents: [
      'Application form, applicant information form and project information form',
      'Project abstract of 200 words or less',
      'Two reference forms from two people who are not your advisor in Japan',
      'Letter of affiliation form completed by your advisor or research associate in Japan',
      'Japanese-language ability assessment form (doctoral candidates only)',
      'CV and list of research achievements (optional)',
      'Submitted through the online portal by 1 December 2026 (a separate site for US applicants)',
    ],
  },
  'brookings-echidna-global-scholars-program-2027': {
    eligibility: [
      'You are a mid-career leader committed to better learning and life outcomes for girls, young women and gender non-conforming people in the Global South',
      'You have strong ties to a Global South country and intend to return there',
      'You hold a master’s degree or higher, in education, development, public policy, economics or a related social science or humanities field',
      'You have at least 10 years of experience in research, academia, nonprofits, community groups or government',
      'You are proficient in English',
    ],
    documents: [
      'Cover letter',
      'CV',
      'Questionnaire',
      'Research project proposal of 3 to 5 pages aimed at improving outcomes for girls, young women and gender non-conforming people',
    ],
  },
  'knight-wallace-fellowship-2027-28-international-applicants': {
    eligibility: [
      'You have at least five years of experience in journalism',
      'You work now for a news organisation or as an independent journalist',
      'International applicants use the international portal (applications in the U.S. portal are not considered)',
      'You write all your own submissions, without AI help',
      'Finalists are interviewed in January and February',
    ],
    documents: [
      'Résumé',
      'Project summary of 60 words or less',
      'Personal statement of up to 1,500 words',
      'Three work samples from the past three years',
      'Phase two, only for semifinalists: references and more work samples if asked',
    ],
  },
  // Checked 2026-11-21 against each call’s official page.
  "university-of-westminster-international-postgraduate-excellence-award-january-2027": {
    eligibility: [
      "You pay overseas (international) fees",
      "You hold an offer for a full-time master’s starting in January 2027",
      "You have at least a UK 2:1 degree or the equivalent",
      "The award is based mainly on academic excellence",
      "Professional courses, doctorates, online courses and PG Certificates or Diplomas are not covered",
      "You cannot also get another fee discount, such as the International Early Acceptance Award",
    ],
    documents: [
      "Online scholarship application (use “Apply now” on the scholarship page)",
      "Your offer of a place on the master’s course",
    ],
  },
  "dia-al-azzawi-prize-for-public-art-2026-cycle": {
    eligibility: [
      "The project is a public artwork, such as a mural, sculpture, monument, installation, public space or graffiti",
      "It was completed between 1 January 2019 and 31 December 2025",
      "It is based in one of the Arab countries the prize lists",
      "It can be one artwork or a group of works shown as one public art project",
      "Gallery or indoor shows do not count unless they are part of a wider public space project",
      "Individuals and teams from art, architecture, design, urbanism and landscape can apply",
    ],
    documents: [
      "Completed submission form (download it from the prize page)",
    ],
  },
  "start-up-energy-transition-set-award-2027": {
    eligibility: [
      "Your company was founded in August 2016 or later",
      "The company is registered, or in the process of registering",
      "Your solution is past the idea stage and shows at least a proof of concept",
      "You have a client or a partner, or a working prototype (hardware is usually at TRL 4 or above)",
      "You apply to only one award category",
      "Everything is in English",
    ],
    documents: [
      "The full online application form (partly filled forms are rejected)",
      "Evidence of a client or partner, or of a working prototype",
    ],
  },
  "university-of-calgary-international-entrance-scholarships-fall-2027-high-school-prestige-awards": {
    eligibility: [
      "You are an international student starting first year of an undergraduate degree in fall 2027",
      "You meet the university’s English language requirement",
      "The Prestige Awards list a minimum 90% admission average on transcripts received by the deadline",
      "The $20,000 award can be renewed if you keep a GPA of 2.60 or more over at least 24 units a year",
    ],
    documents: [
      "Application for admission to the University of Calgary (opens 1 October)",
      "Prestige Award application in your Student Centre, including essay-style questions",
      "High school transcripts received by the deadline",
    ],
  },
  "harvard-environmental-fellows-program-2027": {
    eligibility: [
      "You hold a PhD or similar terminal degree received between May 2023 and August 2027",
      "You must have filed your dissertation before starting in September 2027",
      "Your degree can be from any university in the world, and international applicants are welcome",
      "You need a Harvard faculty member as your host",
      "Your project must be clearly different from your PhD work and your host’s current research",
      "You must live in the Cambridge area during the fellowship",
    ],
    documents: [
      "Research proposal of about five pages",
      "Letter from your Harvard faculty host",
      "Three recommendation letters (host and recommendation letters are due 11 December 2026)",
      "Online application, due 1 December 2026",
    ],
  },
  "nieman-fellowship-2027-28-international-applicants": {
    eligibility: [
      "You are not a U.S. citizen (international applicants have a 1 December deadline)",
      "You have at least five years of full-time experience as a working journalist, freelancers included",
      "Student work does not count, and public relations or non-media jobs are not eligible",
      "You read, write and speak English fluently",
      "There is no age limit and no degree is needed",
    ],
    documents: [
      "Online application",
      "Personal statement essay",
      "Study proposal essay",
      "Professional profile and study proposal summary",
      "Work samples",
      "Three confidential recommendation letters",
    ],
  },
  "simons-institute-research-fellowships-fall-2027-diffusion-generative-modeling": {
    eligibility: [
      "You are an early-career researcher whose PhD was awarded no more than five years before the 2027–28 academic year",
      "Current postdocs and junior faculty can apply",
      "PhD students can apply only if they will finish their PhD before the programme starts",
      "The fellowship is for the Fall 2027 programme on diffusion and generative modelling",
    ],
    documents: [
      "One PDF with a cover letter, a CV with a full publication list, and a research statement",
      "Names of three recommenders (the system emails them to send letters)",
    ],
  },
  "belfer-center-energy-climate-and-technology-policy-fellowship-2027-28": {
    eligibility: [
      "You are a predoctoral candidate, a recent PhD, a visiting scholar or a junior faculty researcher",
      "Your work relates to energy, climate and technology policy",
      "Postdoctoral fellows commit to a full-time appointment",
      "The appointment lasts one academic year",
    ],
    documents: [
      "CV or résumé",
      "Research statement of 3 to 5 pages (question, link to policy, planned outputs, project plan)",
      "Writing sample under 50 pages, written only by you in English",
      "Contact details for three recommenders, with letters due 15 December",
      "State whether you want full or partial funding and list other funding sources",
    ],
  },
  "belfer-center-geopolitics-of-energy-fellowship-2027-28": {
    eligibility: [
      "You are a predoctoral candidate or a recent PhD",
      "Your work relates to the geopolitics of energy",
      "The fellowship runs for the 2027–28 academic year",
    ],
    documents: [
      "CV or résumé",
      "Research statement of 3 to 5 pages",
      "Writing sample under 50 pages, written only by you in English",
      "Contact details for three recommenders",
      "Transcript (only for predoctoral applicants)",
    ],
  },
  "shorenstein-postdoctoral-fellowship-on-contemporary-asia-2027-28-stanford-aparc": {
    eligibility: [
      "You have a recent PhD awarded no more than three years before the fellowship starts",
      "Your dissertation must be approved for conferral by 30 June 2027, with degree proof by 31 August 2027",
      "Your research is on political, economic or social change in Asia-Pacific, or international relations in the region",
      "The fellowship is one academic year starting in fall 2027, and two places are offered",
    ],
    documents: [
      "Completed online application form",
      "CV (PDF)",
      "Research statement of up to five double-spaced pages, with the planned research and a publishable product (PDF)",
      "Letters of recommendation, to arrive by the deadline",
    ],
  },
  "neukom-postdoctoral-fellowship-2027-dartmouth": {
    eligibility: [
      "You have a PhD (any subject), a DMA or an MFA, expected by 1 September 2027",
      "Your research strongly involves computation",
      "You show interest in working across subjects",
      "Current Dartmouth postdocs and fellows can apply",
      "The fellowship lasts two years, with a possible third",
    ],
    documents: [
      "CV and publications list",
      "Research statement of up to two pages",
      "Description of the Dartmouth departments and faculty you want to work with",
      "Three referee letters, sent through the links your referees receive",
      "Optional: a writing sample, a teaching statement and a cover letter",
    ],
  },
  "asia-health-policy-postdoctoral-fellowship-2027-28-stanford-aparc": {
    eligibility: [
      "You are no more than three years past your PhD, or six years past your MD, at the start date",
      "Your degree must be approved for conferral by 30 June 2027",
      "You live at Stanford for the full appointment (at least 10 months)",
      "Your research is on health policy in Asia",
    ],
    documents: [
      "Cover letter (PDF)",
      "CV (PDF)",
      "Research statement of up to five double-spaced pages, with the planned research and a publishable product (PDF)",
      "Two letters of recommendation, sent to the programme contact",
    ],
  },
  "bogliasco-fellowship-fall-2027-session": {
    eligibility: [
      "You work in a creative or scholarly field, such as archaeology, literature, music or visual arts",
      "You show strong achievement for your career stage",
      "You are not enrolled in a degree programme when you apply",
      "You speak conversational English",
      "Past fellows must wait five years before applying again",
    ],
    documents: [
      "Online application only (mail and email are not accepted)",
      "Short CV of up to three pages",
      "One-page project description in English",
      "Three work samples, usually from the last five years",
      "Two reference letters uploaded by your referees (a third is optional)",
      "Application fee of $30, or $45 after the early deadline",
    ],
  },
  "imperial-college-business-school-phd-scholarship-september-2027-entry": {
    eligibility: [
      "UK applicants need at least an upper second class degree and a master’s with Merit or Distinction",
      "Strong GMAT or GRE scores (the 90th percentile or higher is considered strong)",
      "English language level of IELTS 7.0 overall with 6.5 in each part, or equal",
      "An interview is part of the selection",
    ],
    documents: [
      "Current CV",
      "Statement of purpose, one to two A4 pages",
      "Full degree transcripts",
      "Contact details for two academic referees, and their references",
      "GMAT or GRE score (applications without one are incomplete)",
      "Evidence of English proficiency",
      "All documents must arrive by midnight UK time on 2 December 2026",
    ],
  },
  "oxford-ubs-centre-for-applied-ai-dphil-scholarships-2027": {
    eligibility: [
      "You meet the entry requirements for your chosen Oxford doctoral degree",
      "Business School projects need a strong background in finance, economics, management, operations research or quantitative social science",
      "Computer Science and Engineering projects need a strong computing or maths background",
      "You show a commitment to research in applied artificial intelligence",
      "You start in October 2027",
    ],
    documents: [
      "Application for the DPhil through the University of Oxford online portal",
      "The reference code for your research pathway, quoted in the application",
    ],
  },
  "john-s-knight-journalism-fellowships-at-stanford-2027-28-international": {
    eligibility: [
      "You have at least five years of professional experience (student work and internships do not count)",
      "You are a journalist, a news organisation strategy or operations worker, or work for a group supporting journalists",
      "Freelancers need more than half of their work in journalism",
      "You are not seeking a degree, and you are not in public relations, government or full-time academia",
      "Citizens of countries where the U.S. has paused J visas cannot receive an offer",
      "Materials are in English",
    ],
    documents: [
      "Online application form with essays (path to journalism, a proud accomplishment, leadership, what you want to learn from others)",
      "Résumé",
      "One work example (an English summary if it is in another language)",
      "Contact details for three professional references",
    ],
  },
  "stanford-cisac-fellowships-2027-28": {
    eligibility: [
      "You are currently in a PhD programme, or a postdoc or junior researcher",
      "Pre-doctoral applicants outside their final year are rarely accepted",
      "Non-U.S. citizens can apply, and a visa is available",
      "Applicants with no funding request are reviewed together with those who ask for funding",
      "Mid- or late-career professionals should email the programme first",
      "All materials are in English",
    ],
    documents: [
      "Completed online application form",
      "Résumé or CV",
      "Graduate school transcript (unofficial is fine; for pre- and postdoctoral applicants)",
      "Research project description of up to 1,500 words",
      "Research abstract of up to 200 words",
      "Writing sample of up to 50 pages",
      "Letters of recommendation, uploaded or emailed to the programme",
    ],
  },
  "lse-mphil-phd-law-2027-28-lse-phd-studentships": {
    eligibility: [
      "You hold an LLM or another master’s with an average mark of 70% (distinction or first class), or equal",
      "You can apply while finishing a master’s, but those without final grades by the end of July are not eligible unless they already hold another master’s at the required grade",
      "You name three possible supervisors from LSE permanent faculty, at least two from the Law School",
    ],
    documents: [
      "Transcripts for existing and pending qualifications",
      "Statement of academic purpose",
      "References",
      "CV",
      "Outline research proposal of up to 1,500 words",
      "Sample of written work",
    ],
  },
  "lse-mres-phd-political-science-2027-28-lse-phd-studentships": {
    eligibility: [
      "You have an undergraduate degree at 65 or above plus a taught master’s in political science or a close subject, or equal",
      "English at LSE’s Higher level, unless your first language is English or your last degree was fully in English",
      "GRE or GMAT scores are not required",
      "The deadline of 3 December 2026 also counts for funding",
    ],
    documents: [
      "Transcripts for each qualification, including pending ones",
      "Statement of academic purpose",
      "CV",
      "Outline research proposal of about 2,000 words including bibliography",
      "Sample of written work (a degree essay of 3,000 to 5,000 words, or an extract)",
      "Two references",
      "Evidence of English if needed",
    ],
  },
  "lse-mres-phd-international-development-2027-28-lse-phd-studentships": {
    eligibility: [
      "You hold, or are working towards, a taught master’s with 65 or above overall and in the dissertation, or equal",
      "You can apply while your master’s marks are pending",
      "English at LSE’s Higher level",
      "GMAT or GRE is highly recommended but not required",
      "Applications without a research proposal are not considered",
    ],
    documents: [
      "Academic record and transcripts",
      "Statement of academic purpose",
      "References",
      "CV",
      "GRE or GMAT score (recommended)",
      "Outline research proposal of 1,500 to 2,000 words, with a title, a short summary and names of proposed supervisors",
      "Sample of written work",
    ],
  },
  "kyoto-university-international-undergraduate-program-kyoto-iup-october-2027-enrolment": {
    eligibility: [
      "You are not a Japanese citizen, and you will have “Student” status when you enrol",
      "You will have finished 12 years of schooling by 30 September 2027, or hold an IB, Abitur, French Baccalaureate, A Levels or European Baccalaureate",
      "You will be at least 18 by 1 April 2028",
      "You do not need to know Japanese when you apply",
      "You show English with TOEFL iBT or IELTS (at the minimum scores in the guidelines), or Form C",
      "Applicants using the “recognised equivalent” route send screening documents in English between 1 July and 19 October 2026",
    ],
    documents: [
      "Application Forms A to D",
      "Form B, the evaluation, from a school staff member or a third party",
      "Official transcripts for all of secondary school, and university transcripts if you attended",
      "TOEFL iBT or IELTS result, or Form C",
      "Certified English translations of any other-language documents",
      "Online application, open 2 November to 3 December 2026 (5 p.m. Japan time)",
    ],
  },
  "wildlife-photographer-of-the-year-2027": {
    eligibility: [
      "Adult competition: you are 18 or older on the closing date, 3 December 2026",
      "The Young competition is for entrants 17 or younger on the closing date",
      "Photos show wild, non-captive animals, plants, fungi, landscapes or habitats",
      "AI-generated images, baiting or luring are not allowed",
      "Photos must have been taken in the last five years",
      "People who organise or judge the competition, and museum or sponsor staff, cannot enter",
      "The rules published are for the 2026 round, so check the 2027 rules",
    ],
    documents: [
      "Online account on the competition website",
      "Up to 25 photos as JPEG files, 1920 pixels on the longest side, Adobe RGB",
      "Entry fee of £35 for adults (free for 26 and under, and for photographers from listed countries)",
      "Original or RAW files, if you are shortlisted",
    ],
  },
  "cardiff-business-school-125th-anniversary-scholarship-january-2027-entry": {
    eligibility: [
      "You are an international (overseas fee) student",
      "You start an eligible MSc at Cardiff Business School in January 2027",
      "The award is £10,000",
      "You are considered automatically, with a deadline of 4 December 2026",
    ],
    documents: [
      "Your application to the eligible MSc course (no separate scholarship form is described)",
    ],
  },
  "university-of-manchester-africa-futures-doctoral-scholar-awards-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Full international tuition fees for 3.5 years",
      "Stipend at the UKRI minimum rate (£21,805 for 2026/27)",
      "Research Training Support Grant of up to £2,500 per year",
    ],
    howToApply: [
      "Write your own research proposal or choose an advertised project in the Faculty of Science and Engineering.",
      "Contact a supervisor and make sure the supervisory team knows you want to be considered for the award.",
      "Submit your PhD application by 4 December 2026 and pick the Africa Futures Scholarship in the funding section.",
      "Your department nominates candidates, and nominees are invited to interview.",
      "Join the Zoom interview, expected in the week of 22 February 2027, with a short verbal presentation and standard questions.",
    ],
    about: [
      "The Africa Futures Doctoral Scholar Awards are run by the Faculty of Science and Engineering at the University of Manchester. They fund PhD students from Africa to carry out research with real impact, developed with African partners and focused on African contexts.",
      "The award is for international students who live in an African country, including North and southern Africa. A faculty panel assesses nominations on project strengths such as links to the Sustainable Development Goals, African institutional support and co-design. Preference goes to candidates from Least Developed or Lower Middle Income Countries.",
      "Applications close on 4 December 2026. Interviews are expected in the week of 22 February 2027. Recipients are asked to take part in a few promotional activities.",
    ],
    eligibility: [
      "You are an international-fee student whose home is in an African country, where you mainly lived in the last five years",
      "Your PhD is supervised by staff in the Faculty of Science and Engineering",
      "You meet the usual PhD entry requirements (a 2:1 degree, or a 2:1 plus a relevant master’s at merit)",
      "You meet the English requirement, for example IELTS 6.5 overall",
      "You need a supervisor who will nominate you",
      "Projects that tackle development goals relevant to Africa are preferred",
    ],
    documents: [
      "PhD application by 4 December 2026, saying in the funding section that you want the Africa Futures Scholarship",
      "Your own research proposal, or a choice of an advertised project",
      "Short verbal presentation at the interview (by Zoom, week of 22 February 2027) if you are nominated",
    ],
  },

  // Checked 2026-11-22 against each call’s official page.

  "idcore-engd-in-offshore-renewable-energy-2027-entry-overseas-places": {
    eligibility: [
      "You hold a UK first class honours degree or an international equivalent",
      "A UK 2:1 plus an MSc with distinction, with substantial relevant work experience, may also be considered",
      "If you are not a national of a majority English-speaking country, your degree must be no more than five years old on the 1st of the month the programme starts",
      "Your degree was taught and assessed in English, or you meet the English requirement another approved way",
      "You can study full time for four years from September 2027 (joint degree of Edinburgh, Exeter, Strathclyde and Swansea)",
    ],
    documents: [
      "Online application through the University of Edinburgh Degree Finder (no application fee)",
      "Degree certificates and transcripts, with English translations if needed",
      "A one-page cover letter explaining why you want to join (leave the personal statement field blank)",
      "CV",
      "Two references, ideally one academic and one from an employer, signed, dated within 12 months and on letterhead",
    ],
  },

  "inlaks-asia-art-archive-art-grant": {
    eligibility: [
      "You are an Indian citizen living in India",
      "You were born between 1 January 1990 and 1 January 2000",
      "Collectives can apply if every member is an Indian citizen under 35",
      "You have never received an Inlaks grant, award or residency",
      "Your proposal can extend a project you already work on; you do not have to hand in finished work at the end",
    ],
    documents: [
      "Everything in one PDF or ZIP file of up to 25MB",
      "Two-page CV",
      "Artist statement of up to 500 words",
      "Project proposal of up to 1,500 words with a description, timeline, budget and the archives or people you want to access",
      "Portfolio of three to five recent projects (audio and video can be linked from YouTube or Vimeo)",
    ],
  },

  "berlin-mathematical-school-phase-i-master-s-scholarship-2027": {
    eligibility: [
      "You finish a bachelor’s degree by summer 2027 (Phase I leads to a master’s degree)",
      "Your studies are in mathematics or a closely related subject",
      "You can show English language skills",
      "You start in October 2027 at one of the three Berlin universities",
    ],
    documents: [
      "Online application (no paper copies)",
      "Personal statement (motivation letter)",
      "CV",
      "All your university transcripts and degrees, including the back page if it shows the grading scale",
      "Official English or German translations of any document in another language",
      "Proof of English",
      "Two recommendation letters, which your referees upload themselves after BMS emails them",
    ],
  },

  "max-planck-schools-phd-programmes-2027-cognition-matter-to-life-photonics-biomedical-ai": {
    eligibility: [
      "Cognition: a bachelor’s or master’s degree in a related area such as neuroscience, psychology or AI",
      "Matter to Life: a bachelor’s in natural science or engineering (or a master’s); at least half your credits in natural sciences or maths, and a grade of 1.7 or better on the German scale or top 5% of your class",
      "Photonics: a master’s with substantial physics, engineering or related coursework (a preliminary transcript is accepted if you have not finished)",
      "Biomedical AI: a master’s, or one finished before the start, in computer science, maths, statistics, engineering, physics or a related field (life scientists need strong computing skills)",
      "Proof of English",
    ],
    documents: [
      "Online application on the website of the school you choose",
      "Degree certificates and official transcripts",
      "CV (up to two pages for Cognition)",
      "Motivation letter (one page for Cognition, up to 500 words for Photonics, the portal template for Matter to Life)",
      "Contact details of two referees (not needed for Matter to Life, which accepts no reference letters)",
      "Passport or ID copy (Cognition and Biomedical AI)",
      "Proof of English",
    ],
  },

  "tfmasa-erasmus-mundus-joint-master-2027-29-transfers-fluids-materials-in-aeronautical-and-space-applications": {
    eligibility: [
      "You hold, or will hold before the programme starts, a bachelor’s degree (180 ECTS or equivalent) in mechanics, physics or a closely related field",
      "You have strong transcripts (the programme is highly selective)",
      "You can show English, for example IELTS Academic 6.5 with no band below 6, or TOEFL iBT 93",
      "The English test must be no more than three years old",
    ],
    documents: [
      "Online application on the TFMASA eMundus platform, filled in in English",
      "Europass CV",
      "One-page motivation letter",
      "Recent reference letters on official letterhead",
      "Transcripts and diplomas with English translations (an official translation is not needed yet)",
      "Proof of English",
      "Files must be PDF or JPG and no bigger than 5 MB each; you cannot edit after you submit",
    ],
  },

  "international-trans-fund-11th-grant-cycle-seed-and-thrive-grants": {
    eligibility: [
      "Your group is trans-led: trans people hold the key decision-making roles and make up at least 75% of staff, board or decision-makers",
      "Groups under 75% must show how trans people lead decisions on budget and strategy",
      "Your annual budget is under USD 100,000",
      "You apply as a group, not as an individual",
      "Your work improves the lives and rights of trans people and supports the wider movement",
      "SEED grants (USD 10,000 to 25,000) are for groups that never had ITF funding; THRIVE grants (USD 25,000 to 50,000) are for past SEED grantees",
      "You can apply for only one grant type in this cycle",
    ],
    documents: [
      "Organisation profile and online application in ITF’s grants portal",
      "Written application or a video (English, French, Russian, Spanish or Simplified Chinese)",
      "Last year’s total spending and your current operating budget in USD",
      "List of outside funders from the past two years",
      "Two references who know your work",
      "Registration is asked about but is not required",
    ],
  },

  "jf-nichibunken-fellowship-2027-28": {
    eligibility: [
      "You hold a PhD received within six years of 1 April 2027",
      "Your research is in the humanities or social sciences and looks at Japanese culture in an international, interdisciplinary way",
      "You are a citizen or permanent resident of a country that has diplomatic relations with Japan, and you live there",
      "You have arranged a host researcher in Japan by the deadline",
      "You are not using the fellowship for political or religious purposes or mainly to study Japanese",
      "You have no other grant covering travel and stay in Japan at the same time",
      "Your stay is between 6 and 24 months, starting between September 2027 and March 2028",
    ],
    documents: [
      "Application form, applicant information and project information, including an abstract of 200 words or less",
      "CV and list of research achievements (optional)",
      "Two reference forms from two different people",
      "Letter of affiliation from your host researcher in Japan",
      "Submitted online by 1 December 2026, 1 p.m. Japan time",
    ],
  },

  "stanford-next-asia-policy-lab-postdoctoral-fellowships-2027-29": {
    eligibility: [
      "You will have received your PhD within three years of the fellowship start date",
      "Your dissertation is approved by 30 June 2027",
      "You send proof that your degree was conferred by 31 August 2027",
      "You choose one of the four research tracks",
      "The appointment is two years, and may be extended",
    ],
    documents: [
      "Online application form",
      "Letter of request (PDF) describing your research and experience, including plans for single-author and co-authored publications",
      "CV of no more than two pages, with your list of publications",
    ],
  },

  "ectrims-postdoctoral-research-fellowship-2027": {
    eligibility: [
      "You hold, or are a candidate for, an MD, PhD, ScD or equivalent, finished before the fellowship starts",
      "You are a scientist or physician working on multiple sclerosis research",
      "Any nationality can apply, but you must train in a European laboratory or clinic",
      "You have not worked at the host institution or under the proposed mentor before",
      "Fewer than about five years of postdoctoral experience is advised, and most successful applicants are under 40",
    ],
    documents: [
      "Online application on the ECTRIMS system by 1 December 2026, 23:59 CET",
      "CV and bibliography on ECTRIMS’ biographical sketch form",
      "Career plans statement (one page)",
      "Research project description of up to six pages",
      "Abstract of 250 words",
      "Proof of the language of the training site, such as a language certificate",
      "Letter of endorsement and a CV from your proposed mentor",
      "Support letter from the host department chair and the signed ECTRIMS payment rules form",
      "Three reference letters, one from the proposed mentor",
    ],
  },

  "european-prize-for-women-innovators-2027": {
    eligibility: [
      "You are a woman and apply as a person, not as a company",
      "You founded or co-founded a company or organisation registered in an EU country, an overseas territory or a Horizon Europe associated country",
      "The company was registered at least a year before the call year",
      "You have not already won an EU or Euratom prize for the same activities",
      "Rising Innovators category: you are under 35 at the start of the call year (the other categories have no age limit)",
      "You can enter only one category",
    ],
    documents: [
      "Online application on the EU Funding & Tenders Portal, submitted by 1 December 2026, 17:00 CET",
      "One application for the category you qualify for (Women Innovators, Rising Innovators or EIT Women Leadership)",
    ],
  },

  "newberry-library-short-term-fellowships-2027-28": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "$3,000 per month for housing, travel and living costs in Chicago",
      "Most fellowships last 1 month; the Jody Enders Fellowship lasts 2 months; the Allen and Cappon fellowships last 1 to 2 months",
    ],
    howToApply: [
      "Confirm your project needs Newberry collection items.",
      "Use the Apply Now link on the Newberry short-term fellowships page before 4 December 2026.",
      "Check the How to Apply page for the materials list, or email research@newberry.org with questions.",
      "Plan your stay within the 15-month window from June 2027 to August 2028. The Newberry does not provide housing.",
    ],
    about: [
      "The Newberry Library in Chicago offers Short-Term Fellowships for 2027–28 to researchers who need its collections. Fellows come to Chicago to work with the library’s rare materials.",
      "The awards are open to PhD holders at any career stage and to PhD candidates who have reached ABD status. Curators, librarians and independent scholars are welcome. Any field can apply if the project needs specific Newberry items.",
      "Fellows receive $3,000 per month, with most awards lasting one month. You can start at any point from June of the award year through the following August. Applications close on 4 December 2026.",
    ],
    eligibility: [
      "You hold a PhD at any career stage, or you are a PhD candidate with all-but-dissertation status",
      "Curators, librarians and independent scholars can also apply",
      "Your project needs specific Newberry collection items",
      "Some awards have extra conditions, such as Midwest Modern Language Association membership or a Renaissance Studies consortium institution",
      "Chicago-area applicants should explain why they need a fellowship to use the collections",
    ],
    documents: [
      "Online application through SlideRoom",
      "Project abstract and project description (up to 1,500 words on the general page)",
      "List of the collection items you plan to use, up to 300 words",
      "Short selected bibliography of secondary sources",
      "CV",
      "One letter of recommendation, in English",
    ],
  },

  "ism-international-student-case-competition-2027": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Form a team of up to four full-time students and find a faculty advisor.",
      "Submit your team’s interest form by 4 December 2026. Each university can have up to two teams.",
      "Prepare your case analysis using only public-domain sources and make an 8–12 slide presentation deck.",
      "Submit your case materials by 5 February 2027. No changes are allowed afterwards.",
      "Finalists present at ISM World, 16–18 May 2027, with conference registration paid by ISM.",
    ],
    about: [
      "The ISM International Student Case Competition is run by the Institute for Supply Management. It is held alongside the ISM World Conference, 16–18 May 2027. Teams solve a real supply management industry challenge.",
      "It is open to teams of up to four full-time undergraduate or graduate students in supply chain, business, finance or related fields. Teams need a faculty advisor and can represent US or international universities. Each university can enter up to two teams.",
      "Financial awards go to the first, second and third place teams. ISM pays the conference registration fees for students chosen for the final round. Entry closes on 4 December 2026.",
    ],
    eligibility: [
      "You are a full-time student in supply chain management, business, finance or a related field",
      "Your team has up to four members; undergraduates and graduates can mix",
      "You are not a teaching assistant or faculty member at the university",
      "Your team has a faculty advisor, who can guide you but cannot help write the case solution",
      "Each university can send up to two teams",
      "Your team can attend and register for ISM World 2027 on 16 to 18 May 2027",
    ],
    documents: [
      "Team interest form submitted by 4 December 2026",
      "Name of your faculty advisor",
    ],
  },

  "acumen-southeast-asia-fellowship-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Program costs covered, including lodging, food and travel for in-person immersives",
      "Access to the Foundry community of 2,000+ social innovators",
      "No stipend",
    ],
    howToApply: [
      "Read the Application Toolkit before you start.",
      "Submit your application between 5 October and 6 December 2026.",
      "If shortlisted, attend the virtual Selection Conference on 27 February 2027.",
      "If selected, start the Fellowship in April 2027.",
    ],
    about: [
      "The Southeast Asia Acumen Fellowship is run by Malaysia Acumen Academy with the YTL Foundation, as an independent affiliate of Acumen. It supports social entrepreneurs and senior decision-makers scaling solutions to poverty.",
      "You need at least five years of work experience, to work full-time, and to live in Southeast Asia. Your work should fit areas such as quality education, sustainable agriculture, dignified jobs or renewable energy. The program is hybrid and lasts eight months, with 100% attendance required.",
      "Acumen covers program costs, including lodging, food and travel for in-person sessions. There is no stipend or guaranteed funding. Fellows join the Foundry, a global community of 2,000+ social innovators. Applications close on 6 December 2026.",
    ],
    eligibility: [
      "You are a social entrepreneur or senior decision-maker working on poverty",
      "You have at least five years of work experience",
      "You live in Southeast Asia (exceptions if you have a clear link to the region)",
      "You are over 18; there is no maximum age and no degree needed",
      "You work on this full time (part time only in exceptional cases)",
      "You speak English and have a reliable internet connection",
      "You have never joined an Acumen Fellows programme",
      "Only one person from the same organisation can move forward",
    ],
    documents: [
      "Online application form with essay questions (it cannot be saved, so write your answers offline first)",
    ],
  },

  "leeds-sustainability-case-competition-2027-university-of-colorado-boulder": {
    eligibility: [
      "Every team member is currently enrolled in a graduate programme",
      "At least one team member is studying for a graduate business degree",
      "Your team has three to five members",
      "Your team name does not use your school’s name, city, state or mascot",
      "You may use free-tier ChatGPT only, and must say how you used AI",
    ],
    documents: [
      "Team registration by 6 December 2026",
      "Registration code if your team is from CU Boulder or the Leeds School (email lscc@colorado.edu)",
    ],
  },

  "mrc-laboratory-of-molecular-biology-international-phd-programme-2027": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Start your application in the University of Cambridge Applicant Portal for the PhD in Biological Science (MRC LMB).",
      "List up to three supervisors in the Research Supervisor box, in order of preference.",
      "Write an LMB Statement of Interest for each supervisor or project and combine them into one PDF.",
      "Upload your CV, transcripts, language certificate if needed and Statements of Interest as unprotected PDFs.",
      "Enter two referees’ details in the portal so they get a link to submit, and submit by 8 December 2026. Interviews begin 18 January 2027.",
    ],
    about: [
      "The MRC Laboratory of Molecular Biology in Cambridge runs this four-year, full-time PhD in Biological Science, starting in October 2027. Applications go through the University of Cambridge Applicant Portal.",
      "It welcomes applicants of all nationalities. You need a relevant degree and two academic references. If English is not your first language, you need an IELTS-equivalent of 7.0 overall. You are automatically considered for MRC funding you are eligible for.",
      "Applications close on 8 December 2026, and the lab advises applying at least two weeks early. Shortlisting begins on 14 December, interviews on 18 January 2027 and offers on 25 January. The lab recruited 22 students from over 460 applicants in 2026.",
    ],
    eligibility: [
      "You hold, or are about to finish, a relevant degree",
      "If English is not your first language, you have a recent IELTS-equivalent score of at least 7.0 overall, 7.0 in speaking, listening and writing, and 6.5 in reading",
      "You can start the four-year full-time PhD in October 2027",
    ],
    documents: [
      "Online application through the University of Cambridge Applicant Portal",
      "Two academic references, preferably one from senior staff at your latest university and one from a senior scientist who supervised your lab work (a third reference if you want Gates funding)",
      "Proof of English if needed",
      "Degree transcripts and certificates",
    ],
  },

  "cambridge-trust-international-scholarships-2027-28-phd": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Choose an eligible PhD course and confirm its funding deadline. Your scholarship deadline is the same as the course’s funding deadline.",
      "Apply for the course through the Cambridge Applicant Portal with overseas fee status. There are no extra scholarship questions in the portal.",
      "Make sure your referees send their references on time, because references are part of the selection.",
      "Wait for your department to rank you. Only highly ranked applicants are put forward for the scholarship.",
      "Look out for results from mid-February to the end of July. Most are sent in February and March. If you have heard nothing by the end of July, assume you were unsuccessful.",
      "For questions, email Cambridge.Trust@admin.cam.ac.uk.",
    ],
    about: [
      "The Cambridge Trust International Scholarship backs PhD students from outside the UK and Ireland who want to study at Cambridge. It is open to full-time and part-time study at any College, in any subject except premium-rate courses, across 114 eligible courses. Around 60 awards are made.",
      "Awards go to applicants whom their departments rank highly. Selection rests on academic ability, research potential, examination results and references. You do not fill in a separate scholarship form: there are no extra questions in the Applicant Portal, so your course application is what counts.",
      "Your deadline is the funding deadline for your chosen course, so check it before you start. Most awards are made from mid-February to March, and some partner-funded awards are decided between April and June. If you have heard nothing by the end of July, treat the application as unsuccessful.",
    ],
    eligibility: [
      "You are applying for a PhD and are from outside the UK and Ireland",
      "Awards are made on merit: research potential, exam results and references (money circumstances do not count)",
      "Your department must rank you highly",
      "It can be held in any subject and at any college, except premium-rate courses",
    ],
    documents: [
      "Application for admission to Cambridge, submitted by the course’s funding deadline",
      "Tick this scholarship in the funding section of the application",
    ],
  },

  "cambridge-biosciences-dtp-bbsrc-phd-studentships-2027-entry": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Tuition fees paid in full",
      "Stipend, currently £21,805 for 2026–27",
      "Student visa and Immigration Health Surcharge costs covered for international students",
      "About 25 studentships across the Targeted and iCASE routes",
    ],
    howToApply: [
      "Apply through the University’s Applicant Portal for “BBSRC DTP PhD in Biological Sciences” by Tuesday 8 December 2026.",
      "Pick up to two projects from the Targeted and/or iCASE lists. For each, enter the project reference and the exact project title, ideally copied from the advert.",
      "Write a statement of interest for each project you choose.",
      "Answer the short written questions on motivation, problem-solving, independence, recent developments, research process and technical skills.",
      "Upload all supporting documents in the portal and complete the optional contextual information form about your undergraduate study if it applies. Do not email transcripts or CVs, as they will not be considered.",
      "Ask two academic and/or professional referees to submit references by 8 December. Incomplete applications are withdrawn after the deadline.",
      "If shortlisted by supervisors, join the online interview workshops (17 December, 7 January, and 11 February for second-stage invitees), all at 2 pm UK time.",
    ],
    about: [
      "The Cambridge Biosciences Doctoral Training Partnership offers fully funded PhD places in biological sciences, paid through BBSRC Doctoral Landscape Awards. About 25 studentships are available across the Targeted and iCASE routes. Funding covers tuition fees and a stipend, currently £21,805 for 2026–27.",
      "The programme suits applicants with a high upper second-class degree or equivalent, or a relevant Master’s. Up to 30% of the cohort may be international students, and the programme covers student visa and Immigration Health Surcharge costs for them.",
      "Applications close on Tuesday 8 December 2026, and referees must send their references by the same date. Interviews are online, with workshops from 17 December and a second stage in February 2027. Everything must go through the Applicant Portal, so do not email documents.",
    ],
    eligibility: [
      "You hold, or expect to get, a high upper second class (high 2:1) degree or international equivalent",
      "You apply for a project advertised on the programme website and can choose up to two",
      "You start in October 2027",
    ],
    documents: [
      "Online application through the University of Cambridge Applicant Portal by 8 December 2026 (do not email documents)",
      "Statement on your interest in the topic and project, any talks with the supervisor, and relevant experience",
      "Short written answers on your motivation, problem-solving, independence, knowledge of your field, understanding of research and technical skills",
      "Two academic or professional references",
      "Transcripts and CV",
    ],
  },

  "crossculture-programme-ccp-fellowships-2027": {
    eligibility: [
      "You are at least 23 years old",
      "You have at least two years of proven work or volunteering in a civil society organisation in your home country",
      "You speak and write English well",
      "You are not a student",
      "You do not receive another fellowship or funding in the same year",
      "Your work fits one of the topics: policy and society, media and culture, human rights and peace, or sustainable development and climate justice (2027 key topic: democratic resilience)",
    ],
    documents: [
      "Online application on the CCP portal between 19 October and 8 December 2026 (it cannot be saved, so have everything ready)",
      "CV in English with education, work, volunteering and skills",
      "Recommendation letter from your supervisor at your home organisation, on ifa’s template",
      "Recent photo (optional)",
      "You must fill in the form yourself, without AI",
    ],
  },

  "maastricht-university-nl-high-potential-scholarship-2027": {
    eligibility: [
      "You are not from the EU, EEA, Switzerland or Suriname, and have no dual nationality from an EU/EEA country or Switzerland",
      "You applied to a taking-part full-time master’s at Maastricht for 2027-28 with a complete file before 10 December 2026",
      "Your latest transcript shows a GPA of 7.5 out of 10 or higher",
      "You are not older than 35 on 1 September 2027",
      "You have never been in a Dutch degree programme (exchange is fine)",
      "You send only one scholarship application",
    ],
    documents: [
      "Application for the master’s through Studielink",
      "Online scholarship form (log in with your UM account)",
      "CV of up to two A4 pages",
      "Motivation letter on the programme’s template",
      "Official transcript showing your latest GPA, plus a document explaining your grading system",
      "Personal statement on your financial need",
      "Reference letter from a professor, lecturer or employer, dated February 2026 or later, which you upload yourself",
      "Contact details of your referee",
    ],
  },

  "um-social-justice-scholarship-globalisation-and-law-maastricht-2027-28": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Living expenses of €20,150 over 13 months (about €1,550 a month)",
      "Health and liability insurance (€700)",
      "Tuition, visa costs, Pre-Academic Training and ISAP paid by UM",
      "Room provided until July 2028. Air tickets and a cleaning fee (about €75) are not covered",
    ],
    howToApply: [
      "Apply to the Globalisation and Law master’s via Studielink and submit a complete file by 10 December 2026.",
      "Log in with your UM account and fill in the online scholarship form. You can apply only once.",
      "Upload your CV (two A4 pages at most), the motivation letter on UM’s template, and proof of academic excellence (transcript and grade-system explanation).",
      "Upload a personal statement of financial need and a reference letter from a professor, lecturer or employer (not a family member), dated no earlier than February 2026. Add contact details for one referee, with work phone number and institutional email.",
      "In February 2027 the Law Faculty shortlists three candidates, who are interviewed online and asked for an action plan.",
      "Look out for your status in April 2027, with final decisions by early May 2027.",
    ],
    about: [
      "The UM NL Social Justice Scholarship is offered by Maastricht University for the one-year master’s in Globalisation and Law. One full scholarship is awarded each year, for students with a proven contribution to the rule of law and/or human rights.",
      "It is open to non-EU/EEA, non-Swiss, non-Surinamese nationals aged 35 or younger on 1 September 2027, with a GPA of at least 7.5 out of 10. Candidates without a master’s degree are preferred. It covers 13 months, including living expenses of €20,150, tuition and insurance.",
      "Apply to the master’s through Studielink and submit a complete file by 10 December 2026. In February 2027 the Law Faculty shortlists three candidates, who are interviewed online and submit an action plan. You hear your status in April, and final decisions come by early May 2027.",
    ],
    eligibility: [
      "You are not from the EU, EEA, Switzerland or Suriname, and have no dual nationality from one of them",
      "You applied to the full-time master’s Globalisation and Law with a complete file before 10 December 2026",
      "You have a proven record of supporting the rule of law or human rights in class and outside it",
      "You are not older than 35 on 1 September 2027",
      "You have a GPA of 7.5 out of 10 or higher",
      "Students without a master’s degree yet are preferred",
    ],
    documents: [
      "Application for the master’s through Studielink",
      "Online scholarship form (log in with your UM account; you can submit only once)",
      "CV of up to two A4 pages",
      "Motivation letter on the template, about what you have already done for human rights",
      "Official transcript showing your latest GPA, plus a document explaining your grading system",
      "Personal statement on your financial need",
    ],
  },

  "sabanc-graduate-business-school-phd-in-management-spring-2027-term": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Apply through the online application system by 11 December 2026. Emailed applications are not evaluated.",
      "Fill in the online form and enter your two referees’ contact details there. Letters you upload yourself are not valid.",
      "Upload your official transcript, CV, one passport-sized photo, and your English statement of personal and professional purpose (no more than 2 pages).",
      "Upload your admission test score report (GMAT 600, or 555 on Focus; ALES or e-ALES 82; GRE Quantitative 157; or GAT Subject Test 82) and your English proficiency score sheet.",
      "Have your graduate diploma ready: master’s holders need a “Master with Thesis”, and BA holders need a GPA of at least 3.00/4.00.",
      "Bring originals of all official documents if you are admitted. For questions, contact the programme coordinator, Didem Kocaer, at didem.kocaer@sabanciuniv.edu.",
    ],
    about: [
      "Sabancı Graduate Business School runs a full-time PhD in Management, with a Spring 2027 intake. The programme is open to graduates in management, economics, social sciences, natural sciences or engineering, and all admitted doctoral students receive scholarships.",
      "The Sabancı University Full Scholarship covers tuition, a monthly stipend, dormitory and transport, private health insurance, a laptop and conference support. You can also apply to TÜBİTAK BİDEB’s 2210 or 2211 programmes. The Işık İnselbağ Scholarship goes to a successful doctoral student in the programme.",
      "Applications close on 11 December 2026 and must go through the online system. Emailed applications cannot be evaluated. If you are admitted you will need originals of all official documents.",
    ],
    eligibility: [
      "You hold a bachelor’s or master’s degree in management, economics, social sciences, natural sciences or engineering",
      "With a bachelor’s only, you need at least 3.00 out of 4.00",
      "A master’s must be a thesis master’s",
      "You have a GMAT (minimum 600) or another accepted test score",
      "You have proof of English, such as TOEFL iBT 88 or higher",
    ],
    documents: [
      "Online application form (email applications are not read)",
      "Official transcript with all courses and grades, plus a grade conversion table if needed",
      "Two recommendation letters, which your referees upload themselves",
      "GMAT or other test score report",
      "English proficiency certificate",
      "Statement of purpose in English, up to two pages",
      "CV",
      "Passport-size photo",
      "Online affidavit",
    ],
  },

  "university-of-manchester-international-partnership-phd-studentships-2027-28-biology-medicine-and-health": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Four years of full funding",
      "Annual stipend at the UKRI rate",
      "Tuition fees at the home or international rate",
      "£5,000 per year Research Training Support Grant",
      "£1,000 towards postgraduate research travel",
      "Not covered: relocation, visas and health surcharges",
    ],
    howToApply: [
      "Check you meet the entry requirements, including English language requirements for international applicants.",
      "Choose a project. You can apply for up to two, each as a separate application with its own supporting statement.",
      "Contact the potential supervisor before you apply.",
      "Prepare your supporting statement, reference details, degree certificates and transcripts (or an offer letter if you are still doing a Master’s), English certificates if needed, and a CV. A research statement is not needed.",
      "Apply online by Friday 11 December 2026, choosing Postgraduate Research, 2027/28 entry, September intake, funding type “Uni of Manchester scheme” and awarding body “International Partnership PhD Studentship”. Incomplete applications are not processed.",
      "If nominated by a supervisor, attend a Teams interview in the week of 22 February 2027 with a panel of up to three academics and a presentation of up to 10 minutes.",
      "Awards are made in the week of 8 March 2027, and studentships begin in October 2027.",
    ],
    about: [
      "The International Partnership PhD Studentships are run by the University of Manchester’s Faculty of Biology, Medicine and Health with ten partner universities across Europe, including Leiden, Maastricht, Stockholm, Bergen, Vienna and Rome La Sapienza. They are fully funded four-year PhDs for exceptional international candidates.",
      "Funding covers an annual stipend at the UKRI rate, tuition fees, a £5,000 a year research training support grant and £1,000 towards research travel. Relocation costs, such as visas and health surcharges, are not covered. You need at least an upper second-class degree or equivalent.",
      "Projects were announced on 13 November 2026 and applications close on Friday 11 December 2026. Interviews are on Teams in the week of 22 February 2027, studentships are awarded in the week of 8 March, and they start in October 2027.",
    ],
    eligibility: [
      "You hold, or are about to get, at least a UK upper second class honours degree or international equivalent in a relevant subject",
      "UK and international applicants can apply, but international awards go only to exceptional candidates",
      "You meet the English language requirement",
      "You can apply for up to two projects, each as a separate application",
    ],
    documents: [
      "Online application for each project (incomplete applications are not processed)",
      "Supporting statement written for each project",
      "Degree certificates and transcripts",
      "References",
      "English test certificate if needed",
      "CV (a research statement is not needed)",
    ],
  },

  "tarbell-institutional-grants-for-ai-journalism-december-2026-round": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Grants from $50K to $500K+",
      "Mostly 1-year grants for now",
      "Full editorial control stays with the grantee",
    ],
    howToApply: [
      "Check your proposal mainly covers one or more of Tarbell’s eight focus areas, such as accountability reporting on frontier AI companies, AI policy or AI and labour.",
      "Prepare your activity description, preferred duration, budget and any existing funding details.",
      "Gather your team overview, audience figures and examples of the work you would produce.",
      "Submit the Airtable application form linked on the Tarbell page by 11 December 2026.",
      "Agree to disclose Tarbell funding; Tarbell must approve the wording and format in advance.",
      "Send questions to grants@tarbellcenter.org.",
    ],
    about: [
      "Tarbell Institutional Grants come from the Tarbell Center for AI Journalism. They fund media outlets, newsroom departments and series that want to cover artificial intelligence in depth. Donors pay for the programme but have no say in who is chosen.",
      "The grants suit established outlets with an influential audience and a strong track record, and new media ventures too. Nonprofits and for-profits worldwide can apply. Tarbell favours work that would not happen otherwise, with a realistic chance of success and a mix of viewpoints.",
      "Awards run from $50K to $500K+, mostly for one year. Tarbell aims to give out at least $10M by the end of 2027. This round closes on 11 December 2026. Tarbell says it will only formally assess proposals it is very likely to fund.",
    ],
    eligibility: [
      "You are a media outlet or distribution platform, nonprofit or for-profit, anywhere in the world",
      "You can accept grant money",
      "There is no minimum newsroom size",
      "Individual reporters should use Tarbell’s separate reporting grants instead",
      "You keep full editorial control",
    ],
    documents: [
      "Description of the activities you want funded and your preferred grant length",
      "Proposed budget",
      "Details of any existing funding for the project",
      "Overview of your team and their roles",
      "Your current or expected audience and reach, with examples of planned work",
    ],
  },

  "2027-wfeo-hackathon-on-sustainable-transport-engineering": {
    eligibility: [
      "You are an engineering student or a young engineer under 30",
      "Teams have three to five members and are led by a student or young engineer under 30",
      "People under 18 can join with a parent or guardian’s consent",
      "Registration is free",
    ],
    documents: [
      "Free individual registration",
      "Five-minute video of your solution (English subtitles if not in English)",
      "Team photo",
      "Written description in English",
      "Submission by 12 December 2026, 23:59 UTC",
    ],
  },

  "chen-institute-science-prize-for-ai-accelerated-research-2026": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Check you hold an M.D., Ph.D. or M.D./Ph.D. earned in the last 10 years and work in an AI-related field.",
      "Write your 1,000-word essay yourself, focused on your own contribution, and save it as a Word file.",
      "Do not use AI tools to generate or edit the essay or figures without permission from the Science editors.",
      "Prepare your CV with full citations and choose up to two recent publications.",
      "Complete the Entry Form and upload everything through the prize management system by 13 December 2026.",
      "Judging runs January to March 2027 and winners are announced in July 2027.",
    ],
    about: [
      "The Chen Institute & Science Prize for AI-Accelerated Research is run with Science and rewards young scientists whose empirical work was made possible by AI techniques. It looks for a real advance in a science, not a paper about AI itself.",
      "It is open to early career scientists in AI-related fields who hold an M.D., Ph.D. or both, earned within the last 10 years. You enter as one person, and your 1,000-word essay must explain your own part in the research.",
      "The 2026 cycle closes on 13 December 2026. Entries are reviewed from January to March 2027, winners are announced in July 2027, and the ceremony is in October or November 2027.",
    ],
    eligibility: [
      "You are an early-career scientist in an AI-related field",
      "You hold an MD, PhD or MD/PhD earned within the last 10 years (extensions for parental or medical leave must be flagged)",
      "You enter as one individual, and the essay is about your own contribution",
      "Past winners and runners-up of any Science Prize must wait five years",
      "You may not use AI tools to write or edit the essay or its figures without permission from Science",
    ],
    documents: [
      "Entry form on the prize’s online system",
      "Essay of 1,000 words on an advance in empirical science that used an AI technique (one figure or table and up to 15 references)",
      "One-page recommendation letter from a postdoc adviser, supervisor or senior colleague",
      "CV listing awards, honours and experience, with full citations of related papers",
      "Up to two recent papers, at least one peer reviewed and published in the past three calendar years (a preprint can be the second)",
    ],
  },

  "wgsss-esrc-doctoral-training-partnership-general-studentships-2027-28-wales": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Choose the pathway at a partner university that fits your field; ask the Pathway Convenor if unsure.",
      "Draft a general project outline and approach a suitable academic to be your supervisor.",
      "Apply to your chosen university through the advert links on the WGSSS page, with all documents, by 14 December 2026 at 11:55pm. Some universities set earlier deadlines.",
      "Make sure both referees send their references; missing documents mean you will not be shortlisted.",
      "If shortlisted, attend an interview with the pathway panel; shortlists go to WGSSS on 18 February 2027.",
      "Awards in Principle are sent 22 to 26 March 2027. Accept or decline a funding confirmation letter within two weeks, then agree your training needs with WGSSS.",
      "Formal offers come from your university in June 2027.",
    ],
    about: [
      "The Welsh Graduate School for the Social Sciences is a consortium of seven Welsh universities, funded by the ESRC and Medr. Its General Studentship Competition funds PhDs starting in 2027/28, across 15 training pathways.",
      "Unlike the Collaborative Competition, you propose your own project here. You need a supervisor at a partner university. Applicants are judged as whole people: a first-class degree is not required, and experience and challenges you have faced count. One studentship is co-funded with Coleg Cymraeg Cenedlaethol for a PhD done entirely in Welsh.",
      "Applications opened on 11 September 2026 and close on 14 December 2026 at 11:55pm, though some universities set earlier dates. Awards in Principle go out in late March 2027 and formal offers in June 2027.",
    ],
    eligibility: [
      "You normally hold a first or upper second class degree in a relevant subject, or equal qualifications or experience",
      "Home and international applicants can apply",
      "You are not more than one year into a PhD by 1 October",
      "You propose your own PhD project",
      "You send only one project proposal and one WGSSS application, to one university",
    ],
    documents: [
      "WGSSS studentship application form, through the advert of your chosen university",
      "CV of up to two pages",
      "Two academic or professional references that talk about your research strengths",
      "Degree certificates and transcripts, with translations if needed",
      "Proof of English if needed",
      "ESRC equality and diversity monitoring form",
    ],
  },

  "lpi-summer-intern-program-in-planetary-science-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Stipend covering Houston living costs; housing is paid directly to the vendor",
    ],
    howToApply: [
      "Check you have 50 semester hours of credit and are not a citizen of a designated ineligible country.",
      "Ask two or three recommenders to write letters for you.",
      "Prepare your official transcript and resume or CV.",
      "Complete the online application form on the LPI intern site by 11:59 pm US Central Time on 14 December 2026.",
      "Notifications go out in March 2027; the 10-week programme runs 7 June to 13 August 2027 in Houston.",
    ],
    about: [
      "The LPI Summer Intern Program in Planetary Science is run by the Lunar and Planetary Institute in Houston. Interns spend 10 weeks working with research scientists on real planetary science projects.",
      "It suits undergraduates and early graduate students, with 50 semester hours of credit needed. Physical and natural science, engineering, computer science and maths students are preferred. US citizens and most foreign nationals can apply.",
      "The 2027 programme runs from 7 June to 13 August. Applications close at 11:59 pm Central Time on 14 December 2026, and notifications are sent in March 2027. Selected interns receive a stipend that also covers housing.",
    ],
    eligibility: [
      "You are an undergraduate with at least 50 semester hours of credit",
      "You are enrolled in a bachelor’s degree in the semester before the programme",
      "US citizens and foreign nationals can apply, except citizens of countries on the US State Department’s designated list",
      "Physical or natural science, engineering, computer science or maths majors are preferred",
      "You can be in Houston from 7 June to 13 August 2027",
    ],
    documents: [
      "Online application form (no paper applications) by 14 December 2026, 11:59 p.m. US Central Time",
      "Three research areas you are interested in, ranked",
      "CV as a PDF",
      "Official transcript, sent by your registrar if electronic",
      "Two or three letters of recommendation sent through the online system",
      "English test score, or an English reference letter from a professor if you have none",
    ],
  },

  "p-e-o-international-peace-scholarship-2027-28": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Need-based award of up to $12,500; smaller amounts possible",
    ],
    howToApply: [
      "Confirm you meet the eligibility rules and read the IPS Policies and Procedures document.",
      "Complete the IPS Form through the link on the P.E.O. page between 15 September and 15 December.",
      "List your other funding, such as family funds, tuition waivers, work or assistantships, because the award does not cover all costs.",
      "Awards are announced in May.",
    ],
    about: [
      "The P.E.O. International Peace Scholarship Fund, run by P.E.O. International in Des Moines, Iowa, helps international women study at the graduate level in the United States or Canada. Awards are based on need.",
      "It is for women outside the US and Canada who plan to return home and use their education to benefit their country and promote peace. You need at least a full year of formal coursework left and must live in the US or Canada for the whole school year.",
      "Applications are accepted from 15 September to 15 December. The award is up to $12,500 and does not cover all expenses, so you must show your other funding. Decisions are announced in May.",
    ],
    eligibility: [
      "You are a woman from outside the US and Canada",
      "You are not a citizen or permanent resident of the US or Canada",
      "You are qualified for full-time graduate study at an accredited US or Canadian school and have a full year of coursework left",
      "You plan to return home to use your education for peace",
      "Online-only study, research or internships without coursework do not count",
      "PhD students who are only writing a dissertation cannot apply as first-time applicants",
    ],
    documents: [
      "Eligibility form, accepted from 15 September to 15 December 2026",
      "Full application after eligibility is confirmed (due 1 February or 15 March 2027, depending on your enrolment)",
      "Budget of expected costs and all other funding",
      "Two recommendations, at least one from a professor if you are already enrolled (no relatives or fellow students)",
      "Proof of admission",
      "Signed promise to return home",
      "Transcript if you have one",
    ],
  },

  "ens-psl-international-selection-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Grant of 1,000 euros per year for 3 years (Arts and Humanities)",
      "A room on an ENS-PSL campus",
      "Study towards a master’s degree and the ENS diploma",
    ],
    howToApply: [
      "Choose your track, Arts and Humanities or Sciences, and one discipline.",
      "Apply on the OnePSL30 platform between 16 October and 15 December 2026, 14:00 Paris time.",
      "Upload all documents; incomplete applications are not considered. Sciences applicants merge everything into one PDF.",
      "Enter your referees’ emails on the platform to request 2 to 4 letters. Do not use @icloud.com addresses.",
      "Shortlisted candidates are announced from 21 January (Arts and Humanities) or 27 January 2027 (Sciences).",
      "Tests are by videoconference: 15 to 26 February (Arts and Humanities) or 3 to 19 March 2027 (Sciences). Results follow from 9 or 26 March.",
    ],
    about: [
      "The International Selection is the route for students from abroad to join the École normale supérieure – PSL in Paris. It is run by the school’s competitions office, with an Arts and Humanities track and a Sciences track.",
      "Successful candidates enter the third year of bachelor’s or first year of master’s. They get a grant, a room on campus, and study towards a master’s degree and the ENS diploma. Sciences students also get mentoring and lab internships.",
      "Applications open on 16 October 2026 and close on 15 December at 14:00 Paris time. Interviews and tests take place by videoconference from February to March 2027.",
    ],
    eligibility: [
      "You are under 26 on the day applications open (Arts and Humanities: not past your 26th birthday on 1 December)",
      "You have never applied to the International Selection before",
      "You have done at least one year of university study abroad and will have two years by enrolment (third-year students can apply)",
      "You have spent no more than about 10 months in France in the competition year and the year before",
    ],
    documents: [
      "One merged PDF named “Family Name-Given Name.pdf”, uploaded online (no email or post)",
      "High school diploma and university transcripts in French or English (Spanish, Italian or Portuguese also accepted)",
      "CV",
      "Motivation letter of one to three pages (French for humanities; French or English for sciences)",
      "Arts and Humanities only: research project of up to three pages and a bibliography of about 10 books",
      "Two to four recommendation letters, requested through the OnePSL30 platform",
    ],
  },

// Checked 2026-11-23 against each call’s official page.
  "wenner-gren-wadsworth-african-fellowship-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "$20,000 a year",
      "Covers travel, living costs, tuition, taxes, fees, insurance, books and research costs",
      "Renewable for up to two more years",
      "Separate application possible for one extra year of dissertation write-up support",
    ],
    howToApply: [
      "Find a host sponsor at a South African university and a home sponsor, using the sponsor guidelines PDFs on the program page.",
      "Make sure a doctoral admission application is pending at the South African university.",
      "Complete the English-language online application, including the three questions and detailed budget.",
      "Upload transcripts, language evidence and CVs for you and your host sponsor.",
      "Ask both sponsors to send their letters directly to the Foundation by the deadline.",
      "Submit by 15 December. Do not send extra materials, as they will not be reviewed.",
      "Expect a decision by 15 January. Contact internationalprograms@wennergren.org with problems.",
    ],
    about: [
      "The Wenner-Gren Foundation’s Wadsworth African Fellowship supports African anthropology and archaeology students from underrepresented groups to do doctoral training at a South African university. Anthropology includes socio-cultural, linguistic and biological anthropology and archaeology.",
      "The fellowship pays $20,000 a year and can be renewed for up to two more years. Funds can cover travel, living costs, tuition, insurance and research costs. Overhead is not covered.",
      "The portal opens 1 November and the deadline is 15 December. Decisions come by 15 January. You can apply once per season, with one resubmission allowed if unsuccessful.",
    ],
    eligibility: [
      "You are an African citizen and live in an African country when you apply",
      "You belong to a group that is under-represented in anthropology and archaeology",
      "You have a doctoral application pending at a South African university (or you are in your first year of the PhD there)",
      "You are not already past your first year of doctoral training, and you are not applying only for fieldwork or thesis write-up support",
      "You have a host sponsor at the South African university and a home sponsor from the institution where you earned a previous degree",
    ],
    documents: [
      "Online application forms with your applicant profile, due by 15 December",
      "Answers to three plan-of-study questions",
      "Detailed budget",
      "Official transcripts (with an English translation if needed)",
      "Evidence of language competence, if it applies to your project",
      "CV of up to five pages for you, and a CV for your host sponsor, all in English",
      "A letter from your host sponsor and a letter from your home sponsor, emailed directly to the Foundation by the deadline",
    ],
  },
  "hku-society-of-fellows-in-the-humanities-fellowship-2027-28": {
    eligibility: [
      "You have a PhD awarded between 1 January 2025 and 30 June 2027",
      "You are not in a tenure-track post",
      "You did not get your PhD from HKU",
      "You can start between June and August 2027 for a three-year, non-renewable post",
    ],
    documents: [
      "Online application through HKU’s careers site, with all files as PDFs",
      "CV",
      "Cover letter of no more than 300 words",
      "Research proposal of no more than 1,500 words, not counting the bibliography",
      "One writing sample: a dissertation chapter or a published article",
      "Three recommendation letters, sent by your referees to sofhku@hku.hk (you must ask them yourself)",
    ],
  },
  "emmir-erasmus-mundus-migration-and-intercultural-relations-2027-29-edition-14": {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Check the Entry Requirements page, as the team does not run eligibility checks.",
      "Register on the eMundus platform with your name and a non-Outlook email address.",
      "Complete the online form in English. You can save it but cannot edit after submitting.",
      "Upload PDFs: passport, CV, statement of purpose (1 to 2 pages), diploma and transcripts, language proof, other documents, and the 480-character knowledge in the field section. Give your referees’ emails but do not upload reference letters.",
      "Submit by 20 December 2026, 23:59 CET, ideally 48 hours early. Wait for the confirmation email.",
      "If you get a notification letter, post hard copies within 10 days: signed application printout, passport copy and certified diploma and transcripts. Email proof of dispatch.",
      "The Selection Board meets in late March 2027. Scholarship notifications follow in April 2027.",
    ],
    about: [
      "EMMIR is a 2-year Erasmus Mundus joint master’s degree run by a consortium of 8 partner institutions in Europe, Africa and Asia. The University of Oldenburg coordinates applications, and a Selection Board from all partners makes the final decision.",
      "Edition 14 starts on 1 September 2027. Scholarship and non-fee-paying places close on 20 December 2026 at 23:59 CET. Fee-paying places stay open until filled, and no later than 15 July 2027.",
      "The team does not give preliminary eligibility checks, so read the Entry Requirements page first. Costs and funding are on the Cost and Funding page.",
    ],
    eligibility: [
      "You have a first degree in a related field such as social sciences, history, cultural studies, education, law, economics, development studies or journalism",
      "You finished your degree by the 20 December 2026 deadline (needed for a scholarship)",
      "Your final grade is at least C+ or equivalent",
      "Your latest degree is not older than five years (explain it in your statement if it is)",
      "You can show knowledge of migration studies, intercultural relations and research methods from modules, papers or exam results",
      "You have English at C1 level, unless an exemption applies (for example a degree from a university in the UK, USA, Canada, Ireland, Australia or New Zealand)",
      "You have not already received an Erasmus Mundus Joint Master scholarship",
    ],
    documents: [
      "Online application with all files as PDFs",
      "Passport copy",
      "CV",
      "Statement of purpose of one to two pages",
      "Diploma and transcript for your first degree and any other relevant degrees",
      "Proof of English level",
      "Any other relevant documents",
      "Official English translations of any document in another language",
    ],
  },
  "lumiere-scholars-essay-award-fall-2026-high-school": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Gold (1): $1,000 cash plus $3,390 Lumiere programme tuition reduction",
      "Silver (2): $500 cash plus $2,500 tuition reduction each",
      "Bronze (3): $300 cash plus $2,000 tuition reduction each",
      "Lower honours carry tuition reductions of $500 to $1,500 (High Honors, Honorable Mention, Excellence, Distinction, Rising Scholar)",
      "Top essayists are invited to the Oxford symposium and gala on 9 July 2027",
    ],
    howToApply: [
      "Register on the Lumiere essay award page. Free registration closes 30 November 2026 (11:59 PM EST).",
      "Choose one of the five essay prompts.",
      "Write an essay of up to 2,000 words in formal academic English with MLA 8 citations. Do not use personal anecdotes as evidence.",
      "Add the email of an academic referee who may be contacted to verify your work.",
      "Submit by 20 December 2026 (11:59 PM EST). Submitting by the 25 October early-bird date earned a $100 bonus, so that date has passed.",
      "Shortlist is announced 4 January 2027 and the virtual award ceremony is on 10 January 2027.",
    ],
    about: [
      "The Lumiere Scholars Essay Award is run by Lumiere Education for high school students worldwide. It rewards strong research-based argument with cash prizes and tuition reductions on Lumiere research programmes.",
      "Entry is free and you choose one of five prompts, from economic inequality to cancer research. Essays are judged double-blind by a panel from Oxford, Cambridge, Brown, Dartmouth and Cornell on originality, analysis, evidence, structure and presentation.",
      "Submissions close 20 December 2026. The shortlist follows on 4 January 2027, and top entrants are invited to an Oxford symposium and gala in July 2027. Tuition reductions apply only after acceptance into a Lumiere programme.",
    ],
    eligibility: [
      "You are a student from any country who will be enrolled in high school on 31 December 2026",
      "You submit only one essay, written by you alone, with no outside writing services",
      "Current scholars or alumni of Lumiere programmes can enter, but cannot submit their final Lumiere paper",
      "There is no entry fee",
    ],
    documents: [
      "Free registration on the Lumiere website by 30 November",
      "One essay of up to 2,000 words in English (not counting footnotes and bibliography), on one of the five prompts, with MLA 8th edition citations and no personal anecdotes as evidence",
      "Email address of an academic referee (a school teacher or counsellor) who knows your work",
    ],
  },
  "gbd-fellowship-2027": {
    eligibility: [
      "You have a PhD, MD, DPhil or equivalent, or you will finish one before the September 2027 start",
      "Your degree has a strong quantitative base and you have research experience",
      "You have strong R or Python skills",
      "You are no more than five years past your latest degree and have no more than three years of postdoctoral experience",
      "You can work full time and in person in Seattle, and can get a visa and be there on the first day",
      "You cannot hold another job or be enrolled in another programme during the fellowship",
    ],
    documents: [
      "CV",
      "Four short essays: your research (300 words), your contribution to GBD (200), your production work (200), and why you want this fellowship now (250)",
      "Names and contact details of three references (letters are not needed at this stage)",
    ],
  },
  "utrip-2027-university-of-tokyo-research-internship-program": {
    eligibility: [
      "You study a natural science or a related field in a bachelor’s programme at a university outside Japan",
      "You have finished at least one year of the programme and will go back to your home degree afterwards",
      "You are not in a final year that ends before the programme finishes",
      "You can commit full time to all six consecutive weeks",
      "Third-year students in four-year programmes are given priority, and second-year students are also encouraged to apply",
    ],
    documents: [
      "Online application form, with your first and second choice of host lab",
      "Personal statement of 700 to 1,000 words",
      "Resume or CV of up to 800 words",
      "Scanned transcript (the original is needed only if you are selected)",
      "English test result such as TOEFL, unless English is your first language or you studied in English for the past eight years",
      "One recommendation letter from a professor who knows your science work",
    ],
  },
  "planthealth-erasmus-mundus-joint-master-2027-29-plant-health-in-sustainable-cropping-systems": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Erasmus Mundus scholarship: 100% of tuition, insurance and mandatory academic costs, plus €1,400 per month for up to 24 months",
      "Erasmus+ mobility grant in Year 2: about €350 per month plus about €300 travel",
      "PlantHealth consortium scholarships: fee waiver (amount not stated)",
    ],
    howToApply: [
      "Create an account on the online application form (username, password, email).",
      "Complete the application form in English.",
      "Upload all documents and translations. Nothing is accepted by post or email.",
      "State your preferred mobility pathway. The Board assigns pathways, so it may not be granted.",
      "Submit before the first call closes on 1 January 2027 at 00:00 CET (open from 1 October 2026).",
      "Wait for the confirmation email. Results are published at the end of February 2027. Only your latest application counts.",
    ],
    about: [
      "PlantHealth is an Erasmus Mundus Joint Master in Plant Health in Sustainable Cropping Systems. It is run by five universities in four countries: Universitat Politècnica de València, Padova, Göttingen, AgroParisTech and L’Institut Agro.",
      "It suits agronomy and crop-science graduates. You study in two countries, complete internships, field trips and a thesis, and receive a double diploma.",
      "The first call for the 2027–29 intake runs from 1 October to 31 December 2026. Results are due at the end of February 2027. A second round in May to June 2027 is for self-funded candidates only.",
    ],
    eligibility: [
      "You have a bachelor’s degree of 180 ECTS in agronomy, agricultural sciences or a related field",
      "Your studies include at least 4 ECTS in plant health or crop protection, or the equivalent",
      "Final-year students can apply, but applicants who already hold the degree are preferred",
      "You have English at B2 level, unless English is your native language or your bachelor’s was taught fully in English",
      "Apply in the first call (1 October to 31 December 2026) to be considered for scholarships",
    ],
    documents: [
      "Online application form, in English",
      "CV (Europass format recommended)",
      "Degree certificates",
      "Transcripts (legalised copies and sworn translations are not needed at this stage)",
      "English certificate, or a letter from your university saying your bachelor’s was taught in English",
      "Two recommendation letters on the official PlantHealth template, signed and stamped by your referee’s institution or company",
      "Declaration on honour",
    ],
  },
  "fine-arts-work-center-writing-fellowship-2027-28": {
    eligibility: [
      "You are a writer who has not published, or been contracted to publish, a full-length book of creative work",
      "You apply in either poetry or fiction, and a separate application is read by that genre’s jury",
      "If you write in both genres, you need two applications, each with its own fee",
    ],
    documents: [
      "Writing sample (poetry or fiction) completed in the last four years, with no name, publications or awards on it",
      "List of your artistic or professional experience, or a résumé",
      "Short questionnaire, including two short-answer questions",
    ],
  },
  "politecnico-di-milano-merit-based-international-scholarships-2027-28": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Platinum: 10,000 euros gross, Milan",
      "Gold: 8,000 euros gross in Milan; 5,000 euros gross at Piacenza",
      "All awards include a tuition fee waiver for the academic year",
      "Renewable for 2028-29 if you reach the required points by 10 August 2028",
    ],
    howToApply: [
      "Submit the application form online from 1 October until 12:00 noon Italian time on 15 December 2026.",
      "Pay the application fee between 1 October and 1 December 2026 to be in the early bird period.",
      "Submit a valid English certificate by 4 March 2027.",
      "Check the call document for your campus and award level.",
      "If you win, an acceptance fee is payable (about 170 to 190 euros; confirm the current amount).",
    ],
    about: [
      "Politecnico di Milano offers merit-based scholarships to international students starting a master’s programme in 2027/28. Awards come in Platinum, Gold, Silver and Bronze levels, depending on campus.",
      "Platinum awards are worth 10,000 euros gross, Gold 8,000 euros in Milan and 5,000 at Piacenza. Every award includes a tuition waiver, and awards can be renewed for 2028-29 if you earn enough points.",
      "The application window runs from 1 October to 12:00 noon on 15 December 2026. Pay the application fee by 1 December for the early bird period, and send an English certificate by 4 March 2027.",
    ],
    eligibility: [
      "You are an international student applying to the first year of an English-taught Master of Science at Politecnico di Milano",
      "You submit your admission application and pay the application fee between 1 October and 1 December 2026",
      "You also submit the scholarship form by 12:00 noon (Italian time) on 15 December 2026",
      "You send a valid English language certificate by 4 March 2027",
    ],
    documents: [
      "Admission application with the application fee paid",
      "Scholarship application form, through Politecnico di Milano Online Services",
      "University qualification",
      "Academic transcript (with an official translation if it is not in Italian, English, French or Spanish)",
      "Cumulative GPA statement",
      "CV in English or Italian",
      "Portfolio, for architecture, urban planning and design programmes",
      "English language certificate",
    ],
  },

  // Checked 2026-11-24 against each call’s official page.
  'jf-fellowship-for-arts-and-culture-in-asia-wa2-0-2027': {
    eligibility: [
      "You work in arts and culture, for example as an artist, researcher, curator, producer, administrator or educator",
      "You live in, and hold nationality, citizenship or permanent residency in, Japan or an ASEAN country",
      "Your activity must take place outside the country where you live and hold nationality",
      "You speak Japanese or English well and are in good physical and mental health",
      "You have a bank account in your own name that can receive money from Japan",
      "Undergraduate and master’s students are not eligible, and your main aim cannot be language study",
      "You cannot hold another Japan Foundation grant in the same year",
    ],
    documents: [
      "Application form (the Japan Foundation’s PDF form)",
      "CV",
      "Detailed project description, no more than five pages",
      "Acceptance form from one or two host institutions or individuals (a signed letter is also accepted)",
      "Online application through the Japan Foundation portal",
    ],
  },

  'heidelberg-south-asia-institute-and-max-weber-forum-joint-fellowship-summer-2027': {
    eligibility: [
      "You are a young researcher from India, Nepal, Pakistan, Sri Lanka or Bangladesh",
      "You hold a doctorate",
      "You want to start a research collaboration with the South Asia Institute in Heidelberg",
      "The fellowship lasts up to three months and starts between April and June 2027",
    ],
    documents: [
      "Copy of your doctoral certificate",
      "Project description, written on the template given in the call",
      "Details of two referees",
      "Optional letter of reference from a member of the South Asia Institute",
      "Application through the online portal (applications by email are not accepted)",
    ],
  },

  'ucc-futures-scholars-programme-phd-scholarships-2027': {
    eligibility: [
      "Open to all nationalities, with no age limit; you may send only one application",
      "You hold, or expect, a First or Upper Second Class Honours degree, or a master’s degree",
      "You finish any degree still in progress by 30 September 2027",
      "You meet UCC’s English language requirements",
      "You have found a UCC lead supervisor who agrees to support you and submit the application for you",
      "You do not already hold a doctorate or another doctoral scholarship, and you are not permanent staff at a university or research body",
    ],
    documents: [
      "Application submitted for you by your UCC lead supervisor through the Pure system",
      "Official academic transcripts",
      "Proof of English language level, where it applies",
      "If you are selected: supporting documents uploaded through UCC Apply by 1 April 2027",
    ],
  },

  'noha-erasmus-mundus-joint-master-in-international-humanitarian-action-2027-29': {
    eligibility: [
      "You hold a bachelor’s degree (EQF level 6) in a subject relevant to humanitarian action",
      "You finish your degree before the 15 December 2026 deadline",
      "You have the language certificate for the universities you choose: English C1, French C1 or Spanish B2",
      "Native speakers from English-speaking countries, or people whose whole bachelor’s was taught in English, may be exempt from the English test",
      "Some partner universities add their own national admission rules",
    ],
    documents: [
      "Copy of passport",
      "Certified copy of your diploma (or an official letter from your registrar if you have not graduated yet)",
      "Certified copies of academic transcripts",
      "CV in English",
      "Reference letters",
      "Language certificate",
      "Online application on the NOHA apply portal",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'uc-merced-phd-in-public-health-fall-2027': {
    benefits: [
      "Admitted doctoral students receive funding packages, usually a mix of teaching assistantships, graduate research assistantships and fellowships",
      "Fellowships and research assistantships are limited, so the programme encourages you to apply for external fellowships",
    ],
    howToApply: [
      "Apply through the UC Merced Graduate Division online application. The deadline for Fall 2027 is 15 December 2026, 11:59 pm Pacific time.",
      "Pay the application fee: $135 for domestic and $155 for international applicants. Fee waivers may be available.",
      "Upload your transcripts, statement of purpose, and name your three recommenders so that they receive the request.",
      "Do not send GRE scores; the programme no longer asks for them.",
      "Look for your decision from the programme after the deadline; the PhD is full-time and on-site and normally takes five years.",
    ],
    about: [
      "The PhD in Public Health at UC Merced is a full-time, on-site doctoral programme run by the university’s Public Health graduate group in California’s Central Valley. It trains researchers to study health in communities and to design population-level solutions.",
      "The programme expects applicants to hold a bachelor’s degree with a GPA of at least 3.0 and to have passed an introductory statistics course. A master’s in public health, or two or more years of related work, is encouraged but not required. The GRE is no longer needed.",
      "The deadline for Fall 2027 entry is 15 December 2026. Admitted students receive a funding package made up of teaching and research assistantships and fellowships, and the PhD usually takes five years.",
    ],
    eligibility: [
      "You have a bachelor’s degree with a GPA of at least 3.0",
      "You passed an introductory statistics course with a grade of B or better",
      "The GRE is not required",
      "A master’s in public health (or similar), or two or more years of related work, is strongly encouraged but not required",
    ],
    documents: [
      "Official transcripts of your previous study",
      "Three letters of recommendation",
      "Statement of purpose (your research interests, methods, career goals and the faculty whose work fits yours)",
    ],
  },


  'eth-zurich-computer-science-student-summer-research-fellowship-2027': {
    eligibility: [
      "You are enrolled in a bachelor’s or master’s programme in computer science or a close field at a university outside ETH Zurich",
      "Students of any nationality can apply",
      "You will have finished two years of study by the start of the fellowship",
      "You graduate in the year after the fellowship or later",
      "You can be in Zurich for the whole of July and August",
      "The programme is in English",
    ],
    documents: [
      "CV in English, preferably Europass format (PDF)",
      "Official transcript from your university, in English, German, French or Italian (PDF)",
      "Motivation letter in English, one page at most (PDF)",
      "Application through the SiROP portal, naming one or two preferred research areas",
    ],
  },

  'university-of-sydney-international-stipend-scholarship-2027-research-periods-3-4': {
    // Checked 2026-12-04 against each call’s official page.
    howToApply: [
      "Commencing students: apply for HDR admission through Sydney Courses before the deadline.",
      "Currently enrolled HDR students: make sure your enrolment is in place.",
      "Read the HDR scholarship selection process PDF and the FAQs on the scholarship page.",
      "Complete the research experience evidence template and the information and appendix guide, as the page directs.",
      "Submit the scholarship application form through the Formstack link by 18 December 2026.",
      "Watch for outcomes, issued from 26 February 2027.",
    ],
    about: [
      "The University of Sydney Scholarships office runs the Research Training Program (RTP) international stipend and the University of Sydney International Scholarship (USYDIS). Both back international students doing a higher degree by research (HDR), and both are competitive.",
      "Preference may go to applicants who plan to enrol, or are enrolled, in a PhD. It also favours those with no earlier Australian Government or University scholarship at the same level, and no completed HDR at that level.",
      "Applications close on 18 December 2026 for Research Periods 3 and 4 of 2027. Outcomes are issued from 26 February 2027. Check the scholarship page for the later dates listed for offshore and onshore applicants.",
    ],
    eligibility: [
      "You are an international student when the scholarship is awarded",
      "You are applying to a research degree (PhD or similar) at the University of Sydney",
      "You study full-time; part-time is only allowed in special cases your visa permits",
      "Selection looks at academic merit, research experience, the research environment and supervision",
      "People who already hold an Australian Government or University scholarship at the same level may be ranked lower",
    ],
    documents: [
      "Complete admission application for the research degree through Sydney Courses",
      "Your student ID, which you get after submitting that application",
      "Scholarship application form",
      "Official transcripts and qualifications with the grading scheme, combined into one PDF (with English translations if needed)",
      "Optional evidence of research experience, on the University’s research experience form",
    ],
  },

  'max-planck-weizmann-joint-postdoctoral-program-2027-starts': {
    eligibility: [
      "You start the programme within four years of finishing your PhD or MD",
      "You submit your PhD thesis before you start",
      "Any nationality can apply, and there is no age limit",
      "You do not apply together with your own PhD advisor",
      "You have found researchers at both a Max Planck institute and the Weizmann Institute for a joint project, and both have funds to support you",
    ],
    documents: [
      "Detailed CV with your academic background, research experience and publications",
      "At least three recommendation letters, one from your PhD advisor",
      "Support letters from the researchers at both host institutes (a joint letter is fine)",
      "Research statement, up to two pages",
      "Plan splitting the four years equally between the two institutes",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'itlos-internship-programme-july-september-2027': {
    benefits: [
      "The internship is unpaid and you cover your own travel, accommodation and living costs",
      "Nationals of developing countries on the OECD list, normally resident there, can apply to the Trust Fund for the Law of the Sea for a monthly living allowance and possible travel help",
    ],
    howToApply: [
      "Check you have finished at least three years of university study and are enrolled or graduated within the last 12 months, and are normally no older than 32.",
      "Fill in the online application form on the Tribunal’s internship page by 31 December 2026 for the July to September 2027 period.",
      "Attach the required covering letter (one page at most) and CV. You may add a research sample of up to 10 pages, proof of enrolment, transcripts, references and language certificates.",
      "If you need Trust Fund support, say so in the online form; late funding requests are not considered.",
      "Look for the automatic confirmation email; if it does not arrive, write to press@itlos.org.",
      "The Selection Committee reviews applications, the Registrar decides with the President’s approval, and the coordinator emails every applicant about a month after the period closes.",
    ],
    about: [
      "The International Tribunal for the Law of the Sea (ITLOS), based in Hamburg, runs an internship programme that places students and recent graduates in its Registry. You learn how an international court works, with a focus on the law of the sea.",
      "You need at least three years of university study, and must be enrolled in a degree or postgraduate course or have graduated in the last 12 months. You should be normally no older than 32, with a good command of English or French and an interest in international law.",
      "Internships are full time and usually last three months. This call covers July to September 2027, and applications close on 31 December 2026. The internship is unpaid, but nationals of developing countries can apply for Trust Fund support.",
    ],
    eligibility: [
      "You have completed at least three years of university study and are enrolled in a degree or postgraduate course, or graduated in the last 12 months",
      "You are normally no older than 32",
      "You are a national of a developing country on the OECD list, normally live there, and need help with travel and living costs",
      "You speak English and/or French well",
      "Your field is law of the sea, public international law, international relations, political science, library science, translation, or communications or media",
      "The internship is unpaid",
    ],
    documents: [
      "Online internship application form",
      "CV",
      "One-page covering letter",
      "Writing sample of up to 10 pages",
      "Proof of enrolment, or your transcripts",
      "References",
      "Language certificates",
      "Translations into English or French of documents in other languages",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'uncitral-60th-anniversary-global-essay-competition': {
    benefits: [
      "The ten winning authors, ideally two from each regional group, are invited to present their essays at the UNCITRAL Commission session in Vienna in June or July 2027",
      "Winning essays are published as part of the UNCITRAL 60 documentation",
      "A visiting scholarship at the UNCITRAL secretariat is offered to winners",
      "For co-authored winners, all co-authors are invited to present, but travel support goes to only one author",
    ],
    howToApply: [
      "Write an essay of up to 10,000 words (body text and footnotes; the bibliography is not counted), in any of the six UN official languages. Follow the UN Editorial Manual for footnotes and references.",
      "Add an abstract of up to 300 words in English or French. Send both the essay and the abstract as Microsoft Word files.",
      "Get an endorsement from a university or recognised research institution. One endorsement is enough, even for co-authors from several institutions.",
      "Email your submission to uncitral60@un.org with the subject line “Global Essay Competition”.",
      "Send it before 31 December 2026. Published and unpublished work are both accepted, authors keep their copyright, and winners sign a licence that lets UNCITRAL publish the essay.",
    ],
    about: [
      "The UNCITRAL 60 Global Essay Competition marks the 60th anniversary of the United Nations Commission on International Trade Law. It asks researchers to write about UNCITRAL’s role in international trade law, from its foundations to the frontiers it faces now.",
      "It is open to researchers from all disciplines at any career stage who are interested in international trade law. Students must be enrolled in, or have completed, a research-focused master’s or PhD in law. Entries must be endorsed by a university or recognised research institution.",
      "The ten winners are invited to present at the UNCITRAL Commission session in Vienna in June or July 2027, their essays are published, and a visiting scholarship at the UNCITRAL secretariat is offered. Entries close on 31 December 2026.",
    ],
    eligibility: [
      "Researchers from all subjects and career stages can enter",
      "Students must be enrolled in, or have finished, a research-based master’s or PhD programme in law",
      "You need written endorsement from your university or research institution",
      "Joint essays are allowed, with no limit on co-authors",
      "Published and unpublished work are both accepted",
      "Essays may be in any of the six UN languages",
    ],
    documents: [
      "Essay of no more than 10,000 words (including footnotes, not the bibliography)",
      "Abstract of up to 300 words, in English or French",
      "Official communication showing your university or institution endorses your entry",
      "Everything sent by email to uncitral60@un.org with the subject line “Global Essay Competition”",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'unesco-internship-priority-africa-and-external-relations-2027': {
    howToApply: [
      "Open the “Apply now” link on the UNESCO careers page for this internship. You have one hour to answer the questions about your skills, competencies, experience and interests, so prepare first.",
      "Apply in English or French and keep your contact details valid for six months.",
      "Submit before midnight on 31 December 2026. Applying places you in UNESCO’s intern talent pool for six months.",
      "Wait to be contacted: a hiring manager contacts selected candidates directly. If you hear nothing within six months, the application was unsuccessful.",
      "If selected, send proof of identity and a certificate of enrolment, transcript or diploma, then sign UNESCO’s own Internship Agreement. UNESCO does not sign third-party or university forms.",
    ],
    about: [
      "UNESCO’s Priority Africa and External Relations Sector runs this internship at Headquarters, field offices or institutes. Interns help the Sector prepare for Member States and partners, so the placement suits students interested in diplomacy and multilateral work.",
      "You must be at least 20 and either in the third or final year of a bachelor’s degree, enrolled in a second degree, or have finished a bachelor’s, master’s or PhD within the last 12 months. You need excellent English or French and strong office computer skills.",
      "Internships last one to six months and are not paid. You arrange and pay for your own travel, visa and health insurance. Duties include drafting notes and letters, researching briefings, and helping organise statutory meetings. Applications close on 31 December 2026.",
    ],
    eligibility: [
      "You are at least 20 years old",
      "You are in the last or third-to-last year of a bachelor’s degree, enrolled in a master’s or PhD, or finished one of these within the last 12 months",
      "You write and speak English or French very well",
      "You have good computer and communication skills",
      "The internship is unpaid, and you pay for your own travel, visa and health insurance",
    ],
    documents: [
      "Online application form, completed within one hour",
      "CV",
      "Motivation letter",
    ],
  },

  'european-youth-assembly-2027-funded-seats-amsterdam': {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Fully funded (30 seats): round-trip international airfare, Amsterdam hotel, breakfast, visa invitation and support, meals and coffee breaks, full Assembly access, certificate and merchandise",
      "Partially funded (20 seats): the same package without international airfare support",
      "Free Assembly Pass (50 seats): listed as a free pass, though the page is unclear on what accommodation it includes",
    ],
    howToApply: [
      "Open the single funded application form at thecips.org/funded-application-form-eya/ using the “Apply Now” link. One form covers all funded categories.",
      "Complete the form before the funded-seat deadline of 20 December 2026.",
      "Pay the USD 17.99 application fee. It is required for competitive funded seats and does not guarantee selection.",
      "Wait for selection. Seats are scored on application quality, motivation and potential, leadership and impact, relevance, diversity and overall profile.",
      "If you miss out, Direct Access seats are first come, first served through separate registration pages: $499 without accommodation, $799 with accommodation, or $99 for a visa invitation letter only.",
      "Questions go to contact@thecips.org.",
    ],
    about: [
      "The European Youth Assembly 2027 is run by CIPS and takes place in Amsterdam from 17 to 20 March 2027. It brings young people and early-career professionals together for sessions, speaking slots and networking.",
      "Funded seats are open to applicants of any nationality and background, generally aged 17 to 47. There are 30 fully funded seats, 20 partially funded and 50 free passes, all through one application form.",
      "Selection is scored against a published rubric covering motivation, leadership, impact and diversity. A USD 17.99 fee applies to funded applications. The funded-seat deadline is 20 December 2026.",
    ],
    eligibility: [
      "Open to all nationalities and regions",
      "You are generally between 17 and 47 years old",
      "Any study field or work background is welcome",
      "Funded seats are given through a competitive, scored selection of leadership, impact and your overall profile",
    ],
    documents: [
      "Online application form (one form covers all participation categories)",
      "Application fee of USD 17.99 (USD 21.21 with service charges and VAT); paying does not guarantee selection",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'youth-diplomacy-convention-2027-funded-seats-brussels': {
    benefits: [
      "Fully Funded (25 seats): round-trip airfare support, hotel, breakfast and programme-day meals, European Parliament and Council visits, visa support documents, city tour, workshops, delegate kit and certificate",
      "Partially Funded (25 seats): the same, without airfare support",
      "Convention Access Scholarship (50 seats): visa support, programme-day meals, EP and Council visits, city tour, workshops, delegate kit and certificate, but no hotel or airfare",
    ],
    howToApply: [
      "Open the scholarship application page on the OGPS website (ogps.uk/ydc2027) and pick the funded seats option.",
      "Complete the application form and pay the £15 processing fee (shown at a discounted £11.99).",
      "Explain your leadership potential, motivation, interest in the convention themes and what you would contribute. These are among the seven criteria the panel scores.",
      "Wait for the OGPS Selection Panel. Seats are awarded on merit, not first come, first served, and the panel gives no feedback on individual applications.",
      "If you are chosen, ask OGPS for the visa support documents and plan travel for 23 to 26 March 2027 in Brussels.",
    ],
    about: [
      "The Youth Diplomacy Convention is a four-day gathering of young leaders in Brussels, run by OGPS. It runs from 23 to 26 March 2027 at the Holiday Inn Brussels Airport and includes visits to the European Parliament and the Council, workshops and sessions on global issues.",
      "There are 100 scholarship seats out of 300 delegate places: 25 fully funded, 25 partly funded and 50 convention-access seats. The call is open to all nationalities aged 17 to 47. You need basic English, but no IELTS and no previous leadership or international experience.",
      "Seats are awarded on merit by the OGPS Selection Panel, which looks at leadership potential, motivation, quality of the application, interest in the themes, ideas to contribute, commitment to collaboration and diversity of background.",
    ],
    eligibility: [
      "International applicants should be aged 17 to 47",
      "No particular field of study is required",
      "First-time applicants are encouraged to apply",
      "Scholarship seats are chosen on leadership potential, motivation and fit with the convention’s themes",
    ],
    documents: [
      "Online scholarship application form on the OGPS website",
      "Motivation statement of 250 to 400 words on why you need financial support",
      "Confirmation and processing fee (listed at £11.99)",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'nus-medicine-graduate-studies-award-phd-august-2027-intake': {
    benefits: [
      "Monthly stipend for up to 4 years: S$3,000 for international students (S$3,400 for Singapore PRs, S$3,800 for Singapore citizens)",
      "Additional monthly allowance of S$800 for international students (S$900 for PRs, S$1,000 for citizens)",
      "Tuition covered",
      "One-time research allowance after you pass the Qualifying Examination in year 2",
      "One-off air travel allowance of up to S$750 and a one-off settling-in allowance of S$1,000 for international students",
    ],
    howToApply: [
      "Apply for a full-time PhD in a graduate research programme at NUS Medicine through the GradApp online application, with your supporting documents. Hard copies are not needed.",
      "Submit your application by the 31 December deadline for the August (Semester 1) intake; late applications are considered for the next intake.",
      "You need First Class Honours or the highest distinction (or equivalent) and must be eligible for the Ministry of Education subsidy.",
      "NUS Medicine’s admission committee shortlists and picks up to 10 top candidates a year for the award from its admission applicants.",
      "If you win, you may not take a job or hold another scholarship without approval.",
    ],
    about: [
      "The NUS Medicine Graduate Studies Award is a PhD award from the Yong Loo Lin School of Medicine at the National University of Singapore. It is for top candidates admitted to a full-time graduate research programme at NUS Medicine.",
      "Applicants need at least First Class Honours or the highest distinction, or an equivalent, and must have been offered admission. The admission committee picks up to 10 top candidates each year, and the award lasts at most four years.",
      "For international students the base stipend is S$3,000 a month, plus an additional S$800 a month, with tuition covered. The deadline for the August intake is 31 December, and late applications move to the next intake.",
    ],
    eligibility: [
      "You hold an undergraduate degree with First Class Honours or Highest Distinction, or equivalent",
      "You get an offer to a full-time research programme at NUS Medicine",
      "You are eligible for the Singapore Ministry of Education subsidy",
      "You do not apply for the award separately; the admission committee picks up to 10 top candidates each year",
    ],
    documents: [
      "NUS Medicine graduate research programme application (this is also how you are considered for the award)",
      "Statement of purpose",
      "Letters of recommendation",
      "CV",
    ],
  },

  'sushi-tech-challenge-2027-startup-pitch-contest-tokyo': {
    eligibility: [
      "Your startup has a new technology or business model with room to grow",
      "You already have a product or service",
      "Your business fits the SusHi Tech Tokyo idea of building sustainable cities with high technology",
      "You can pitch in person at the venue on both days of the event",
    ],
    documents: [
      "Online entry form with your company information",
      "Pitch materials (in English)",
      "Pitch video, if you reach the second round",
    ],
  },

  // Checked 2026-11-25 against each call’s official page.
  'faspe-journalism-fellowship-2027': {
    eligibility: [
      "You have some journalism experience",
      "You are in a graduate programme and plan to work as a journalist, or you have finished a degree and work as a journalist",
      "Total professional experience is generally no more than 10 years",
      "Published or broadcast work from a recognised news organisation is preferred",
      "Any nationality can apply, but you must arrange your own visa",
      "You can attend the whole programme, 18 June to 2 July 2027",
    ],
    documents: [
      "Online cover form (contact details, schools attended, recommenders)",
      "Resume or CV",
      "Transcripts from every higher-education institution you spent significant time at",
      "Short essay answers (up to 1,800 words in total, one PDF)",
      "Recommendation letters sent directly by your recommenders",
    ],
  },
  // Checked 2026-12-05 against each call’s official page.
  'reagan-fascell-democracy-fellows-program-2027-28': {
    benefits: [
      "Monthly stipend for living expenses",
      "Basic health insurance",
      "Round-trip travel to and from Washington, D.C.",
      "A stipend meant to cover a short-term furnished rental apartment, food and local transport",
      "A fully equipped office and a limited budget for long-distance calls and professional travel within the U.S.",
    ],
    howToApply: [
      "Choose your track: practitioner (substantial practical experience promoting democracy or human rights) or scholarly (a doctorate at the time of application, a record of publications and a detailed research outline).",
      "Create an account on the online application portal and enter your applicant information.",
      "Upload your project proposal for your track, your CV and biography. All materials must be in English.",
      "Name your recommenders in the portal. Their letters are due by 12 January 2027.",
      "Submit by 5 January 2027. Finalists are chosen through a multi-stage evaluation and selected by the Board of Directors.",
    ],
    about: [
      "The Reagan-Fascell Democracy Fellows Program is run by the National Endowment for Democracy (NED) at its International Forum for Democratic Studies in Washington, D.C. It gives democracy activists, practitioners, scholars and journalists a five-month residency to study, write and share ideas on democratic development.",
      "There are two tracks: practitioners with substantial experience promoting democracy or human rights, and scholars who hold a doctorate and have a publication record. You need English, a project on the political, social, economic, legal or cultural side of democracy, and no other job or fellowship during the residency.",
      "Fellows receive a stipend, health insurance, travel to Washington and an office. Applications for 2027–28 close on 5 January 2027, with recommendation letters due on 12 January 2027.",
    ],
    eligibility: [
      "You can work and write in English",
      "Your project is about political, social, economic, legal or cultural aspects of democratic development",
      "You can live in Washington, D.C. for the five-month fellowship",
      "Practitioner track: substantial experience promoting democracy or human rights, usually mid-career; no degree needed",
      "Scholarly track: a doctorate at the time of applying, a record of publications and a detailed research outline",
      "Past Reagan-Fascell fellows cannot apply again",
      "You cannot have been on a J-1 research scholar programme in the 24 months before the fellowship",
    ],
    documents: [
      "Applicant information, entered in the online portal",
      "Project proposal for the practitioner or scholarly track",
      "Letters of recommendation",
      "Resume or CV and a biography of up to 200 words",
      "All materials in English",
    ],
  },
  'harvard-loeb-fellowship-2027-28': {
    eligibility: [
      "You are a mid-career practitioner with at least 8 years of experience in your field",
      "Students cannot apply",
      "No degree is needed, and transcripts are not reviewed",
      "Applicants from outside the US are welcome, but must be able to get a J-1 visa",
    ],
    documents: [
      "Online application",
      "Three letters of recommendation",
      "Resume showing the dates of your work history",
      "Supplementary materials (optional, but recommended)",
    ],
  },
  // Checked 2026-12-05 against each call’s official page.
  'the-moth-poetry-prize-2026': {
    benefits: [
      "First prize of €6,000",
      "Three runner-up prizes of €1,000 each",
      "Eight commended prizes of €250 each",
      "The four shortlisted poems are published online in The Irish Times",
    ],
    howToApply: [
      "Choose a poem that is original and has never been published. There is no line limit, and you must be over 16.",
      "Read the terms and conditions on The Moth website before you enter.",
      "Enter online through the website, or by post: send a cheque or postal order payable to “The Moth Magazine Ltd.” with the entry form PDF or a cover letter giving your name, contact details and poem title, to The Moth, Ardan Grange, Milltown, Belturbet, Co. Cavan, Ireland H14 K768.",
      "Pay the entry fee of €17 per poem. Enter before the deadline of 31 December.",
      "Watch for the shortlist in March; the overall winner is announced at an online ceremony in April.",
    ],
    about: [
      "The Moth Poetry Prize is run by The Moth, an Irish arts magazine of poetry, fiction and art. It is one of the best-paying poetry prizes open to writers worldwide, and every entry is read anonymously by the judge.",
      "The 2026 judge is Diane Seuss, a poet whose awards include the Pulitzer Prize for frank: sonnets and a Guggenheim Fellowship. The prize is open to anyone over 16, with no line limit. Poems must be original and unpublished, and the fee is €17 a poem.",
      "First prize is €6,000, with three runner-up prizes of €1,000 and eight commended prizes of €250. The deadline is 31 December, the shortlist is announced in March, and the winner is named at an online ceremony in April.",
    ],
    eligibility: [
      "You are over 16 when you enter",
      "Anyone in the world can enter",
      "Poems must be in English (translations are accepted with the translator’s permission)",
      "The poem is entirely your own work and has never been published, online or in print, or broadcast",
      "AI-generated work is not allowed",
      "Any length and any subject, but not a collection",
    ],
    documents: [
      "Your poem, with your name not on the same page",
      "Entry fee of €17 per poem",
      "Online entry, or by post with an entry form or cover letter giving your name, contact details and poem title",
    ],
  },
  // Checked 2026-12-05 against each call’s official page.
  'underwater-photographer-of-the-year-2027': {
    howToApply: [
      "Register on the Underwater Photographer of the Year website. Registration and online entries opened on 1 November 2026.",
      "Upload your images online. You can change or replace them until the deadline, and the thumbnails confirm a successful upload, as no confirmation email is sent.",
      "Finish before midnight GMT on 4 January 2027, when entry accounts are locked while results are compiled.",
      "If you are shortlisted, send the RAW and high-resolution files when asked, by 15 January 2027. Do not send other files before then.",
      "Results are emailed to all entrants on 16 January 2027. Winners then send captions and shooting information by 30 January 2027, and keep the results confidential until 25 February 2027.",
    ],
    about: [
      "Underwater Photographer of the Year is an annual international competition for underwater images, judged in person in January. Entries are made and managed entirely online through the competition website.",
      "The 2027 entry window opened on 1 November 2026 and closes at midnight GMT on 4 January 2027. Judging and RAW file checks take place between 6 and 15 January, and every entrant is told the result on 16 January 2027.",
      "Winners are announced on stage at the UK Go Diving show on 27 February 2027, after a private awards ceremony in central London on 25 February. Check the competition’s category and prize pages for the categories and fees.",
    ],
    eligibility: [
      "Photographers of any nationality can enter",
      "Photos in the main categories must be taken underwater (split-level images are allowed)",
      "British categories need photos taken in UK waters and a British national, passport holder or resident",
      "Up & Coming is for photographers who have never won an underwater photography award or been published",
      "AI-generated images are not allowed",
    ],
    documents: [
      "Online registration and image upload",
      "JPG images, 2,000 pixels on the longest side, with camera EXIF data and no watermark",
      "Entry fee of £20, £35 or £45 for 3, 10 or 20 images (free categories allow 5 images each), paid by PayPal",
      "RAW and high-resolution files, only if you are shortlisted",
    ],
  },
  // Checked 2026-12-05 against each call’s official page.
  'insead-phd-in-management-2027-fully-funded': {
    howToApply: [
      "Apply online at apply.insead.edu. The application opened in September 2026 and closes on 4 January 2027.",
      "Fill in the online form: your profile, a 1,500-word statement of purpose and a statement of integrity.",
      "Upload each document as a PDF of 1 MB or less: CV, official transcripts and degree certificates (with an official English translation if needed), GMAT or GRE report, and the supplementary information survey form.",
      "Send official GMAT or GRE scores directly (GRE code 3244 for Fontainebleau or 7324 for Singapore, but only one; GMAT code DL3-S8-08), and a TOEFL report with code 3244 unless your degree was taught in English. IELTS is not accepted.",
      "Nominate three referees, preferably academics, before you submit; they must send their forms by the deadline, and INSEAD does not chase them for you.",
      "Pay the €80 non-refundable fee by credit card, because an application is not submitted until it is paid.",
      "Optionally record the one-way interview by 6 January 2027. The PhD Committee may also ask you for an interview. Admitted students bring original documents only after an offer.",
    ],
    about: [
      "The INSEAD PhD in Management is a research doctorate offered at INSEAD’s campuses in Fontainebleau (France) and Singapore. It trains students for academic careers in business schools and top universities.",
      "A bachelor’s degree is the minimum requirement, and final-year undergraduates and recent graduates with or without work or research experience can apply. INSEAD looks for a strong academic record in any discipline, creativity, independent thought and good English. GMAT or GRE is compulsory, with no minimum score.",
      "Applications close on 4 January 2027, and the programme starts in mid-August 2027. The application fee is €80, and the optional recorded interview closes on 6 January 2027.",
    ],
    eligibility: [
      "You have a bachelor’s degree or equivalent, with or without a master’s",
      "A valid GMAT or GRE score is required and cannot be waived (no minimum score)",
      "Your test score is less than five years old",
      "English test (TOEFL) if English is not your first language, unless your degree was taught entirely in English",
    ],
    documents: [
      "GMAT or GRE score report",
      "CV",
      "Transcripts",
      "Statement of purpose (about 1,500 words)",
      "Three recommendation letters, preferably from professors",
      "Recorded one-way video interview",
      "Application fee of €80",
      "TOEFL score, if required",
    ],
  },
  // Checked 2026-12-05 against each call’s official page.
  'gef-small-grants-programme-ethiopia-op8-tranche-2-call-for-proposals': {
    benefits: [
      "Grants of up to US$75,000 per project, set according to the implementing organisation’s capacity",
    ],
    howToApply: [
      "Check that your organisation is a locally registered not-for-profit with strong capacity to run an SGP grant project.",
      "Choose a project that fits a GEF thematic area: biodiversity, land degradation, forest management, climate change, or chemicals and waste. The notice names priority landscapes in Oromia, Sidama and Central Ethiopia.",
      "Prepare the proposal using the OP8 project proposal template on the UNDP Ethiopia website, including a rough budget for your activities.",
      "Submit it to UNDP Ethiopia’s GEF Small Grants Programme by 31 December 2026.",
      "Questions go to the National Coordinator, Dejene Biru, at Dejene.biru@undp.org.",
    ],
    about: [
      "The GEF Small Grants Programme is run by UNDP on behalf of the Global Environment Facility. In Ethiopia, the Tranche 2 call under the eighth operational phase (OP8) funds community and civil-society projects through the SGP CORE fund.",
      "It is open to locally registered not-for-profit organisations. Projects should address GEF thematic areas: biodiversity, land degradation, forest management, climate change, and chemicals and waste, with priority landscapes in Oromia, Sidama and Central Ethiopia.",
      "The maximum grant is US$75,000 per project, depending on the capacity of the organisation. The submission deadline is 31 December 2026, and applicants are asked to include a rough budget for their activities.",
    ],
    eligibility: [
      "Only not-for-profit groups can apply: locally registered NGOs, CSOs and CBOs",
      "You must show strong capacity to run a small grant project",
      "The project fits a GEF area: biodiversity, land degradation, sustainable forest management, climate change, chemicals and waste, or capacity development",
      "Priority landscapes include the Central Rift Valley and listed districts in Oromia, Sidama and Central Ethiopia",
      "The grant is up to US$75,000 and the project lasts no more than 24 months",
    ],
    documents: [
      "Project proposal on the SGP OP8 project proposal template",
      "Rough budget set against your activities",
      "Copy of the proposal sent to the national coordinator of the GEF Small Grants Programme in Ethiopia",
    ],
  },

  // Checked 2026-11-26 against each call’s official page.
  // Checked 2026-12-05 against each call’s official page.
  'edinburgh-cdt-in-machine-learning-systems-phd-studentships-2027-entry': {
    benefits: [
      "Fully funded for four years: stipend, tuition fees and research costs",
      "International students receive a stipend of £21,805 (2026/27 rate)",
      "Home students starting in September 2027 get an enhanced stipend of £30,000 for 2027/28",
    ],
    howToApply: [
      "Contact supervisors whose projects fit your interests and ask whether they would support your application. Check the company-linked studentships too.",
      "Download the MLSystems first-stage application form template and prepare your answers offline.",
      "Submit the online first-stage application form (Jisc) by 14 December 2026, 23:59.",
      "If you pass the first stage, complete the full application on EUCLID by the third week of January, with your research proposal, personal statement and two references.",
      "Supervisors contact shortlisted students directly for an interview of about an hour, in person or online, between late January and late February.",
      "First-round offers go out at the beginning of March, and you reply in mid to late March. Applicants who need ATAS clearance give their final decision by the end of April.",
    ],
    about: [
      "The UKRI Centre for Doctoral Training in Machine Learning Systems is hosted by the University of Edinburgh’s School of Informatics. It trains PhD students who build and improve the software and hardware systems that machine learning depends on.",
      "It is for graduates with at least a UK 2:1 or equivalent in a relevant subject; a master’s is not required. Under UKRI rules, applicants of any nationality can apply, though only a limited number of international students are taken each year. There is a student-led route and a company-linked route.",
      "Round 1 is open to everyone, and its first-stage form is due on 14 December 2026. Round 2 is for Home applicants only and depends on places being left. Studentships are fully funded for four years.",
    ],
    eligibility: [
      "You need at least a UK 2:1 honours degree, or an equivalent from another country, in a relevant subject",
      "A master’s degree is not required to apply",
      "Proof of English: a degree taught in English in a majority English-speaking country, or a test such as IELTS Academic 6.5 overall with at least 6.0 in each part",
      "A test taken within the last 2 years is accepted; without one by the offer stage you only get a conditional funding offer",
      "Some non-UK applicants need ATAS clearance, and UKRI limits international students to 3 in each yearly round",
    ],
    documents: [
      "Research proposal of about 2 to 5 pages (student-led route), or a 1 to 2 page Research Approach document (company-linked route)",
      "Personal statement of no more than 500 words, typed into the online application",
      "Two references, preferably from academics",
      "English language test result, if you need one (can follow by the offer stage)",
    ],
  },

  'sichuan-university-chinese-government-scholarship-2027-type-b-round-1': {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Full scholarship from the China Scholarship Council",
      "Covers tuition, accommodation, a living allowance and comprehensive medical insurance",
    ],
    howToApply: [
      "Apply on the China Scholarship Council portal at www.campuschina.org.",
      "Also apply on the Sichuan University portal at global.scu.edu.cn/oso.",
      "Enter agency code 10610 when you apply online.",
      "Use the CGSIS instructions and application materials PDFs linked on the call page to prepare your documents.",
      "Submit both applications by 15 December 2026 for Round 1.",
      "Questions go to the Overseas Students Office at nic8203@scu.edu.cn.",
    ],
    about: [
      "Sichuan University offers Chinese Government Scholarships (Type B) through the Chinese University Program. The awards are funded by the China Scholarship Council and are meant for distinguished young students whom the university selects and enrols directly.",
      "The scholarship is for master’s and doctoral study only. It is a full award that pays tuition, accommodation, a living allowance and medical insurance, so it can remove most of the cost of studying in Chengdu.",
      "Round 1 runs from 1 November to 15 December 2026. Round 2 runs from 16 December 2026 to 28 February 2027, but it will not open if all seats are filled in Round 1. Apply early.",
    ],
    eligibility: [
      "You must not be a Chinese citizen and must be in good physical and mental health",
      "Master’s applicants must hold a bachelor’s degree and be under 35",
      "PhD applicants must hold a master’s degree and be under 40",
      "Chinese-taught programmes need HSK 4 (science, engineering, medicine, agriculture) or HSK 5 (arts and humanities)",
      "English-taught programmes need TOEFL iBT above 80 or IELTS above 6 if English is not your first language",
      "Apply on both the CSC portal (campuschina.org, agency code 10610) and the Sichuan University portal",
    ],
    documents: [
      "Chinese Government Scholarship application form, in Chinese or English",
      "Passport copy",
      "Highest degree diploma, notarised (or proof of student status if you are still studying)",
      "Academic transcripts from undergraduate level onward",
      "Language certificate: HSK for Chinese-taught programmes, or IELTS/TOEFL for English-taught ones",
      "Study plan of more than 1,000 characters or words",
      "Two recommendation letters from professors or associate professors",
      "Foreigner Physical Examination Form, valid for six months",
      "Police clearance (non-criminal record) certificate, usually issued within six months",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'erasmus-mundus-joint-master-in-flood-risk-management-floodrisk-2027-29': {
    benefits: [
      "Erasmus Mundus scholarships with full funding (the final award depends on European Commission approval)",
      "Reduced-fee scholarships: tuition of €3,000 excl. 21% VAT instead of the standard €18,000 excl. VAT, for a limited number of students",
    ],
    howToApply: [
      "Check you hold a 180-ECTS bachelor’s degree (or have at least 120 ECTS and will finish by 15 August of the start year) with a GPA of at least B/B+ or a UK 2:1, in a field such as civil or environmental engineering, geosciences or physical geography.",
      "Fill in the online application form on the FloodRisk apply page.",
      "Upload your degree proof, transcripts with grades and an English test result. If the English result is not ready by 3 January 2027, upload it by 1 February 2027, then resubmit and email the admissions team.",
      "For an Erasmus Mundus scholarship, apply by 23:59 CET on 3 January 2027 if you are from a Partner Country, or by 7 February 2027 if you are from a Programme Country or from Albania, Bosnia and Herzegovina, Kosovo or Montenegro.",
      "Wait for the outcome in early April 2027. For a reduced-fee scholarship the deadline is 15 April 2027, and you must show bank statements proving you can cover your other costs.",
    ],
    about: [
      "The Erasmus Mundus Joint Master in Flood Risk Management (FloodRisk) is a two-year master’s programme taught by a consortium of European universities. It trains engineers and scientists to manage floods in a changing climate.",
      "It suits graduates in civil or environmental engineering, geosciences, physical geography or related fields with strong mathematics and water-related subjects. You need a recognised English test result. Standard tuition is €18,000 excl. VAT, and Erasmus Mundus scholarships give full funding to selected students.",
      "The first deadline is 3 January 2027 for scholarship applicants from Partner Countries, and 7 February 2027 for those from Programme Countries. Scholarship results are sent in early April 2027.",
    ],
    eligibility: [
      "You need a first degree equal to a BSc (180 ECTS) with a grade of at least B/B+ (US) or UK upper second class",
      "The degree should be in a related field such as civil or environmental engineering, geosciences or geography, with solid maths and water knowledge",
      "Final-year students can apply if they have at least 120 ECTS and will finish by 15 August",
      "You need an English test result (it can be uploaded later, by 1 February 2027)",
      "You cannot get the scholarship if you already had an Erasmus Mundus joint master scholarship",
      "Scholarship deadline is 3 January 2027 for partner-country applicants and 7 February 2027 for programme-country applicants",
    ],
    documents: [
      "Certified copy of your diploma (or a university statement if you are in your final year)",
      "Certified transcripts showing grades and your average",
      "Two recommendation letters from academic or professional referees, no more than a year old",
      "English test result",
      "Passports of both nationalities (if you have two) in a single PDF",
      "Answers to the five motivation questions in the online form",
    ],
  },

  'groundwatch-erasmus-mundus-joint-master-scholarship-2027-29-groundwater-and-global-change': {
    eligibility: [
      "You need a first degree equal to a BSc (180 ECTS) with a CGPA of at least B/B+ (US) or UK upper second class",
      "Your degree should be in a relevant field such as geology, hydraulic, civil, environmental or agricultural engineering, geosciences, environmental or climate sciences or geography",
      "You need enough maths knowledge",
      "You need a recognised English language test",
      "You cannot get the scholarship if you already had an Erasmus Mundus joint master scholarship",
      "If you have two nationalities, you must choose which one you apply under",
      "Scholarship deadline is 3 January 2027 for partner-country applicants and 7 February 2027 for programme-country applicants",
    ],
    documents: [
      "Certified copies of your diplomas, with a sworn English translation if needed",
      "Certified transcripts with grades and average, and an explanation of the grading system",
      "CV covering work experience and research record, if any",
      "Answers to the five motivation questions, written in your own words",
      "English test result (can be uploaded later, before 1 February 2027)",
      "Passports in a single PDF (both, if you have two nationalities)",
      "Recommendation letters",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'faspe-clergy-religious-leaders-fellowship-2027': {
    benefits: [
      "Fully funded two-week fellowship, so your finances do not affect whether you can take part",
      "Two weeks in Berlin and Poland, 18 June to 2 July 2027",
    ],
    howToApply: [
      "Check you are enrolled in graduate school to become a religious leader when you apply, or are working as a religious leader with a relevant graduate degree received in May 2020 or later. Ordination is not required.",
      "Read the How to Apply page and the Eligibility Guidelines PDF on the FASPE website.",
      "Apply through the FASPE application portal (faspe2.submittable.com).",
      "Submit by 11:59 PM Eastern on 3 January 2027.",
      "FASPE reviews all applications and picks 13 to 16 Fellows. If you are chosen, keep 18 June to 2 July 2027 free.",
    ],
    about: [
      "FASPE, the Fellowships at Auschwitz for the Study of Professional Ethics, runs this fellowship for clergy and religious leaders. Fellows spend two weeks in Berlin and Poland studying how professionals took part in Nazi crimes, then use that history to look at the ethical challenges they face today.",
      "It is multifaith and open to students at seminaries, divinity or rabbinical schools, Muslim chaplaincy programmes and similar graduate programmes, as well as working religious leaders with a relevant graduate degree from May 2020 or later. The fellowship is fully funded.",
      "FASPE selects 13 to 16 Fellows a year, looking at academic background, personal and professional experience, leadership and the ability to contribute to the programme and alumni community. Applications close on 3 January 2027 and the programme runs 18 June to 2 July 2027.",
    ],
    eligibility: [
      "You must be studying at a graduate level for religious leadership (seminary, divinity school, rabbinical school, Muslim chaplaincy programme or similar) when you apply",
      "Or you already work as a religious leader and got a relevant graduate degree in May 2020 or later",
      "Ordination is not required",
      "All faiths are welcome, and there is no citizenship or residency rule",
      "The fellowship is fully funded; applications close 3 January 2027",
    ],
    documents: [
      "Online cover form on the Submittable portal (contact details, schools, recommender details)",
      "Resume or CV with education, jobs, honours and publications",
      "Transcripts from schools where you spent significant time (unofficial copies are accepted)",
      "Two recommendation letters (due 10 January 2027); early-career applicants may use a supervisor or employer",
      "Answers to the short essay questions",
    ],
  },

  'ilspsd-erasmus-mundus-joint-master-in-international-law-of-security-peace-and-sustainable-development-2027-29': {
    eligibility: [
      "You need a first degree of at least 180 ECTS (or equivalent) that gives access to master’s study in the country it was issued",
      "The LL.M. track needs 60 ECTS in law; the MA track needs 60 ECTS in law, political science, international relations or related subjects",
      "Scholarship applicants must have finished their degree already; unfinished degrees can only be admitted as self-funded",
      "Non-native English speakers need CEFR C1, for example IELTS Academic 7.0 or TOEFL iBT 95, taken within two years",
      "Scholarship deadline is 4 January 2027; self-funded deadline is 31 March 2027",
    ],
    documents: [
      "Diploma and transcript of your first degree (or a transcript plus a university statement that you will finish before 31 August)",
      "Personal statement, ideally under 1,000 words: motivation, research interests and preferred Semester 3 track",
      "Two reference letters dated within two years, at least one academic",
      "Europass CV with a photo",
      "English language test result",
      "French language proof, if you choose the Brussels track",
    ],
  },

  'w-m-tapp-studentships-in-law-llm-cambridge-2027-28': {
    eligibility: [
      "You need a law degree from a UK or overseas university, or must finish it by 1 September of the year you start",
      "You must not already be a member of Gonville and Caius College",
      "You must plan to study Law at Cambridge",
      "The college expects outstanding academic ability, and an award may depend on your final degree result",
      "The studentship is not available for Criminology, and applications for the Master’s in Corporate Law are unlikely to succeed",
      "Colleges first consider applicants who name Caius as their first choice",
    ],
    documents: [
      "Application form from the Tapp studentship webpage",
      "Academic transcript",
      "Two references written for the Tapp studentship",
    ],
  },

  'centa-nerc-phd-studentships-in-environmental-science-2027-entry': {
    eligibility: [
      "You generally need a UK 2:1 at BSc level or a pass at UK MSc level, or an equivalent; each case is judged individually",
      "International students can apply, but only up to 30% of CENTA places go to them",
      "You apply to a specific advertised project; you can apply to only one project per university",
      "Student-designed projects are not accepted for autumn 2027 entry",
      "Apply by 23:59 GMT on 6 January 2027",
    ],
    documents: [
      "CENTA Studentship Application Form 2027, completed without help from the project supervisor (applications without it are rejected)",
      "CV with at least two referees",
      "Application to the host university through its portal, quoting the project reference (for example CENTA 2027-W16)",
      "Extra items some hosts ask for, such as degree certificates and English language proof (see the project advert)",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'tu-e-scholarship-for-excellence-2027-28-microchip-innovation': {
    benefits: [
      "€7,500 per academic year for two years, paid monthly, if you stay enrolled and keep up with your studies",
      "Partial funding: you cover a significant share of tuition and living costs",
      "About 35 scholarships: 20 for EEA students and 15 for non-EEA students",
    ],
    howToApply: [
      "Apply for admission to one of the eligible master’s programmes at TU/e (Applied Physics, Electrical Engineering, Mechanical Engineering, or Mathematics & Computer Science tracks listed on the scholarship page), starting 1 September 2027.",
      "Say in your application that you want to be considered for the scholarship, and add a short motivation letter.",
      "Make sure your latest transcript shows a GPA of at least 7.5 out of 10.",
      "Submit your complete application by 23:59 CET on 1 January 2027.",
      "The TU/e International Office checks your eligibility, then a Scholarship Selection Committee ranks the applications. Results are confirmed by the end of March 2027, and decisions cannot be appealed.",
      "Questions go to io@tue.nl with “TU/e Scholarship” in the subject line.",
    ],
    about: [
      "The TU/e Scholarship for Excellence is run by Eindhoven University of Technology and supports students who want to help shape the future of microchip innovation. It is open to full-time master’s programmes in four departments: Applied Physics, Electrical Engineering, Mechanical Engineering, and Mathematics & Computer Science.",
      "You need a non-Dutch high school diploma or bachelor’s degree, no earlier higher education in the Netherlands, and a GPA of at least 7.5 out of 10. About 35 scholarships are given, 20 to EEA students and 15 to non-EEA students, and only around 2% of applicants receive one.",
      "Each scholarship pays €7,500 a year for two years and is partial funding. Applications close at 23:59 CET on 1 January 2027, and results arrive by the end of March 2027. To get the second year’s payment you need at least 45 ECTS in the first year.",
    ],
    eligibility: [
      "You must apply for a full-time master’s at TU/e starting 1 September 2027 in a selected programme: Applied Physics, Electrical Engineering, Mechanical Engineering or Mathematics & Computer Science",
      "You need a non-Dutch high school diploma or bachelor’s degree",
      "Your latest transcript needs a GPA of at least 7.5 out of 10",
      "You must be able to meet the Dutch entry visa and residence permit rules",
      "You cannot have completed higher education in the Netherlands already (exchange programmes are fine)",
      "Joint Tilburg (JADS) and European Double Degree applicants are not eligible",
      "Complete your application by 1 January 2027, 23:59 CET",
    ],
    documents: [
      "Complete application to your TU/e master’s programme, meeting its admission requirements",
      "Brief motivation letter in the application about your commitment to positive impact and relevant experience",
      "Proof of English proficiency (part of the master’s admission)",
      "Diploma and transcript (official copies are needed for enrolment)",
    ],
  },

  'oxford-pershing-square-graduate-scholarships-2027': {
    eligibility: [
      "You must be admitted to both the Oxford 1+1 MBA programme and the Oxford MBA; waitlisted applicants are not considered",
      "This covers applicants to a partnering master’s programme, to another one-year master’s, or current master’s students who got into the MBA",
      "Applicants admitted to a partnering master’s programme are considered first",
      "Selection looks at commitment to world-scale social challenges, leadership potential, academic results and character",
      "Apply to the 1+1 MBA and your master’s by 6 January 2027",
    ],
    documents: [
      "Full application to the 1+1 MBA and to your chosen master’s",
      "GMAT or GRE score",
      "Scholarship essay of up to 500 words, uploaded in the Funding section of the 1+1 MBA form",
    ],
  },

  'mastercard-foundation-afox-scholarship-oxford-mba-2027-28': {
    eligibility: [
      "You must be a citizen of an African country and ordinarily live in Africa",
      "You must not already have a master’s degree",
      "You must show a commitment to Africa’s development",
      "There is no separate scholarship application: apply to the Oxford MBA and you are considered automatically",
      "Apply by the January (Stage 4) deadline to be considered for Oxford scholarships",
      "You need an undergraduate degree and at least two years of work experience for the MBA",
    ],
    documents: [
      "Oxford MBA online application form",
      "Written supporting statement",
      "GMAT or GRE score",
      "Online assessment",
      "Undergraduate degree record",
    ],
  },

  // Checked 2026-11-27 against each call’s official page.

  // Checked 2026-12-05 against each call’s official page.
  'wesleyan-university-african-scholars-program-2027-entry': {
    benefits: [
      "Full four-year scholarship covering tuition, fees, room and board, supplies and travel to and from your home country, valued at over $100,000",
      "Matched upperclass peer mentor from Africa, faculty advisors and pre-arrival webinars",
      "Summer internship grants and guaranteed access to a need-based summer experience grant",
      "Alumni networking, conferences such as the Yale African Innovation Symposium, and sourced opportunities to intern or work in Africa after graduation",
    ],
    howToApply: [
      "Apply for undergraduate admission to Wesleyan University. There is no separate scholarship application: eligible applicants are automatically considered.",
      "Also apply for need-based financial aid at the same time and show financial need. The materials are the same as for other international applicants seeking aid.",
      "Send SAT or ACT scores if you wish. Wesleyan is test-optional, but students from international curriculum schools that are not exam-based are encouraged to submit one, which can also show your English ability.",
      "Do not expect an evaluative interview; Wesleyan does not hold them, but you may submit an optional InitialView interview.",
      "Most offers to African Scholars are made in Regular Decision, though Early Decision candidates are also considered.",
      "Questions go to the Office of Admission at intladmission@wesleyan.edu.",
    ],
    about: [
      "The Wesleyan University African Scholars Program offers a full four-year undergraduate scholarship to students from Africa. It covers the full cost of attendance, including travel home, and about 10 incoming students receive it each year.",
      "It is for citizens or permanent residents of any of Africa’s 54 countries who have not previously enrolled full-time in college. You cannot be a dual U.S. citizen or U.S. permanent resident, and you must apply for need-based aid and show need.",
      "Wesleyan looks at academic achievement, intellectual curiosity, discipline and commitment, personal qualities, community involvement, leadership potential and English ability. The support continues beyond tuition, with peer mentors, faculty advisors, internship grants and alumni connections.",
    ],
    eligibility: [
      "You must be a citizen or permanent resident of one of Africa’s 54 countries",
      "You must not be a dual U.S. citizen or U.S. permanent resident",
      "You must not have studied full-time at a college or university before",
      "You must apply for need-based financial aid and show financial need",
      "There is no separate scholarship application: you are considered automatically when you apply to Wesleyan",
      "Selection looks at grades, curiosity, discipline, community involvement, leadership and English ability",
    ],
    documents: [
      "Wesleyan application through the Common Application or the Coalition Application",
      "CSS Profile for financial aid (Wesleyan’s code is 3959)",
      "School records and recommendations, as for any international applicant seeking aid",
      "SAT or ACT scores are optional; students from non-exam school systems are encouraged to send them",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'wesleyan-university-freeman-asian-scholars-program-2027-entry': {
    benefits: [
      "Full four-year scholarship covering tuition, fees, room and board, supplies and travel to and from your home country, valued at over $100,000",
      "About 11 incoming students receive the scholarship each year",
    ],
    howToApply: [
      "Apply for undergraduate admission to Wesleyan University. There is no separate scholarship application: eligible applicants are automatically considered.",
      "Also apply for need-based financial aid and show financial need. The required materials are the same as for other international applicants seeking aid.",
      "Send SAT or ACT scores if you wish. Wesleyan is test-optional, but students from international curriculum schools that are not exam-based are encouraged to send one, which can also show English ability.",
      "Do not expect an evaluative interview; Wesleyan does not hold them, but you may submit an optional InitialView interview.",
      "If you must do military service after secondary school, apply in the year you could enrol.",
      "Most offers are made in Regular Decision, though Early Decision candidates are also considered.",
    ],
    about: [
      "The Freeman Asian Scholars Program at Wesleyan University gives a full four-year undergraduate scholarship to students from Asia. It covers the full cost of attendance, including travel to and from home, and about 11 incoming students receive it each year.",
      "You must be a citizen or permanent resident of China, Hong Kong, Indonesia, Japan, Malaysia, the Philippines, Singapore, South Korea, Taiwan, Thailand or Vietnam. You cannot be a dual U.S. citizen or permanent resident, must not have enrolled full-time in college before, and must apply for need-based aid.",
      "Selection looks at academic achievement, intellectual curiosity, discipline and commitment, personal qualities, community involvement, leadership potential and English ability. Wesleyan is test-optional, and no interview is needed.",
    ],
    eligibility: [
      "You must be a citizen or permanent resident of China, Hong Kong, Indonesia, Japan, Malaysia, the Philippines, Singapore, South Korea, Taiwan, Thailand or Vietnam",
      "You must not be a dual U.S. citizen or U.S. permanent resident",
      "You must not have studied full-time at a college or university before",
      "You must apply for need-based financial aid and show financial need",
      "There is no separate scholarship application: you are considered automatically when you apply to Wesleyan",
      "Minimum English scores listed by Wesleyan include TOEFL 100, IELTS 7.5 or Duolingo 130",
    ],
    documents: [
      "Wesleyan application through the Common Application or the Coalition Application",
      "CSS Profile for financial aid, or the International Student Financial Aid Application if the Profile is not possible",
      "English test score (TOEFL, IELTS or Duolingo) or SAT/ACT benchmark scores",
      "Interview with Freeman alumni, if you are invited as a finalist",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'philosophy-essay-prize-2026-humans-and-ai': {
    benefits: [
      "£1,000 and £500 in Cambridge University Press books for the winner",
      "Publication in the journal Philosophy (October 2027 issue)",
    ],
    howToApply: [
      "Write an essay of up to 8,000 words on humans and AI. The topic can be read broadly and may cover related issues in any area or tradition of philosophy.",
      "Anonymise it so it is suitable for blind review: remove your name and any identifying details.",
      "Email the entry to assistant@royalinstitutephilosophy.org with the subject line “Prize Essay”. Do not use the ScholarOne portal.",
      "Send it before 23:59 GMT on 31 December 2026. All entries are treated as submissions to Philosophy.",
      "The winner is announced in spring or summer 2027, and the winning essay appears in the October 2027 issue.",
    ],
    about: [
      "The Philosophy Essay Prize is run by the Royal Institute of Philosophy together with its journal Philosophy. The 2026 topic is humans and AI, and it is meant to be read broadly, so essays can come from any area or tradition of philosophy.",
      "Entries can be up to 8,000 words and must be anonymised for blind review. A panel of judges looks for originality, clarity of expression, breadth of interest and potential for advancing discussion.",
      "The winner receives £1,000 and £500 in Cambridge University Press books, and the essay is published in Philosophy. In exceptional cases the prize may be shared. The deadline is 23:59 GMT on 31 December 2026, and the winner is announced in spring or summer 2027.",
    ],
    eligibility: [
      "The essay must be about the topic ‘Humans and AI’; the topic is read broadly and any area or tradition of philosophy is welcome",
      "The essay must not be longer than 8,000 words",
      "The essay must be anonymised so it can be read blind",
      "Every entry is also treated as a submission to the journal Philosophy",
    ],
    documents: [
      "Your essay (up to 8,000 words, anonymised)",
      "An email to assistant@royalinstitutephilosophy.org with the subject line ‘Prize Essay’ (do not use the ScholarOne portal)",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'a4-residency-art-center-international-residency-fellowship-2028-chengdu': {
    benefits: [
      "Fully funded fellowship of at least 8 weeks",
      "Private studio and accommodation",
      "Economy round-trip airfare or second-class train travel within a set budget",
      "RMB 10,000 production grant per project",
      "Resource network, cultural immersion, media exposure, events and presentation opportunities",
    ],
    howToApply: [
      "Choose your residency period: Spring 2028 (April to June) or Autumn 2028 (July to October).",
      "Prepare everything in both English and Chinese: a personal photo, your portfolio, a CV highlighting past work with communities and commercial brands, a project proposal and the application form (PDF on the A4 page).",
      "Email it to a4residency@a4am.cn with the subject “A4 International Residency Application – [Your Name] – 2028 Spring” or “… 2028 Autumn”.",
      "Send it by 31 December 2026, the deadline for the 2028 all-year recruitment.",
      "If you would rather pay your own way, use the self-funded “Light Version”: email qiaojiayi@a4residency.com.cn with the subject “A4 Residency Light Version Application – [Your Name] – 2028 Spring/Autumn”.",
    ],
    about: [
      "The A4 Residency Art Center is part of the A4 Art Museum in Chengdu, China. It hosts international artists, curators and designers for residencies of about eight weeks, in a studio with accommodation, and connects them with local communities, media and cultural partners.",
      "The fellowship is for multidisciplinary artists, curators, designers and other creatives who work across art, business and culture. The fully funded fellowship includes airfare or train travel, a private studio, accommodation and a RMB 10,000 production grant. A self-funded Light Version is also offered.",
      "The 2028 recruitment closes on 31 December 2026. Spring 2028 runs April to June and Autumn 2028 runs July to October, with an outcome display in the final weeks of each residency.",
    ],
    eligibility: [
      "Open to international artists and creative practitioners applying for the 2028 year-round intake",
      "The residency lasts at least 8 weeks",
      "Materials must be in both English and Chinese",
      "You are judged on creativity, cross-disciplinary collaboration, feasibility and social and cultural impact",
    ],
    documents: [
      "Personal photo",
      "Portfolio",
      "CV, highlighting any work with communities and commercial brands",
      "Project proposal covering your aims, methods and how you will work with communities or partners",
      "Everything sent by email to a4residency@a4am.cn, with your name and the cycle in the subject line",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'imperial-aeronautics-phd-studentships-2027-admissions-round': {
    howToApply: [
      "Choose up to two PhD projects for this academic year. The limit of two includes projects in other departments and the Doctoral Programme in Sustainable Aviation.",
      "Apply through My Imperial. Select “Aeronautics Research (PhD)” as the programme and “Aero” as the research group, and pick an entry term of Autumn or Spring 2027/8.",
      "Upload your CV, personal statement and transcripts, and give contact details for two referees.",
      "Submit by 23:59 UK time on 4 January 2027. Late applications cannot be accepted under any circumstances.",
      "Make sure both references arrive by 23:59 UK time on 5 February 2027, because applications without references by then are rejected.",
      "Shortlisting and interviews are expected between 11 January and 5 March 2027, with results in the week of 8 March 2027.",
    ],
    about: [
      "The Department of Aeronautics at Imperial College London offers ten PhD studentships in its 2026–27 admissions round, for study starting in 2027/28. Each studentship is attached to a research project in the department.",
      "Studentships can start between 1 August 2027 and 1 July 2028 and run for 3.5 years. Applicants can apply for no more than two PhD projects in the academic year, counting projects in other departments and the Doctoral Programme in Sustainable Aviation.",
      "The deadline is 23:59 UK time on 4 January 2027, with no late applications. References must be in by 5 February 2027, interviews run from 11 January to 5 March, and results are due in the week of 8 March 2027.",
    ],
    eligibility: [
      "You normally need a good 2:1 or a first-class degree from a UK university, or an equivalent from elsewhere",
      "Each project lists its own minimum, for example a first-class MEng/MSci in engineering, maths, physics or a related subject",
      "You can apply for at most two PhD projects in one academic year",
      "International applicants may also need to meet English-language and visa requirements",
      "Late applications are not accepted",
    ],
    documents: [
      "Online application through My Imperial for the Aeronautics Research (PhD) programme, naming the project, group and supervisor",
      "CV (no more than 2 pages)",
      "Personal statement (no more than 2 pages)",
      "Academic transcripts",
      "Contact details for two referees",
      "No separate research proposal is needed for an advertised studentship",
    ],
  },


  // Checked 2026-12-05 against each call’s official page.
  'mespom-erasmus-mundus-joint-master-in-environmental-sciences-policy-and-management-2027-29': {
    benefits: [
      "Partial tuition fee waivers and living stipends for outstanding students (amounts are on the programme’s funding page)",
    ],
    howToApply: [
      "Check you have a good first degree (a GPA of 3.5 or above) in environmental sciences, policy or management, or in natural or social sciences, engineering or management. Other degrees can be considered if you show commitment to environmental challenges, usually through voluntary or professional work.",
      "Fill in the online application form, handled by Central European University for the consortium, and upload the required documents.",
      "If you want financial aid, apply by 7 January 2027.",
      "If you are self-financing, apply by 15 April 2027, or by 15 July 2027 if you can enter Austria without a visa (EU and EEA countries and others on the OeAD list).",
      "More information is at mespom.eu/admissions.",
    ],
    about: [
      "MESPOM is a joint master’s in Environmental Sciences, Policy and Management delivered by a consortium of universities in Europe. The application is handled by Central European University on behalf of the consortium.",
      "It is open to applicants from all countries with a good first degree (a GPA of 3.5 or above) in environmental sciences, policy or management, or in natural or social sciences, engineering or management, and English proficiency. Admission is highly competitive and based on academic excellence, motivation and experience.",
      "Outstanding students can receive partial tuition fee waivers and living stipends. The deadline is 7 January 2027 for those seeking financial aid, 15 April 2027 for self-financing applicants, and 15 July 2027 for self-financing applicants with visa-free entry to Austria.",
    ],
    eligibility: [
      "You need a bachelor’s degree (or equivalent) from a recognised university, with at least three years of full-time study, or proof you will finish it before enrolling",
      "A GPA of 3.5 or more on a 4.0 scale is required",
      "The degree should ideally be in environmental studies or a close field; other fields are considered if you show commitment to environmental challenges",
      "If English is not your first language you must send a test score such as TOEFL (for example 88 on the internet-based test)",
    ],
    documents: [
      "Online application form (through Central European University’s system)",
      "Scanned official bachelor’s transcript and diploma, in English",
      "Statement of up to 350 words on your career goals and reasons for applying",
      "CV or résumé, with a list of publications if you have any",
      "English test score, if English is not your first language",
      "Proof of residence issued in the last 12 months, only if you apply for financial aid (passports and bank statements are not accepted)",
    ],
  },





  'ucl-epsrc-doctoral-landscape-award-uela-studentships-2027': {
    eligibility: [
      "You must meet UCL’s entry requirements and any extra ones from the host department",
      "Open to Home and International fee status, but EPSRC caps international students at 30% of places",
      "Some standard projects accept only Home fee status applicants; collaborative projects accept both",
      "You must be a new PhD student; if you are already on a research programme you would have to restart",
      "You can apply for up to three projects",
    ],
    documents: [
      "Application through the UELA 27-28 portal on SurveyMonkey Apply (no other route is accepted)",
      "Two references submitted by the deadline (applications with fewer than two are not eligible)",
      "Later, if you get an informal offer: a UCL admissions application and formal offer",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'oxford-skoll-scholarship-for-social-entrepreneurship-oxford-mba-2027-28': {
    howToApply: [
      "Apply for the Oxford MBA 2027–28 through the Saïd Business School application. There is no separate Skoll application.",
      "Write the Skoll scholarship essay, which sits in the Funding section of the MBA application form.",
      "Submit your complete MBA application and Skoll essay by the Stage 4 deadline of 6 January 2027, which is the cut-off to be considered for University scholarships.",
      "Wait for final shortlisting in late March 2027.",
      "Shortlisted candidates are invited to interview in April or May.",
    ],
    about: [
      "The Skoll Scholarship for Social Entrepreneurship is offered by the Skoll Centre at Oxford’s Saïd Business School. It supports MBA students who want to use business to solve social and environmental problems. Up to four scholarships are awarded.",
      "Awards go to candidates with a strong track record in social entrepreneurship who plan to keep creating social impact after the programme. You do not fill in a separate form: you apply for the Oxford MBA and answer the Skoll essay in the Funding section of the application.",
      "For the 2027–28 cohort, apply by the Stage 4 deadline of 6 January 2027 to be considered for University scholarships. Final shortlisting takes place in late March, and interviews follow in April or May.",
    ],
    eligibility: [
      "You need a proven record in social entrepreneurship and plan to keep creating social impact after the MBA",
      "You must apply to the Oxford MBA, which needs an undergraduate degree and about two years of full-time work experience",
      "Up to four Skoll Scholarships are awarded each year",
      "Shortlisted candidates are interviewed",
    ],
    documents: [
      "Complete Oxford MBA application",
      "Skoll essay document, in the ‘Funding’ section of the MBA application form",
      "GMAT or GRE score",
      "Supporting statement, CV, references and the online assessment that are part of the MBA application",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'university-of-the-people-tuition-free-online-degrees-january-2027-term': {
    howToApply: [
      "Apply online through the University of the People admissions pages, for the undergraduate or graduate programme you want.",
      "Apply by the early admissions deadline of 17 December 2026 or the application deadline of 7 January 2027.",
      "Save your spot by 16 January 2027.",
      "Register for courses between 10 and 30 December 2026 (late registration is 15 to 17 January 2027).",
      "Send your official transcripts and diplomas by 18 March 2027.",
      "Check the Fees page (uopeople.edu/tuition-free/processing-fees/) for the processing and assessment fees before you apply.",
    ],
    about: [
      "The University of the People (UoPeople) is an American, accredited, non-profit online university that describes itself as tuition-free. It offers degree programmes entirely online, so you can study from anywhere.",
      "The January 2027 term is Term 3 of the 2026–27 year. It starts on 28 January 2027 and ends on 31 March 2027, with final exams from 25 to 28 March and grades published by 7 April 2027.",
      "The early admissions deadline is 17 December 2026 and the application deadline is 7 January 2027. You must save your spot by 16 January 2027, and official transcripts and diplomas are due by 18 March 2027. Fees for processing and assessment are listed on the university’s Fees page.",
    ],
    eligibility: [
      "You must be at least 16 years old",
      "You must have finished high school or an equivalent",
      "You must be able to study in English",
      "Everyone starts with Foundations courses; you need at least a 2.00 grade in each of the first two courses (or an overall 2.00 across up to five) to continue",
      "Tuition is free, but there is an application fee and per-course assessment fees",
    ],
    documents: [
      "Online application",
      "High school diploma or equivalent (official diploma or transcript, a colour scan or a notarised copy)",
      "Official notarised translation if the document is not in English",
      "Non-refundable application fee of $60",
      "Signed UoPeople Enrollment Agreement",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'vienna-shorts-2027-film-submissions': {
    benefits: [
      "Cash and material prizes worth about €30,000",
      "Films awarded by the festival are eligible for nomination for the Oscars, the European Film Awards, the BAFTA and the Austrian Film Awards",
    ],
    howToApply: [
      "Check your film: competition films must be completed after 1 January 2026 and run no longer than 30 minutes; non-competitive films must be completed after 1 January 2025 and run no longer than 45 minutes. All genres and formats are welcome.",
      "Add English subtitles, even if the film is in German or English. Rough and work-in-progress cuts are accepted after picture lock.",
      "Choose a category: FIDO (fiction and documentary), AA (animation and avantgarde), ÖW (Austrian competition) or MUVI (Austrian music videos). Austrian filmmakers should send to the Austrian competition or the Austrian Music Video Award.",
      "Submit digitally through FilmFreeway or the festival’s own platform, Filmchief. The fee is between €5 and €19 per entry. Filmmakers in Iran who cannot make international payments can apply for a free submission through Filmchief.",
      "Submit by the regular deadline of 5 January 2027. Competitions only can still be entered up to 31 January 2027 at the late deadline.",
      "Do not screen a competition film publicly in Vienna between January and May 2027, except at the Tricky Women Festival. Questions go to film@viennashorts.com.",
    ],
    about: [
      "Vienna Shorts is Austria’s international short film festival. Its 24th edition runs from 25 to 30 May 2027 and welcomes all genres and formats, from fiction and documentary to animation, music videos and films for children and young people.",
      "There are four competitions: international fiction and documentary, international animation and avantgarde, an Austrian competition and an Austrian music video award. Competition films must be completed after 1 January 2026 and run no longer than 30 minutes. A premiere is not required.",
      "Prizes in cash and materials are worth about €30,000, and festival-awarded films are eligible for nominations for the Oscars, the European Film Awards, the BAFTA and the Austrian Film Awards. The regular deadline is 5 January 2027.",
    ],
    eligibility: [
      "Open to all genres and formats; competition films can be up to 30 minutes, non-competitive up to 45 minutes",
      "Competition films must be finished after 1 January 2026 (non-competitive: after 1 January 2025)",
      "Competition films must not be shown publicly in Vienna between January and May 2027, except at the Tricky Women Festival",
      "All films need English subtitles",
      "You must confirm the film and its screening do not break third-party rights",
      "Rough or work-in-progress cuts are accepted once the picture is locked",
    ],
    documents: [
      "Your film, uploaded digitally through Filmchief or FilmFreeway",
      "English subtitles on the film",
      "Submission fee of 5 to 19 euros per entry",
      "Confirmation of rights for the film",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'hundred-khalifa-award-spotlight-on-early-learning-impact-2027': {
    benefits: [
      "Two winners receive US$100,000 each: one for Best Programs, Curricula, and Teaching Methodologies and Practices, and one for Best Research and Studies",
      "Both are featured in a HundrED Spotlight report",
      "Both are invited to the awards ceremony in Abu Dhabi in April 2027",
    ],
    howToApply: [
      "Decide which award fits: a solution (programme, curriculum, teaching method or practice) or a research paper or study on early learning.",
      "Check that your work supports children aged 0 to 8, teacher education or professional development, or families and communities, and that it strengthens the evidence for early learning policy or practice.",
      "Apply through the Spotlight page on the HundrED website as an individual, team or organisation (non-profit or for-profit) from any country.",
      "Submit before the deadline of 31 December 2026.",
      "Winners are invited to the awards ceremony in Abu Dhabi in April 2027.",
    ],
    about: [
      "The Spotlight on Early Learning Impact is a partnership between HundrED, a global education innovation organisation, and the Khalifa Award for Education, based in the UAE. It feeds into the Khalifa International Awards for Early Learning.",
      "It is open to individuals, teams and organisations from any country, whether non-profit or for-profit. Your work should support early childhood education for ages 0 to 8, teacher education or development, or families and communities, and it can happen in school, after school or outside school.",
      "There are two awards of US$100,000: one for the best programme, curriculum, teaching method or practice, and one for the best research paper or study. Applications close on 31 December 2026 and the awards ceremony takes place in Abu Dhabi in April 2027.",
    ],
    eligibility: [
      "Applicants from any country are welcome",
      "The work must improve early learning for children from birth to 8 years old",
      "Programmes, curricula, teaching methods, research and studies are all accepted",
      "Individuals, teams and organisations can apply, non-profit or for-profit",
      "Applications on the Khalifa Award site must be in English",
    ],
    documents: [
      "For programmes, curricula and teaching practices: an innovation page submitted on the HundrED website",
      "Application form on the Khalifa Award for Education website, in English",
      "For research and studies: apply directly on the Khalifa Award website",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'eu4m-erasmus-mundus-joint-master-in-mechatronic-engineering-2027-29': {
    howToApply: [
      "Apply for the EMJM EU4M Master programme through the application page on eu4m.eu (or the link to the programme’s Oviedo site) by 15 January if you want to be considered for a scholarship.",
      "Upload your bachelor degree, complete grade lists, language certificates and, if relevant, proof of work experience.",
      "If you are in your final year, add a written statement from your degree office confirming your enrolment and expected completion date.",
      "Between 1 and 15 March, expect an informal message about scholarship selection; the official decision comes on 15 April.",
      "Confirm your place by 30 June and complete your enrolment documents by 15 July.",
      "Questions go to the Erasmus Mundus Office in Oviedo at secre_uo@eu4m.eu.",
    ],
    about: [
      "EU4M is an Erasmus Mundus Joint Master in Mechatronic Engineering delivered by a consortium of European universities. You study in two countries, and teaching is in local languages: Spanish at Oviedo, German in Karlsruhe, French at SUPMICROTECH, and English at Skövde.",
      "It is for graduates with a 180-ECTS bachelor’s degree in mechanical or electrical engineering, mechatronics, automotive, aerospace, sensor technology or a close subject. You need B1 in the language of your first-year country and A2 in the language of your second, and work experience is welcome.",
      "Applications for the EMJM EU4M scholarship close on 15 January. Informal scholarship results come in March, official decisions on 15 April, and self-paying students can apply until 15 May.",
    ],
    eligibility: [
      "You need a bachelor’s degree (180 ECTS) in mechanical or electrical engineering, mechatronics, automotive, aerospace, sensor technology or a related engineering subject",
      "Final-year students can apply and may get a conditional offer",
      "You need certified language skills at level B1 (B2 recommended) in the language of your first-year university and at least A2 in the language of the second-year university",
      "Your academic record is judged from complete grade lists, and work experience helps",
    ],
    documents: [
      "Online application",
      "Passport copy (preferred) or ID card for EU students",
      "Bachelor degree and complete grade lists",
      "Language certificates",
      "Written statement from your degree office confirming enrolment and expected completion date, if you are in your final year",
      "Validated paper copies and a legalised diploma are needed only if you are selected",
    ],
  },

// Checked 2026-11-28 against each call’s official page.
  // Checked 2026-12-05 against each call’s official page.
  "globe-erasmus-mundus-joint-master-in-global-change-ecology-and-biodiversity-management-2027-29": {
    benefits: [
      "Erasmus Mundus Joint Masters scholarships awarded competitively, covering the full 24 months including participation fees",
      "Monthly stipend of €1,400",
      "Students without an EMJM scholarship can look for Erasmus+ mobility funding or other university and national sources",
    ],
    howToApply: [
      "Check you hold a bachelor’s degree of at least 180 ECTS and English at B2 level or higher (unless you are from, or graduated in, a majority English-speaking country). Past EMJM scholarship holders cannot apply for a scholarship.",
      "In Stage 1, fill in the online form on the application platform between 28 September 2026 and 4 January 2027. It asks for personal and academic data, English test scores, a 1 to 2 minute introduction video and two referees. No documents are needed yet and there is no fee.",
      "Use a personal email address, because university accounts may expire.",
      "If you are shortlisted, Stage 2 takes place in January and February 2027: upload your passport, authenticated degree certificates, English-language transcripts, English proof (IELTS 5.5, TOEFL iBT 72 or Cambridge B2 at 160), Europass CV, declaration of veracity and the postgraduate eligibility certificate.",
      "You are notified promptly once selection is complete, and then have seven days to appeal or confirm your enrolment.",
    ],
    about: [
      "GLOBE is an Erasmus Mundus Joint Master’s in Global Change Ecology and Biodiversity Management, taught across universities in several European countries. It prepares graduates to understand and manage how ecosystems and biodiversity respond to global change.",
      "Up to 25 students will be recruited for the 2027–2029 edition. You need a bachelor’s degree of at least 180 ECTS, ideally in biology, agriculture, environmental sciences, forestry or geography, plus English at B2. All nationalities can apply.",
      "EMJM scholarships cover the full 24 months, including participation fees, and pay €1,400 a month. Stage 1 applications run from 28 September 2026 to 4 January 2027; shortlisted candidates send documents in January and February 2027.",
    ],
    eligibility: [
      "You can come from a range of subjects, but you must show academic excellence and interest in environmental change",
      "You need a bachelor’s degree (higher-education degree) when the programme starts",
      "English at level B2 or higher (for example IELTS 5.5)",
      "A passport that stays valid for the full two-year programme",
      "If your bachelor’s degree is from outside the European Higher Education Area, you need a Postgraduate Eligibility Certificate from your university",
    ],
    documents: [
      "Online application",
      "Passport copy",
      "Authenticated copies of all your degrees, with official seal or apostille (sworn translation if not in English)",
      "Transcripts in English showing courses, grades and credits",
      "CV in Europass format, with work experience and any research record",
      "Language certificate (B2 or higher)",
      "Declaration of veracity, using the template on the application platform",
      "Postgraduate Eligibility Certificate, signed by your university, if your bachelor’s is from outside the European Higher Education Area",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ista-phd-programme-2027-institute-of-science-and-technology-austria": {
    eligibility: [
      "You need a bachelor’s or master’s degree in a science subject; a Higher National Diploma does not count as a bachelor’s",
      "Final-year students can apply if the first degree is finished before the PhD starts on 15 September",
      "There is no fixed grade cut-off, but successful candidates are usually in the top quarter of their field and university",
      "No English test is required",
      "There is no application fee and no quota for international students",
      "Students from computer science, data science and scientific computing, earth science and related areas are encouraged to apply",
    ],
    documents: [
      "Online application through the ISTA portal, completed on a desktop browser",
      "Statement of purpose covering your research experience, skills and motivation",
      "Short answers (5 to 8 lines each) on which up to three groups fit you, a paper by an ISTA professor you admire, and your most meaningful research experience",
      "Transcripts and diplomas for every degree, in English and in the original language",
      "Contact details of 3 referees who can assess your academic and research performance",
      "All documents in English; applications by email are not accepted",
    ],
    benefits: [
      "No tuition fees",
      "A salary at internationally competitive levels with full social security cover, including health insurance",
      "No funding for visa and relocation expenses",
    ],
    howToApply: [
      "Look at ISTA research groups and note which are recruiting; groups not listed in the portal are not taking students.",
      "Create an account on the ISTA application portal using a desktop browser and an email you check often.",
      "Complete the form, statement of purpose and short questions, and upload your transcripts and diplomas as PDFs.",
      "Enter 3 referees. You can change referee details until 8 January 2027, 3:00 PM CET, the application deadline.",
      "Referees must submit their letters by 12 January 2027, 11:59 PM CET.",
      "Shortlisted candidates are interviewed, mostly online, in late February and early March, and are told their status by early March.",
      "Offers follow the interviews. You can accept or decline by 15 April, and the PhD starts on 15 September 2027.",
    ],
    about: [
      "The Institute of Science and Technology Austria runs one PhD intake a year through its Graduate School. The programme is built around research rotations in the first year, so you can find the group that suits you.",
      "It is for strong science graduates in biology, chemistry, computer science, mathematics, neuroscience, physics and related fields. There are no tuition fees and no application fee, and the school looks closely at your grades, references and statement of purpose.",
      "Applications close on 8 January 2027 at 3:00 PM CET. Reviews run through February, interviews follow in late February and early March, and the PhD begins on 15 September.",
    ],
  },

  "erasmus-mundus-journalism-media-and-globalisation-2027-29": {
    eligibility: [
      "A bachelor’s degree based on at least three years of full-time study, in a relevant subject (arts, humanities and social sciences count by default)",
      "You can apply before you graduate, but you must show your bachelor’s degree by 1 August",
      "An above-average bachelor’s degree",
      "At least three months of full-time journalistic work (internships and unpaid work count)",
      "English at CEFR C1 or higher, unless you are a native speaker",
      "For the Erasmus Mundus scholarship: you must not already hold a two-year master’s after a three-year bachelor’s, or have had an Erasmus Mundus scholarship before",
    ],
    documents: [
      "Online application form, including the Application Reflection section (this replaces a motivation letter)",
      "CV of no more than 2 pages",
      "Official graduation certificates (if you have graduated) and transcripts from all your university studies, translated into English if needed",
      "Three samples of your journalistic work, preferably in English (with a short English summary if not)",
      "English test result, with its verification code in the online form",
      "Two signed references addressed to the consortium: one academic and one professional",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "afdb-japan-africa-dream-scholarship-afdb-jads-at-apu-september-2027-entry": {
    eligibility: [
      "You must be a national of an African Development Bank member country",
      "You must be 35 years old or younger",
      "You need at least a bachelor’s degree in a relevant field",
      "You need at least one year of paid work in your home country or elsewhere in Africa after your degree, within the past three years",
      "The award covers Master’s programmes only",
      "AfDB staff and their close relatives cannot apply",
    ],
    documents: [
      "APU graduate online application for September 2027 enrolment",
      "Request to be considered for this scholarship, made inside the APU online application",
      "Research proposal, ideally linked to the AfDB’s “High 5s”",
      "Curriculum vitae (CV)",
    ],
    benefits: [
      "Admission fee covered",
      "Full tuition covered",
      "Monthly allowance of 150,000 JPY, including housing, subject to change",
      "Economy airfare to and from Japan",
    ],
    howToApply: [
      "Apply to APU’s Graduate School for September 2027 enrolment.",
      "Request consideration for the AfDB scholarship inside the APU online application.",
      "Write your research proposal and CV, aligning the proposal with the AfDB’s High 5s.",
      "Submit by the second-round deadline of 8 January 2027, as the first round closed on 5 November 2026.",
      "APU recommends candidates to the scholarship organisation, which makes the final choice.",
    ],
    about: [
      "The African Development Bank Japan Africa Dream Scholarship supports African students at Ritsumeikan Asia Pacific University in Beppu, Japan. APU reviews applications first, then recommends candidates to the scholarship organisation.",
      "It is for young African professionals aged 35 or under who already have a degree and recent paid work experience. It funds a Master’s programme taught in English and asks for a proposal linked to the Bank’s High 5s priorities.",
      "For September 2027 entry there are two rounds. The first closed on 5 November 2026, and the second closes on 8 January 2027, so apply to APU and request the scholarship now.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "knight-science-journalism-academic-year-fellowship-2027-28-mit": {
    eligibility: [
      "Full-time journalist, staff or freelance; part-time journalists cannot apply",
      "At least three consecutive years covering science, health, technology or the environment",
      "Any medium and role: reporter, writer, editor, producer, illustrator, filmmaker, photojournalist or book author",
      "Able to get a US visa for the fellowship year, typically J-1; English proficiency required",
      "No residential fellowship of four months or more in the past two years",
      "International journalists are encouraged to apply",
    ],
    documents: [
      "Statement of purpose (500 words or fewer)",
      "Career summary (200 words or fewer)",
      "30-second video introduction",
      "Résumé or CV (freelancers list jobs from the past 12 months)",
      "Research project proposal (500 words or fewer)",
      "Five work samples, with translations for non-English work",
      "Three letters of recommendation, requested through the application system",
    ],
    benefits: [
      "$87,500 stipend, paid over 9.5 months",
      "$5,000 travel and housing stipend near the start",
      "Health insurance for the fellow and accompanying family",
      "Childcare subsidy of $500 to $750 per month for eligible fellows",
      "Public transit access and discounts on museums and programs",
    ],
    howToApply: [
      "Write your own statement, career summary, video script and project proposal. AI may be used only for minor editing and must be disclosed; AI-written applications are disqualified.",
      "Prepare a CV and five work samples, with translations if needed.",
      "Complete the online application and enter your three recommenders’ contact details; the system emails them. Make sure letters arrive before the deadline.",
      "Submit by 11:59 pm ET on 9 January 2027.",
      "Panel review runs January to March. Finalists are notified in early March and interviewed by video.",
      "About 10 fellows are announced in April. Fellows live in Boston/Cambridge from mid-August to May.",
    ],
    about: [
      "The Knight Science Journalism Program at MIT, established in 1983, hosts about 10 science journalists from around the world each year. Fellows pursue a journalism research project and take science courses, using MIT and Boston-area resources.",
      "It is for full-time science, health, technology and environment journalists with three consecutive years of experience. International applicants are encouraged. You need a US J-1 visa and must live in the Boston/Cambridge area from mid-August to May.",
      "Applications open on 15 November 2026 and close at 11:59 pm ET on 9 January 2027, earlier than in past years. Finalists are interviewed in March and fellows are announced in April.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "atlantic-fellows-for-social-and-economic-equity-lse-2027-28": {
    eligibility: [
      "You need at least 7 years of relevant experience (both tracks)",
      "You must meet LSE’s English language requirements",
      "You do not need to sit an English test before applying",
      "Residential track only: you must qualify for admission to LSE’s MSc in Inequalities and Social Science",
      "A residential and a non-residential track are both open",
    ],
    documents: [
      "Online application through LSE’s Graduate Application System",
      "Two referees, with both references submitted by the reference deadline",
      "Transcripts, or a document stating you do not hold an undergraduate degree",
      "Statement of academic purpose (separate guidance for residential and non-residential applicants)",
      "CV",
      "Proof that you meet the English language requirements",
    ],
    howToApply: [
      "Start your online application in LSE’s Graduate Application System. It opened on 7 October 2026.",
      "Name two referees and make sure both references are submitted by the reference deadline.",
      "Upload your transcripts (or the statement that you have no undergraduate degree), your statement of academic purpose and your CV.",
      "Provide evidence that you meet the English language requirements. You do not need a test before you apply.",
      "Submit by 5:00pm UK time on 11 January 2027. Incomplete applications will not be considered.",
      "Interview invitations go out in mid-March 2027, final decisions come in mid-April 2027 and the cohort is announced in mid-July 2027.",
    ],
    about: [
      "The Atlantic Fellows for Social and Economic Equity programme is run by the London School of Economics. It brings together people working to challenge inequality and build fairer societies.",
      "It is for experienced practitioners with at least seven years of relevant work. You choose between a residential track, which also needs admission to LSE’s MSc in Inequalities and Social Science, and a non-residential track.",
      "Applications for the 2027-28 cohort close at 5:00pm UK time on 11 January 2027. Interviews follow in mid-March and decisions in mid-April. Ask your referees early, because incomplete applications are not considered.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "queen-elizabeth-commonwealth-scholarships-2027-28-cycle-1": {
    benefits: [
      "Full tuition fees",
      "A living allowance for the length of the award",
      "Return economy flights to the host country",
      "A one-off arrival allowance",
    ],
    howToApply: [
      "Check the cycle’s list of host countries and universities. Only the listed courses can receive scholarship funding, and you must study outside your own country in a low- or middle-income country.",
      "Apply to the host university for the same course. Some universities need a separate admission application submitted at the same time as the QECS application.",
      "Complete the online QECS application on the ACU site between 26 November 2026 and 13 January 2027, 15:00 UTC. Paper forms are not accepted and extensions are not granted.",
      "Upload your final transcript and degree certificate, which you need to have already earned.",
      "Ask your referees to upload their references.",
      "Cycle 2 for the same intake opens from 3 March to 27 April 2027.",
    ],
    about: [
      "The Queen Elizabeth Commonwealth Scholarships (QECS) are managed by the Association of Commonwealth Universities (ACU). They fund two-year master’s degrees for students from Commonwealth countries who study in another Commonwealth country, with host places in low- and middle-income countries rather than the UK, Canada, Australia or New Zealand.",
      "Applicants must be citizens of, or refugees in, a Commonwealth country, and must already hold a degree at 2:1 level or equivalent. Awards cover full tuition fees, a living allowance, return economy flights and a one-off arrival allowance.",
      "Cycle 1 for 2027–28 opens on 26 November 2026 and closes on 13 January 2027 at 15:00 UTC, and extensions are never granted. A second cycle runs from 3 March to 27 April 2027.",
    ],
    eligibility: [
      "You must be a citizen of a Commonwealth country, or a refugee in one",
      "You cannot apply to study in your home country",
      "A 2:1 or equivalent undergraduate degree",
      "You must have already graduated when you apply (final-year students cannot apply)",
      "There is no age limit",
    ],
    documents: [
      "Online QECS application form (paper forms are not accepted)",
      "Separate university admission application for the same course",
      "Final transcript and degree certificate",
      "Two references, ideally one academic, uploaded by your referees",
      "Three statements: your study plan, your development impact and your professional networks",
      "National ID or an expired passport (a valid passport is needed only if you are selected)",
      "Everything must be in English",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "south-west-dtp-esrc-studentships-2027-entry-social-sciences": {
    eligibility: [
      "Your research must be at least 50% social science. Interdisciplinary work is allowed",
      "You must be accepted onto a PhD programme at the institution you apply through",
      "You can make only one application to the SWDTP each year",
      "You cannot be on a PhD now, or have enrolled on one in the three years before the deadline without completing it",
      "You cannot already hold a doctorate, including a professional doctorate",
      "International students are funded only at the home fee and stipend rate, and are capped at 30% of each annual intake",
      "Full-time employees are ineligible. Part-time employees may get a part-time award of at least 50% full-time equivalent",
      "Funded study is in person, so you must live within commutable distance of your university",
    ],
    documents: [
      "Research proposal",
      "Studentship Application Form (Annex A)",
      "Supervisor Supporting Statement from your prospective supervisor (Annex B)",
      "Your PhD application to the institution where you want to be based, following its own process",
    ],
    benefits: [
      "ESRC studentship funded through the South West Doctoral Training Partnership",
      "International students are funded at the home fee and stipend rate only. The SWDTP does not pay the fee difference, travel costs, visa fees or the immigration health surcharge",
    ],
    howToApply: [
      "Pick a pathway and a lead supervisor at a partner university that offers it. The Potential Supervisor Database is a starting point.",
      "Apply for a PhD place at your chosen institution through its own application process. This is separate from the studentship.",
      "Write your research proposal and complete the Studentship Application Form (Annex A). Check the scoring criteria (Annex C) first.",
      "Ask your prospective supervisor to complete the Supervisor Supporting Statement (Annex B). The lead supervisor’s institution finds the second supervisor.",
      "Submit the proposal and forms by 12:00 noon GMT on Tuesday 12 January 2027. You may make only one application.",
      "Send questions to swdtp-enquiries@bristol.ac.uk.",
    ],
    about: [
      "The South West Doctoral Training Partnership is an ESRC-funded partnership of universities including Bath, Bristol, Exeter, Plymouth, UWE, Bath Spa, Bournemouth and Plymouth Marjon. It offers funded PhD studentships in the social sciences.",
      "This call is for 2027 entry. You need a strong research proposal and a supervisor at a partner university who backs you. Partnerships with non-academic organisations are encouraged, and they need not be financial.",
      "Applications close at 12:00 noon GMT on 12 January 2027. You can submit only one application a year, and you must also be accepted onto a PhD programme at your host institution.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "sciences-po-emile-boutmy-scholarship-2027-undergraduate-entry": {
    eligibility: [
      "You must be a first-time Sciences Po applicant from outside the EU",
      "Your household must not pay taxes in the EU",
      "You must be admitted to an undergraduate or master’s programme to be reviewed",
      "Swiss and Norwegian applicants, and dual citizens with an EU nationality, cannot apply",
      "Students on deferral cannot apply",
      "It cannot be combined with other Sciences Po or partner scholarships, but it can be combined with external ones",
      "Some groups are excluded, including PhD, one-year master’s and exchange students",
    ],
    documents: [
      "Sciences Po online application with the scholarship selected in the “Financial information” section",
      "Language test results, if they apply to you (due by the scholarship deadline)",
      "All other documents the application asks for (only complete files are assessed)",
      "After an award: a dated, signed scholarship certificate uploaded at registration",
    ],
    benefits: [
      "Bachelor’s: a full tuition exemption, or €9,500 off tuition, for the first year",
      "Bachelor’s awards renew automatically if you continue to graduate studies at Sciences Po",
      "Master’s: €18,500 tuition exemption per year for two years",
      "Bachelor’s recipients keep the award during the third-year study abroad",
    ],
    howToApply: [
      "Check you are a first-time applicant from outside the EU with a non-EU tax household.",
      "Start the Sciences Po application. For foreign secondary school applicants, the scholarship deadline is 13 January 2027.",
      "In the “Financial information” section, select the Émile Boutmy Scholarship. You cannot ask for it after admission.",
      "Pay the application fee, which is mandatory unless you are exempted. Check the admissions site for exemptions.",
      "Submit a complete file. Late requests are not accepted.",
      "Results are published in April after the committee. Do not request deferral before you hear, because it forfeits any reapplication.",
      "If you win, declare the award at administrative registration and upload your signed certificate.",
    ],
    about: [
      "The Émile Boutmy Scholarship is Sciences Po’s own award for strong international students from outside the EU. Sciences Po, the Paris university for political and social sciences, uses it to draw talent from around the world to its bachelor’s and master’s programmes.",
      "It is automatic in the sense that there is no separate form. You tick the scholarship in the financial section of your admission application, and only admitted students are reviewed. That makes your admission file your scholarship file.",
      "For bachelor’s entry from a foreign secondary school, the deadline is 13 January 2027, with results in April. A bachelor’s award covers the first year and renews if you stay on for a master’s.",
    ],
  },

  // Checked 2026-11-29 against each call’s official page.

  // Checked 2026-12-06 against each call’s official page.
  "swedish-institute-scholarships-for-global-professionals-2027": {
    howToApply: [
      "Apply for up to four eligible master’s programmes on UniversityAdmissions.se by 15 January 2027. Pick programmes from SI’s list for 2027/2028.",
      "Save the eight-digit application number you get from UniversityAdmissions.se. A wrong number makes your SI application ineligible.",
      "Prepare your SI documents: the CV on SI’s 2027/2028 template, the signed and stamped proof of work and leadership as one PDF, a copy of your passport or ID, and two reference letters from two different referees (one must be about your work).",
      "Submit the SI scholarship application in the SI online portal between 8 and 24 February 2027. The portal closes at 14:59 CET on 24 February 2027, and only digital applications count.",
      "Wait for the university admission decision and for SI’s selection. SI cannot comment on or help with individual applications beforehand.",
    ],
    about: [
      "The Swedish Institute (SI) is the Swedish government agency that promotes Sweden abroad. Its Scholarships for Global Professionals fund master’s studies in Sweden for future leaders from 34 eligible countries, and aim to build a network of change-makers who return to lead in their own countries.",
      "The scholarship is for people with real work or leadership experience, from jobs, their own business or civil society. It covers full tuition, paid by SI straight to your Swedish university, and a monthly allowance of SEK 12,000 for living costs. In the 2026/2027 round, 189 applicants were selected from 12,922.",
      "This is a two-step process. First apply to your master’s programmes by 15 January 2027. Then submit your SI application in the portal between 8 and 24 February 2027, with your application number, CV, proof of experience and two reference letters.",
    ],
    eligibility: [
      "You must be a woman according to your official identification documents (the scholarship is currently open only to women)",
      "You must be a citizen of an eligible country (the full list is on the SI page)",
      "You must have at least 3,000 hours of work or leadership experience by February 2027 (employment, freelancing or running your own business all count)",
      "You must apply to a master’s programme on SI’s list of eligible programmes for 2027/2028",
      "You need two reference letters, and at least one must come from your work experience",
    ],
    documents: [
      "CV on SI’s 2027/2028 template (three pages at most)",
      "Proof of work and leadership experience on SI’s template, signed by your referee and stamped by the organisation or a notary, uploaded as one PDF",
      "Two reference letters on SI’s template (missing letters make the application ineligible)",
      "Copy of a valid passport or national ID",
    ],
  },

  "kaist-international-undergraduate-admission-with-kaist-scholarship-fall-2027": {
    eligibility: [
      "You must hold foreign citizenship (Korean citizens, including dual citizens, cannot apply as international students)",
      "Neither of your parents may be a Korean citizen, or, if you are of Korean origin, you must have studied outside Korea from elementary school to high school",
      "You must have graduated from high school, or graduate by 31 August 2027",
      "International schools inside Korea do not count as foreign schools",
      "You need at least one standardised test result (SAT, ACT, AP, IB, A-Level or a national exam), ideally strong in maths and science",
      "You need proof of English: a test score such as TOEFL iBT, IELTS, TOEIC or TEPS, or a school letter saying lessons were taught in English",
    ],
    documents: [
      "Online application form, including the essays",
      "High school transcripts covering your last two or three years (and university transcripts if you are already at university)",
      "Copy of your passport or national ID showing your number, dates and photo",
      "At least one standardised test score report (SAT, ACT, AP, IB, GCE A-Level or a national exam); SAT, AP and ACT scores are sent directly by the testing agency",
      "English proficiency test score, or a school letter confirming English-medium teaching",
      "Optional: up to two recommendation letters, honours and awards, a high school profile and a school report",
      "Korean-origin applicants also need an entry and exit certificate from Korean Immigration and proof that they lost Korean nationality",
    ],
    // Checked 2026-12-04 against admission.kaist.ac.kr (application timeline and KAIST Scholarship pages).
    about: [
      "KAIST (Korea Advanced Institute of Science and Technology) admits international students to its bachelor’s programme in science and engineering every year, and every admitted international student is offered the KAIST Scholarship. There is no separate scholarship form: you tick “KAIST scholarship” in the Statement of Financial Resources section of the admission application, and selection for admission brings the scholarship with it.",
      "The scholarship covers tuition for all eight semesters, pays KRW 350,000 a month towards living costs and includes medical health insurance. To keep it after your first year you must hold a KAIST GPA above 2.7 out of 4.3.",
      "For the Fall 2027 intake, regular admission runs from 10 November 2026 to 14 January 2027 (6:00 PM Korea time). Recommendation letters are due a week later, some applicants are invited to an online interview in early March, and results are announced on 25 March 2027. Classes start at the end of August 2027.",
    ],
    benefits: [
      "Full tuition for 8 semesters",
      "KRW 350,000 a month for living expenses",
      "Medical health insurance",
    ],
    howToApply: [
      "Apply online through KAIST’s international undergraduate application portal (admission.kaist.ac.kr → Apply) between 10 November 2026 and 14 January 2027, 6:00 PM Korea time.",
      "In the Statement of Financial Resources section, tick “KAIST scholarship”. This is the only step needed to be considered for the scholarship.",
      "Upload your transcripts, passport, standardised test score and English proof, and arrange for SAT, AP or ACT scores to be sent directly by the testing agency.",
      "Pay the application fee. After paying you cannot switch between Early and Regular admission.",
      "Ask your referees to submit their recommendation letters by 21 January 2027, 6:00 PM Korea time.",
      "Watch your email: if KAIST needs an online interview it will contact you (planned for 3 March 2027).",
      "Check your result on 25 March 2027 at 10:00 AM Korea time and reply to the offer before May.",
    ],
  },

  "ku-leuven-scholarship-for-africa-2027-28": {
    eligibility: [
      "You must be a citizen of an eligible African country and live there when you apply",
      "You must apply to an eligible master’s programme at KU Leuven (bridging and distance-learning programmes are excluded)",
      "You need excellent study results, shown by the GPA on your transcript",
      "Your earlier degree must come from an institution outside Flanders",
      "You must not already be enrolled at a Flemish university (one exception for some preparatory programmes)",
      "You need to prove your English unless you are a native speaker or studied in the UK, US, Ireland, Canada, Australia or New Zealand; the test must be taken before 15 January and results can be added later",
      "You cannot combine it with another KU Leuven, Belgian government or European Commission scholarship",
    ],
    documents: [
      "A complete application for an eligible master’s programme, submitted by 15 January 2027 (23:59 CET)",
      "KU Leuven Scholarships & Master Mind Candidacy Form, uploaded under the document type “Annexe”",
      "English language test result, if you need one",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ku-leuven-inspiring-the-outstanding-scholarship-2027-28": {
    eligibility: [
      "You must apply to an eligible master’s or advanced master’s programme at KU Leuven",
      "Open to all nationalities",
      "You need excellent grades, shown on your transcript",
      "Your previous degree must come from an institution outside Flanders",
      "You must not be enrolled at a Flemish higher education institution, with one exception for some preparatory programmes",
      "Non-native English speakers must prove English, unless they studied an English-taught programme in the UK, US, Ireland, Canada, Australia or New Zealand",
      "You cannot combine it with another full scholarship from KU Leuven, the Belgian government or the European Commission",
    ],
    documents: [
      "A complete application for an eligible KU Leuven programme",
      "KU Leuven Scholarships & Master Mind Candidacy Form, uploaded as an annex",
      "Transcript of records showing your GPA",
      "English proficiency certificate, if required (test taken before the deadline, results can follow later)",
      "A one-minute motivational video, only if you are nominated",
    ],
    benefits: [
      "Full tuition fee waiver, apart from an annual administration fee of about €140",
      "Allowance of €13,200 per academic year",
      "Lasts one year for a 60 ECTS master’s, or up to two years for a 120 ECTS master’s",
      "One scholarship is available",
    ],
    howToApply: [
      "Choose an eligible master’s programme and submit your complete application by 15 January 2027 (23:59 CET). Applications opened on 15 October 2026.",
      "Upload the KU Leuven Scholarships & Master Mind Candidacy Form as an annex in your application.",
      "Register your scholarship candidacy in the online registration tool before the same deadline.",
      "Take any English test before the deadline. Results can be added later.",
      "If nominated, you are told by 10 March 2027 and must send your one-minute motivational video by 16 March 2027.",
      "Results appear on the KU Leuven website at the end of March 2027. Unsuccessful applicants are not contacted individually.",
    ],
    about: [
      "KU Leuven, in Belgium, offers the Inspiring the Outstanding Scholarship to top international master’s students. One application covers it and the Master Mind, ASEAN, Africa, and Central and South America scholarships, and the regional ones depend on your nationality.",
      "This is for applicants with an excellent academic record, a previous degree from outside Flanders, and clear motivation and leadership. Selection looks at grades, awards, experience and your overall profile.",
      "You can’t apply separately. Submit your programme application and candidacy form by 15 January 2027, then watch for the nomination notice by 10 March. Competition is high, so prepare early.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mads-vlisen-phd-scholarships-in-art-history-and-practice-based-artistic-research-2027": {
    eligibility: [
      "You need a master’s degree or equivalent before you apply",
      "Practice-based applicants must show a significant, well-documented artistic or curatorial practice",
      "You must be enrolled at a doctorate-awarding institution and anchored at a Danish host institution, which may be a museum or art academy",
      "Citizens of all countries can apply, but the project must mainly take place in Denmark",
      "If you live abroad, over 50% of the work must be in Denmark",
      "You can send one application per call and one per project in art and art history per calendar year",
      "The project must not have started",
    ],
    documents: [
      "Online application through NORMA",
      "Hosting letter from the host institution",
      "Preliminary enrolment agreement with the doctorate-awarding institution",
      "Research plan showing over 50% of the work in Denmark (only if you live outside Denmark)",
      "Documentation of your artistic or curatorial practice (practice-based applicants)",
    ],
    benefits: [
      "Up to DKK 3,080,000 per grant over three years",
      "Covers salary, tuition, operating expenses, publication, conferences, travel and collaboration",
      "Relocation costs for applicants from outside Denmark",
      "Equipment for practice-based scholarships",
      "Five scholarships: two in art history, two in practice-based art research, and one open award that cannot be applied for directly",
    ],
    howToApply: [
      "Read the guidelines for applicants and pick the right call: art history or practice-based research.",
      "Contact your university and host institution early, since some set earlier internal deadlines.",
      "Get the hosting letter and a preliminary enrolment agreement.",
      "Submit through the NORMA system, in Danish or English, before 2:00pm Copenhagen time on 14 January 2027.",
      "Results are announced in April 2027.",
      "You must enrol within one year of the award.",
    ],
    about: [
      "The Novo Nordisk Foundation funds these PhD scholarships to build research in art history and practice-based artistic and curatorial research. The Committee on Research in Art and Art History assesses applications.",
      "They are for master’s graduates ready to start a three-year doctorate anchored in Denmark. Practice-based applicants must have a strong body of artistic or curatorial work.",
      "The call opened on 29 October 2026 and closes at 2:00pm Copenhagen time on 14 January 2027. Results come in April 2027, and the next call is in October 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mads-vlisen-postdoc-fellowships-2027": {
    eligibility: [
      "You need a PhD or equivalent, including a master’s with substantial research activity",
      "There is no limit on years since your PhD",
      "If your thesis is not approved by the deadline, a supervisor’s statement must reach the Foundation by 29 March 2027",
      "You must be linked to a Danish university, museum or other knowledge institution during the fellowship",
      "The project must mainly take place in Denmark, and over 50% of it if you live abroad",
      "The project must not have started, and you can send one application per call",
      "Grants are individual and cannot be shared",
      "Citizens of all countries can apply",
    ],
    documents: [
      "Online application through NORMA",
      "Hosting letter from the Danish host institution",
      "Detailed research plan showing over 50% of the work in Denmark (only if you live outside Denmark)",
      "Documentation of substantial research activity (only if you have no PhD)",
      "Supervisor’s statement, due by 29 March 2027 (only if your PhD is not yet approved)",
    ],
    benefits: [
      "Up to DKK 2,220,000 per grant",
      "Two years of funding",
      "Up to five fellowships: two in art history, two in practice-based artistic or curatorial research, and one in art history and natural sciences",
    ],
    howToApply: [
      "Read the guidelines for applicants and choose the right call: art history, practice-based research, or art history and natural sciences.",
      "Contact your Danish host institution early. Some have internal deadlines before the Foundation’s.",
      "Get the hosting letter from the host.",
      "Submit through the Foundation’s NORMA system, in Danish or English, before 2:00pm Copenhagen time on 14 January 2027.",
      "If your PhD is not yet approved, your supervisor’s statement must reach the Foundation by 29 March 2027.",
      "Results are announced in May 2027.",
    ],
    about: [
      "The Novo Nordisk Foundation funds the Mads Øvlisen Postdoc Fellowships to support research in art history and art. The programme is run by its committee on research in art and art history.",
      "The calls are for researchers with a PhD or equivalent, or an established artistic or curatorial practice, who want two funded years based in Denmark. Applicants from abroad are welcome if most of the work happens in Denmark.",
      "The call opened on 30 October 2026 and closes at 2:00pm Copenhagen time on 14 January 2027. Results come in May 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "euroculture-erasmus-mundus-joint-master-scholarship-2027-29": {
    howToApply: [
      "Check that you will hold your bachelor’s degree by the scholarship deadline, and that your English test result will be ready by then. Without it you are not considered for the scholarship.",
      "Create your application in the Euroculture Online Application Tool. There is no separate scholarship form, so you apply for the programme and the scholarship in one go.",
      "Upload your documents in English (files are usually limited to 2 MB each) and add official proof that you completed your bachelor’s degree.",
      "Name two referees, at least one of them academic. Each referee fills in a short online questionnaire, and your application stays incomplete until both have replied.",
      "Submit by 15 January 2027. Shortlisted candidates have a short interview of about 10 minutes, which you must pass to get the scholarship.",
      "Results for scholarship applicants come in early March to the end of March 2027.",
    ],
    about: [
      "Euroculture is an Erasmus Mundus Joint Master’s degree run by a consortium of European universities, coordinated by the Institute of European Studies at Jagiellonian University in Kraków. It is a two-year programme on society, politics and culture in a global context, with study at more than one partner university.",
      "The scholarship is for students with a first higher education degree. It covers participation costs and health insurance for the 24 months, and pays EUR 1,000 per month for living costs, plus a contribution to travel and installation. No more than 25% of scholarships go to students from programme countries.",
      "You apply for the scholarship and the programme together in the online tool. The 2027–2029 scholarship deadline is 15 January 2027, with an interview for shortlisted applicants and results in early to late March 2027.",
    ],
    eligibility: [
      "You need an academic bachelor’s degree in a subject relevant to Euroculture, such as European studies, history or international relations",
      "For the scholarship you must finish your bachelor’s degree by 15 January 2027 and show official proof",
      "You need proof of English: TOEFL, IELTS (overall 6.5, no part under 5.5, writing at least 6.0) or CAE/CPE, or a university statement that your studies were in English",
      "You need two referees, and at least one must be an academic",
      "Shortlisted candidates are interviewed",
    ],
    documents: [
      "Application through the Euroculture Online Application Tool (there is no separate scholarship form)",
      "Official proof that you completed your bachelor’s degree",
      "English test result, or a university statement confirming English as the language of instruction",
      "Contact details for two referees, at least one academic",
      "The other application documents listed in the online tool",
    ],
  },

  "animator-2027-international-animated-film-festival-competitions-poznan": {
    eligibility: [
      "Open to arts and film schools, production companies, film institutions, and individuals or others who hold the rights to the film",
      "Four competitions: International Short Film, International Feature Film (over 40 minutes), Polish Animated Film and International Animated Series",
      "Short films must be 40 minutes or less and finished within the last 20 years",
      "Any animation technique is allowed, but at least 51% of the film must be animated",
      "Series, trailers, commercials and intros cannot enter the short-film competition",
      "Entry is free",
    ],
    documents: [
      "Entry through FilmFreeway by 12 January 2027",
      "The film in Full HD (1920 × 1080), as an MP4 or MOV file",
      "Three stills from the film",
      "Synopsis of up to 1,000 characters",
      "Director’s biography",
      "Photograph of the director",
    ],
  },

  // Checked 2026-11-30 against each call’s official page.

  "vanderbilt-university-phd-in-epidemiology-fall-2027-funded": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Full tuition scholarship, stipend, health insurance and fee coverage for every admitted PhD student",
      "Stipend of $40,000 a year for 2026-2027",
      "University Graduate Fellowship adds up to $5,000 a year for up to three years",
      "Provost’s Graduate Fellowship adds $10,000 for up to three years (US citizens and permanent residents)",
      "VICTR Scholars Program gives full tuition, stipend and travel funds (US citizens and permanent residents)",
    ],
    howToApply: [
      "Read the Admissions page and Application FAQs on the Vanderbilt Epidemiology PhD site first.",
      "Apply through the “Apply Now” link to the Graduate School application.",
      "Complete your whole application file by 15 December to be considered for the University Graduate Fellowship.",
      "Fellowship nominations are made by the department, so you do not apply separately for them.",
      "Expect decisions in early March.",
    ],
    about: [
      "Vanderbilt University’s Epidemiology PhD funds every admitted student. Domestic and international students get the same package: a full tuition scholarship, a stipend, health insurance and fees.",
      "The 2026-2027 stipend is $40,000 a year. Extra fellowships can raise it. The University Graduate Fellowship adds up to $5,000 a year for up to three years, and the department nominates applicants for it.",
      "To be considered for the University Graduate Fellowship, your application file must be complete by 15 December. Decisions are announced in early March. Some fellowships are limited to US citizens and permanent residents, so check which ones fit you.",
    ],
    eligibility: [
      "Open to international and US applicants applying to the PhD in Epidemiology",
      "A master’s degree in a quantitative field (epidemiology or biostatistics preferred), or equivalent, is what the programme looks for",
      "Research experience and experience analysing data on your own",
      "Skill in at least one analysis package: SAS, Stata or R",
      "If English is not your first language: TOEFL iBT 89, IELTS 7.0 or Duolingo 130 (some degree backgrounds are exempt)",
      "The GRE is optional and is not used to judge applicants",
    ],
    documents: [
      "Online application through the Vanderbilt Graduate School portal (choose Biomedical and Biological Sciences, then Epidemiology)",
      "Transcripts (unofficial copies are fine when you apply; official ones are needed if you are admitted)",
      "Personal statement written in your own voice",
      "English test score, if English is not your first language",
      "Application submitted by 15 December 2026",
    ],
  },

  "global-schools-prize-2027": {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "$500,000 for the overall winning school to scale its impact",
      "$50,000 for each of ten category winners",
      "Longlisted schools get a Global Schools Prize Badge and join the Global Schools Network",
    ],
    howToApply: [
      "Read the Eligibility and Categories page on the Global Teacher Prize site.",
      "Use the “Apply” link to open the Varkey Foundation awards platform, or “Nominate” to put forward a school.",
      "Complete the application for your chosen category.",
      "Submit by 16 December 2026.",
      "Finalists are announced in March 2027 and the winner in May 2027.",
    ],
    about: [
      "The Global Schools Prize is run by the Varkey Foundation. Founded in 2025 by Sunny Varkey, it is part of a trilogy with the Global Teacher Prize and the Global Student Prize. It is worth US $1 million in total.",
      "Ten category winners each receive $50,000, and one school wins the Global Schools Prize and $500,000 to scale its impact. Longlisted schools receive a badge and join the Global Schools Network for partnerships, professional development and collaboration.",
      "Applications for 2027 open on 16 September 2026 and close on 16 December 2026. The top 50 finalists are announced in March 2027 and the winner in May 2027.",
    ],
    eligibility: [
      "Open to schools anywhere in the world",
      "Government-run and privately funded schools can both apply",
      "The school must teach students up to age 18 and be one that students of compulsory age must attend under local law",
      "Pre-schools and universities cannot apply",
      "Schools with entry criteria, faith-based schools and special schools can apply",
      "The school should be going beyond the norm to deliver a quality education",
      "A school can apply to more than one category",
    ],
    documents: [
      "Online application form on the Global Schools Prize platform, submitted by 16 December 2026",
    ],
  },

  "mozilla-foundation-fellowship-2027-2028": {
    eligibility: [
      "Individuals only; teams and organisations cannot apply",
      "No need to be a US citizen, permanent resident or to hold US work authorisation",
      "You must be able to receive funding through a US-based 501(c)(3) non-profit",
      "You can be a student or have a job, as long as you can finish the project and join fellowship events",
      "Projects should be mainly technical (the Creative Advocacy stream is the exception)",
      "An early idea is fine if it can become a prototype or working tool by the end of the fellowship",
      "The programme runs in English, but you do not need to be a native speaker",
    ],
    documents: [
      "Letter of intent, submitted online by 17 December 2026 (11:59 pm Pacific); late letters are not accepted",
      "Full application, only if you are invited after the letter of intent (due 12 March 2027)",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "learning-planet-youth-design-challenge-2026-27": {
    eligibility: [
      "You must be aged 15 to 26 on 7 January 2027",
      "Your project must fit one theme: Peace and Democracy, Mental Health and Wellbeing, or Environment and Climate",
      "It must be early stage: beyond an idea, with a prototype, first pilot, early users or partners, or a 6 to 12 month plan",
      "You can apply alone or as a team, with one lead applicant and one project per lead",
      "Your entry must be in English and finalists must follow English-language training",
      "Applicants aged 15 to 17 need parent or guardian consent for any public features",
      "Entry is free, and email or social media entries are not accepted",
    ],
    documents: [
      "Registration through the official sign-up form",
      "A project page on the LPYDC Projects Platform with five sections: Introduction, Problem, Solution, Implementation so far and Next steps",
      "Up to 1,500 words in total across the sections, excluding subtitles and guiding questions",
      "Up to five links to authentic materials about your project",
      "Parent or guardian consent for public features if you are 15 to 17",
    ],
    benefits: [
      "12 ambassador projects each receive a grant of at least USD 1,000",
      "60 shortlisted projects receive online training, masterclasses and mentorship from March to June 2027",
      "Certification from the United Nations University Hub for Future of Learning with Youth for shortlisted projects",
      "Ambassadors get visibility through Learning Planet Institute channels and invitations to international events and the next year’s programme",
    ],
    howToApply: [
      "Register through the official sign-up form on the challenge page.",
      "Join the LPYDC Community Hub to ask questions and attend drop-in sessions.",
      "Create your project page on the LPYDC Projects Platform and fill in all five sections, choosing your theme tags.",
      "In the page Settings, change the project status to “ready for review” before 7 January 2027, 23:59 CET. The page stays private during judging.",
      "An independent jury shortlists 60 projects in February 2027.",
      "Shortlisted teams take part in online training from March to June 2027, and 12 ambassadors are announced in July 2027.",
    ],
    about: [
      "The Learning Planet Youth Design Challenge is run by the Learning Planet Institute in Paris, with certification from the United Nations University Hub for Future of Learning with Youth. It backs young people who are already acting on problems in their own communities.",
      "It is for 15 to 26 year olds, alone or in teams, with an early-stage project in peace and democracy, mental health and wellbeing, or the environment and climate. Judges look at relevance, innovation, feasibility, impact and clarity.",
      "Entries close on 7 January 2027 at 23:59 CET. Sixty projects are shortlisted in February for training and mentorship, and twelve ambassadors win grants of at least USD 1,000 in July 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "grenfin-erasmus-mundus-joint-master-in-greening-energy-market-and-finance-2027-29": {
    eligibility: [
      "A first-cycle (bachelor’s) degree in mathematics, physics, economics, statistics, IT or engineering",
      "English at CEFR level B2 or above, shown by a certificate valid for three years",
      "Applicants with nationality or a degree from the US, Canada, Australia, New Zealand, Ireland or the UK are exempt from the English certificate",
      "You must also show suitable skills and experience, scored by the Admission Board",
      "You need at least 60 points in the assessment to be eligible",
      "You can apply to only one of the three tracks",
      "Previous Erasmus Mundus Joint Master scholarship holders cannot apply for another one",
    ],
    documents: [
      "Front and back copy of a valid identity document (passport if your ID has no English translation)",
      "Completed ISCED classification template (Excel) with the ISCED code guide",
      "Degree and transcript of records, or the list of exams taken if your degree is pending, translated into English if needed",
      "Proof of English at B2 level",
      "Europass CV covering curricular and extracurricular experience",
      "Erasmus Mundus Joint Master declarations",
      "Optional: GRE or GMAT certificate, residence permit copy, disability adaptation form",
    ],
    benefits: [
      "Up to 18 Erasmus Mundus scholarships, each €1,400 gross a month",
      "Scholarships are awarded from a single ranking across all three tracks",
      "No more than 10% of scholarships go to candidates of one nationality, with exceptions for targeted regions",
    ],
    howToApply: [
      "Log on to Studenti Online at the University of Bologna. Register first; applicants abroad use the international students registration.",
      "Click Admission application, choose Second Cycle Degree Programme, and pick one track: Renewable Technologies, Environmental Finance or Climate&Business.",
      "Upload all compulsory documents as PDF, except the ISCED template, which is Excel. Do not send documents by post or email.",
      "Submit between 14 October 2026 and 7 January 2027, 11:00 CET. Missing mandatory documents mean you are not considered.",
      "The Board scores you on declared data, your CV and an optional GRE or GMAT. Applicants with 80 points or more are invited to an interview, and missing it excludes you from the scholarship.",
      "Results and scholarship awards are published on 26 February 2027.",
      "Accept your place and scholarship between 1 and 5 March 2027, then matriculate between 8 and 12 March 2027.",
    ],
    about: [
      "GrEnFIn is an Erasmus Mundus Joint Master in greening energy, markets and finance, coordinated by the University of Bologna with Paris Dauphine-PSL among the partners. It has three tracks: renewable technologies, environmental finance, and climate and business.",
      "The call below is for the 2027-28 intake. It suits graduates in maths, physics, economics, statistics, IT and engineering who want a career in the energy transition.",
      "Applications close on 7 January 2027 at 11:00 CET, earlier in the day than many other calls. Results come on 26 February 2027, so you will know quickly.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "ku-leuven-asean-scholarship-2027-28": {
    benefits: [
      "Full tuition fee waiver; you pay only a €140 annual administration fee",
      "€4,000 scholarship for the full programme",
      "Covers one year for a 60 ECTS master’s or two years for a 120 ECTS master’s",
      "Only one scholarship is available",
    ],
    howToApply: [
      "Submit a complete application for an eligible KU Leuven master’s programme before 15 January 2027, 23:59 CET. Applications opened on 15 October 2026.",
      "Fill in the KU Leuven Scholarships & Master Mind Candidacy Form and upload it with the application under the document type “Annexe”.",
      "Register your scholarship candidacy in the online registration tool before the same deadline.",
      "If you need an English test, take it before 15 January 2027. Results can be added later.",
      "Nominated candidates are told by 10 March 2027 and must send a one-minute motivational video by 16 March 2027.",
      "Results are posted on the website at the end of March. If you hear nothing personally, you were not selected.",
    ],
    about: [
      "The KU Leuven ASEAN Scholarship is funded by donations from the KU Leuven community. It helps outstanding students from Southeast Asia study a master’s or advanced master’s at KU Leuven in Belgium whatever their financial situation.",
      "You must be a citizen of and live in Brunei, Cambodia, East Timor, Indonesia, Laos, Malaysia, Myanmar, the Philippines, Singapore, Thailand or Vietnam, with a high GPA from a degree earned outside Flanders. The award waives tuition fees apart from a €140 annual administration fee and pays €4,000 over the programme. Only one scholarship is given.",
      "One application also puts you in the running for the Inspiring the Outstanding Scholarship and the Master Mind Scholarship. The deadline is 15 January 2027 at 23:59 CET, nominees are told by 10 March, and results come at the end of March 2027.",
    ],
    eligibility: [
      "Nationality of one of the eleven eligible Southeast Asian countries, and living in one of them when you apply",
      "For a master’s programme only (bridging and distance-learning programmes are excluded)",
      "Strong academic results; your earlier degree must come from outside Flanders",
      "English proof if English is not your first language (the test must be taken before the deadline)",
      "Not a current student at a Flemish higher-education institution",
      "Cannot be combined with another full scholarship",
    ],
    documents: [
      "Complete application to an eligible KU Leuven master’s programme",
      "KU Leuven Scholarships & Master Mind Candidacy Form, attached to that application",
      "Scholarship candidacy registered in the online tool, by 15 January 2027 (23:59 CET)",
      "English test result, if needed",
      "One-minute motivational video by 16 March 2027, only if you are nominated",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "university-of-reading-international-phd-studentships-2027": {
    benefits: [
      "Tuition fees at the International rate for up to 4 years full-time or 6 years part-time",
      "£1,000 a year training and development allowance",
      "Stipend for on-campus study in line with the UKRI minimum (£21,805 in 2026/27); no stipend for off-campus or distance awards",
    ],
    howToApply: [
      "Apply for a PhD place on the University of Reading online admissions portal by 15 January 2027. In the “scholarships applied for” field, enter “International Research Studentship Competition”. You do not need to contact a supervisor first and do not need an offer by this date.",
      "Complete the short International PhD Studentship Application Form linked on the studentships page, even if you applied earlier without naming the competition.",
      "Wait for your School to nominate you. Schools nominate one candidate each for the final selection and nominees are contacted directly.",
      "If nominated, write a research proposal of up to 700 words, excluding title and references. It must be your own work.",
      "Send proof of English when asked; it can follow after you apply.",
      "The selection panel meets around the end of March 2027 and award letters go out around the end of April 2027.",
    ],
    about: [
      "The University of Reading’s International PhD Studentships are for highly qualified applicants who pay international fees. They cover research in science, life sciences, social sciences, arts and humanities, and Henley Business School, for study starting in October 2027. Professional doctorates such as the Henley DBA and the EdD are excluded.",
      "Awards cover international tuition fees for up to four years full-time, a £1,000 yearly training allowance and, for on-campus study, a stipend in line with the UKRI minimum (£21,805 in 2026/27). Off-campus and distance awards get no stipend. Immigration costs are not covered.",
      "Apply for your PhD by 15 January 2027 and name the competition in your application. Schools nominate candidates, a panel decides around the end of March, and award letters follow around the end of April 2027.",
    ],
    eligibility: [
      "Classed as an international student for fee purposes",
      "Applying for a PhD starting in September 2027",
      "Any PhD subject; professional doctorates (such as the Henley DBA and the EdD) are not eligible",
      "You must have applied for admission by 15 January 2027, but you do not need an offer yet",
      "You can apply before you send proof of English",
      "Off-campus or distance applicants get tuition fees and a training allowance but no stipend",
    ],
    documents: [
      "PhD admissions application on the University of Reading online portal, with “International Research Studentship Competition” in the scholarships box",
      "Short International PhD Studentship Application Form",
      "Research proposal of up to 700 words, only if you are shortlisted",
      "Proof of English, which can follow after you apply",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "eui-doctoral-programme-in-law-2027-28": {
    howToApply: [
      "Read the faculty research themes and choose one or more professors who could supervise your project. Do not contact them, as the EUI asks applicants not to.",
      "Complete the online application form on the EUI website. It closes on 15 January 2027 at 14:00 CET, and late applications are not accepted.",
      "Upload your CV, research proposal (up to 2,500 words, English or French), transcripts, English certificate, identity document and abstract.",
      "Ask two academic referees to submit their letters. Referees are contacted only after you register the first step of the form, and letters sent after the deadline are not accepted.",
      "There is no separate funding form. Your application is also your application for a national grant, which depends on your nationality.",
      "If you have a disability or specific educational needs, register them with the Dean of Graduate Studies (DeanOfGraduateStudies@eui.eu) during the application.",
    ],
    about: [
      "The European University Institute (EUI) in Florence is an international postgraduate and research institute. Its Law Department offers a PhD in European law, public international law and private law, taught in a residential community at Villa Salviati.",
      "The programme is for graduates with a strong academic record and a clear research proposal of their own. Selection rests mainly on your academic record and your proposal. There is no separate funding application: most researchers are funded through national grants from the countries they come from.",
      "The programme starts on 1 September 2027. Applications close on 15 January 2027 at 14:00 CET, and referees must send their letters before that deadline.",
    ],
    eligibility: [
      "Open to graduates applying for the EUI PhD in Law starting in September 2027",
      "You must meet the minimum degree level by 31 August 2027 (the exact rule depends on the funding country)",
      "English at level C1 (for example IELTS 7.5 or TOEFL iBT 110)",
      "Two academic referees who will send letters",
      "Research proposals must be your own work; the department is not interested in proposals drafted by AI",
    ],
    documents: [
      "Online application, closing 15 January 2027 at 14:00 CET",
      "CV of one or two pages",
      "Research proposal of up to 2,500 words, in English or French, with a short abstract of up to 1,000 characters",
      "Degree transcripts, including from earlier degrees",
      "English language certificate (C1)",
      "Copy of an identity document (JPG)",
      "Two academic reference letters, sent by the referees before the deadline",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "eui-doctoral-programme-in-political-and-social-sciences-2027-28": {
    howToApply: [
      "Review the department’s faculty and research themes first, and name possible supervisors in the form. Do not contact them directly.",
      "Complete the online application form on the EUI website before 15 January 2027, 14:00 CET.",
      "Upload your CV, research proposal (up to 2,500 words), transcripts, English certificate (or a personal declaration if you cannot supply it by the deadline) and identity document.",
      "Ask two academic referees to submit their letters. They are contacted after you register the first step of the form, and letters after the deadline are not accepted.",
      "There is no separate funding form. Your application is also your application for a national grant, depending on your nationality.",
      "Shortlisted candidates are invited for interviews after the pre-selection stage. Last year’s round had interviews in March and decisions in early April.",
    ],
    about: [
      "The European University Institute (EUI) in Florence is an international postgraduate and research institute. Its Department of Political and Social Sciences offers a PhD that brings together political science, sociology and related fields, and is residential at the Badia Fiesolana in Italy.",
      "The programme is for graduates with a strong academic record and an original research proposal. Selection rests mainly on your academic record and proposal. Most researchers are funded through national grants, and your application is automatically an application for these.",
      "The programme starts on 1 September 2027. Applications close on 15 January 2027 at 14:00 CET, and referees must submit their letters before then.",
    ],
    eligibility: [
      "Open to graduates applying for the EUI PhD in Political and Social Sciences starting 1 September 2027",
      "You must meet the minimum degree level by 31 August 2027 (the exact rule depends on the funding country)",
      "English at level C1 (for example IELTS 7.5 or TOEFL iBT 110)",
      "Two academic referees who will send letters",
      "The programme is residential at the Badia Fiesolana in Italy",
    ],
    documents: [
      "Online application, closing 15 January 2027 at 14:00 CET",
      "CV of one or two pages",
      "Research proposal of up to 2,500 words, with a short abstract of up to 1,000 characters",
      "Degree transcripts",
      "English language certificate (C1), or a personal declaration if you cannot supply one by the deadline",
      "Copy of an identity document",
      "Two academic reference letters, sent by the referees before the deadline",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "freedom-prize-2027-prix-liberte-nominate-a-freedom-fighter": {
    eligibility: [
      "You must be aged 15 to 25, in France or abroad",
      "You enter as a group and propose a person or organisation of your choice",
      "The nominee can be well known or unknown",
      "The nominee must have taken at least one concrete action for freedom in the last three years",
      "You must be able to speak and write in French or English",
    ],
    documents: [
      "Online nomination form submitted by your group, with your case for the person or organisation you nominate",
    ],
    benefits: [
      "The 2026 winner received a trophy and a cheque for €25,000 at the ceremony in Caen. Check the 2027 call for the current amount",
    ],
    howToApply: [
      "Form a group of young people aged 15 to 25.",
      "Choose the person or organisation to nominate and gather evidence of their recent fight for freedom.",
      "Submit your nomination on the Prix Liberté website by 12 January 2027.",
      "An international jury of young people meets in Caen in February to choose three finalists.",
      "The finalists go to an online vote from mid-March to mid-April.",
      "The award ceremony is planned for 3 June 2027 in Caen.",
    ],
    about: [
      "The Prix Liberté, or Freedom Prize, is run by the Normandy Region. It is judged by young people and honours people and organisations that fight for freedom.",
      "It is for groups of 15 to 25 year olds, in France or abroad, who want to put a freedom fighter forward. The nominee can be famous or unknown, but must have taken a concrete action in the last three years.",
      "Nominations close on 12 January 2027. A youth jury picks three finalists in February, an online vote follows from mid-March to mid-April, and the ceremony is planned for 3 June 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "emabg-erasmus-mundus-joint-master-2027-29-animal-biodiversity-and-genomics": {
    howToApply: [
      "Check you meet the admission requirements, including an English certificate that meets the programme’s level.",
      "Submit your application in the EMABG application database. Only documents uploaded there are considered, every file must be a PDF, and incomplete applications are not assessed.",
      "Upload your degree certificate, transcript, passport scan, CV, photo, residence certificate, English certificate, and a letter naming your three preferred study tracks.",
      "Add two recommendation letters from two different people, such as former professors or employers.",
      "Record a 1 to 2 minute MP4 motivation video (max 50 MB), name the file with your application number only, and upload it through the BOKU Box link on the application page.",
      "If you studied in China, Mongolia or Vietnam, email your APS certificate to emabg@boku.ac.at before the deadline.",
      "Apply by 15 January 2027 for the scholarship. A Q&A session is held on 7 December 2026 at 13:00 (GMT+1).",
    ],
    about: [
      "EMABG is an Erasmus Mundus Joint Master’s in Animal Breeding, Biodiversity and Genomics, co-funded by the EU. It is delivered by the University of Göttingen, Wageningen, BOKU Vienna, SLU Uppsala, NMBU Ås and APT Paris.",
      "It is for students from animal sciences, biology or related fields, of any nationality. Around 15 scholarships are awarded each intake, paying EUR 1,400 a month for 24 months. Tuition and insurance are covered by the programme.",
      "The third intake opened on 15 September 2026 and the scholarship round closes on 15 January 2027. Your application includes a short motivation video, which sets it apart from most master’s applications.",
    ],
    eligibility: [
      "A background in animal sciences, biology or a related field (other bachelor’s degrees need knowledge of basic agricultural sciences and animal production)",
      "English test: TOEFL iBT at least 92 (23 in speaking) or Academic IELTS 7.0 (6.5 in speaking); some English-medium degrees are accepted instead",
      "Applicants who already hold an MSc in a similar field cannot be accepted at the University of Göttingen",
      "Deadlines: 15 January for scholarship applicants; 15 February for non-EU self-paying; 15 April for EU self-paying",
    ],
    documents: [
      "Complete online application on the EMABG application database (all files as PDF)",
      "Degree certificate issued by your university, dated, signed and stamped, with an English translation if needed",
      "Transcript covering all years of study, dated, signed and stamped, uploaded as one file",
      "English language certificate",
      "Proof of residence (for example a residence certificate, dated national ID or employer letter issued within 12 months before the scholarship deadline)",
    ],
  },

  // Checked 2026-12-01 against each call’s official page.
  // Checked 2026-12-06 against each call’s official page.
  'dorothy-marchus-senesh-fellowship-2027-28-peace-and-development-studies': {
    benefits: [
      "US$5,000 a year for two years (US$10,000 in total) towards school expenses",
      "Funds are released once you are admitted to an in-person graduate programme",
    ],
    howToApply: [
      "Check you are a woman from a Global South country, hold a bachelor’s degree, and have been accepted into an in-person graduate programme (online programmes do not qualify).",
      "Download and complete the application form, available in English, Spanish or French.",
      "Email the form to seneshfellowship@iprafoundation.org (Liz De Araujo, Senesh Fellowship Assistant Administrator) with your acceptance letter as a PDF. The Foundation does not take phone calls.",
      "Ask three people to send recommendation letters directly to Liz De Araujo. Each letter must name you and say how the writer knows you.",
      "Apply by 15 January 2027. Awards are announced by the first week of April 2027.",
    ],
    about: [
      "The Dorothy Marchus Senesh Fellowship is run by the IPRA Foundation, a non-profit founded in 1990. Lawrence Senesh created it in memory of his wife Dorothy. It supports women from Global South countries who are studying for a graduate degree in peace and development studies.",
      "You need a bachelor’s degree and an acceptance letter from an in-person graduate programme whose work fits the Foundation’s goals. The fellowship is not a research grant. It is awarded on need, so applicants with large amounts of other funding are less likely to be chosen. It pays US$5,000 a year for two years.",
      "Send your application by email by 15 January 2027, with three recommendation letters sent directly by the writers. Awards are announced by the first week of April 2027.",
    ],
    eligibility: [
      'Women from Global South countries',
      'You have finished a bachelor’s degree',
      'You have been accepted to an in-person graduate programme (online programmes are not accepted)',
      'Your graduate work is on issues linked to the peace-research goals of the IPRA Foundation',
      'Awards are based on need, so students with a lot of other funding are less likely to be chosen',
      'Men, undergraduates and people outside the Global South should not apply',
    ],
    documents: [
      'Application form (in English, Spanish or French)',
      'Letter of acceptance to an in-person graduate programme (a PDF is fine)',
      'Three recommendation letters, emailed directly by the recommenders; each must name you and say how the recommender knows you',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'rotterdam-school-of-management-erim-full-time-phd-in-management-2027': {
    howToApply: [
      "Browse the ERIM PhD vacancies for the current cycle and choose up to two projects.",
      "Check you meet the entry rules: a master’s degree in business, economics or a related field, GMAT or GRE scores (verbal and quantitative at least 85th percentile, or a GMAT total of 650 if taken in 2026), and English proof (TOEFL or IELTS only; IELTS 7.5 overall with no part below 6.5).",
      "Prepare your CV, certified diplomas and transcripts, a Statement of Purpose, a Research Statement of at most two pages, and two academic reference letters (a third is optional).",
      "Submit everything through the online application form by 15 January 2027. Email applications are not accepted. Have GMAT or GRE and English scores sent directly by the test provider.",
      "Applications go through screening by the PhD Office, supervisor review and interviews, and a final decision by the ERIM management team. Decisions are issued by mid-March 2027.",
    ],
    about: [
      "ERIM, the research institute of Rotterdam School of Management and Erasmus School of Economics, runs a fully funded full-time PhD in Management. The programme prepares you for an academic career in business or economics, and a dissertation usually takes four to five years.",
      "You need a master’s degree in business, economics or a related field, a strong academic record, clear research motivation and excellent GMAT or GRE scores. Non-native English speakers must show a TOEFL or IELTS result. People who already hold or are pursuing a PhD are generally not admitted.",
      "Applications open in November and close in mid-January; the vacancies in this cycle have a deadline of Friday 15 January 2027. Decisions follow by mid-March 2027.",
    ],
    eligibility: [
      'A four-year university degree (MSc or MA) or an international equivalent; an MBA can qualify but does not guarantee a place',
      'GMAT or GRE score around the 85th percentile is preferred; without one you can still apply if you show other strong evidence, such as top grades, research experience or publications',
      'English test for non-native speakers: IELTS 7.5 overall with at least 6.5 in each part, or TOEFL iBT (the required score depends on the test date); scores must be under two years old',
      'You must choose up to two PhD projects from the vacancies listed on the programme page',
    ],
    documents: [
      'Online application (applications sent by email are not accepted)',
      'CV in English',
      'Certified degree diplomas and transcripts, with certified translations if not in English or Dutch',
      'Two academic reference letters (only academic referees are accepted)',
      'GMAT/GRE and English test scores, sent to ERIM directly by the test provider',
      'Statement of purpose (motivation letter)',
      'Research statement of up to two pages describing research questions and methods',
      'Optional: publications or other evidence of research work',
    ],
  },

  'kth-scholarship-2027-master-s-tuition-fee-waiver': {
    eligibility: [
      'You must pay tuition fees (usually students from outside the EU/EEA and Switzerland); the scholarship is not open to fee-free students',
      'You must apply to a KTH master’s programme through universityadmissions.se; most two-year programmes qualify',
      'Selection is based on academic excellence and drive to contribute to sustainable development',
      'The scholarship covers tuition fees only, not living costs',
      'To keep it in the second year, your first-year results must be satisfactory',
    ],
    documents: [
      'Application to a KTH master’s programme on universityadmissions.se, with the application fee (SEK 900 for fee-paying applicants)',
      'The admission documents you upload to University Admissions by the document deadline (1 February); the scholarship committee reads these, so no extra scholarship documents are needed',
      'The KTH Scholarship form on the KTH page',
    ],
  },

  'axel-adler-scholarship-2027-university-of-gothenburg': {
    eligibility: [
      'You have applied to an international bachelor’s or master’s programme at the University of Gothenburg and must pay tuition fees',
      'The programme must be your first choice, and it must be taught on campus in Gothenburg (online programmes are not eligible)',
      'You cannot combine it with another scholarship that covers tuition; you may apply for several but receive only one',
      'Selection is mainly based on your qualifications for the programme',
      'To keep it, you must complete at least 75% of the credits each semester',
    ],
    documents: [
      'Study application at universityadmissions.se by 15 January 2027',
      'Application fee and admission documents sent to University Admissions by 1 February 2027',
      'CV and letter of motivation, written directly in the scholarship system (uploads are not accepted; each can be up to 3,000 characters). You get an email with instructions around 10 February 2027',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'spacemaster-erasmus-mundus-joint-master-in-space-science-and-technology-2027-28': {
    howToApply: [
      "Create an account and register on universityadmissions.se using search code LTU-97406 (Autumn 2027), between 16 October 2026 and 15 January 2027.",
      "Pay the 900 SEK application fee by the deadline. EU/EEA, Swiss and Nordic citizens and students already registered at a Swedish university are exempt.",
      "Upload your motivation letter (with your preferred second-year university and track), diplomas, transcripts, CV, passport copy and two recommendation letters in English from senior experts.",
      "Show English proof equal to English 6. ETS results must be sent to University Studies in Sweden with institution code Sweden 3477. Documents and test results are due by 1 February 2027.",
      "Selection results come on 1 April 2027. Semester 1 starts at Luleå University of Technology in Kiruna on 30 August 2027.",
    ],
    about: [
      "SpaceMaster is an Erasmus Mundus Joint Master Degree in space science and technology, run by a group of European universities with research and industry partners. The current edition, SpaceMaster VI, runs from 2024 to 2030 and continues a programme that began in 2004.",
      "Students spend their first year at Luleå University of Technology in Kiruna, Sweden, and their second year at a partner university chosen by the consortium. You state your preferred second-year university and track in your motivation letter.",
      "You apply through universityadmissions.se with search code LTU-97406. The online round opened on 16 October 2026 and closes on 15 January 2027, with documents due by 1 February. Results are announced on 1 April 2027.",
    ],
    eligibility: [
      'A bachelor’s degree, basic engineering programme or Swedish kandidatexamen of at least 180 ECTS credits',
      'Your degree is in physics, space science, astronomy, remote sensing, or an engineering field such as mechanical, electrical, aerospace, space, robotics, electronics or control',
      'At least 22.5 ECTS credits of university-level mathematics',
      'If your diploma will not be ready by the deadline, you can be admitted conditionally with an official statement from your registrar or examinations office that you are likely to graduate during the programme',
      'Study grades count most in ranking, then practical experience',
    ],
    documents: [
      'Online application (the cover sheet is created automatically)',
      'Motivation letter naming your preferred second-year university and track',
      'Certificates and diplomas from your previous education',
      'Transcripts of completed courses and grades',
      'Copy of your passport identity page or another ID document',
      'CV covering your studies and work experience',
      'Two recommendation letters in English from senior experts in your field',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'american-university-emerging-global-leader-scholarship-fall-2027': {
    benefits: [
      "Full scholarship for two international students covering tuition, room and board",
      "Renewable for up to four years of undergraduate study with satisfactory grades",
      "Not covered: health insurance, books, airfare, taxes and other costs, roughly US$4,000 a year",
      "Partial scholarships of up to US$40,000 a year are possible with no separate application",
    ],
    howToApply: [
      "Step 1: send the Common Application and all documents on AU’s international checklist by 15 January 2027.",
      "When invited, create your applicant portal and upload a bank letter and the signed AU Declaration of Finances Form, each showing at least US$4,000.",
      "Ask your testing agency to send your official English score (TOEFL, IELTS, DET, PTE, LanguageCERT or Cambridge) directly to AU by 15 January 2027.",
      "Step 2: finish the AU EGLS application and essays in your portal by 15 January 2027. You must complete Step 1 first.",
      "Semi-finalists and finalists may be asked for a Zoom interview or extra essays. Finalists and winners are told by 1 April 2027.",
    ],
    about: [
      "The AU Emerging Global Leader Scholarship (AU EGLS) at American University in Washington, DC promotes educational access and international diversity. Scholars are expected to work towards civic and social change that helps under-resourced communities in their home countries.",
      "It is a full scholarship covering tuition, room and board for two international students, renewable for up to four years. You must need a non-immigrant visa to study in the US, must have finished secondary school in 2024 or later, and must not have started university study elsewhere. All majors are open. Preference goes to students who have overcome obstacles, show leadership and community service, or come from underrepresented backgrounds.",
      "Both application steps close on 15 January 2027. Finalists and winners hear by 1 April 2027.",
    ],
    eligibility: [
      'International students who need a non-immigrant visa; US citizens, permanent residents and dual US citizens are not eligible',
      'You have not already started a post-secondary programme, and you finished secondary school in 2024 or later (or will graduate by June 2027)',
      'Open to all majors at American University',
      'Preference goes to students who have overcome obstacles, show leadership and community service, and meet the English requirement',
      'The full award covers tuition, room and board for four years if grades stay satisfactory',
    ],
    documents: [
      'Common Application with all supporting documents, submitted first by 15 January 2027',
      'Separate EGLS application and essays in the applicant portal',
      'Bank letter and signed AU Declaration of Finances Form, each confirming at least US$4,000',
      'Official English test scores sent directly by the testing agency',
      'Finalists may be asked for an interview and extra essays',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'durham-university-transformative-humanities-phd-studentships-october-2027-entry': {
    benefits: [
      "Tuition fee waiver at home or overseas level",
      "Stipend at the UKRI rate for 3.5 years full time or 7 years part time",
      "Access to training resources and additional funding opportunities",
    ],
    howToApply: [
      "Optionally contact potential supervisors to discuss your project first. This is recommended.",
      "Apply online to the PhD programme of your lead supervisor’s department in Arts & Humanities or Social Sciences.",
      "In the “Programme Related Information” section, answer the scholarship question with “Transformative Humanities” and list any other funding you are applying for.",
      "Upload a research proposal of up to 1,000 words (excluding bibliography), a CV of up to two pages and your equal opportunities monitoring form. Keep the code you receive as proof.",
      "Give contact details for two referees, who send their letters through the online system.",
      "Submit by noon UK time on 15 January 2027. Successful applicants are told in March 2027.",
    ],
    about: [
      "Durham University’s Transformative Humanities PhD studentships fund projects starting in October 2027 that connect to Durham’s Transformative Humanities framework. The scheme is supported by an AHRC Doctoral Landscape Award and the Faculties of Arts & Humanities and Social Sciences.",
      "Up to eleven studentships are available: up to nine for home students and up to two for overseas students. Each covers a tuition fee waiver and a UKRI-rate stipend for 3.5 years full time or 7 years part time. Your supervisory team must be led by Arts & Humanities or Social Sciences and span at least two departments.",
      "You apply through the PhD programme of your lead supervisor’s department by noon UK time on 15 January 2027. Successful applicants are notified in March 2027.",
    ],
    eligibility: [
      'You must be applying for a PhD at Durham with a supervisory team led from Arts and Humanities or Social Sciences',
      'Supervision must cover at least two departments',
      'Up to nine awards for home students and up to two for overseas students in this round',
      'You normally need a solid master’s degree in a relevant subject, and non-native English speakers must meet Durham’s English requirement',
      'Contacting a possible supervisor before applying is recommended',
    ],
    documents: [
      'Online PhD application through the lead supervisor’s department, entering “Transformative Humanities” in the funding question',
      'Research proposal of up to 1,000 words including footnotes, covering your questions, methods, link to the scheme and fit with Durham',
      'CV of no more than two pages',
      'Equal opportunities monitoring form (keep the code you receive as proof of submission)',
      'Contact details for two referees',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'ceu-doctoral-scholarship-and-stipend-2027-central-european-university': {
    howToApply: [
      "Check you hold a bachelor’s and a master’s degree (300 ECTS in total) or will earn them before enrolling, and read your programme’s own requirements.",
      "Prepare official transcripts and diplomas in English, an English test report (TOEFL iBT 100 or IELTS 7.0 minimum, unless exempt), your CV with publications, and academic writing such as a statement of purpose or research proposal.",
      "Start the online application; you can apply to up to five programmes. Emailed or posted materials are not considered. Pay the non-refundable €30 application fee.",
      "Register two or three referees in the application so they get the recommendation link. Recommendations must arrive within one week of your submission.",
      "Submit by 15 January 2027, 23:59 CET. Attend an interview if you are pre-selected. Admission decisions come between 1 and 30 April 2027.",
      "If you get an offer, answer the Study Agreement within 14 days and pay the €500 registration fee.",
    ],
    about: [
      "Central European University (CEU) offers financial aid to doctoral applicants, including scholarships and stipends, which you request through the same online application as your admission. You may apply to up to five programmes.",
      "You need a bachelor’s and a master’s degree in a related field, 300 ECTS credits in total, and English proficiency unless exempt. Each programme adds its own requirements, such as GRE scores for some Economics and Business programmes. Students who receive CEU financial aid may not be enrolled at another higher education institution at the same time.",
      "The deadline is 15 January 2027, 23:59 CET. Interviews are held for pre-selected candidates, and admission decisions come between 1 and 30 April 2027.",
    ],
    eligibility: [
      'A bachelor’s degree and a master’s degree in a related field, or equivalent (a five-year master’s is enough on its own)',
      'CEU master’s graduates need a GPA of 3.3 or higher in their master’s courses',
      'Proof of English, unless your degree was taught fully in English',
      'Everyone who applies to a doctoral programme is considered for the CEU Doctoral Scholarship automatically; no separate form',
      'The scholarship covers tuition, medical insurance and a monthly stipend, and you must keep a minimum GPA of 2.66 to keep it',
    ],
    documents: [
      'Online application form with all materials, and the EUR 30 application fee',
      'Official bachelor’s and master’s transcripts and diplomas, in English',
      'English proficiency test score (or proof of exemption)',
      'CV including a publication list if you have one',
      'Academic writing: a statement of purpose or research proposal',
      'Two or three confidential recommendation letters, depending on the programme',
    ],
  },

  'ulster-university-department-for-the-economy-phd-studentships-2027-annual-phd-studentships-competition': {
    eligibility: [
      'A First or Upper Second Class Honours degree in a relevant subject (or a Lower Second plus a master’s with distinction)',
      'You must not already hold a doctorate or have been on a full-time PhD for more than one year',
      'Open to UK and overseas applicants, but the Department for the Economy terms require ordinary residence in Northern Ireland on the first day of the first academic year, so check the current terms',
      'A relevant English language qualification',
      'Closing date: 4pm on 8 January 2027; interviews are in February 2027',
    ],
    documents: [
      'Online application through the Ulster PhD Finder',
      'Supporting documents uploaded by the closing date; these typically include degree certificates, a research proposal, your CV and examples of academic writing (late documents mean the application is treated as late)',
      'English language qualification',
    ],
  },

  // Checked 2026-12-02 against each call’s official page.
  'lions-scholarship-for-cannes-lions-2027': {
    // Checked 2026-12-04 against each call’s official page.
    benefits: [
      "Fully funded trip to Cannes Lions 2027 with accommodation and travel",
      "Allowance for the trip",
      "Young Lions Festival pass with classes, hands-on learning and coaching",
    ],
    howToApply: [
      "Read the Entry Kit and FAQs on the Cannes Lions site.",
      "Apply through the Cannes Lions competitions site between 29 October and midnight GMT on 4 December 2026, with proof of age.",
      "A jury of over 40 creatives reviews the applications and builds a shortlist.",
      "Shortlisted applicants go on to the second stage of selection.",
      "Everyone is told the outcome on 1 February 2027.",
    ],
    about: [
      "The LIONS Scholarship is run by Cannes Lions, the creativity festival organised by Informa Events. It gives young marketing and creative talent a fully funded place at the festival, with accommodation, travel and an allowance.",
      "Ten places are on offer from ten countries: five in the Creative Academy and five in the Brand Marketing Academy. You must be under 30, have at least two years’ work experience and work in English.",
      "Scholars also get a Young Lions Festival pass for classes, hands-on learning and coaching. Applications opened on 29 October and close at midnight GMT on 4 December 2026. Results come on 1 February 2027.",
    ],
    eligibility: [
      'You must have been born on or after 25 June 1996 (under 30) and be at least 18',
      'You need at least two years of work experience in a role',
      'The programme is taught in English, so you should be good at English',
      'Ten places go to people from ten different countries, in the Brand Marketers Academy or the Creative Academy',
      'Applications close 4 December 2026 at 00:01 GMT',
    ],
    documents: [
      'Online application through the “Apply for our 2027 cohort” link on the Cannes Lions site',
      'Proof of your age',
      'Extra material for the shortlist stage, if the jury asks for it',
    ],
  },

  'harvard-program-on-u-s-japan-relations-postdoctoral-fellowship-2027-28': {
    eligibility: [
      'You must have received your PhD in 2022 or later',
      'Your PhD should be in a field linked to the programme, such as anthropology, economics, history, international relations, law, political science, public policy or sociology',
      'Your research should focus on Japan or Japan’s international role, from a comparative, historical or global view',
      'You do not need to speak Japanese',
      'Fellows work full-time on one major research project at Harvard and cannot work elsewhere during the fellowship',
    ],
    documents: [
      'Online application form with answers to the supplemental questions',
      'CV',
      'One or two publications (drafts of articles or dissertation chapters are also accepted)',
      'Three letters of recommendation, sent by your recommenders by 8 January 2027',
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  'sony-world-photography-awards-2027-single-image-and-youth-competitions': {
    benefits: [
      "Overall Single Image winner: $5,000, Sony Digital Imaging equipment, flights and accommodation to the London ceremony, a trophy and global press exposure",
      "Category winners: Sony Digital Imaging equipment, a certificate, press exposure, a copy of the book and inclusion in the book and exhibition",
      "Shortlisted photographers (up to 15 per category): press exposure, inclusion in the book and promotion on the World Photography Organisation website",
    ],
    howToApply: [
      "Pick the right competition and category. Single Image has 10 categories: Animal Portraits, Architecture, Creative, Landscape, Lifestyle, Motion, Natural World & Wildlife, Portraiture, Street Photography and Travel.",
      "Prepare your files: JPEG, sRGB, 1 MB to 5 MB, with the EXIF data left in. Images must have been taken in 2026 or fall between 1 January 2026 and 5 January 2027.",
      "Describe any manipulation in the entry. Use your real name, as pseudonyms are not accepted, and get parental or guardian consent if you are under 16.",
      "Upload through the World Photography Organisation website (worldphoto.org/competition/175/categories). Entry is free for up to three images; more images need an image bundle.",
      "Submit by 16:00 GMT on 5 January 2027. Judging runs from 6 to 31 January, shortlists and category winners are announced before April, and the overall winner is announced in April 2027.",
    ],
    about: [
      "The Sony World Photography Awards are run by the World Photography Organisation and supported by Sony. The 2027 awards include the Single Image competition, open to all members of the public, and a Youth competition on the same website.",
      "The Single Image competition has 10 categories, from Street Photography and Travel to Natural World & Wildlife. Entry is free for up to three images. Photos must come from a real photograph (not computer-generated content), and you must enter under your real name.",
      "The deadline is 16:00 GMT on 5 January 2027. Judging takes place from 6 to 31 January, and the overall winner is announced in April 2027 at a ceremony in London. The overall winner receives $5,000 and Sony equipment.",
    ],
    eligibility: [
      'Single Image is open to all members of the public',
      'Youth is for photographers aged 19 or under on the closing date',
      'Photos must have been taken or published between 1 January 2026 and the closing date',
      'You may edit a photo, but you must say so, and the work must start from a real photograph; computer-generated images are not allowed',
      'Every person shown must have agreed to be photographed, and animals must not be harmed',
      'Entries close 5 January 2027 at 16:00 GMT',
    ],
    documents: [
      'Online entry on the World Photography Organisation website',
      'Your images as JPEG files of 1MB to 5MB each, in sRGB colour with the EXIF data kept',
      'Title and description of each image (and a note on any editing)',
      'A high-resolution file of at least 5MB at 300ppi if your image is shortlisted',
      'Youth entry is free for up to three images; extra images need an image bundle',
    ],
  },

  'sony-world-photography-awards-2027-series-competition': {
    eligibility: [
      'Open to photographers over 18',
      'Each entry is a series of 5 to 10 images that work together',
      'Work can be unpublished, or published between 1 January 2026 and 12 January 2027',
      'You may enter many categories, but one series per category and no series can be reused',
      'Real names only; pseudonyms are not accepted',
      'Entries close 12 January 2027 at 16:00 GMT',
    ],
    documents: [
      'Online entry on the World Photography Organisation website',
      'Your series of 5 to 10 images as JPEG files of 1MB to 5MB each',
      'Title and description of the series (and a note on any editing)',
      'A high-resolution file of at least 5MB at 300ppi for each shortlisted image',
    ],
  },

  'heinz-heinen-fellowships-2027-28-university-of-bonn-slavery-and-dependency-studies': {
    eligibility: [
      'Open to doctoral students, postdocs and senior scholars, and to alternative knowledge producers',
      'Your research should be about slavery and dependency before 1900',
      'Doctoral fellows stay up to 6 months; postdocs up to 12 months',
      'Junior postdocs finished their PhD no more than four years ago',
      'Senior fellows are full professors',
      'Everything must be in English and arrive by 10 January 2027; late or incomplete applications are not considered',
    ],
    documents: [
      'Personal statement (up to 9,000 characters without spaces for doctoral fellows, 6,000 for other categories)',
      'CV of no more than 2 pages',
      'List of publications or work samples, depending on your category',
      'Degree certificates',
      'Two letters of recommendation, sent directly by your referees to the BCDSS application address',
      'All documents combined into one PDF, in English',
    ],
  },

  'branco-weiss-fellowship-society-in-science-2027': {
    eligibility: [
      'You must have finished your PhD by 15 January 2027, and not more than five years before',
      'Only parental leave or illness count as reasons for a longer gap, up to one year in total',
      'You must not hold a permanent or faculty-equivalent academic post (postdocs are fine)',
      'Your project must be unconventional and outside mainstream research, in any field',
      'You need a record of outstanding scientific achievement',
      'Your project should engage with social, cultural, political or economic issues',
    ],
    documents: [
      'Letter of motivation (1 page) explaining how your research differs from the mainstream',
      'Research project description (up to 5 pages, with timeline, milestones and references)',
      'CV (up to 4 pages)',
      'Invitation letter from your host, signed by the host professor',
      'Copies of your three best peer-reviewed publications',
      'Five suggested reviewers, entered online',
      'Scan of your PhD certificate or proof of successful defence',
      'All files as PDF, up to 5MB each and 15MB in total',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'svri-early-career-research-fellowships-2027': {
    benefits: [
      "Doctoral fellowship: US$17,000 for up to 2 years (2 awards)",
      "Postdoctoral fellowship: US$20,500 for up to 2 years (2 awards)",
    ],
    howToApply: [
      "Read the Request for Proposals and the FAQ, available in English, Spanish and French, before you start.",
      "Prepare your proposal in English, Spanish or French as the RFP describes.",
      "Submit it through the Proposal Central portal by 15 January 2027 at 11:59 p.m. South African time.",
      "Contact svri@svri.org with questions about result dates.",
    ],
    about: [
      "The Sexual Violence Research Initiative (SVRI) supports research that helps prevent and respond to violence. Its Early Career Research Fellowships back researchers in low- and middle-income countries at the start of their careers.",
      "The 2027 call is for PhD and postdoctoral researchers working on the overlap of violence against women and violence against children. Two doctoral and two postdoctoral fellowships are offered, each for up to two years.",
      "Preference goes to applicants from underrepresented regions and groups. Proposals close on 15 January 2027 at 11:59 p.m. South African time.",
    ],
    eligibility: [
      'You must be a citizen of a low- or middle-income country and enrolled full-time at an accredited in-person institution in such a country',
      'Your research must focus on violence against women and children',
      'PhD applicants need a defended or approved dissertation proposal',
      'Postdoc applicants must have finished their PhD within the last three years',
      'Women, and applicants from under-represented regions or groups, are preferred',
      'Applications can be in English, French or Spanish; the deadline is 15 January 2027, 11:59pm South African time',
    ],
    documents: [
      'Online application on Proposal Central',
      'Career objectives (up to 6,000 characters) and community impact statement (up to 3,000 characters)',
      'Research proposal in the SVRI format, with your ethics approval status',
      'Letter from your institution confirming your status and nationality',
      'Academic transcripts from the last two years',
      'Two reference letters, one ideally from your academic advisor',
    ],
  },

  'max-planck-first-research-article-fellowship-2027-28-mpiwg-berlin': {
    eligibility: [
      'You must be a doctoral student at an institution in Asia, Africa or Latin America',
      'Students at US, European or Australian institutions are not eligible',
      'You should already have finished the archival research for your thesis',
      'You must stay enrolled in your doctoral programme to the end of the fellowship',
      'You must be willing to live in Berlin and write an English journal article during six months',
      'Applications are in English, deadline 15 January 2027',
    ],
    documents: [
      'Cover letter explaining how your research fits one department’s themes',
      'Official proof of enrolment, and confirmation that you stay enrolled during the fellowship',
      'Description of your dissertation (500 words)',
      'CV and list of publications',
      'Title, abstract and outline of the planned article (up to 750 words)',
      'English writing sample (up to 8,000 words), written without AI or outside editing',
      'One recommendation letter from your supervisor',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'holohil-grant-program-for-conservation-research-january-2027-cutoff': {
    benefits: [
      "Radio transmitters valued at up to CAD$2,500 per quarter",
      "Holohil pays shipping; you pay any import duties and taxes",
      "If your project needs more, the award is applied as a credit to your transmitter order",
    ],
    howToApply: [
      "Download the application form (Word or fillable PDF) from the Holohil Grant Program page.",
      "Write a project summary of no more than 500 words that fits on a single page. Longer applications are not accepted.",
      "Cover need, project design, public education, scientific merit, scope, urgency and achievability. Projects that link science with conservation education score higher.",
      "Email the form to grantprogram@holohil.com by 15 January 2027 for the first-quarter round. Each lead researcher can apply once per quarter.",
      "Only winners are notified by email, by 1 March 2027. Winners must send project updates and a one-page report with photos.",
    ],
    about: [
      "The Holohil Grant Program is run by Holohil Systems, a maker of wildlife radio transmitters. It supports research and education on endangered species, building on past support for bat and raptor work and now reaching species not previously included.",
      "It is open to scientists and non-scientists anywhere in the world. Projects should use Holohil transmitters significantly, advance scientific knowledge, contribute to conservation, engage the public and involve underrepresented species. Each quarterly award is transmitters valued at up to CAD$2,500.",
      "The January 2027 cutoff is 15 January, with winners notified by 1 March 2027. Later rounds close on 15 April, 15 July and 15 October.",
    ],
    eligibility: [
      'Open to scientists and non-scientists anywhere in the world',
      'Your project must make major use of Holohil radio transmitters',
      'It should advance scientific knowledge and help conservation',
      'It should teach or involve the public, and study an under-studied species of high value (bats and raptors are the main focus)',
      'One project per applicant each quarter; you may reapply later if unsuccessful',
    ],
    documents: [
      'Holohil grant application form (Word or fillable PDF), one page, with project summaries of up to 500 words in total',
      'Email the form to grantprogram@holohil.com',
    ],
  },

  'wayfinder-society-student-mini-grant-2027-plastic-pollution': {
    eligibility: [
      'You must be 11 to 25 years old on the application deadline, from anywhere in the world',
      'You need your own individual account on the Wayfinder Society site (not a team account)',
      'You must finish the two required Actions, The Story of Plastic (watch the film) and The Story of Plastic (System Mapping), before the deadline',
      'Your project must be about plastic pollution',
      'One application per person, in English; the deadline is 15 January 2027',
    ],
    documents: [
      'Online application',
      'Name of an adult advisor who is not a family member',
      'Dollar amount you ask for and how you will spend it (each award is $500)',
      'Short essays on your motivation, what you learned and the action you have taken',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'nyu-school-of-law-global-fellows-program-2027-28': {
    benefits: [
      "Merit-based stipend of US$70,000 per academic year (US$35,000 per semester) for selected Postdoctoral Global Fellows only, subject to taxes",
      "Affiliation with one NYU centre or institute that matches your research",
    ],
    howToApply: [
      "Register under New Users on the NYU Law online application portal and select Global Fellows Program.",
      "Upload your CV, personal statement, research proposal with abstract, funding statement, English proof and publication as PDF or Word files. You cannot add materials after you submit.",
      "Ask two referees to email signed PDF recommendation letters directly to law.global@nyu.edu.",
      "If you are a postdoctoral applicant who wants the stipend, say so in both the online form and your funding statement.",
      "Apply by 15 January 2027. Late applications may be considered in mid-April if space remains. Decisions are expected in April.",
    ],
    about: [
      "The Global Fellows Program at NYU School of Law brings scholars, practitioners and postdoctoral researchers to New York to pursue research in a community of NYU faculty and centres. It runs for the 2027–28 academic year.",
      "The program is for tenured or tenure-track academics, officials, judges and lawyers who want time for scholarship, and for recent PhDs in law. You can come for the full year, the fall semester or the spring semester.",
      "Fellows affiliate with an NYU centre or institute close to their research. Only some postdoctoral fellows are considered for a stipend. Applications close on 15 January 2027 and decisions come in April.",
    ],
    eligibility: [
      'Open to non-US nationals, and to US or dual citizens who teach, work or study outside the US',
      'Categories: Global Research Fellows (academics), Fellows from Practice and Government (officials, judges, lawyers) and Postdoctoral Global Fellows',
      'Postdocs must have finished their PhD within the last four years and not hold a tenure-track post yet',
      'You should plan to visit for the full academic year',
      'Your research must fit one of the law school’s centres or institutes',
      'You need good English',
    ],
    documents: [
      'Online application form',
      'Detailed CV',
      'Personal statement (up to 500 words) on your intellectual and professional aspirations',
      'Two recommendation letters, emailed directly by your recommenders to law.global@nyu.edu',
      'Research proposal (research questions, method, expected results and contribution) with a one-page abstract',
      'Funding statement',
      'Proof of English: a degree from an English-speaking school, a native-language statement, or TOEFL/IELTS scores',
      'One recent publication originally written in English (up to 20 pages)',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'alliance-for-medical-access-2027-call-for-proposals': {
    howToApply: [
      "Read the application guide, available in English and French, and pick your stream: Maternal & Child Health or Digital Health.",
      "Fill in the online form on the call page with your organisation details, contact person, stream, project title, intervention area and summary.",
      "Upload your project dossier and provisional budget as a single PDF of up to 10 MB.",
      "Submit by 15 January 2027. There is no separate form or email address for applications.",
      "If you are shortlisted, send your registration certificate and the last two years of financial statements.",
    ],
    about: [
      "The Alliance for Medical Access (AMA) runs a one-off 2027 call for local health organisations in Africa and Asia that carry out practical projects to widen access to healthcare. This cycle has two streams: Maternal & Child Health and Digital Health.",
      "Any organisation legally registered in an African or Asian country and working in health can apply, as long as it has a genuine presence in the area it targets. Selected organisations receive funding and support from AMA.",
      "Apply online in French or English with a project dossier and provisional budget. The deadline is 15 January 2027.",
    ],
    eligibility: [
      'Your organisation must be legally registered in a country in Africa or Asia',
      'It must work in health and have a real presence in the area of the project',
      'Your project must fit one of two streams: maternal and child health, or digital health',
      'Applications are accepted in English or French',
      'The deadline is 15 January 2027',
    ],
    documents: [
      'Online application on the call page (no separate form or email)',
      'Project presentation',
      'Planned activities and expected results',
      'Provisional budget',
      'Short description of your organisation',
      'If shortlisted: registration certificate and financial statements for the last two years',
    ],
  },


  // Checked 2026-12-06 against each call’s official page.
  'south-coast-dtp-esrc-social-science-phd-studentships-2027-28': {
    howToApply: [
      "Check that your discipline is funded at your chosen institution (Brighton, Chichester, Portsmouth or Southampton) on the eligible pathways list.",
      "Apply to your host institution’s PhD programme through its online application. Southampton opened on 2 November 2026 and Brighton’s own deadline is 3 January 2027, 11:59 pm.",
      "Complete the separate South Coast DTP application on its online portal. If the form asks for a student ID and you have none, use your host application reference.",
      "Submit both applications by 15 January 2027, 16:00 GMT. Use the PDF application guide to prepare your answers.",
      "Questions go to scdtp@soton.ac.uk. International students on 1+3.5 awards may need a new PhD visa after the master’s, so plan visas from March or April of the master’s final year.",
    ],
    about: [
      "The South Coast Doctoral Training Partnership (DTP) offers ESRC-funded social science PhD studentships for the 2027/28 academic year across four universities: Brighton, Chichester, Portsmouth and Southampton. You can apply for 1+3.5, 3.5 or 4.5 funding routes through the PhD programme.",
      "Your chosen discipline must be funded at your chosen institution, so check the eligible pathways list first. International students on 1+3.5 awards may need to leave the UK after the master’s to apply for a new PhD visa, which brings upfront visa and health surcharge costs.",
      "You make two applications: one to your host institution and one to the DTP portal. Both close on 15 January 2027 at 16:00 GMT.",
    ],
    eligibility: [
      'You need a first-class or upper second-class honours degree from a UK higher education institution',
      'For the +3.5 route you need research training, usually a social science master’s',
      'Home students are UK nationals or people with settled or pre-settled status, or indefinite leave to remain; others are international students',
      'Pathways include human geography, linguistics, politics and international relations, psychology, and science and technology studies, depending on the university',
      'Both applications must be in by 16:00 GMT on 15 January 2027 (the University of Brighton’s own deadline is 3 January)',
    ],
    documents: [
      'Application form to your host university for your PhD programme',
      'Second application form to the South Coast DTP for the studentship',
      'Your student ID or the reference number from your host university application',
    ],
  },


  // Checked 2026-12-03 against each call’s official page.

  'ijp-federal-president-horst-kohler-fellowship-2027-southern-african-journalists': {
    eligibility: [
      'You must be a journalist from a SADC member state or Kenya',
      'You must be between 25 and 40 years old',
      'You must work regularly for a media organisation (freelancers can apply with a senior journalist’s reference)',
      'You need strong English; German is an advantage but not required',
      'Up to five people are funded, with a fixed bursary of €3,500',
    ],
    documents: [
      'Full CV with a passport photo, showing education, work experience and languages',
      'Language certificates such as Goethe-Institut or TOEFL, if you have them',
      'An essay of about 800 words: why you want to work in Germany, three research topics, your future role at your media house, and how you would use the bursary',
      'Two work samples (scripts or online links for TV and radio)',
      'A reference from your editor-in-chief or head of department that clearly allows you leave for the programme',
      'Everything sent by email only, in digital form, to office@ijp.org',
    ],
  },

  'cega-fellowship-program-2027-2028-african-researchers-impact-evaluation': {
    eligibility: [
      'You must be from an East or West African country and have finished at least secondary school in an African institution',
      'You need at least a master’s degree, or be enrolled in a PhD, or have finished a PhD within the last 8 years',
      'Your field is economics, political science, statistics, public health or another social science',
      'You must be fluent in written and spoken English',
      'You must plan to return to an East or West African institution afterwards',
      'Resident fellows must come from a J-1 visa-eligible country',
    ],
    documents: [
      'Personal statement, up to 1 page (written by you, not by generative AI)',
      'CV or résumé, up to 2 pages, including relevant quantitative coursework',
      'Practitioner Track: policy statement, up to 2 pages',
      'Academic Track: research proposal, up to 2 pages',
      'Names and contact details of two referees',
      'Leave approval or a letter of support from your supervisor or department chair',
      'Optional: one working paper or publication',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'mit-summer-research-program-msrp-2027': {
    benefits: [
      "Weekly stipend",
      "Round-trip travel to MIT",
      "University housing",
      "Meal subsidy",
      "No cost to participate",
    ],
    howToApply: [
      "Apply on the MIT programme portal (program-connect.mit.edu) before 11:59 PM ET on 19 January 2027. Biology and Brain & Cognitive Sciences applicants use MSRP Biology/BCS instead.",
      "Answer all essay questions and upload your CV and an unlocked unofficial transcript.",
      "Enter two recommenders. They get a link and must upload their letters by the same deadline, which MIT cannot extend.",
      "Remind your recommenders before the deadline. Only the first two letters are read.",
      "The programme runs 7 June to 7 August 2027.",
    ],
    about: [
      "The MIT Summer Research Program (MSRP) is a nine-week summer research experience at MIT run by the Office of Graduate Education. It is meant to prepare students for graduate study and research careers.",
      "It is for undergraduates at US institutions other than MIT, with a strong GPA and interest in an MIT graduate programme. Participants receive a stipend, travel, housing and a meal subsidy.",
      "Applications opened 29 September 2026 and close 19 January 2027. The 2027 programme runs 7 June to 7 August.",
    ],
    eligibility: [
      'You must be an undergraduate at a US university or college other than MIT, enrolled full-time',
      'You should be a sophomore, junior or non-graduating senior with at least two years of college done',
      'You need a GPA of at least 3.5 out of 4.0 (overall or in your major)',
      'You must not graduate before December 2027',
      'International students can apply if they study at a US institution and will have work authorisation (CPT or OPT) by 15 May 2027',
      'Study-abroad, hybrid or satellite campuses outside the US do not count',
    ],
    documents: [
      'Online application with essays',
      'CV of 1 to 2 pages',
      'Unofficial transcript (it must not be locked or password-protected)',
      'Two letters of recommendation, received by the deadline',
      'A list of at least 3 MIT faculty members you would like to work with',
    ],
  },

  'stowers-institute-summer-scholars-2027': {
    eligibility: [
      'You must be enrolled in, or recently graduated from, an undergraduate degree in biology, chemistry, physics, computing, engineering, mathematics or a similar field',
      'You must have finished at least one year of undergraduate study',
      'You must be at least 18 when the programme starts',
      'You must be free full-time for the whole programme (7 June to 30 July 2027)',
      'Domestic and international students can apply; past scholars can re-apply',
      'You cannot be starting a master’s, medical or PhD programme in Fall 2027',
    ],
    documents: [
      'Online application through the GradCAS portal, with your personal details',
      'Essay about your previous lab experience',
      'Statement of your interest in Stowers labs',
      'Personal statement (optional)',
      'Unofficial transcript (official transcripts are asked for only if you are accepted)',
      'Two letters of recommendation, uploaded by your referees through GradCAS',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'volvo-environment-prize-2027-nominations': {
    howToApply: [
      "Read the nomination guidelines on the Volvo Environment Prize site.",
      "Gather the motivation letter, research description, nominee’s CV with publications, and up to three reference letters from people other than you.",
      "Submit the nomination in English through the official web form by 20 January 2027.",
      "If the form does not work, contact the secretariat at info@environment-prize.com.",
      "The Prize Coordinator contacts the nominator first with any questions.",
    ],
    about: [
      "The Volvo Environment Prize recognises scientific achievements in the environmental field. It is awarded each year based on nominations from the research community.",
      "Anyone can nominate a researcher, except themselves. The case rests on the nominee’s research and its contribution to environmental science, backed by a CV and up to three reference letters.",
      "Nominations for the 2027 award close on 20 January 2027. A nomination stays valid for three years.",
    ],
    eligibility: [
      'Anyone can nominate a researcher, but you cannot nominate yourself',
      'The nominee needs an outstanding research and publication record',
      'The main criteria are scientific excellence and contribution to decision-making and policy',
      'Nominations must be in English and use the official online form',
      'For a shared prize (up to three people), send one nomination for each person',
    ],
    documents: [
      'Nomination form on the prize website',
      'Short motivation letter from the nominator',
      'Detailed description of the nominee’s research, its main achievements and its impact on policy and sustainability',
      'The nominee’s CV with a list of publications',
      'Up to 3 reference letters written by people other than the nominator',
      'A photo of the nominee (jpg, jpeg, gif, png or webp, up to 20 MB)',
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  'geneva-academy-llm-and-mas-scholarships-2027-28': {
    benefits: [
      "Full scholarship covering tuition (CHF 18,000) and living costs in Geneva for 10 months",
      "Number of awards is limited",
    ],
    howToApply: [
      "Create or log in with a SWITCH edu-ID. Admissions opened on 17 November 2026.",
      "Download and read the application guidelines for your programme.",
      "Complete and upload the required forms, including the scholarship, career-plan and awards forms. You cannot submit without them.",
      "Submit through the admissions portal for your chosen programme by 17 January 2027 (scholarship deadline). Applications are reviewed on a rolling basis.",
      "Pay the non-refundable CHF 100 admission fee within a week of submitting. Your application is not reviewed until you pay.",
    ],
    about: [
      "The Geneva Academy of International Humanitarian Law and Human Rights offers scholarships for its LLM and Master of Advanced Studies programmes. They help lawyers from developing countries study in Geneva for the September 2027 intake.",
      "The scholarship is for citizens of non-Western countries on the OECD DAC list. Full awards cover CHF 18,000 tuition and living costs in Geneva for 10 months. Places are limited and competitive.",
      "Scholarship applications close on 17 January 2027, earlier than the regular deadline of 17 February 2027. Applications are reviewed on a rolling basis, so apply early.",
    ],
    eligibility: [
      'You need a full law degree (normally about four and a half years in Europe) or an equivalent that lets you sit the bar exam',
      'You need English at C1 level, shown by a recognised test (not needed if English is your mother tongue, your degree was in English, or you have two years’ work or study in English)',
      'Scholarships go to outstanding candidates based on merit and need',
      'You must choose the scholarship track or the regular track, not both',
    ],
    documents: [
      'Colour copy of your passport (not an ID card)',
      'CV in English',
      'Cover letter, no more than 2 pages',
      'Two recommendation letters in English, signed, dated, on official letterhead and under 6 months old (at least one academic)',
      'Copies of your degrees and transcripts',
      'Career-plan and awards forms from the application guidelines',
      'Scholarship form, plus proof of your current income and family financial information',
      'Application fee of CHF 100',
    ],
  },

  'mrc-professional-doctorate-clinical-research-training-fellowship-january-2027-round': {
    eligibility: [
      'You must be a healthcare professional registered with a UK statutory regulator (for example a doctor, dentist, nurse, midwife, pharmacist or allied health professional)',
      'You must be at a suitable point in your clinical training for a PhD and want at least 24 months of full-time funding',
      'You should plan to stay clinically active in the UK during or after the award',
      'Doctors and dentists should be in specialty training with MRCP exams or equivalent',
      'Other professionals need finished professional training and a research master’s or equivalent',
      'You can apply if you have been on a full-time PhD for no more than one year by the start date',
      'Non-UK applicants are welcome, but the fellowship must be at an eligible UK organisation',
    ],
    documents: [
      'Online application on the UKRI Funding Service (not Je-S)',
      'The application is checked by your research office, which submits it to UKRI',
    ],
  },


  // Checked 2026-12-05 against each call’s official page.
  'unfpa-global-internship-roster-2026': {
    howToApply: [
      "Open the “Apply Now” link on the UNFPA page. It takes you to UNFPA’s Oracle candidate portal (job 31319).",
      "Create a candidate profile or sign in, then complete the application in English or French.",
      "Submit by 23:59 New York time on 31 December 2026.",
      "Your profile joins the global internship roster, which UNFPA offices use to find interns. Offices contact the candidates they want to interview.",
      "If you have no outside financial support from a university or government, ask about the monthly living-expenses stipend, which is based on the agreed place of work.",
    ],
    about: [
      "The UNFPA Global Internship Roster is how the United Nations sexual and reproductive health agency finds interns for its offices around the world. You apply once, and UNFPA offices can then pick from the roster.",
      "You can apply if you have completed a full academic year of a first university degree, are in a master’s degree or higher, graduated within the last year, or are in a postgraduate professional trainee programme. You need English or French, fluency in the language of the office you join, and an interest in development.",
      "Interns without outside financial support may receive a monthly living-expenses stipend, usually paid in local currency at the end of each month. Immediate relatives of UNFPA staff are not eligible. Applications close on 31 December 2026.",
    ],
    eligibility: [
      'You must be in a first university degree and have finished one full academic year, or be in a postgraduate programme',
      'Recent graduates can apply if the internship starts within one year of graduating',
      'You need written and spoken English or French',
      'You cannot apply if a parent, child, brother or sister works for UNFPA',
      'You must have medical insurance for the whole internship; UNFPA does not provide it',
      'The internship is unpaid; a stipend may be offered if no institution funds you',
    ],
    documents: [
      'Application to the UNFPA Global Internship Roster through the UNFPA jobs page',
      'Proof of medical insurance, before the internship starts',
      'There is no application fee',
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "nbcuniversal-summer-2027-internship-program-us": {
    howToApply: [
      "Open the Summer 2027 internships page on the NBCUniversal careers site and choose the roles that fit you.",
      "Submit your application between 9 November and 4 December 2026. The site warns it may close early because of volume.",
      "If shortlisted, complete a first-round video interview, held from mid-November to late December.",
      "Second-round interviews follow in mid to late January.",
      "Offers go out from late January into February.",
    ],
    about: [
      "NBCUniversal runs a paid Summer 2027 internship program across its businesses in the United States. Interns do real work on a team and gain a view into media and entertainment careers.",
      "The program is for current students. The Media Tech stream asks for sophomore standing or above (30 credits), enrolment in a degree program, and US work authorisation with no need for sponsorship now or later. Locations include New York, Los Angeles, Dry Creek and Stamford.",
      "All internships are paid and do not require course credit. Applications open 9 November and close 4 December 2026. Interviews run from mid-November to late January, with offers from late January to February.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "imf-economist-program": {
    howToApply: [
      "Apply online through the IMF careers site during the annual window, which opens in September and closes in December.",
      "If shortlisted, take a preliminary interview where you give an overview of your research and discuss it.",
      "Send the IMF your research paper, academic transcript and three academic references.",
      "Attend panel interviews and a written assessment at IMF headquarters, held December to January.",
      "Offers are made in February, and the program starts the following September.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "andlinger-center-distinguished-postdoctoral-fellows-2027-princeton": {
    eligibility: [
      "Doctorate in a related field awarded no more than three years before the start date",
      "Plan to work with two or more Princeton faculty or senior researchers, including one primary mentor",
      "Preference for candidates not currently at Princeton",
      "Must pass the University’s background check",
    ],
    documents: [
      "Cover letter",
      "CV including publications",
      "Research plan (maximum 2 pages)",
      "Personal statement (1–2 pages), including possible additional mentors",
      "Letters from 2–3 references",
      "Contact details for your prospective Princeton primary mentor(s)",
    ],
    benefits: [
      "$75,000 salary as a postdoctoral research associate",
      "$3,500 per year for conference travel and career development",
      "Two-year appointment, renewed after year one on satisfactory performance",
      "Access to University benefits for eligible employees",
    ],
    howToApply: [
      "Find a Princeton primary mentor, and ideally a second, whose work fits your research.",
      "Prepare your cover letter, CV, research plan, personal statement and mentor contact details.",
      "Ask 2–3 referees to send letters.",
      "Apply through the Interfolio portal by 11:59 p.m. ET on 4 December 2026.",
      "Your mentor must send a letter assessing you and commit part of the funding. Start is as early as June 2027.",
    ],
    about: [
      "The Distinguished Postdoctoral Fellows program is run by the Andlinger Center for Energy and the Environment at Princeton University. It supports early-career scholars tackling energy and environment challenges through interdisciplinary research.",
      "It is for people with a recent doctorate, awarded within three years of the start date. Fellows must work with at least two Princeton faculty or senior researchers. Candidates from outside Princeton are preferred.",
      "The appointment lasts two years with a $75,000 salary and $3,500 a year for travel and development. Start is as early as June 2027. Applications close at 11:59 p.m. ET on 4 December 2026.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "aacr-june-l-biedler-prize-for-cancer-journalism": {
    eligibility: [
      "You are a professional print, broadcast or online journalist",
      "Your work appears in outlets aimed at general readers",
      "Your story is in English or accurately translated into English",
      "It was first published or broadcast between 1 December 2025 and 30 November 2026",
      "You choose one of four categories: Print/Online, Audio, Video or Multimedia",
    ],
    benefits: [
      "$5,000 unrestricted cash prize with each award",
      "Recognition at the AACR Annual Meeting 2027 in Orlando, 2–7 April",
    ],
    howToApply: [
      "Check your story was first published or broadcast between 1 December 2025 and 30 November 2026.",
      "Choose your category: Print/Online, Audio, Video or Multimedia.",
      "Read the Application Instructions on the AACR prize page for what to include.",
      "Use the “Submit a story” link on the myAACR platform by Monday 7 December 2026.",
      "Winners are honoured at the AACR Annual Meeting 2027 in Orlando, 2–7 April.",
    ],
    about: [
      "The June L. Biedler Prize for Cancer Journalism is run by the American Association for Cancer Research (AACR) and funded by a bequest from former board member June L. Biedler. Its steering committee brings together journalists, communications professors, cancer researchers and patient advocates.",
      "It is for professional journalists whose cancer stories reach a general audience. There are four categories: Print/Online, Audio, Video and Multimedia. Entries must be in English or accurately translated.",
      "Each prize carries $5,000 with no strings attached. Stories must first appear between 1 December 2025 and 30 November 2026. The deadline is Monday 7 December 2026, through myAACR, and winners are honoured at the AACR Annual Meeting in Orlando in April 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "commonwealth-shared-scholarships-2027": {
    eligibility: [
      "Citizen of, or refugee in, an eligible Commonwealth country and permanently resident there",
      "Able to start UK study by September 2027",
      "First degree of 2:1 or higher, or a 2:2 plus a relevant postgraduate qualification, by September 2027",
      "Not studied or worked for a year or more in a high-income country",
      "Unable to afford UK study without the scholarship",
    ],
    documents: [
      "Valid passport or national ID showing photo, date of birth and citizenship",
      "Full transcripts for all higher education qualifications, with certified translations if not in English",
      "At least two signed references in PDF, on letterhead or from an email showing the sender’s details",
    ],
    benefits: [
      "Full tuition fees",
      "Approved return airfare",
      "Monthly stipend of £1,712 (£2,000 for London-area universities)",
      "Thesis grant, study travel grant and a contribution to a TB test where needed",
    ],
    howToApply: [
      "Choose an approved Master’s course at a participating UK university and apply to that university separately for admission.",
      "Apply through CSC Central, the online system. The CSC accepts nothing sent any other way, and there is no application fee.",
      "Fill in your qualifications, up to 10 publications and prizes, employment history, study plan, career plans and personal statement. Draft offline, save often and note that submitted forms cannot be edited.",
      "Name three referees, one of them your current employer if you have one. Upload at least two signed reference PDFs, your passport or ID and full transcripts.",
      "Submit by 16:00 GMT on Tuesday 8 December 2026.",
      "Universities nominate candidates in March 2027 and the CSC checks eligibility. Before an award is confirmed you must send a Health and Disability Form and sign an undertaking to return home. Study starts in September or October 2027.",
    ],
    about: [
      "The Commonwealth Shared Scholarships are run by the Commonwealth Scholarship Commission in the UK and funded jointly with participating UK universities. They support one-year, full-time Master’s study for people from eligible Commonwealth countries who could not otherwise afford it.",
      "Each university runs its own recruitment and nominates candidates to the CSC in March 2027. Selection looks at your merit, the quality of your study plan and the impact you could have at home.",
      "You can apply to several courses and universities but may accept only one scholarship offer. The deadline is 16:00 GMT on 8 December 2026, and awards start in September or October 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "lshtm-commonwealth-shared-scholarship-msc-public-health-for-eye-care-2027-28": {
    howToApply: [
      "Apply for the MSc Public Health for Eye Care at LSHTM and tick the Commonwealth Shared Scholarship (CSS) box in the Funding section.",
      "Also submit the scholarship application through the Commission’s online system.",
      "Finish both applications before 16:00 GMT on Tuesday 8 December 2026.",
      "Meet the English language requirement by 17 March 2027, or you may not receive an offer.",
      "Wait for the outcome. The page gives only an end-of-July date, so confirm the timing on the official notice.",
    ],
    about: [
      "The Commonwealth Shared Scholarship is funded by the Commonwealth Scholarship Commission and LSHTM. For 2027–28 it offers two awards for the MSc Public Health for Eye Care, under the theme “Strengthening health systems and capacity”. It is aimed at people from eligible Commonwealth countries who could not otherwise afford to study in the UK.",
      "The course suits applicants with at least three years of clinical experience after graduating, who work in blindness prevention research or in eye health programme management. You need a 2:1 or higher, or a 2:2 plus a relevant Master’s by September 2027. Work experience cannot replace this academic minimum.",
      "The deadline is 16:00 GMT on Tuesday 8 December 2026. Applications run in two parts, one to LSHTM and one to the Commission, and you must meet the English language requirement by 17 March 2027 or you may not receive an offer.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "capes-pipd-postdoctoral-fellowship-overseas-round-2": {
    documents: [
      "The CAPES notice on applying for an overseas postdoctoral stay under PIPD (Ofício nº 12/2026)",
      "Declaração de Anuência (consent declaration)",
      "Model declaration for an overseas co-supervisor",
      "All mandatory documentation uploaded through the CAPES online system",
    ],
    howToApply: [
      "Read CAPES notice Ofício nº 12/2026 on overseas postdoctoral stays under PIPD.",
      "Arrange an overseas co-supervisor and ask them to complete the model declaration.",
      "Get the Declaração de Anuência (consent declaration) completed.",
      "Complete the online form and upload all mandatory documents at inscricao.capes.gov.br between 13 November and 9 December 2026.",
      "Plan for your overseas stay to start in March or April 2027, and email pipd@capes.gov.br with any questions.",
    ],
    about: [
      "The Programa Institucional de Pós-Doutorado (PIPD) is run by CAPES, the Brazilian federal agency for postgraduate education. It gives each eligible graduate programme one postdoctoral fellowship, paid in monthly instalments to the researcher. This second call is for postdoctoral stays overseas.",
      "Programmes qualify if CAPES rates them 6 or 7 anywhere in Brazil, or 5 in the North region, or 5 in a municipality with an IDHM below 0.750 in the Northeast, Centre-West, South or Southeast. Overseas stays follow rules set by CAPES’s international relations office, and awards depend on budget.",
      "Online applications run from 13 November to 9 December 2026. Overseas stays are planned to start in March and April 2027, so prepare your co-supervisor’s declaration and consent forms early.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "um-nl-global-studies-scholarship-2027-28-maastricht": {
    eligibility: [
      "Citizen of an OECD aid-eligible country (Suriname excluded) who can meet Dutch visa and residence permit rules",
      "No dual nationality with an EU/EEA country, Switzerland or Suriname",
      "Applied for and conditionally admitted to the Global Studies bachelor’s for 2027–28",
      "Demonstrable financial need and strong personal development potential",
      "No prior higher education degree equivalent to a bachelor’s",
      "Aged 35 or younger on 1 September 2027",
      "Willing to be an active Global Studies and UM ambassador",
    ],
    documents: [
      "CV (maximum two A4 pages)",
      "Motivation letter on the provided template",
      "Latest transcript showing at least 75% of the maximum grade",
      "Personal statement of financial need",
      "Reference letter from a non-family referee, dated no earlier than 1 February 2025",
      "Contact details of one referee, with work phone number and institutional email",
    ],
    benefits: [
      "Full coverage of the 36-month bachelor’s programme",
      "Living expenses of €20,150 per academic year (about €1,550 a month)",
      "Tuition fee waiver, health and liability insurance, visa costs, Pre-Academic Training and the first block of ISAP, paid by UM",
      "Not covered: air tickets and a cleaning fee of about €75",
    ],
    howToApply: [
      "Apply to the Global Studies bachelor’s through Studielink. Submit a complete file, and pay any programme handling fee, by 10 December 2026. This gives you a UM student ID.",
      "Log in with your UM account and open the scholarship application form. You can submit it only once, so have every document ready first.",
      "Upload your CV (two A4 pages at most), the motivation letter on the UM template, your latest transcript showing at least 75% of the maximum grade, and a personal statement of financial need.",
      "Upload a reference letter from a qualifying referee who is not a family member, following the official guidelines and dated no earlier than 1 February 2025. Add the referee’s contact details, including a work phone number and institutional email.",
      "After 1 February 2027, UM checks your file is complete. In March a committee shortlists the top five, who have an online interview.",
      "Look out for your status in April and your final result by early June 2027. If selected, sign and return the award letter to accept.",
    ],
    about: [
      "The UM NL Global Studies Scholarship is run by Maastricht University for talented students from developing countries who want to do the Global Studies bachelor’s. It covers all 36 months of the programme, so students can focus on their studies and personal growth.",
      "It is for applicants under 35 who show financial need and strong potential, who hold no previous degree equivalent to a bachelor’s, and who come from an OECD aid-eligible country. Awardees agree to act as ambassadors for Global Studies and the university, including at least one information session.",
      "Your Global Studies application must be complete by 10 December 2026, and the scholarship window runs from 1 October 2026 to 1 February 2027. Interviews follow in March for the top five. You hear your status in April, with final results by early June 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "warwick-chancellor-s-international-scholarships-2027-phd": {
    eligibility: [
      "Apply for an eligible Warwick PGR course (PhD, MPhil/PhD, EngD or PhD stage of a Masters+PhD) starting October 2027",
      "Open to any nationality or fee status",
      "Current postgraduate research students are not eligible",
      "The scholarship cannot be deferred",
      "Interdisciplinary Chancellors: propose an interdisciplinary project and complete the extra statement",
    ],
    documents: [
      "Course application for an eligible Warwick PGR course, submitted by 7 December 2026",
      "Scholarship application with any required supporting documents, via the scholarships portal, by 10 December 2026",
      "References, due by 21 December 2026",
      "7-digit applicant ID, sent by email after your course application, and an ITS applicant account",
      "For Interdisciplinary Chancellors only: the Interdisciplinary Chancellors statement",
    ],
    benefits: [
      "Full payment of academic fees",
      "Tax-free maintenance stipend at the UKRI rate for 3.5 years",
      "£5,000 Research Training and Support Grant",
      "Support towards UK visa and immigration costs for eligible international applicants",
      "Up to 8 weeks of annual leave a year and paid family and medical leave",
    ],
    howToApply: [
      "Read the assessment criteria and applicant guidance notes.",
      "Submit your course application for an eligible Warwick PGR course by 16:59 GMT on 7 December 2026.",
      "Wait for your 7-digit applicant ID by email (allow at least 48 hours) and register your ITS applicant account.",
      "Submit your scholarship application and supporting documents in the scholarships portal by 16:59 GMT on 10 December 2026. Allow at least 36 hours.",
      "For Interdisciplinary Chancellors, tick that you want to be considered, propose a project aligned to a Research Spotlight or Research Centre, and complete the statement.",
      "Make sure your referees send references by 21 December 2026.",
      "Expect mid-stage notification on 25 January 2027 and offers on 5 March 2027.",
    ],
    about: [
      "Warwick’s Chancellors scholarships are part of its 2027 postgraduate research scholarship competition. There are up to 30 Faculty Chancellors awards and up to 12 Interdisciplinary Chancellors awards. They are open to any nationality or fee status and are for new PhD, MPhil/PhD or EngD students starting in October 2027.",
      "The package is generous. It pays full academic fees, a tax-free stipend at the UKRI rate for 3.5 years and a £5,000 Research Training and Support Grant. International applicants who are eligible also get support towards UK visa and immigration costs.",
      "Timing is tight. Submit your course application by 7 December 2026, then your scholarship application by 10 December, both at 16:59 GMT. References are due by 21 December. Mid-stage news comes on 25 January 2027 and offers are released on 5 March 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "ueg-research-fellowship-2027": {
    documents: [
      "Project outline (max. 3 pages): 250-word abstract; background, aims, methods and relevance; why you chose the host PI and why you cannot do the project at home",
      "CV (max. 2 pages): indexed articles, Web of Science H-index, PubMed publication count, language skills",
      "Research environment statement from the host PI (max. 1 page), confirming willingness to host and to cover space and consumables",
      "Motivation letter (max. 1 page)",
      "Agreement with UEG’s terms and conditions, signed also by the host PI (template in myUEG Applications)",
      "Letter of support from the head of your home department (max. 1 page), confirming you may leave for 12 months",
      "Optional: declaration for main carers of children asking for an extension of the five-year limit",
    ],
    benefits: [
      "€50,000 for a 12-month fellowship, paid to the host institution to cover the fellow’s salary, insurance and taxes",
      "Two fellowships awarded in 2027",
      "Free registration to a later UEG Week after the fellowship",
    ],
    howToApply: [
      "Become a myUEG Associate, as you must be one at the time you apply.",
      "Find a host principal investigator yourself. UEG does not match applicants with hosts. The host centre must be in Europe or the Mediterranean area, but not in your country of residence.",
      "Download the official 2027 call and criteria from the UEG fellowships page.",
      "Prepare the project outline, CV, motivation letter, host PI’s research environment statement and your department head’s letter of support.",
      "Download the terms and conditions agreement template from myUEG Applications and have your host PI sign it.",
      "Submit the full application through the UEG portal (my.ueg.eu) by 10 December 2026.",
      "The Research Committee reviews all applications. Fellowships start by October 2027 and last 12 months.",
    ],
    about: [
      "The UEG Research Fellowship is run by United European Gastroenterology to help early-career digestive health researchers work with a leading European principal investigator. The fellowship supports a basic or clinical research project, not clinical skills training. Two fellowships of €50,000 each are awarded for 2027.",
      "It suits UEG Associates who finished a PhD in the last five years, or are in or recently completed gastroenterology, hepatology or surgery training, and who do not hold a permanent academic post. You must find your own host centre, in Europe or the Mediterranean area but not in your country of residence.",
      "Applications close on 10 December 2026. The 12-month fellowship must start by October 2027. The grant is paid to the host institution to cover your salary, insurance and taxes, and fellows get free registration to a later UEG Week.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "nfte-world-series-of-innovation-2026-27-impact-and-imagination-leagues": {
    eligibility: [
      "Young people aged 5 to 24",
      "Educators, parents, mentors, community leaders and sponsors can join in supporting roles",
    ],
    howToApply: [
      "Go to innovation.nfte.com and pick a challenge linked to a UN Sustainable Development Goal.",
      "Work with your team through the design thinking steps: empathise, define, ideate, prototype and test.",
      "Enter your team’s solution on the site by 11:59 PM EST on 13 December 2026.",
      "Judging and announcements run from February to April 2027.",
    ],
    about: [
      "The World Series of Innovation is a free online global competition run by NFTE, the Network for Teaching Entrepreneurship, based in New York. Teams design solutions to big issues, and each challenge is tied to a UN Sustainable Development Goal and backed by sponsoring companies.",
      "It is open to young people aged 5 to 24, with roles for educators, parents, mentors and sponsors who support them. Teams use the design thinking process to develop and refine their ideas.",
      "The 2026-27 challenges launched on 9 September 2026. Submissions close on 13 December 2026 at 11:59 PM EST, and judging and announcements run from February to April 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mbzuai-scholarship": {
    eligibility: [
      "STEM bachelor’s degree from a recognised university",
      "Minimum CGPA of 3.0 or 3.5 out of 4.0, depending on the programme",
      "Only one application per admission cycle",
    ],
    documents: [
      "Online application form",
      "CV",
      "Bachelor’s transcript and degree certificate, or an expected graduation letter",
      "Two referee recommendations for MSc",
      "Statement of purpose as a PDF",
    ],
    howToApply: [
      "Choose your MSc programme. Most close at 17:00 GST on 15 December 2026, and the portal opens from September or October 2026 depending on the programme.",
      "Complete the online application form on the MBZUAI portal. Submit only one application per admission cycle.",
      "Upload your CV, degree certificate or expected graduation letter, transcripts and a statement of purpose as a PDF. MBZUAI describes it as an essay of about 800 words on your motivation and goals.",
      "Give proof of English proficiency, such as IELTS Academic 6.5, TOEFL iBT 90 or PTE Academic 60.",
      "Ask two referees to submit recommendations for MSc applications.",
      "Complete the screening step. Programming MSc applicants answer basic algorithmic questions, and unpaid screening fees leave an application incomplete.",
      "Decisions for the MSc in Computer Science are due by 31 March 2027, with offer responses by 15 April 2027.",
    ],
    about: [
      "Mohamed bin Zayed University of Artificial Intelligence (MBZUAI) in Abu Dhabi is a graduate research university focused on AI. It grants a full scholarship to admitted full-time students, covering academic fees and a monthly stipend, as long as they keep good academic standing.",
      "The MSc is for graduates with a STEM bachelor’s degree from a recognised university and a CGPA of 3.0 or 3.5 out of 4.0, depending on the programme. Places are limited and admission is competitive.",
      "Most MSc programmes close at 17:00 GST on 15 December 2026. Some programmes differ: the computational biology programmes close on 22 January 2027, and the fee-paying Master in Applied AI closes on 28 February 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "boise-state-international-undergraduate-merit-scholarships-fall-2027": {
    eligibility: [
      "Apply to an eligible major (Construction Management, Nursing, Pre-Nursing, Radiological Science, Pre-Radiological Science and self-supported or fully online programs are excluded)",
      "First-time Boise State degree-seeking undergraduate (exchange, second-degree, non-degree and Pathway students are excluded)",
      "Unweighted cumulative GPA of 3.100 or higher",
      "Idaho non-resident for tuition purposes",
      "Attended a school accredited in the US or an accredited school outside the US",
    ],
    benefits: [
      "$5,000 to $17,000 a year, by GPA: 3.100-3.299 gets $5,000, 3.300-3.499 gets $10,000, 3.500-3.749 gets $15,000, 3.750-3.999 gets $16,000, 4.000+ gets $17,000",
      "Ridgeline $5,000, Summit $10,000 and Global $5,000-$7,000 for first-year students",
      "First-year awards renew for up to four years; transfer awards for two years",
    ],
    howToApply: [
      "Apply for admission to Boise State as an international undergraduate for Fall 2027.",
      "Pay the application fee.",
      "Send English proficiency test scores, transcripts and a copy of your passport photo page.",
      "Submit anything else International Admissions asks for, and complete your file by 15 December 2026, earlier if you can.",
      "You are considered automatically. Your offer appears in your admission letter.",
      "Questions go to interntl@boisestate.edu.",
    ],
    about: [
      "Boise State automatically considers international undergraduate applicants for merit scholarships worth $5,000 to $17,000 a year. There is no separate scholarship form for these admissions-based awards.",
      "The amount depends on your cumulative GPA, calculated by International Admissions or a NACES-member credential evaluator. You must apply to an eligible major and be a first-time Boise State undergraduate. No fully funded awards are offered.",
      "Fall 2027 applications close on 15 December 2026. Global Scholarships depend on available funds and go in the order files are completed, so apply early. Offers arrive with your admission letter.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ai-and-the-workforce-faculty-research-grants": {
    eligibility: [
      "You are an academic scholar (faculty)",
      "Your research looks at how AI affects employment, productivity, occupational change, economic opportunity or innovation over time",
      "Interdisciplinary proposals are especially welcome",
      "Your costs fall within the eligible expense list",
      "You expect outputs such as peer-reviewed papers, policy white papers or shareable research databases",
    ],
    benefits: [
      "Up to $20,000 per scholar; larger awards may be considered for exceptional projects",
      "Eligible costs: conference travel with a scheduled presentation, archival research travel, research assistants, datasets, LLM subscriptions, journal submission fees, book publication costs and manuscript preparation",
      "Not covered: living expenses, hardware, retroactive expenses, institutional overhead or indirect costs",
    ],
    howToApply: [
      "Check that your planned costs are eligible, using the Funding FAQ on the IHS site if unsure.",
      "Click “Apply Now” on the IHS page to open the online application form.",
      "Describe your research on AI and the workforce and set out your budget within the allowed expenses.",
      "Submit by 15 December 2026.",
      "IHS announces decisions on 15 January 2027.",
    ],
    about: [
      "The Institute for Humane Studies (IHS) funds faculty research on how artificial intelligence changes work. Topics include employment, productivity, occupational change, economic opportunity and innovation over time.",
      "Grants go up to $20,000 per scholar, with larger awards possible for exceptional projects. Money can pay for presentation and archival travel, research assistants, datasets, LLM subscriptions, journal fees and manuscript preparation. It cannot cover living costs, hardware, past expenses or overhead.",
      "The deadline is 15 December 2026 and decisions are announced on 15 January 2027. IHS expects outputs such as peer-reviewed papers, policy white papers or shareable research databases.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "eea-civil-society-fund-greece-organisational-grants-call-3": {
    eligibility: [
      "Civil society organisation legally established in Greece by 15 December 2023",
      "Financial data for the two completed years 2024 and 2025",
      "Average annual turnover of at least €200,000 over those two years",
      "Applies alone: only one project promoter may implement each grant",
      "Project must include capacity building",
    ],
    documents: [
      "Open Call 3 text (English and Greek)",
      "Integrity declaration for the implementing body",
    ],
    benefits: [
      "€100,000 to €200,000 per project",
      "€2,200,000 available in total",
    ],
    howToApply: [
      "Download the Open Call 3 text in English or Greek and read the eligibility and assessment rules.",
      "Check you meet the founding date, financial-year and turnover requirements.",
      "Complete the integrity declaration for your organisation.",
      "Apply on the online funding portal linked from the call page (Greek interface).",
      "Submit by 15 December 2026.",
    ],
    about: [
      "The EEA Civil Society Fund Greece backs organisations that promote democracy, the rule of law and human rights. Call 3 offers organisational grants of €100,000 to €200,000, from a total of €2,200,000.",
      "It is open to Greek civil society organisations set up by 15 December 2023 with two completed financial years (2024 and 2025) and average annual turnover of at least €200,000. One organisation implements each grant alone, and every project must include capacity building.",
      "The call was published on 16 September 2026. Questions closed on 1 December 2026 and applications close on 15 December 2026.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mopga-visiting-fellowship-program": {
    eligibility: [
      "PhD defended between December 2021 and December 2026 (maternity leave can extend this)",
      "Foreign national; French nationals are not eligible",
      "Applying to carry out international mobility to France",
      "Not living and working professionally in France at the time of application",
      "Never held a MOPGA fellowship",
      "Project fits one of the themes: Earth system sciences, climate change and sustainability, energy transition, environmental societal challenges, One Health",
      "One Health projects need a real environmental or animal health component; purely medical or human-health projects do not qualify",
    ],
    documents: [
      "CV with publication list (4 pages maximum)",
      "Doctoral degree certificate or official proof of defence",
      "Host supervisor’s CV (2 pages maximum)",
      "Support letter from the supervisor, co-signed by the lab director or with the director’s letter of commitment",
      "1 to 3 letters of recommendation",
      "Copy of passport or national ID",
    ],
    benefits: [
      "€2,500 a month for 12 months (not renewable)",
      "One-off €500 settling-in allowance",
      "Health insurance, civil liability insurance and repatriation assistance",
      "International travel is not covered, and host labs receive no programme funding",
      "Cannot be combined with a French employment or postdoctoral contract or other individual French government funding",
    ],
    howToApply: [
      "Read the official call at campusfrance.org/en/mopga-2027 and check your project against the research themes.",
      "Find a host laboratory and supervisor in France before applying. Get their CV and support letter, co-signed by the lab director or with the director’s letter of commitment.",
      "Register or log in on the Campus France SMApply portal and click “Apply”. Emailed applications are not accepted.",
      "Write your project in English or French within each section’s character limit: title, six keywords, summary, background, objectives, methodology and timeline, relevance to MOPGA, and international collaboration or impact.",
      "Upload your CV with publication list, doctoral certificate, host supervisor’s CV, support letter and passport or ID copy, and arrange 1 to 3 recommendation letters.",
      "Submit by 15 December 2026, 23:59 CET.",
      "Experts appointed by the Ministry of Higher Education, Research and Space assess applications and a scientific committee makes the final selection. Results come in May to June 2027.",
    ],
    about: [
      "MOPGA is run by Campus France for the French government. It brings early-career researchers from abroad to French labs for 12 months to work on environmental and sustainability challenges.",
      "It is for foreign nationals who defended their PhD between December 2021 and December 2026. Eligible themes are Earth system sciences, climate change, energy transition, environmental societal challenges and One Health. Fellows receive €2,500 a month plus a €500 settling-in allowance and health cover.",
      "Applications opened on 15 September 2026 and close on 15 December 2026 at 23:59 CET. Results come in May to June 2027, and fellows arrive between September and December 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "rsf-berlin-fellowship-2027-reporters-without-borders": {
    eligibility: [
      "Journalists from countries with restricted press freedom and freedom of information",
      "Able to commit about 20 to 25 hours a week; not compatible with a full-time editorial schedule",
      "Willing to run at least one digital security workshop in your country of residence afterwards",
    ],
    benefits: [
      "Hands-on digital security training with individual risk assessments and mentoring",
      "Safety and resilience workshops and psychosocial support",
      "Peer exchange with journalists from other regions",
      "Networking with German media and civil society",
    ],
    howToApply: [
      "Open the 2027 call for applications on the RSF Germany website and read the eligibility and requirements.",
      "Apply online between 15 November and 15 December 2026.",
      "Plan to be in Berlin from May to October 2027 for about 20 to 25 hours a week of activities.",
      "Send questions to service@reporter-ohne-grenzen.de.",
    ],
    about: [
      "Reporters Without Borders (RSF) Germany runs a fellowship in Berlin for journalists from countries where press freedom is restricted. It aims to improve their safety through training, international visibility and networking.",
      "Fellows get digital security training with individual risk assessments, safety and resilience workshops, psychosocial support and peer exchange with colleagues from other regions. They also meet German media and civil society.",
      "The 2027 programme runs from May to October 2027 in Berlin. Applications are open from 15 November to 15 December 2026. Fellows must then run at least one digital security workshop in their home country.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "qnx-global-hackathon-2026": {
    eligibility: [
      "Project must run on or target QNX 8.0",
      "Public repository with an open-source license showing it builds for or runs on QNX 8.0",
    ],
    documents: [
      "Public open-source repository",
      "Demo video under three minutes, public on YouTube",
      "Build and run instructions",
    ],
    benefits: [
      "$50,000 prize pool",
      "$10,000 Grand Prize",
      "$4,000 for category winners",
      "$3,500 each for Best Codelab/Tutorial and Best use of QNX-specific Technologies",
      "Runner-up and honorable mention prizes, plus a Community Choice award",
    ],
    howToApply: [
      "Register for the hackathon on its Devpost page.",
      "Build a project that runs on or targets QNX 8.0.",
      "Publish your code in a public repository with an open-source license, and add build and run instructions.",
      "Record a demo video under three minutes and upload it publicly to YouTube.",
      "Choose one category on the submission form and submit on Devpost before 2:00pm EST on 15 December 2026.",
    ],
    about: [
      "The QNX Global Hackathon is run on Devpost and challenges developers to build projects on the QNX 8.0 real-time operating system. Entries pick one category, such as Robotics and Medical or Automotive and Mobility.",
      "The prize pool is $50,000, including a $10,000 Grand Prize, $4,000 category prizes and $3,500 bonus prizes for the best codelab and best use of QNX technology. Check the rules page for the final prize table.",
      "The submission deadline is 15 December 2026 at 2:00pm EST. Your code must be public and open source, and you must show it works on QNX 8.0.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "aries-nerc-phd-studentships-environmental-science-for-october-2027-entry": {
    eligibility: [
      "Must meet UKRI eligibility criteria for a fully funded studentship",
      "A limited number of places are open to international applicants",
      "Full-time or part-time study; international applicants should check visa conditions first",
    ],
    benefits: [
      "Fees, maintenance stipend and research training support grant",
      "Stipend of £21,805 a year at the 2026/27 rate (2027/28 rate to be confirmed)",
      "Extra £2,500 for external training, travel and conferences",
      "International applicants: home and international fee difference waived; visa and health surcharge costs not covered",
    ],
    howToApply: [
      "Choose up to three ARIES projects from the project list.",
      "Contact the project’s primary supervisor, or the contacts named on the page, with project questions.",
      "Use the online link in each project advert and follow its instructions.",
      "Submit a separate application for each project.",
      "Submit by 16 December 2026, 23:59 GMT.",
      "General questions go to aries.dtp@uea.ac.uk.",
    ],
    about: [
      "ARIES is a NERC-funded doctoral training partnership for environmental science. Its partners are the University of East Anglia, Royal Holloway, Essex, Kent and Plymouth. This call lists Plymouth projects in biological and marine sciences, and in geography, earth and environmental sciences.",
      "Funded studentships cover fees, a stipend of £21,805 a year at the 2026/27 rate and a research training grant. Each researcher gets an extra £2,500 for training, travel and conferences. A limited number of places are open to international applicants.",
      "Applications for October 2027 entry close on 16 December 2026 at 23:59 GMT. You can apply to up to three projects, with a separate application for each.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "waaw-foundation-need-based-scholarship-2026-2027-african-women-in-stem": {
    howToApply: [
      "Check you meet every eligibility rule on the scholarship page.",
      "Complete the online application through the Apply Now form before 18 December 2026.",
      "If shortlisted, send two reference letters: one from a professor at your institution and one from a supervisor, advisor or mentor.",
      "Upload a scanned copy of your school ID card.",
      "At the second review stage, supply a signed and sealed copy of your current university transcript.",
      "Attend an individual interview if you are shortlisted.",
      "If selected, join the virtual onboarding and orientation.",
    ],
    about: [
      "The WAAW Foundation is a Nigeria-based organisation that supports African women in STEM education, leadership and entrepreneurship. Its need-based scholarship is for female undergraduates of African origin who live and study in Africa.",
      "You must show financial need, an excellent academic record, and proven leadership, volunteering and community service. Scholars also join a WAAW STEM Chapter and take part in outreach programmes and monthly Fellows Meet-Ups.",
      "Applications close on 18 December 2026. Questions go to scholarship@waawfoundation.org.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "global-citizen-prize-cisco-youth-leadership-award-2027": {
    howToApply: [
      "Create a new account on Optible AI, even if you applied before.",
      "Complete About You with your personal and organisation details and a scanned passport.",
      "Add your Pitch: a 1 to 2 minute video, shared as an unrestricted YouTube link. Applications without a video are not accepted.",
      "Answer the five short questions and write up to 250 words on each judging criterion: Impact, Vision, Catalyst, Global Citizenship and Technology Innovation.",
      "Upload proof of your organisation’s registration, such as a registration, incorporation or tax exemption certificate.",
      "Submit by 18 December 2026, 5:00 p.m. ET. Submissions are final, but drafts save automatically.",
      "If you are a finalist, send three signed letters of endorsement on letterhead, less than six months old, from a colleague, a funder or partner, and someone you have impacted.",
    ],
    about: [
      "The Cisco Youth Leadership Award is set up by Cisco and Global Citizen. A panel of Global Citizen, Cisco and independent experts judges it. It rewards young people whose work has already made a real impact.",
      "You must be 18 to 35 by 31 December 2026 and work through a registered legal entity, such as a nonprofit, for-profit, B-corp or social enterprise. You do not need to be the founder. Your impact must be shown over the last 3 to 5 years, and early-stage ideas are not eligible.",
      "Applications opened on 11 November 2026 and close on 18 December 2026 at 5:00 p.m. ET. Up to 10 finalists are told around 8 February 2027.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "guizhou-normal-university-chinese-government-scholarship-2027-28-type-b": {
    documents: [
      "Passport information page",
      "Highest academic diploma",
      "Language proficiency certificate (HSK 4 with at least 230 points for Chinese-taught programmes)",
      "Recommendation letters",
      "Physical examination form",
      "Certificate of no criminal record",
      "Optional: personal works, academic papers or research achievements in your field",
    ],
    howToApply: [
      "Register and apply in the Chinese Government Scholarship system on the Campus China website before 20 December 2026.",
      "Select agency number 10663 and scholarship category Type B.",
      "Upload your documents: passport page, diploma, language certificate, recommendation letters, physical examination form and no-criminal-record certificate.",
      "GZNU reviews your eligibility and may hold a written exam or interview.",
      "GZNU recommends candidates to the China Scholarship Council, which makes the final decision.",
      "Check your result in the online system, usually within 2 to 3 months.",
      "If admitted, register on time and bring original documents. Failing to register within two weeks of the deadline without approval forfeits the award.",
    ],
    about: [
      "Guizhou Normal University offers Chinese Government Scholarship Type B places for 2027/28, administered with the China Scholarship Council. They cover master’s study for 3 years and doctoral study for 4 years.",
      "The scholarship is for non-Chinese citizens in good health with an excellent academic record. Masters applicants are generally under 35 and doctoral applicants under 40. You must not hold another scholarship from Chinese government bodies or the admitting institution.",
      "Online applications close on 20 December 2026 (Beijing time). Results usually come within 2 to 3 months.",
    ],
  },

  // Checked 2026-12-04 against each call’s official page.
  "jilin-university-bridging-medicine-programme-2027-pre-mbbs-self-funded": {
    eligibility: [
      "Aged 18 to 30",
      "High school graduate",
      "Good health. Conditions such as infectious or chronic diseases must be fully cured before applying",
      "Willing to follow Chinese law and Jilin University rules",
      "Strong interest in medicine and studying in China",
    ],
    documents: [
      "Copy of passport personal information page",
      "High school graduation certificate",
      "Academic transcript",
      "Language proficiency certificate",
      "Foreigner Physical Examination Form",
      "See the university’s “List of Application Materials for International Undergraduate Students” for full details",
    ],
    benefits: [
      "Pre-Medical Course-Completion Certificate on earning 17.5 credits and meeting other requirements",
      "Graduates may apply to enter the Clinical Medicine undergraduate programme at Jilin University",
      "Costs: tuition RMB 12,000; dormitory RMB 750 to 1,500 per month (self-funded)",
    ],
    howToApply: [
      "Register and submit your application with complete materials at apply.jlu.edu.cn by 31 December 2026.",
      "Upload your passport page, graduation certificate, transcript, language certificate and physical examination form.",
      "The College of International Education does a preliminary review of academic background, language, identity and health.",
      "The academic training unit re-reviews you and holds an online interview.",
      "The College notifies you of the admission decision. No date is given.",
      "Teaching runs from early March to June 2027. Questions go to study@jlu.edu.cn.",
    ],
    about: [
      "The Bridging Medicine Programme is run by the College of International Education at Jilin University. It is a short pre-medical course that prepares international students for the university’s English-taught clinical medicine degree.",
      "It is for high school graduates aged 18 to 30 who are self-funding. The course is 17.5 credits covering Chinese, maths, physics, chemistry, biology, English and an introduction to medicine.",
      "Applications close 31 December 2026. Enrolment is in early March 2027 and teaching runs to June. Tuition is RMB 12,000.",
    ],
  },


  // Checked 2026-12-05 against each call’s official page.
  "commonwealth-blue-charter-incubator-round-ii": {
    benefits: [
      "Grants of £20,000 to £50,000 per project",
      "Projects last 6 to 18 months",
      "10 to 15 projects will be selected",
    ],
    howToApply: [
      "Make sure the lead applicant is a national or sub-national government body, such as a ministry, department or agency. Each country can send up to two applications in this round.",
      "Download the Application Guidelines and Assessment Criteria, the FAQ and the Apia Commonwealth Ocean Declaration, and plan your project around one or more of the five priority themes.",
      "Draft your answers offline using the Word version of the Grant Application Form.",
      "Submit through the SurveyMonkey online grant application form. Only applications sent through that link are considered.",
      "Send it before 23:59 GMT on Monday 21 December 2026 (the extended deadline). Projects are expected to be selected by the second quarter of 2027.",
    ],
    about: [
      "The Commonwealth Blue Charter Incubator is a small-grants fund run by the Commonwealth Secretariat. It was launched at the 2022 Commonwealth Heads of Government Meeting to help member countries turn ocean commitments into action. Round II is supported by the Commonwealth Fund for Technical Cooperation, the Prince Albert II of Monaco Foundation and CAF – Development Bank of Latin America and the Caribbean.",
      "It is for government entities in any of the 56 Commonwealth member countries. NGOs, research institutions, community groups and the private sector are encouraged to join as partners. Projects should support the Apia Commonwealth Ocean Declaration: less marine pollution, restored marine ecosystems, a sustainable blue economy, sustainable fisheries, or action on the ocean–climate link.",
      "Grants run from £20,000 to £50,000 for 6 to 18 months. There are dedicated funding windows for South Asia, Pacific small island developing states and the Caribbean, but other regions can still apply. The deadline was extended to 21 December 2026, and 10 to 15 projects will be chosen by the second quarter of 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "emle-erasmus-mundus-european-master-in-law-and-economics-2027-28": {
    eligibility: [
      "You need at least 240 ECTS credits or an equivalent higher-education qualification",
      "Law or economics is preferred, but other degrees are accepted if your motivation letter shows real interest in the economic analysis of law",
      "Final-year students can apply if they expect to graduate before July of the start year",
      "You apply as “European” (a passport from an EU member state or an associated third country) or “non-European”; dual citizens must choose one and cannot change it later",
      "English test scores are needed only from admitted students, not at application",
    ],
    documents: [
      "Degree certificates and transcripts for each degree",
      "One-page letter of motivation titled “Letter of Motivation”",
      "At least one recommendation letter (two preferred), submitted by your recommender through the EMLE form",
      "Proof of residence issued in the 12 months before the deadline, showing your name, address and signing date (a passport is not valid)",
    ],
    benefits: [
      "Erasmus+ (EMJM) scholarship of up to €1,400 a month towards travel, visa, insurance and living costs, with about 15 full scholarships a year",
      "EMLE Outreach Scholarship: full tuition waiver for up to two applicants from institutions that will bring law and economics into their teaching (needs a project plan and an institutional endorsement letter)",
    ],
    howToApply: [
      "Apply online at apply.emle.org. The application period opened on 1 September 2026.",
      "Choose your category, European or non-European, carefully, because you cannot change it after submitting.",
      "Upload your degree certificates, transcripts, the one-page Letter of Motivation and your proof of residence.",
      "Enter your recommenders’ professional email addresses so that they can submit their letters through the EMLE form. Letters you send yourself are not accepted.",
      "Submit by 23:59 CET on 31 December 2026 if you are non-European, or 15 January 2027 if you are European. The site shows CET in one place and CEST in another, so submit early.",
      "Watch your email in March for your result (admitted, waiting list or rejected). Originals and certified copies are requested only after admission.",
    ],
    about: [
      "EMLE is the Erasmus Mundus European Master in Law and Economics, a two-year joint master’s programme run by a consortium of European universities. It trains students to analyse legal rules with the tools of economics.",
      "It suits graduates in law or economics, and also other fields if you can show a clear interest in the economic analysis of law. Tuition is €7,500 a year for European students and €12,000 a year for others, and Erasmus+ scholarships of up to €1,400 a month are available.",
      "Non-European applicants must apply by 31 December 2026 and European applicants by 15 January 2027. Results arrive in March, with waiting-list offers possible in April.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ait-scholarships-for-master-s-programmes-january-2027-intake-civil-and-environmental-engineering-food-agriculture-and-natural-resources": {
    howToApply: [
      "Apply for admission to your master’s programme through the AIT online application. There is no separate scholarship form.",
      "Mention your interest in a scholarship in your statement of purpose.",
      "Submit before the scholarship deadline of 10 December 2026 for the January 2027 intake.",
      "Once your application is in, AIT automatically considers you for every scholarship you qualify for whose deadline has not passed.",
      "Prove your English: AIT asks for an official English score of 6.0 or above for master’s study (AIT’s EET or IELTS Academic, with writing 6.0).",
    ],
    about: [
      "The Asian Institute of Technology (AIT) in Thailand offers scholarships to master’s students in its Faculty of Civil and Environmental Engineering and its Faculty of Food, Agriculture and Natural Resources. The scholarship page notes that a large number of no-bond AIT scholarships are available in these two faculties.",
      "The page lists all nationalities as eligible. You need a four-year bachelor’s degree, and AIT’s master’s pages ask for a strong CGPA and an official English score. Royal Thai Government scholarships for the same fields are open to candidates from Asian countries.",
      "Applications for the January 2027 intake close on 10 December 2026. You do not fill in a second form: one admission application puts you in line for all the scholarships you qualify for.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "imprs-gravity-at-the-extreme-phd-positions-2027-max-planck-institute-for-gravitational-physics-potsdam": {
    benefits: [
      "Fully funded positions with no tuition fees",
      "Positions last 3 to 4 years",
      "Support for conferences and professional development",
    ],
    howToApply: [
      "Make sure you will hold a master’s degree or equivalent by the start of the PhD.",
      "Fill in the online application form, rank your preferred departments or groups, and name three referees.",
      "Upload your cover letter, CV, university transcripts, a statement of research interests of up to 3 pages, and your list of publications and master’s thesis if you have them.",
      "If you used AI tools for more than spelling and grammar checking, declare the tool and its purpose in the application.",
      "Submit by 23:59:59 (UTC+1) on 4 January 2027. Your referees receive upload instructions after you submit, and their letters are due by 11 January 2027.",
    ],
    about: [
      "The International Max Planck Research School “Gravity at the Extreme” is run by the Max Planck Institute for Gravitational Physics (Albert Einstein Institute) in Potsdam. You do your research at the AEI, and the doctorate is awarded by the University of Potsdam or Humboldt University Berlin.",
      "The positions are for applicants who hold or will soon hold a master’s degree or equivalent. They are fully funded with no tuition fees, last three to four years, and include support for conferences and professional development.",
      "You rank your preferred departments or groups in the application and name three referees. The application deadline is 4 January 2027, and reference letters are due by 11 January 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "imprs-on-interdisciplinary-plant-biology-7-fully-funded-phd-positions-2027-mpi-for-plant-breeding-research-cologne": {
    benefits: [
      "Fully funded for three years, with the possibility of extension",
      "Salary under the Max Planck Society doctoral contract (TVöD 13, 65%)",
    ],
    howToApply: [
      "Make sure you hold, or expect to hold, a master’s degree in a related subject, with a record of academic and research excellence and fluent English.",
      "Apply online at gradschool.mpipz.mpg.de by 5 January 2027.",
      "Wait for the interviews: shortlisted applicants are invited to interviews on 15 to 19 March 2027.",
      "Selected applicants start between the summer and 1 October 2027.",
      "Questions go to the IMPRS coordinator, Dr. Monika Schlosser, at gradschool@mpipz.mpg.de.",
    ],
    about: [
      "The International Max Planck Research School on Interdisciplinary Plant Biology is run by the Max Planck Institute for Plant Breeding Research in Cologne, Germany. It offers seven fully funded PhD positions for the 2027 round.",
      "It is open to highly qualified, motivated students of any nationality who hold or expect to hold a master’s degree in a related subject. You need a record of academic and research excellence and fluent written and spoken English.",
      "Positions are funded for three years with a possible extension, on a Max Planck doctoral contract. Applications close on 5 January 2027, interviews take place on 15 to 19 March 2027, and successful applicants start between summer and 1 October 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "gates-cambridge-scholarship-2027-international-round": {
    howToApply: [
      "Find your course in the University of Cambridge Course Directory and note its Course Funding Deadline, which is usually 8 December 2026 or 6 January 2027.",
      "Apply for your course through the University’s postgraduate application, completing the funding sections and your references. If your course’s Application Deadline is earlier than its Funding Deadline, everything must be complete by the Application Deadline (the PhD in Law and MLitt often have earlier deadlines).",
      "Submit all application documents by 11:59pm UK time on the stated date. References are part of the application, so ask your referees early.",
      "Departments rank applicants between December and February. You are told the outcome by 11:59pm UK time on Monday 8 March 2027.",
      "Panels review the shortlisted candidates on 22 and 23 March 2027. Scholarships are offered by early April, and you accept within 72 hours of the offer.",
      "If you are unsure which round applies to you, email info@gatescambridge.org.",
    ],
    about: [
      "The Gates Cambridge Scholarship is a full-cost postgraduate scholarship at the University of Cambridge, funded by the Bill & Melinda Gates Foundation. It is for outstanding applicants from outside the UK who want to study full-time for a postgraduate degree at Cambridge and improve the lives of others.",
      "This page covers the international round, which is for applicants who do not qualify for the earlier US-resident round and is aligned with Cambridge’s postgraduate funding competition. There is no separate scholarship form: you apply for your course and complete the funding sections.",
      "Applications opened on 11 September 2026. The deadline is usually 8 December 2026 or 6 January 2027, depending on your course. You hear the outcome by 8 March 2027, and scholarships are offered by early April.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "saste-grant-5th-call-for-sub-saharan-african-postdocs-research-stay-in-austria": {
    documents: [
      "Application prepared as set out in the call guidelines (SASTE_5th_Call_2026.pdf)",
      "Confirmation from your home institution, including your contract details and that your contract continues for at least 2 more years after the stay",
      "Confirmation from the Austrian host institution and supervisor that they accept you and will provide the resources for your research",
    ],
    howToApply: [
      "Download the call guidelines (SASTE_5th_Call_2026.pdf) from the Africa-UniNet page and check you meet every condition, including your age, your post-doctoral experience of 3 to 7 years and your field.",
      "Find an Austrian host institution and supervisor who will accept you and commit resources to your project.",
      "Ask your home institution to confirm your contract, which must run at least 2 more years after your stay.",
      "Prepare a project with high relevance for sustainable development in Sub-Saharan Africa and a good chance of leading to new products, processes, services or better living conditions. Using digitalisation or AI is welcomed.",
      "Send your application by 31 December 2026. Questions go to Africa-UniNet’s president, Univ. Prof. Hubert Hasenauer, at hubert.hasenauer@boku.ac.at.",
    ],
    about: [
      "The SASTE grant (Supporting African Science and Tertiary Education) is run by Africa-UniNet, the network of Austrian and African universities. It pays for post-doctoral scientists from Sub-Saharan Africa to carry out a research stay at an Austrian university or research institution. The 5th call is open until 31 December 2026.",
      "It is for post-doctoral scientists under 42 (under 45 for women with child care) working in water management, renewable energies, nutritional science, or human and veterinary medicine. Technical sciences and IT qualify if they are strongly tied to these fields. You need 3 to 7 years of post-doctoral experience at a Sub-Saharan university or research organisation, and excellent English or German.",
      "The grant comes from a private donor through a contract with the Austrian host institution, and the number of grants depends on the quality of applications and the budget. There is no legal claim to a grant, even if every requirement is met. Applicants from a certain group of Sub-Saharan countries are preferred in the ranking.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "roman-herzog-research-prize-social-market-economy-2027": {
    howToApply: [
      "Check that your doctoral dissertation or habilitation thesis, in German or English, is no more than three years old, and that you are no older than 40 (parental leave is taken into account).",
      "Prepare an electronic copy of the thesis (for a cumulative work, all the relevant publications), an expert opinion (Gutachten) on it, a list of publications, a CV and a short summary in plain language of your approach, core theses, findings and relevance for the social market economy.",
      "University chair holders without a completed habilitation must add proof of an equivalent qualification.",
      "Upload everything through the application portal on the prize page.",
      "The complete documents must also reach the Roman Herzog Institut e.V., Max-Joseph-Straße 5, 80333 München, in person or by post, by 31 December 2026.",
    ],
    about: [
      "The Roman Herzog Research Prize on the Social Market Economy is awarded by the Roman Herzog Institut in Munich. It honours current research that helps shape the economic and social order, and every year it recognises three works.",
      "It is open to doctoral dissertations and habilitation theses in German or English from any discipline. The work must be no more than three years old, and you must be no older than 40 when you apply, with parental leave taken into account. Cumulative works are accepted.",
      "You apply by uploading your thesis, an expert opinion, a publication list, a CV and a plain-language summary through the prize portal. The closing date is 31 December 2026, and the date and place of the ceremony have not been announced.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ieee-ies-generative-ai-challenge-2027": {
    benefits: [
      "Top 3 teams: USD 2,000 per team, with possible extra support based on paper quality",
      "Next 3 runner-up teams: USD 1,000 per team, with possible extra support",
      "At least 6 travel grants, which organisers may increase or add to based on manuscript quality and country of origin",
      "Papers of the winning teams are sponsored through the hackathon",
    ],
    howToApply: [
      "Form a team and register on the challenge website, submitting a brief proposal. Registration opened in October 2026, and no finished project is needed, only an early idea.",
      "Wait for the shortlist: shortlisted teams are announced in early January 2027.",
      "Work through the three milestones from January to May 2027 with mentors from industry and research, following the Submission Requirements page.",
      "Read the Rules & Guidelines before you begin, as breaking them can lead to disqualification.",
      "Teams that reach a complete manuscript can go on to publish at IRAI 2027 in Colombo, Sri Lanka, on 17 to 20 November 2027.",
    ],
    about: [
      "The IEEE IES Generative AI Challenge is an international, multi-stage hackathon run by the IEEE Industrial Electronics Society. It turns early AI ideas into peer-reviewed research papers on generative AI in industry, from algorithms and applications to ethics, regulation and adoption.",
      "This is the fourth annual edition. Last year drew more than 500 team registrations and produced 92 accepted papers. It is open to anyone: you do not need IEEE membership or academic writing experience, and you can enter with an early idea.",
      "The top three teams win USD 2,000 each and the next three win USD 1,000 each, with at least six travel grants. Shortlisted teams are announced in early January 2027, and the 2027 edition is tied to the IEEE International Conference on Responsible Artificial Intelligence (IRAI 2027) in Colombo, Sri Lanka.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "cybersure-erasmus-mundus-joint-master-in-cybersecurity-and-assurance-2027-29": {
    benefits: [
      "The programme advertises 50 or more scholarships under the Erasmus Mundus scheme, funded by the European Commission",
      "The HAIC cybersecurity initiative at Aalto and the University of Helsinki also selects top admitted applicants for its own scholarships, which depend on yearly donations",
    ],
    howToApply: [
      "Check you hold a relevant bachelor’s degree. The programme is two years full time and 120 ECTS, shared between the consortium universities.",
      "Apply through the application page on the programme website, cybersure-master.eu. Applications open on 16 November 2026.",
      "Submit before the deadline of 4 January 2027, 23:59 (GMT+1). Aalto University’s pages say 5 January 2027, so apply early.",
      "For the full list of documents, the joint participation fee and the scholarship deadlines, check the application page or write to contact@cybersure-master.eu.",
      "Selection results are expected in mid-March 2027.",
    ],
    about: [
      "CYBERSURE is an Erasmus Mundus Joint Master’s in Cybersecurity and Assurance, coordinated with Aalto University in Finland and taught across a consortium of European universities. It is a two-year, full-time programme of 120 ECTS.",
      "It is for graduates with a relevant bachelor’s degree. The programme advertises more than 50 scholarships, funded by the European Commission for students from outside Europe taking part in Erasmus Mundus programmes, and a joint participation fee applies.",
      "The application period runs from 16 November 2026 to early January 2027, closing at 23:59 (GMT+1) on 4 January 2027 on the programme site. Selection results are expected in mid-March 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "chinese-government-scholarship-university-program-csc-type-b-at-fudan-university-2027": {
    eligibility: [
      "Not a Chinese citizen, and in good health",
      "Applying for a Master’s (under 35) or PhD (under 40) at Fudan",
      "Hold a Bachelor’s degree for Master’s entry or a Master’s degree for PhD entry",
      "Not holding any other Chinese government scholarship",
      "Type B: you can choose only one university in the CSC system, and it must be Fudan",
      "PhD applicants must contact a prospective supervisor before applying",
    ],
    documents: [
      "Valid passport information page (valid until 1 March 2028 or later)",
      "Highest degree certificate (Bachelor’s for Master’s, Master’s for PhD), or an expected graduation certificate; notarised translation if not in Chinese or English",
      "Full transcripts of your highest level of education",
      "Two recommendation letters from a professor or associate professor, signed by hand",
      "Proof of English proficiency: TOEFL iBT 90+, IELTS 6.5+, Duolingo 110+ or PTE Academic 61+ (exempt if English is your first language or your degree was taught fully in English)",
      "Proof of non-criminal record",
      "Statement of financial capacity or financial support, with the guarantor’s passport or ID and bank deposit certificate of at least RMB 100,000",
      "Foreigner Physical Examination Form, original, in Chinese or English and valid for six months (a valid residence permit or permanent resident ID card is accepted if you live in China)",
      "Personal statement and ID photo in the online system",
      "Optional extras such as award certificates or an abstract of published work",
      "CSC application form from campuschina.org (Type B, agency number 10246), printed, signed and uploaded to Fudan’s system",
    ],
    benefits: [
      "Tuition fee exemption",
      "Free on-campus accommodation or an accommodation subsidy",
      "Comprehensive medical insurance",
      "Living stipend of RMB 3,000 a month for Master’s students and RMB 3,500 a month for doctoral students",
    ],
    howToApply: [
      "Pick your Master’s or PhD programme in Fudan’s 2027 English-taught or Chinese-taught list and check its contact office for extra requirements.",
      "Complete the CSC application at campuschina.org. Choose Program Category Type B and Agency No. 10246 for Fudan, then print and sign the form.",
      "Register at istudent.fudan.edu.cn/apply and fill in your programme application. Choose “Self-support” as the fund source, tick “Chinese Government Scholarship” and upload the signed CSC form.",
      "Upload your passport, degree certificate, transcripts, two recommendation letters, English proof, non-criminal record, financial statement, physical examination form and personal statement. Recommenders can be sent an online link.",
      "Pay the RMB 800 application fee online and click Submit. The window runs from 5 November to 10 December 2026, Beijing time.",
      "Your programme department may invite you to an assessment. Admission results appear in the system from early March 2027 and scholarship results arrive by email. Registration is in late August or early September 2027.",
    ],
    about: [
      "Fudan University in Shanghai offers the Chinese Government Scholarship (University Program) to international postgraduates. Under Type B you apply to one university only, so you must pick Fudan in the CSC system.",
      "It is for non-Chinese Master’s students under 35 and doctoral students under 40. The award covers tuition, accommodation or an accommodation subsidy, medical insurance and a monthly stipend of RMB 3,000 for Master’s or RMB 3,500 for PhD students.",
      "You make two applications: the CSC form at campuschina.org and the programme application at Fudan. The first-round window is 5 November to 10 December 2026, and results come in March 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "shanghai-government-scholarship-at-fudan-university-2027": {
    eligibility: [
      "Not a Chinese citizen, and in good health",
      "Master’s applicants hold a Bachelor’s degree and are under 35",
      "PhD applicants hold a Master’s degree and are under 40",
      "Not holding any other Chinese government scholarship",
      "Applying to a Fudan postgraduate programme in the first round, 5 November to 10 December 2026",
      "PhD applicants must contact a prospective supervisor before applying",
    ],
    documents: [
      "Valid passport information page (valid until 1 March 2028 or later)",
      "Highest degree certificate (Bachelor’s for Master’s, Master’s for PhD), or an expected graduation certificate; notarised translation if not in Chinese or English",
      "Full transcripts of your highest level of education",
      "Two recommendation letters from a professor or associate professor, signed by hand",
      "Proof of English proficiency: TOEFL iBT 90+, IELTS 6.5+, Duolingo 110+ or PTE Academic 61+ (exempt if English is your first language or your degree was taught fully in English)",
      "Proof of non-criminal record",
      "Statement of financial capacity or financial support, with the guarantor’s passport or ID and bank deposit certificate of at least RMB 100,000",
      "Foreigner Physical Examination Form, original, in Chinese or English and valid for six months (a valid residence permit or permanent resident ID card is accepted if you live in China)",
      "Personal statement and ID photo in the online system",
      "Optional extras such as award certificates or an abstract of published work",
      "Shanghai Government Scholarship application form for international students, printed, signed and uploaded to Fudan’s system",
    ],
    benefits: [
      "Tuition fee exemption",
      "Free on-campus accommodation or an accommodation subsidy",
      "Comprehensive medical insurance",
      "Living stipend of RMB 3,000 a month for Master’s students and RMB 3,500 a month for doctoral students",
    ],
    howToApply: [
      "Pick your Master’s or PhD programme in Fudan’s 2027 list and check its contact office for extra requirements.",
      "Fill in the Shanghai Government Scholarship application form for international students, then print and sign it.",
      "Register at istudent.fudan.edu.cn/apply and fill in your programme application. Choose “Self-support” as the fund source, select “Shanghai Government Scholarship” in the Scholarship section and upload the signed form.",
      "Upload your passport, degree certificate, transcripts, two recommendation letters, English proof, non-criminal record, financial statement, physical examination form and personal statement.",
      "Pay the RMB 800 application fee online and click Submit before 10 December 2026, Beijing time.",
      "Your programme department may invite you to an assessment. Admission results appear in the system from early March 2027, and Fudan emails scholarship results to admitted students.",
    ],
    about: [
      "The Shanghai Government Scholarship for international students is offered through Fudan University’s postgraduate admissions. Fudan, founded in 1905, runs English-taught and Chinese-taught Master’s and doctoral programmes.",
      "It is for non-Chinese Master’s students under 35 and doctoral students under 40. Fudan lists the same coverage as for the Chinese Government Scholarship: tuition, accommodation or a subsidy, medical insurance and a stipend of RMB 3,000 or 3,500 a month.",
      "You apply in round one, from 5 November to 10 December 2026, in a single Fudan application with a signed scholarship form. Results come from early March 2027, and registration is in late August or early September.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "merck-foundation-online-scholarships-for-doctors-in-underserved-specialties-2026-call": {
    eligibility: [
      "You are a doctor from an African or other developing country, based on the UN Human Development Index",
      "You hold a medical degree (usually MBBS or MBChB); some specialties ask for more",
      "You apply for one specialty only",
      "You can show English language level, as the courses are taught in English",
      "You need a stable internet connection",
      "Doctors working in the public sector are preferred",
    ],
    documents: [
      "Online application form",
      "CV",
      "Graduation certificate",
      "Personal statement or letter of interest",
      "Recommendation letter (for African applicants, from the First Lady’s Office or the Ministry of Health)",
      "Proof of income, such as a recent payslip, salary certificate or three-month bank statement",
      "Certified translations of any documents not in English",
    ],
    howToApply: [
      "Choose one specialty only. You cannot apply for more than one course.",
      "Open the online application form on the Merck Foundation website.",
      "Fill in the form and upload your CV, graduation certificate, personal statement or letter of interest and proof of income, such as a recent payslip, salary statement or three months of bank statements.",
      "Get a recommendation letter. African applicants need one from the First Lady’s Office or the Minister of Health, and Asian applicants from the Minister of Health or a medical society. Individual requests without it are not accepted.",
      "Add proof of English proficiency if English is not your first language, as the courses are taught only in English.",
      "Submit by 15 December 2026.",
    ],
    about: [
      "Merck Foundation is the philanthropic arm of Merck KGaA. Its Capacity Advancement Program offers online postgraduate training to doctors in specialties that are scarce in Africa and other developing countries.",
      "It is for doctors from African and developing countries, based on the UN Human Development Index list, and from underserved communities. The committee may weigh each country’s Human Development Index, population, number of eligible applications and scholarships already awarded in each specialty.",
      "Courses are online and taught only in English. French- and Portuguese-speaking African applicants and applicants from Latin America may be considered with an English proficiency certificate. The deadline is 15 December 2026.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "waho-doctoral-and-master-s-scholarships-in-public-health-2026-2027-36-awards": {
    eligibility: [
      "You must be a national of one of the 12 ECOWAS Member States: Benin, Cabo Verde, Côte d’Ivoire, Gambia, Ghana, Guinea, Guinea-Bissau, Liberia, Nigeria, Senegal, Sierra Leone or Togo.",
      "You must be under 40 on 31 December 2026.",
      "For the Master’s (MSc/MPH), you need a bachelor’s degree in health, public health, community health or social sciences, or a Doctor of Medicine degree. You must also live in an ECOWAS country.",
      "For the PhD, you need a Master II or DEA in public health or social sciences, or a Doctor of Medicine degree.",
      "Your thesis or dissertation must cover a public health theme listed in the call, such as community health, health financing, epidemiology, nutrition or One Health.",
      "You must be able to travel to and live in the country where you will study, and meet the admission rules of your chosen university.",
      "Master’s students in French-speaking countries study at the Institut de Santé et Développement in Senegal. English-speaking students study at the University of Ghana.",
    ],
    documents: [
      "Online application form",
      "Cover letter to the Director General of WAHO, naming the Master’s or PhD track",
      "Proof of nationality: passport, national ID card or nationality certificate",
      "Copies of the degrees required",
      "Work or internship certificates for the experience you declare",
      "Certificates for any extra training you declare",
      "Master’s only: one recommendation letter",
      "Master’s only: a dissertation concept note of up to 3 pages, plus a one-page motivation letter",
      "PhD only: proof of admission or of your 2026–2027 application to a university in an ECOWAS country, or a signed commitment letter from your thesis supervisor",
      "PhD only: a doctoral research project of up to 10 pages",
      "Research documents in two language versions: the original in French, Portuguese or English, plus a translation",
      "Links or DOIs for any publications you declare",
    ],
    benefits: [
      "Full scholarship covering training and research costs: registration, tuition, travel, living costs and conference attendance. No amounts are stated.",
      "Research costs covered: data collection and analysis, ethics approval and sharing results.",
      "Master’s funding lasts 24 months. PhD funding lasts 36 months.",
      "36 awards in total: two Master’s awards and one PhD award per Member State.",
      "Payments are made by bank transfer on a set schedule.",
    ],
    howToApply: [
      "Choose your track, Master’s or PhD, and check that you meet the degree and age rules.",
      "Write your research document: a concept note of up to 3 pages for the Master’s, or a research project of up to 10 pages for the PhD. Prepare it in two languages.",
      "For the PhD, secure proof of admission or application, or a commitment letter from a thesis supervisor.",
      "Scan each document as a separate PDF of 5 MB or less.",
      "Complete the online form for your track, in French or English, and upload your PDFs. There is no application fee.",
      "Submit before 31 December 2026. Incomplete or late files are rejected.",
      "The committee meets in January 2027 and results go out in February 2027. Only shortlisted candidates are contacted.",
      "For technical problems, email research.grants@wahooas.org before the deadline.",
    ],
    about: [
      "The West African Health Organisation (WAHO) is the health agency of ECOWAS. With the Association Galien Africa, it funds Master’s and PhD study in public health. The aim is to build a senior public health workforce across the region, with a focus on community health.",
      "This call is for young health professionals and researchers from the 12 ECOWAS Member States who are under 40. Awards are given on merit within each country, with attention to gender balance. That means you compete with fellow nationals, not the whole region.",
      "The scholarship covers training and research costs in full. You apply online with a research document in two languages. The deadline is 31 December 2026, the committee meets in January 2027 and results come in February.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "african-union-internship": {
    eligibility: [
      "You must be a national of an African Union Member State.",
      "You must be in at least the final year of a bachelor’s degree, or hold a bachelor’s or master’s degree in a related field.",
      "You must be no more than 32 years old at the time of selection.",
      "You must be fluent in at least one AU working language: Arabic, English, French or Portuguese.",
      "You need the highest standard of conduct and no serious criminal convictions. Minor traffic offences are excluded.",
      "Work experience is not required.",
    ],
    documents: [
      "Motivation letter explaining what you hope to gain from the internship",
      "Copy of a valid passport or national ID card",
      "Certified copies of relevant academic certificates",
      "Current CV on the mandatory African Union CV template (English or French version)",
      "Recommendation letter from your institution",
    ],
    benefits: [
      "Three-month internship at the African Union Commission. It can be renewed once and is open to a person only once.",
      "No stipend. The AU has no financial obligation to interns.",
      "You cover your own travel, accommodation and living costs. The AU will make reasonable efforts to help with visas.",
    ],
    howToApply: [
      "Download the AU CV template and fill it in. Use of the template is mandatory.",
      "Gather your motivation letter, passport or ID copy, certified certificates and institution recommendation letter.",
      "Open the African Union internship posting on jobs.au.int and select Apply now.",
      "Register on the AU system if you are a first-time user, then log in.",
      "Complete your profile with the AU CV template and upload your documents.",
      "Submit before the posting closes. You will get an email confirming receipt.",
    ],
    about: [
      "The African Union Commission runs this internship through its Human Resource Management Division. It gives young Africans a first look at how the continental body works, and builds a pool of people who know the AU from the inside.",
      "It is for students in their final year of a bachelor’s degree and for graduates with a bachelor’s or master’s degree, from any AU Member State, aged 32 or under. You do not need work experience, but you do need to be fluent in Arabic, English, French or Portuguese.",
      "The internship lasts three months and can be renewed once. It is unpaid, so you must plan how you will fund your travel and stay. Apply online with the AU CV template.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "wto-internship-programme-2027": {
    eligibility: [
      "You must be a national of a WTO member, or of a country negotiating to join the WTO.",
      "You must be at least 21 years old.",
      "You need an undergraduate degree in a relevant field.",
      "You must be in a master’s programme with at least one year completed, or in a higher postgraduate programme after a master’s.",
      "Or you must have finished a master’s or PhD within the past two years.",
      "Internships last up to six months.",
    ],
    documents: [
      "Online application form on the WTO jobs platform",
    ],
    benefits: [
      "Daily allowance of CHF 60, paid including weekends and public holidays.",
      "Internship of up to six months at the WTO in Geneva.",
      "The WTO does not pay travel to Geneva and does not cover it under its insurance.",
    ],
    howToApply: [
      "Check that you meet the nationality, age and study rules.",
      "Open the WTO internship posting on the WTO jobs platform.",
      "Complete the online application form.",
      "Submit it. Applications stay on the WTO roster for one year.",
      "Selection is on merit, eligibility, academic record and expertise. Only shortlisted candidates are contacted.",
    ],
    about: [
      "The World Trade Organization runs an internship programme at its Secretariat in Geneva. It lets postgraduate students and recent graduates see how an international organisation works on trade rules and policy.",
      "It is for people from WTO member countries, and countries negotiating to join, who are at least 21. You must be in a master’s programme, in a higher postgraduate programme, or have finished a master’s or PhD in the last two years.",
      "Internships run up to six months and pay a daily allowance of CHF 60. Travel to Geneva is your own cost. Applications are online, stay on the roster for a year, and only shortlisted candidates are contacted.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "open-call-for-emerging-african-storytellers": {
    eligibility: [
      "You must be based in Africa, or be part of the African diaspora.",
      "You must be under 35.",
      "You must be able to express yourself in English or French.",
      "You need at least two years of related work experience.",
      "You need a track record of work that challenges stereotypes about Africa.",
      "You need at least 5,000 followers in total across Twitter, Facebook, TikTok, Instagram and YouTube.",
      "You must be a media or content creator (such as a journalist, blogger, podcaster, writer or photographer) or an artist (such as a poet, musician, painter or animator).",
      "You must first join the African Narrative Collective. Filmmakers are not eligible and are pointed to the Last Mile Film Fund. You can apply only once.",
    ],
    documents: [
      "Application through the Africa No Filter grants platform",
      "Evidence of related work, such as published features or documentaries",
      "Proof of your narrative-shifting track record",
    ],
    benefits: [
      "Funding of USD 500 to USD 3,000 for a short-term project.",
      "Projects must finish within three to six months of receiving the funding.",
      "Equipment and event costs are not funded.",
    ],
    howToApply: [
      "Join the African Narrative Collective first.",
      "Check that your work fits a listed category and that you are not a filmmaker.",
      "Select Apply now on the Kekere Storytellers Fund page.",
      "Submit your application with evidence of your related work on the grants platform.",
      "Apply early. Applications are assessed on a rolling basis and close at the end of the year, or sooner once 12 to 14 storytellers are selected.",
      "Track your status in your portal on the platform.",
    ],
    about: [
      "Africa No Filter is an advocacy organisation that works to shift stereotypical stories about Africa. Its Kekere Storytellers Fund backs young creators who tell the continent’s stories on their own terms.",
      "The fund is for African and diaspora journalists, writers, podcasters, photographers and artists under 35. You need two years of work behind you, an audience of 5,000 followers, and proof that your work challenges stereotypes. Filmmakers apply to a separate fund.",
      "Grants range from USD 500 to USD 3,000 and fund short projects of three to six months. Applications are rolling and close at year end or when 12 to 14 storytellers are chosen, so do not wait for the last day.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "kaust-scholarship": {
    eligibility: [
      "You need a bachelor’s degree for the MS, or a master’s degree for the PhD, from a recognized institution",
      "Minimum GPA of 3.0 on a 4-point scale (or equivalent)",
      "You must be at least 18 years old",
      "Professional master’s degrees are not treated as equal to academic master’s degrees, so declare them",
      "English test needed unless your degree was completed in person in the US, Canada, UK, Ireland, Australia or New Zealand",
      "Students with outside sponsorship or funding may not be eligible for the Fellowship",
    ],
    documents: [
      "Official transcripts from every institution attended (a partial or unofficial record is fine if your degree is unfinished)",
      "Certified English translation of any non-English transcripts",
      "CV",
      "Statement of purpose of about 750 words",
      "Contact details of three referees with academic or professional email addresses",
      "Official English test score, if you have one (IELTS Academic 7.0, TOEFL iBT, PTE Academic 71 or Cambridge C1/C2 accepted)",
      "Copy of your passport photo page (national ID card for Saudi applicants)",
      "GRE or PGAT scores are optional",
    ],
    benefits: [
      "Full tuition and bench fees, worth up to USD 35,000 a year",
      "Stipend of USD 20,000 a year for MS students",
      "Stipend of USD 25,000 to 30,000 a year for PhD students, depending on qualifications and progress",
      "Base housing on campus (shared for single students, 2-bedroom for married students)",
      "Health insurance for you and eligible dependents living on campus",
      "Visa, relocation and travel costs for the move to KAUST and the return home after graduation",
    ],
    howToApply: [
      "Choose your MS, MS/PhD or PhD programme and faculty area on the KAUST admissions site.",
      "Create an application account and enter your details. Fall 2027 applications opened on 28 September 2026 and close on 3 January 2027.",
      "Upload your transcripts, CV, statement of purpose and passport copy as you collect them.",
      "Enter the details of three referees. Requests go out as soon as you save them, so warn them first. Referees upload their letters directly in the portal, due within seven days of the deadline.",
      "Send your official English test score (TOEFL institution code 4107) if you are not exempt.",
      "Submit once everything is uploaded, and reply quickly to any interview invitation.",
      "Decisions are due on 25 February 2027, and the fall semester starts on 29 August 2027. Dates are marked tentative.",
    ],
    about: [
      "KAUST, the King Abdullah University of Science and Technology in Saudi Arabia, funds its MS and PhD students through the KAUST Fellowship. You apply for admission, and the fellowship comes with an offer. There is no separate scholarship form.",
      "This route suits graduates in science, engineering and technology who want a fully funded place. The package covers tuition, a stipend, housing, health insurance and relocation, which the university values at about USD 70,000 to 80,000 a year.",
      "The Fall 2027 round closes on 3 January 2027, with decisions on 25 February 2027. Your referees have a short window after the deadline, so line them up early.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "france-excellence-eiffel-scholarship-2027": {
    eligibility: [
      "Master’s applicants must be 29 or younger; PhD applicants must be 35 or younger",
      "You must be a foreign student and not currently studying in France",
      "Dual nationals with French nationality cannot apply",
      "You cannot hold another French government scholarship, an Erasmus+ scholarship or an AUF scholarship at the same time",
      "Only French higher education institutions can submit applications, so you apply through the university that wants you",
      "Your study must fall in one of the priority fields: biology and health, ecological transition, maths and digital, engineering, French history and language, law and political science, or economics and management",
      "PhD awards of 36 months go only to new candidates starting the first year of a doctorate",
    ],
    documents: [
      "Copy of your passport identity page",
      "CV of 1 to 2 pages",
      "Transcripts from the last three years",
      "Certificate or diploma showing your rank and grades",
      "Language certificate, if relevant",
      "Assessment of your excellence from the programme director at the French institution",
    ],
    benefits: [
      "Master’s allowance of €1,200 a month, for up to 12 months (M2), 24 months (M1) or 36 months (engineering)",
      "PhD allowance of €2,000 a month, for 12, 18 or 36 months",
      "International airfare and domestic travel support",
      "Insurance",
      "Help finding housing and cultural activities",
      "Tuition and fees are not paid by the programme",
    ],
    howToApply: [
      "Find a French university or research body that will back you for a master’s or doctoral programme. Candidates cannot apply directly.",
      "Ask the institution to include you in its Eiffel nominations and send them the documents they request.",
      "The institution files your application with Campus France, which must receive it by 6 January 2027.",
      "Campus France publishes results from 12 April 2027. The institution, not you, hears the outcome through the process.",
      "If you win, your funded study must start between 1 September and 30 November 2027, and the start date cannot be moved.",
      "Recipients then send proof of enrolment, proof of health insurance enrolment, their address, email and phone to Campus France.",
    ],
    about: [
      "The France Excellence Eiffel Scholarship is run by Campus France for the French Ministry for Europe and Foreign Affairs. It helps French universities attract top international students to master’s and doctoral programmes, with the aim of training future leaders in priority fields.",
      "You cannot apply on your own. A French institution nominates you, so your first task is to win a university’s support. Start early, because that institution must file your application by 6 January 2027.",
      "Results come out from 12 April 2027. The award covers a monthly allowance and travel, but not tuition, so check what your host university charges before you commit.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "harding-distinguished-postgraduate-scholars-programme-2027": {
    eligibility: [
      "Open to full-time or part-time PhD study at the University of Cambridge, including the integrated MRes+PhD route",
      "Any nationality and any subject",
      "Your department or faculty must judge you academically excellent",
      "You cannot apply once you have already started your Cambridge PhD",
      "People who already hold a PhD, or who held a Harding scholarship before, are not normally eligible",
      "Scholars are expected to live in the UK for most of their studies",
      "The scholarship cannot be held at Trinity or St John’s College; you would move college if offered an award",
    ],
    documents: [
      "Cambridge PhD application through the University’s Applicant Portal",
      "Transcripts, references and evidence of experience and potential, as your course requires",
      "Tick the box in the ‘Funding your Study’ section to be considered for funding",
    ],
    benefits: [
      "Maintenance allowance of £22,310 a year for 2026-27, for 3.5 years",
      "Personal research allowance of £6,000 over the PhD",
      "University Composition Fee paid for the course duration",
      "For international students, the student visa and Immigration Health Surcharge",
      "Economy travel to Cambridge at the start and home at the end",
      "Writing-up support: you can ask for extra maintenance for the last 6 months",
    ],
    howToApply: [
      "Apply for your PhD, your college and funding through the University of Cambridge Applicant Portal. There is no separate Harding form.",
      "Tick the box in the ‘Funding your Study’ section to be considered for the scholarship.",
      "Submit by your course’s funding deadline, which is early December 2026 or early January 2027. Check your course in the course directory.",
      "Your department or faculty assesses you for academic excellence between December 2026 and February 2027.",
      "Scholarship selection is in late February 2027, with offers from late February to early March (sometimes later). Accept within about 7 days.",
      "Questions go to HardingScholarship@admin.cam.ac.uk.",
    ],
    about: [
      "The Harding Distinguished Postgraduate Scholars Programme funds PhD students at the University of Cambridge. It is open to any subject and any nationality, and it goes to the most academically outstanding applicants each year.",
      "You do not file a second application. Applying for your PhD and ticking the funding box puts you in the pool, so the work is a strong PhD application that your department rates highly.",
      "Check your course’s funding deadline now, because some close in early December and others in early January. Offers follow in late February to early March 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "greenano-erasmus-mundus-joint-master-2027-29-nanomaterials-for-green-and-digital-transition": {
    eligibility: [
      "Bachelor’s degree in physics, materials science, chemistry, engineering, nanoscience or a related field, of at least 3 years (180 ECTS)",
      "Final-year students may apply if they finish the degree before the programme starts",
      "Strong grades and solid knowledge of physics and mathematics",
      "English at B2 to C2: IELTS 6.5, TOEFL iBT 90, TOEIC 850, PTE Academic 60 or Cambridge CAE/CPE",
      "Test results must be no more than 2 years old; applicants from English-speaking countries may show English was the language of their bachelor’s instead",
      "Past Erasmus Mundus Joint Master scholarship holders cannot receive another one",
    ],
    documents: [
      "Personal details and contact information",
      "Passport copy (non-EU applicants need at least 12 months’ validity after arrival in France)",
      "Recent ID-style photo taken within 12 months",
      "English CV, Europass format recommended",
      "Certified high school diploma and transcripts",
      "Certified bachelor’s diploma and transcripts",
      "English proficiency certificate, or proof English was the language of instruction",
      "Two recommendation letters",
      "Introduction video of 1 to 2 minutes",
      "Optional: motivation letter (max 600 words), proof of achievements, evidence of entrepreneurial activity",
      "Proof of residence, after admission",
    ],
    benefits: [
      "Full EMJM grant: €1,400 a month for up to 24 months, plus full tuition exemption and health insurance",
      "Partial EMJM grant: tuition waiver and health insurance, with no monthly allowance",
      "Study in three European countries and receive three MSc diplomas",
      "Full grants for Pakistan and Bangladesh have reached their maximum, but partial grants remain open to those applicants",
    ],
    howToApply: [
      "Register an applicant account on the GREENANO application platform (top right button). The window runs from 15 October 2026 to 6 January 2027, 23:59 Paris time.",
      "Select the application call and fill in your details.",
      "Upload all documents, including the passport copy, CV, certified diplomas and transcripts, English certificate and video. You can save and return later.",
      "Enter two referees with their contact details so they can supply recommendation letters.",
      "Submit. After submission you cannot change or add anything.",
      "The Admission Committee scores applications from 0 to 100, and 75 is the pass mark. Shortlisted applicants take an online interview.",
      "You are placed on the main list (full grant), reserve list, partial grant or not admitted. Accept your place, then final results are published. You can appeal within 10 working days.",
    ],
    about: [
      "GREENANO is an Erasmus Mundus Joint Master in nanomaterials for the green and digital transition, run by a consortium led through the University of Lorraine. It is a two-year programme taught in three European countries and ends with three MSc diplomas.",
      "It suits strong physics, chemistry, materials and engineering graduates. Places are limited to 25 students per cohort, and selection is by merit, with interviews for the shortlist.",
      "The application platform is open until 6 January 2027 at 23:59 Paris time. Prepare your referees and video early, since you cannot edit after you submit.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "erasmus-mundus-master-in-geospatial-technologies-scholarship-2027-28": {
    eligibility: [
      "You need a bachelor’s degree of six semesters full time (180 ECTS) recognized by the partner universities",
      "Scholarship applicants from non-partner countries must finish their first degree by the deadline",
      "Scholarship applicants from EU and associated countries with 120 ECTS may apply provisionally and must send the diploma by 15 July 2027",
      "Proof of English from an accepted test, such as IELTS Academic 6 or TOEFL iBT; home-based tests are not accepted",
      "Previous Erasmus Mundus Joint Master scholarship holders cannot apply",
      "Residents of Russia and Russian-occupied Ukrainian territories are not eligible (Ukrainian nationals excepted)",
      "You must study full time in at least two of Germany, Portugal and Spain, different from your country of residence",
    ],
    documents: [
      "Online application form",
      "Bachelor diploma and transcript of records in the original language, with an official translation if not in English, Spanish, Portuguese, German or French",
      "Master diploma and transcript, if you have one",
      "Proof of English level",
      "Europass CV covering the last 5.5 years month by month with no gaps, backed by supporting documents",
      "Proof of nationality (passport or national ID card)",
      "Public video link of up to 2 minutes presenting your CV and motivation",
      "Proof of residence, if your residence in the last 6 months does not match your nationality or is unclear",
      "At least two recommendation letters, uploaded by your recommenders",
    ],
    benefits: [
      "Monthly allowance of €1,400 for 18 months, a total of €25,200",
      "Full tuition and mandatory participation costs",
      "Required insurance and diploma issuance fees",
      "The allowance must cover travel, visa, installation, accommodation and living costs",
      "About 17 scholarships per intake, subject to confirmation",
    ],
    howToApply: [
      "Check the formal requirements and your English proof first. Home-based or remotely proctored tests are not accepted.",
      "Fill in the online application form and upload each document once, in its own field. Scans must be flat and fully legible.",
      "Upload your video link and your Europass CV with no gaps in the last 5.5 years.",
      "Enter at least two recommenders in the form. They upload their letters by the deadline, so confirm their emails first.",
      "Submit by 7 January 2027, 18:00 CET.",
      "An online interview may be requested to clarify your documents, and you would be contacted by email.",
      "Scholarship holders without a suitable laptop must buy one before the programme starts, and the programme starts in early September 2027.",
    ],
    about: [
      "The Erasmus Mundus Master in Geospatial Technologies is a joint degree taught at Universidade Nova de Lisboa and Universitat Jaume I in Castellón, with a third partner in Germany. It is aimed at graduates in geography, planning, ecology, energy and computer science who want geo-information skills.",
      "Up to 32 students are admitted each year. Scholarship applicants face stricter degree rules than self-funded ones, so check your credits and diploma date carefully.",
      "The scholarship round closes on 7 January 2027 at 18:00 CET. The allowance is €1,400 a month for 18 months, and it has to cover all your living and travel costs.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "nerc-gw4-doctoral-landscape-awards-phd-studentships-for-september-2027-entry": {
    eligibility: [
      "Hold or expect a first or upper second-class UK honours degree, or an equivalent non-UK qualification",
      "A 2:2 may be considered with other relevant experience, such as a master’s degree or work",
      "Degrees should be in NERC science subjects, or physics, engineering, mathematics, statistics or computer programming",
      "Full studentships are for applicants who qualify for home fees; home status is decided after you apply",
      "International students can take only a small quota of about 4 to 6 places this year",
      "You can apply for only one PhD project across the whole GW4+ partnership",
      "You must meet English language requirements by the project start date",
    ],
    documents: [
      "CV",
      "Personal statement written on the DLTP template (applications without it are not considered)",
      "Academic transcripts (an interim transcript if you are still studying), with certified translations if needed",
      "Two references, or the referees’ contact details if they cannot be uploaded",
      "DLTP equality, diversity and inclusion survey",
      "Files preferably in PDF, named with your surname and the document name",
    ],
    benefits: [
      "Stipend of £21,805 a year for 2026/27, expected to rise with inflation",
      "Tuition fees paid in full (£5,238 for 2026/27)",
      "Research Training Support Grant of £11,000 for lab work, fieldwork and conferences",
      "Training budget of £1,000, which can rise to £2,000 on application",
      "Some CASE projects add a paid internship and extra research budget",
      "International students must pay their own visa, healthcare surcharge and relocation costs",
      "Up to 24 studentships, subject to funding arrangements",
    ],
    howToApply: [
      "Read the project description and find the application instructions in its useful links section.",
      "Contact the project supervisor with any questions about your suitability.",
      "Read the Personal Statement Form guidance. The institution you apply to supplies the form, and drafting can take at least a day.",
      "Submit your application through that institution by 7 January 2027, 23:59 GMT, with references.",
      "Shortlisting runs from 9 January to 14 February 2027, and interview invitations go out in the week of 15 February.",
      "Interviews take place from 1 to 5 March 2027. A final offer date is not given.",
      "For help, email gw4plus-dtp@bristol.ac.uk.",
    ],
    about: [
      "The GW4+ Doctoral Landscape Awards are NERC-funded PhD studentships shared by the universities of Bath, Bristol, Cardiff and Exeter, plus partner organisations. They train environmental scientists across the NERC remit.",
      "You apply to a single named project, so choose carefully and speak to the supervisor first. Extra applications across the partnership are rejected, and your personal statement must use the DLTP template.",
      "The deadline is 7 January 2027 at 23:59 GMT. Interviews are 1 to 5 March 2027, and international places are limited to about 4 to 6.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "nuffield-college-dphil-scholarship-in-global-governance-and-human-security-in-the-1990s-oxford-2027-28": {
    eligibility: [
      "You need a master’s degree with at least 68% overall and 68% for the dissertation, or an undergraduate degree with the same minimums, in history or a cognate discipline",
      "If your master’s is not in history, you can still apply by linking your proposed thesis to your previous expertise",
      "Your DPhil in History proposal should focus on the 1990s, or on what led into or came out of that decade",
      "Topics are humanitarian aid, international development, human rights, peacekeeping and security",
      "You may take a national government, international organisation or combined perspective",
      "You must also meet the University of Oxford’s entry requirements for the DPhil in History",
    ],
    documents: [
      "The standard Oxford DPhil in History application through the University’s graduate admissions system",
      "No separate scholarship application and no extra supporting documents are required",
    ],
    benefits: [
      "Course fees at the overseas rate, with a maximum expected value of £37,080 for 2026/27",
      "Living costs at UKRI maintenance grant level, with a maximum expected value of £21,805 for 2026/27",
      "Maximum expected total of £58,885 for 2026/27, adjusted for fee and living cost increases, for the length of the fee liability",
      "A place at Nuffield College, even if you were placed at another college",
    ],
    howToApply: [
      "Check you meet the DPhil in History entry requirements on the University of Oxford admissions website.",
      "Choose a thesis topic on the 1990s within the scholarship themes. Professor Andrew Thompson is named as the supervisor.",
      "Apply for the DPhil in History through the University’s graduate admissions system in the normal way.",
      "Submit by 12 noon UK time on Thursday 7 January 2027. There is no separate scholarship form to fill in.",
      "Nuffield College and the History Faculty choose the recipient from the applications on the basis of academic excellence and fit with the scholarship.",
      "Send questions to graduate.admissions@nuffield.ox.ac.uk.",
    ],
    about: [
      "Nuffield College, Oxford offers this DPhil scholarship with the support of the Alfred Landecker Foundation, starting in 2027/28. It belongs to the Konrad Adenauer Synergy Research Project with the Cologne Center for Advanced Studies in International History and Law.",
      "It is for historians and related scholars who want to study the 1990s through humanitarian aid, international development, human rights, peacekeeping or security. You can work from a national government, international organisation or combined angle, and proposals on the years before or after the decade are welcome.",
      "The big advantage is how simple it is: you apply for the DPhil in History and you are considered automatically. Applications close at 12 noon UK time on 7 January 2027. The holder joins Nuffield College and takes part in Oxford Centre for Global History events.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "imsiss-erasmus-mundus-international-master-in-security-intelligence-and-strategic-studies-2027-29": {
    eligibility: [
      "You need a strict 2:1 UK Honours degree or an international equivalent, in a humanities or social science field such as politics, international relations, history, law, sociology or economics",
      "If your grades are lower but you have work experience, you can still be considered if your degree is in a listed subject",
      "Computer science, engineering or philosophy graduates are not eligible for Pathway B (University of Trento)",
      "For Pathway B you also need B2 in a language other than English or Italian",
      "You need proof of English if English is not your first language",
      "You must not have received an Erasmus Mundus Joint Master scholarship before",
      "Final-year students can apply and receive a conditional offer until final results arrive",
    ],
    documents: [
      "Scholarship application form, fully completed with your preferred study track marked, uploaded in the “Scholarship Form” section of your Glasgow application",
      "CV (any format; Europass preferred)",
      "Two supporting reference letters on institutional headed paper, signed and dated within 24 months",
      "Transcripts of all university study, in the original language and with official English translation",
      "Degree certificates for all university study, in the original language and with official English translation",
      "Proof of English-language proficiency",
      "Colour scan of your passport photo page",
      "Personal statement",
      "Pathway B only: proof of B2 in a second language (can be sent after the scholarship deadline)",
    ],
    benefits: [
      "Full tuition fees covered, including the £2,000 deposit, with scholarship holders not liable for any tuition fees",
      "Full insurance coverage",
      "Option one: three advance payments of €1,000 for visa, travel and installation, then €1,275 a month over the 2 years",
      "Option two: €1,400 a month over the 2 years with no travel or installation payment",
    ],
    howToApply: [
      "Read the entry requirements and choose your study track preference (A, B Trento or C).",
      "Complete the Scholarship Application Form from the IMSISS Apply page, with every field filled and your preferred track marked.",
      "Apply online through the University of Glasgow postgraduate taught portal, choosing the 2027/8 full-time Security programme.",
      "Upload every document at the point of first submission, including the scholarship form and proof of English. You cannot resubmit later and applications showing “holding for documents” at the deadline are not considered.",
      "Ask two referees to send letters from their institutional email to erasmusreferences@glasgow.ac.uk, or upload signed letters with a note of the referee’s email address.",
      "Submit by 7 January 2027, 13:00 UK time.",
      "Scholarship results are announced in April 2027. Wait for the results before paying the £2,000 deposit.",
    ],
    about: [
      "IMSISS is an Erasmus Mundus Joint Master run by the University of Glasgow with partner universities in Dublin, Trento and Prague. The University of Glasgow manages applications, and the programme is co-funded by the European Union.",
      "It is for graduates in politics, international relations, history, law and related social sciences who want to study security, intelligence and strategy across several countries. Scholarships are open to students of any nationality, and some extra awards are aimed at set world regions.",
      "Applications are scored 40% on your personal statement, 30% on academic merit and 30% on other experience such as research or work. The scholarship deadline is 7 January 2027 at 13:00 UK time, and results come in April 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "europubhealth-erasmus-mundus-scholarship-2027-29": {
    eligibility: [
      "You need a bachelor’s degree (180 ECTS) or certified equivalent in any subject, completed before the application deadline",
      "Open to applicants from any country",
      "You must prove the language level for your chosen pathway at the time of applying, or the application cannot be reviewed",
      "Your first-year and second-year universities must be in countries other than your country of residence",
      "You cannot pick the same university for both years",
      "You must not have received an Erasmus Mundus Joint Masters scholarship before",
      "Citizens of Afghanistan, Cameroon, Myanmar and Sudan are advised to choose partners other than Sheffield because of UK student visa restrictions",
    ],
    documents: [
      "Online application on the eMundus platform, completed fully in English",
      "CV (Europass recommended)",
      "Motivation letter of up to 600 words, with a justification of your second-year specialisation",
      "Proof of English proficiency (test, passport citizenship or qualifying degree)",
      "Passport photo page (European applicants may send a national ID, front and back)",
      "University degrees with official English translations",
      "University transcripts for all years, with official English translations and a percentage interpretation of grades",
      "Proof of residence issued within 12 months before the deadline, showing city and country",
      "French or Spanish proficiency proof if your pathway uses those languages",
      "Names and institutional emails of two referees (no letters at this stage)",
    ],
    benefits: [
      "Monthly allowance of up to €1,400",
      "Health and accident insurance for the whole programme",
      "Full coverage of participation fees",
      "Candidates not given a scholarship in the January round can apply for a fee waiver of up to 30% of tuition",
    ],
    howToApply: [
      "Book your language test early, then read the admission requirements and the Instructions for Applicants PDF.",
      "Register on the eMundus platform and open the 2027-29 application file.",
      "Fill in each section: mobility track, previous education, work experience, extra-curricular activities, intercultural exposure and referees.",
      "Upload all mandatory documents as PDF or JPG files under 10MB. Nothing can be added after the deadline.",
      "Click “Send my application file” before 8 January 2027, 1:00 pm CET and keep the confirmation email.",
      "Top-ranked applicants are interviewed online for 15 minutes on 18 February 2027.",
      "Results come in mid-March 2027.",
    ],
    about: [
      "Europubhealth+ is a two-year Erasmus Mundus Joint Master in public health run by a consortium of eight partner universities. The first year is a foundation course at one university and the second year is a specialisation at another.",
      "It suits graduates from health, social science or business backgrounds who want an international public health career. Scholarships are open worldwide, but the programme says fewer than 1% of applicants receive one, so plan other funding too.",
      "The scholarship deadline is 8 January 2027 at 1:00 pm CET. Strong applications get a 15-minute online interview on 18 February 2027 and results follow in mid-March.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "ubc-sauder-mba-africa-regional-top-talent-scholarship-2027-intake": {
    eligibility: [
      "The award is for top full-time UBC MBA applicants from Africa who show exceptional aptitude and academic excellence",
      "You must apply to the UBC MBA by the 8 January 2027 deadline",
      "You must meet UBC MBA admission requirements, including a GMAT or GRE score or an approved waiver",
      "You must provide an English test score if it applies to you",
      "No separate scholarship application is needed: complete applications are considered automatically",
    ],
    documents: [
      "Online UBC MBA application with work history and a video essay",
      "At least two references",
      "Unofficial transcripts, degree certificates or translations",
      "GMAT or GRE score that meets requirements, or an approved waiver",
      "English test score, if applicable",
      "Official documents by 30 June 2027, with official test scores valid and verifiable by 31 July 2027",
    ],
    benefits: [
      "Award of $10,000 up to full tuition, depending on the applicant",
    ],
    howToApply: [
      "Create an account on the UBC MBA application portal and verify it from the emailed link within 48 hours.",
      "Complete the online application: work history, references, GMAT or GRE details, essay questions and the video essay.",
      "Submit by 8 January 2027, the deadline for this award. Early submission is encouraged.",
      "Upload at least two references, unofficial transcripts and degree certificates, your test scores or waiver, and any English test score.",
      "All applicants being considered for admission are interviewed in person or by video call.",
      "Send official documents by 30 June 2027. Your application is automatically considered for the scholarship.",
    ],
    about: [
      "The Robert H. Lee Graduate School at UBC Sauder offers Regional Top Talent Scholarships to top MBA applicants from set world regions. The Africa award is worth $10,000 up to full tuition for the full-time UBC MBA.",
      "It is for African applicants with strong academics and the aptitude for a competitive MBA. The admissions committee looks at your degree, professional experience, leadership, motivation and how realistic your career goals are.",
      "There is no separate form. Submit a strong MBA application by 8 January 2027 and you are considered automatically. Official documents are due on 30 June 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "dahdaleh-global-health-graduate-scholarship-2027-28-york-university": {
    eligibility: [
      "You must be a domestic or international master’s or PhD student entering or continuing full-time research study at York University",
      "Your faculty must be one of the participating faculties, such as Health, Environmental and Urban Change, Lassonde, Osgoode or Science",
      "PhD students in their fourth year and beyond are not eligible",
      "Your research must fit one of three themes: planetary health, global health and humanitarianism, or global health foresighting",
      "Coursework-only master’s programmes are not supported; your programme must need a research proposal or statement of research interest",
      "Preference goes to students supervised by a Dahdaleh Institute Faculty Fellow",
    ],
    documents: [
      "Statement of purpose, maximum two pages, with four set headings, as a PDF",
      "Certified transcripts covering your last 24 months of study",
      "Up-to-date academic CV",
      "Letter of support from your York supervisor, who must state their Institute Faculty Fellow status",
      "Letter from your graduate program director confirming your application, offer or continuing status",
      "Itemised financial budget using the Institute’s template",
    ],
    benefits: [
      "Annual award of $5,000 to $30,000 CAD, renewable",
      "Domestic master’s up to $15,000 and domestic doctoral up to $20,000",
      "International master’s up to $25,000 and international doctoral up to $30,000",
      "Title of Dahdaleh Graduate Global Health Scholar, access to the Institute’s open workspace and invitations to workshops and events",
    ],
    howToApply: [
      "Check you fit the degree, faculty and research theme rules in the program guide.",
      "Write your statement of purpose with the four required headings, within two pages.",
      "Ask your supervisor for a letter of support. They may send it directly to dighr@yorku.ca by the same deadline.",
      "Ask your graduate program director for the status letter, and fill in the budget template.",
      "Upload all PDF documents through the Dahdaleh Global Health Graduate Scholarship Application Form by noon ET on 8 January 2027. Incomplete applications are not considered.",
      "The committee scores academic excellence, research and experience, the research plan, and innovation and leadership at 25% each.",
    ],
    about: [
      "The Dahdaleh Institute for Global Health Research at York University offers this scholarship to attract and train leading global health researchers. It is administered with York’s student financial services and graduate studies office.",
      "It is for master’s and PhD students in participating York faculties whose research fits planetary health, global health and humanitarianism, or global health foresighting. Awards are on top of the standard York graduate support package and can be renewed each year.",
      "Applications for 2027-28 close at noon ET on 8 January 2027. Awards vary by degree level and status, from $5,000 up to $30,000 CAD for international doctoral students.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "iki-small-grants-8th-call-for-proposals-2027": {
    eligibility: [
      "Local, not-for-profit organisation based in an ODA-eligible country (private companies with non-profit project aims also count)",
      "Average annual revenue of EUR 60,000 to 500,000 over the past three years",
      "Operating for at least three years",
      "Dedicated accounting staff, internal and external controls, and software-based accounting",
      "At least one team member with good working English; all communication is in English",
      "Not open to individuals, government bodies, consortia, or branches of organisations based outside ODA countries",
      "Project must be local, sub-national or national, not multi-country, with a nature-based solutions focus",
    ],
    documents: [
      "Eligibility information submitted in the online application portal",
      "Revenue Template 2027 Call 8 (XLSX)",
      "Full project proposal with project idea and budget, if invited (due 16 March 2027)",
    ],
    benefits: [
      "Funding of EUR 60,000 to 200,000, not above your average annual revenue over the past three years",
      "Project duration of 12 months to 2 years (up to 3 years in justified exceptional cases)",
      "Capacity development curriculum for successful organisations, set after a needs assessment",
    ],
    howToApply: [
      "Read the Funding Information 2027 Call 8 and Application Guidelines Part 1 on the IKI Small Grants funding page.",
      "Complete the Revenue Template for Call 8.",
      "Submit your eligibility information through the online application portal by 8 January 2027.",
      "Wait for eligibility confirmation, which is due by 2 February 2027. Do not ask about status before then.",
      "If confirmed eligible, submit your full project proposal and budget by 16 March 2027.",
      "Expect to be told the outcome as soon as possible after that; no date is stated. Planned project start is Q2 2028 or later.",
    ],
    about: [
      "IKI Small Grants is a global funding and capacity development programme that is part of the German Government’s International Climate Initiative (IKI). It backs local and regional climate and biodiversity work. The 8th call focuses on nature-based solutions, meaning actions that protect, sustainably manage and restore ecosystems.",
      "This call is for established local organisations in ODA-eligible countries, not individuals or consortia. You need three years of operation, revenue between EUR 60,000 and 500,000, and solid financial controls. Applications and later communication are in English.",
      "The process has two stages. The eligibility round closes on 8 January 2027, eligible organisations hear by 2 February, and full proposals are due on 16 March 2027. Grants run EUR 60,000 to 200,000 and come with a capacity development curriculum.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "rgs-kensington-fieldwork-grant-2027-royal-geographical-society": {
    eligibility: [
      "Open to individuals and teams, living in any country",
      "At least one expedition team member must be a Fellow or member of the RGS (with IBG) when applying and for the whole funded project",
      "You must show relevant experience for the proposed project",
      "Projects should be innovative geographical field research or expeditions with strong potential for impact",
      "Plan creative, engaging approaches to dissemination and storytelling",
      "Awardees must engage with RGS and Kensington audiences through selected events and outreach",
    ],
    documents: [
      "RGS grants programme application form (Word)",
      "One-page CV",
      "Budget with justified costs",
      "Two referee reference forms, sent by the referees to grants@rgs.org",
    ],
    benefits: [
      "Four annual awards of £25,000 each",
    ],
    howToApply: [
      "Read the RGS guidance for Society grant applicants and the Kensington Fieldwork Grant page.",
      "Download and complete the RGS grants programme application form (Word). Include a clear budget with each cost justified and linked to your methods and timeline.",
      "Prepare a one-page CV. Do not attach other supporting documents such as previous reports, as they are not used in screening.",
      "Email the form and CV to grants@rgs.org by 11:59pm on 8 January 2027.",
      "Ask two referees to complete the short Society reference form and email it to grants@rgs.org by the same deadline. The Society does not chase referees.",
      "Online interviews for shortlisted applicants take place on 24 February 2027; the page gives no decision date.",
    ],
    about: [
      "The Kensington Fieldwork Grant is run by the Royal Geographical Society (with IBG) and supported by Kensington, which offers private guided journeys. It funds four awards of £25,000 each year for field research and exploration that can make a real difference.",
      "It suits established researchers, explorers and storytellers, working alone or in teams, from any country. One team member must be an RGS Fellow or member. The grant puts weight on how you share the work, so a strong storytelling plan counts.",
      "Applications close on 8 January 2027 and interviews are on 24 February 2027. Applications go by email to grants@rgs.org, with two referees sending their own forms.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "neville-shulman-challenge-award": {
    eligibility: [
      "Open to individuals and groups",
      "Project must be challenging, both physically and in the issue studied",
      "Must have local and global interest and a clear aim to advance geographical knowledge",
      "Needs sound data-collection methods and ways to share findings widely",
      "Proposals directly related to PhD or MSc research are not accepted",
    ],
    documents: [
      "RGS grants programme application form (Word)",
      "One-page CV",
      "Budget with justified costs",
      "Two referee reference forms, sent by the referees to grants@rgs.org",
    ],
    benefits: [
      "Two awards each year of up to £10,000 each, expected to cover most of the project’s funding",
    ],
    howToApply: [
      "Read the RGS guidance for Society grant applicants and the Neville Shulman Challenge Award page.",
      "Download and complete the RGS grants programme application form (Word). Include a clear budget with each cost justified and linked to your methods and timeline.",
      "Prepare a one-page CV. Do not attach other supporting documents such as previous reports, as they are not used in screening.",
      "Email the form and CV to grants@rgs.org by 11:59pm on 8 January 2027.",
      "Ask two referees to complete the short Society reference form and email it to grants@rgs.org by the same deadline. The Society does not chase referees.",
      "Interviews for shortlisted applicants are on 22 February 2027; the page gives no decision date.",
    ],
    about: [
      "The Neville Shulman Challenge Award is run by the Royal Geographical Society and was established in 2001 by Neville Shulman CBE. It supports research projects and expeditions that deepen understanding of the planet’s cultures, peoples and environments, and that promote personal development.",
      "It is for individuals and groups with a demanding project, challenging in both the physical conditions and the issue studied. Work tied directly to PhD or MSc research is not accepted. Two awards of up to £10,000 are made each year.",
      "The deadline is 8 January 2027, with interviews on 22 February 2027. Apply by email to grants@rgs.org using the Society’s standard form, and arrange two referees early.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "rji-professional-innovation-fellowship-2027": {
    eligibility: [
      "Open to anyone, anywhere, of any age or background; you do not need to be a journalist",
      "Your project must produce a free, accessible, open-source tool, product or resource usable by any US journalist",
      "Tools aimed at one state or city are unlikely to be funded",
      "Institutional fellows must be employed by the organisation or have an agreed partnership",
      "For the Emerging Technology track, the technology must be essential to the solution",
      "You must be able to complete an 8-month remote fellowship starting 28 June 2027",
    ],
    documents: [
      "First-round application through Submittable (due 8 January 2027)",
      "Second-round in-depth application, if invited (sent early to mid-February, 2 to 3 weeks to complete)",
    ],
    benefits: [
      "Individual fellowship: $75,000 stipend",
      "Institutional fellowship: $75,000, paid to the organisation or the fellow",
      "Emerging Technology fellowship: $100,000, paid to the individual",
      "Stipends are paid in three instalments tied to deliverables",
      "RJI covers travel costs for visits to RJI",
    ],
    howToApply: [
      "Choose your track: Individual, Institutional or Emerging Technology. Optional Q&A webinar on 6 January at 11 a.m. CT.",
      "Submit the first-round application through Submittable by 8 January 2027.",
      "If selected, expect the second-round application in early to mid-February 2027 and complete it within 2 to 3 weeks.",
      "Finalists are interviewed between 5 and 23 April 2027.",
      "The fellowship starts on 28 June 2027 with an in-person kickoff at RJI. No final decision date is stated.",
    ],
    about: [
      "The RJI Professional Innovation Fellowship is run by the Donald W. Reynolds Journalism Institute at the University of Missouri’s journalism school. It pays people to build tools and resources that solve real problems for journalists.",
      "It is open to anyone, anywhere, with no need to work in journalism. Pick an Individual, Institutional or Emerging Technology track. The result must be free, open source and useful to any US journalist, and you also deliver articles, webinars and a sustainability plan.",
      "Round one closes on 8 January 2027. Selected applicants complete a longer second application in February and finalists are interviewed in April. The 8-month remote fellowship begins on 28 June 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "michael-elliott-award-for-excellence-in-african-storytelling-2027": {
    eligibility: [
      "English-speaking journalist working in Africa for print, broadcast or online media",
      "No more than 10 years of journalism experience",
      "One piece published between 1 December 2025 and 1 December 2026",
      "Story must be in English or come with an English translation",
      "Print, broadcast, digital and multimedia work is accepted",
      "Investigative or explanatory work on transformational change in Africa is preferred; solutions-oriented stories are welcome",
    ],
    documents: [
      "Completed online application form",
      "Copy of the published story or broadcast clip, with English translation if needed",
    ],
    benefits: [
      "$5,000 cash prize",
      "Personalised certificate",
      "Two-week internship at The Economist in London, 14 to 25 June 2027",
    ],
    howToApply: [
      "Check that your piece was published between 1 December 2025 and 1 December 2026.",
      "Open the application form linked on the ICFJ award page. The page links two different forms, so use the Apply Now button and confirm with programs@icfj.org if unsure.",
      "Attach or link your story or clip, with an English translation if needed.",
      "Submit by Friday, 8 January 2027.",
      "A jury of media leaders from the US, UK and Africa judges on quality and impact. Applicants are told by spring 2027.",
    ],
    about: [
      "The Michael Elliott Award for Excellence in African Storytelling is run by the International Center for Journalists with the ONE Campaign and the Elliott family. It honours Michael Elliott, a former ICFJ director and editor at The Economist, Newsweek and Time.",
      "It is for English-speaking journalists in Africa with up to 10 years of experience. You enter one published piece in any format. Judges favour investigative or explanatory work on transformational change, and they weigh quality and community impact.",
      "Entries close on 8 January 2027. The winner receives $5,000 and a two-week internship at The Economist in London in June 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "knight-science-journalism-fellowship-for-advancing-science-journalism-in-africa-and-the-middle-east-2027-mit": {
    eligibility: [
      "Journalist based in Africa or the Middle East",
      "At least three years of science, health or environmental reporting in the region",
      "Any role or medium: reporter, writer, editor, producer, illustrator, filmmaker or photojournalist",
      "Proficient in spoken and written English",
      "Able to get a US visa to live in the US during the fellowship, typically J-1",
      "You may also apply to the Academic-Year Fellowship, but must complete both applications in full",
    ],
    documents: [
      "Statement of purpose (500 words or fewer)",
      "30-second video introduction",
      "Résumé or CV (freelancers list jobs from the past 12 months)",
      "Three work samples, with translations for non-English work",
      "At least one professional reference letter, requested through the application system",
    ],
    benefits: [
      "$40,000 stipend, paid in instalments over 4.5 months",
      "$5,000 travel and housing stipend near the start",
      "Health insurance for the fellow and accompanying family",
      "Childcare subsidy of $500 to $750 per month for eligible fellows",
      "Free or subsidised public transit and discounted museum access",
    ],
    howToApply: [
      "Write your own application. AI may be used only for minor editing and must be disclosed; applicants who use AI to write are disqualified.",
      "Prepare your statement of purpose, 30-second video, CV and three work samples.",
      "Apply through the online form on Submittable and enter your referee’s details; the system emails the request. Make sure the letter arrives before the deadline.",
      "Submit by 11:59 pm ET on 9 January 2027.",
      "Judges review applications and interview finalists from January to March. Final selection is announced in April.",
    ],
    about: [
      "This one-semester fellowship is hosted by the Knight Science Journalism Program at MIT and was created with Springer Nature. It was inspired by Egyptian science journalist Mohammed Yahia and aims to strengthen science and health journalism in Africa and the Middle East.",
      "It is for journalists based in the region with at least three years of science, health or environmental reporting. Fellows live in Boston/Cambridge from August to December, take at least one science course and join seminars and field trips.",
      "Applications close at 11:59 pm ET on 9 January 2027. Finalists are interviewed between January and March and the selection is announced in April. Housing is costly, so plan for rent of about $2,000 to $5,000 a month.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "university-of-alberta-president-s-international-distinction-scholarship-and-international-leader-scholarship-fall-2027": {
    eligibility: [
      "Entering the first year of an undergraduate degree at the University of Alberta on a student visa",
      "President’s International Distinction: a superior admission average and demonstrated leadership qualities",
      "International Leader: well-rounded, with superior academics and leadership roles in school, community, extracurricular activities or work",
      "You must first apply for admission to an undergraduate degree program",
    ],
    documents: [
      "Undergraduate admission application",
      "Single scholarship application form, which covers both awards",
    ],
    benefits: [
      "President’s International Distinction Scholarship: up to CAN $120,000 over 4 years, for 25 students each year",
      "International Leader Scholarship: up to CAN $15,000",
    ],
    howToApply: [
      "Apply for admission to your undergraduate program at the University of Alberta first.",
      "Complete the single scholarship application form, which considers you for both awards.",
      "Submit it by the 10 January scholarship deadline.",
      "Offers begin in early winter.",
      "Contact welcome@ualberta.ca if you are outside Canada and have questions about documents.",
    ],
    about: [
      "The University of Alberta offers two entrance awards for international undergraduates. The President’s International Distinction Scholarship is its top award for international students, worth up to CAN $120,000 over four years for 25 students each year.",
      "The International Leader Scholarship is worth up to CAN $15,000 and rewards well-rounded applicants with strong academics and leadership in school, community, activities or work. Both are for new first-year students on a student visa.",
      "You apply for admission first, then use one scholarship application for both awards. The deadline is 10 January and offers begin in early winter.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "chinese-government-scholarship-high-level-graduate-program-csc-type-b-at-zhejiang-university-of-technology-2027": {
    eligibility: [
      "You must not be a Chinese citizen, and you must be in good physical and mental health",
      "Master’s: a bachelor’s degree with excellent grades, and under 35",
      "PhD: a master’s degree with excellent grades, and under 40",
      "Chinese-taught programmes: HSK 5 with 180 or more, unless you have a Medium of Instruction Certificate from a Chinese university",
      "English-taught programmes: TOEFL 75 or IELTS 6.0, unless you have a Medium of Instruction Certificate or are a native speaker",
      "You must meet the academic requirements of your chosen school",
    ],
    documents: [
      "Passport copy, valid beyond September 2027",
      "Notarised highest diploma",
      "Academic transcripts from undergraduate study onward",
      "Language certificates (HSK, or IELTS/TOEFL)",
      "Acceptance letter from a supervisor, stamped by the college (STEM majors)",
      "Study plan of more than 1,000 characters or words (PhD plans must be signed by your Chinese supervisor)",
      "Two recommendation letters from professors or associate professors",
      "Artwork samples (art and design majors)",
      "Guardian documents (applicants under 18)",
      "Foreigner Physical Examination Form, valid for 6 months",
      "Non-criminal record certificate, usually issued within 6 months",
    ],
    benefits: [
      "Free tuition",
      "Free dormitory or an accommodation subsidy",
      "Living allowance of RMB 3,000 a month for master’s students",
      "Living allowance of RMB 3,500 a month for PhD students",
      "Comprehensive medical insurance of RMB 800 a year",
    ],
    howToApply: [
      "Register on the ZJUT International Student Online Application System, choose the Master/Doctoral Program and the CSC High-Level Graduate program, and upload your materials by 10 January 2027.",
      "If you are in a STEM field, get an acceptance letter from a supervisor first and have the college stamp it.",
      "ZJUT reviews your file and arranges an interview. Successful applicants receive a Pre-admission Letter.",
      "Complete the separate CSC online application on the Study in China site and upload the Pre-admission Letter and other required documents.",
      "ZJUT evaluates applicants and sends its list of 5 recommended candidates to CSC.",
      "CSC announces results, and ZJUT then sends admission notices. Study starts in September 2027. The page gives no result date.",
    ],
    about: [
      "The Chinese Government Scholarship is managed by the China Scholarship Council. Zhejiang University of Technology offers it through its High-Level Graduate Program, a university-run route for master’s and PhD students.",
      "It suits graduates who want a funded place in Hangzhou. The award covers tuition, housing or a housing subsidy, a monthly allowance and medical insurance. Master’s study lasts 2.5 to 3 years and PhD study lasts 4 years.",
      "You apply twice: first to ZJUT, then to CSC after you receive a Pre-admission Letter. The ZJUT deadline is 10 January 2027 for the September 2027 intake. Book your notarisation and medical form early.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "e-just-ticad9-scholarships-for-african-students-m-sc-and-ph-d-fall-2027": {
    eligibility: [
      "You must hold the nationality of an African country other than Egypt, with a current home address in Africa",
      "You should preferably be a researcher or instructor, or expect to become one",
      "You must not be serving in the military",
      "You must meet E-JUST admission requirements and pass an academic interview and oral exam",
      "Applicants who will return to their home institution need an endorsement from it",
      "English: academic IELTS 6.5 for full-time students, with lower minimums for provisional students",
    ],
    documents: [
      "Research proposal",
      "Statement of purpose",
      "Current CV",
      "B.Sc. certificate and transcript, scanned on both sides",
      "B.Sc. graduation project in full",
      "M.Sc. certificate and transcript (Engineering and Computer Science & IT applicants only)",
      "M.Sc. thesis, thesis abstract and thesis title statement (PhD applicants only)",
      "Two academic recommendation letters",
      "English proficiency evidence",
      "Passport bio page, valid for at least two years from the application date",
      "Formal photo, 4×6 cm, white background, taken in the last six months",
      "Certificate of health on the E-JUST form",
      "Security application on the E-JUST form",
      "Endorsement letter if you are a teaching or research assistant, signed and stamped by your institution",
      "Programme handbook excerpt from your bachelor’s institution (and M.Sc. institution for PhD applicants)",
    ],
    benefits: [
      "Full tuition",
      "A single room in the E-JUST dormitory",
      "Monthly stipend (the page gives no amount)",
      "Medical care",
      "Round-trip international flights",
      "PhD students may get a research visit to Japan of up to six months",
      "20 places for M.Sc. and 22 for Ph.D.",
    ],
    howToApply: [
      "Prepare scanned copies of every document. Anything not in English needs an official translation.",
      "Apply online through the E-JUST eduportal between 8 November 2026 and 10 January 2027.",
      "Ask two professors for recommendation letters, and an endorsement letter if you are a teaching or research assistant.",
      "E-JUST screens your documents and announces the primary screening on 15 February 2027.",
      "Accepted applicants sit an online interview and exams from 21 to 25 February 2027. Use a stable internet connection.",
      "Results are emailed by 31 March 2027. Winners must submit originals certified by the Egyptian embassy by 29 April 2027.",
      "Arrive in Egypt on 11 September 2027. An HIV test at a governmental hospital in Egypt is required, and lectures start on 19 September 2027.",
    ],
    about: [
      "The Egypt-Japan University of Science and Technology runs the TICAD9 African Scholarship for science, technology and innovation. It is funded through cost sharing between E-JUST and JICA, and it brings African graduates to Egypt for M.Sc. and Ph.D. study.",
      "It is aimed at nationals of African countries other than Egypt, especially people who are or will become researchers and instructors. There are 20 places for M.Sc. and 22 for Ph.D. The award covers tuition, housing, a stipend, medical care and flights.",
      "Applications run from 8 November 2026 to 10 January 2027, with online interviews in late February and results by 31 March 2027. You pay for your own document preparation and visa costs, so start collecting papers now.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "leakey-foundation-research-grants-spring-2027-cycle": {
    eligibility: [
      "Your research must relate to human origins and evolution",
      "Priority areas are Miocene, Pliocene and Pleistocene paleoanthropology, primate research, and modern hunter-gatherer groups",
      "You must be an advanced doctoral student (all but dissertation) or hold a PhD",
      "Students not yet at candidacy may apply if they will advance before decisions are made",
      "You must be affiliated with a university or museum, because grants are not made to individuals",
      "No citizenship requirement",
      "You may lead only one proposal per cycle, and past grantees must finish their reporting first",
    ],
    documents: [
      "Completed application packet (the version ending in 26.1)",
      "Online submission through the portal that matches your status: PhD candidate or PhD holder, new or resubmission",
    ],
    benefits: [
      "Up to USD 20,000 for PhD candidates",
      "Up to USD 30,000 for post-PhD researchers",
      "Covers project-essential travel, fieldwork living costs, supplies and research assistance",
      "Does not cover salary, tuition, equipment, conference travel, publication costs, child care or institutional overhead",
    ],
    howToApply: [
      "Download the application packet ending in 26.1 from the Leakey Foundation grant page and read all instructions.",
      "Check that your project fits the priority areas and that your institution can receive the grant.",
      "Complete the packet and submit it through the online portal link for your status (PhD candidate or PhD holder, new or resubmission).",
      "Submit by the Spring cycle deadline of 10 January. Confirm the year in the packet.",
      "Decisions are sent in mid-May. If you have heard nothing by 1 June, contact grants@leakeyfoundation.org.",
    ],
    about: [
      "The Leakey Foundation funds research on human origins and evolution. Its research grants support fieldwork and projects in paleoanthropology, primate studies and hunter-gatherer research, run in a spring and a fall cycle each year.",
      "The grants are for advanced doctoral students and PhD holders attached to a university or museum, with no citizenship rule. PhD candidates can request up to USD 20,000 and post-PhD researchers up to USD 30,000.",
      "The Spring cycle closes on 10 January, with decisions in mid-May. Resubmissions are allowed once only, so make your first proposal as strong as you can.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "the-earth-prize-2027": {
    eligibility: [
      "You must be aged 13 to 19 during the competition",
      "You must be in education, through a school, homeschool arrangement or other educational programme",
      "You can enter alone or in a team of up to five students",
      "Every team member must register individually",
      "Minors need parental or guardian consent before they get Discord access or can take part",
    ],
    documents: [
      "Earth Prize Blueprint, a seven-part framework that moves from validating the problem to pitching the solution on video",
      "Parental or guardian consent for under-18s",
    ],
    benefits: [
      "Seven Regional Winners each receive USD 10,000 to carry out their project",
      "Total competition value of USD 100,000 or more",
      "The public votes for a Global Winner among the seven Regional Winners",
      "35 teams advance as Scholars",
    ],
    howToApply: [
      "Register online through the onboarding page by 10 January 2027. Each team member registers separately.",
      "Get parental or guardian consent if you are under 18, and join the Earth Foundation Community on Discord.",
      "Team Lead creates the team in the Submissions Portal and invites the members.",
      "Build and submit one Earth Prize Blueprint per team by 31 January 2027.",
      "Blueprints are scored out of 25 across problem validation, proof of concept, solution quality, next steps, feasibility and communication.",
      "Scholars are announced on 3 March 2027. Regional Winners are announced 3 to 9 May, public voting runs 10 to 23 May, and the awards ceremony is on 28 May 2027.",
    ],
    about: [
      "The Earth Prize is a global competition for students aged 13 to 19 who want to tackle sustainability problems. Teams submit a Blueprint that shows the problem is real, proves the idea works and pitches it on video.",
      "It is open to individuals and teams of up to five from any school or education setting. Seven Regional Winners each receive USD 10,000 to put their project into action, and the public picks the Global Winner.",
      "Registration closes on 10 January 2027 and the Blueprint is due 31 January 2027. Thirty-five teams become Scholars on 3 March, so use the Discord mentoring early.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "tim-david-prize-2027-royal-society-of-medicine-paediatrics": {
    eligibility: [
      "Open to medical students",
      "Open to paediatric trainees (resident doctors)",
      "Open to International Medical Graduates",
    ],
    documents: [
      "Your entry, submitted through the Apply here link on the RSM prizes page (the page gives no format or length)",
    ],
    benefits: [
      "1st prize: GBP 250 plus one year of RSM membership",
      "2nd prize: GBP 150",
      "3rd prize: GBP 100",
    ],
    howToApply: [
      "Open the RSM Prizes for Students page and find the Tim David Prize 2027.",
      "Use the Apply here link and enter by 11:59pm on Sunday 10 January 2027.",
      "Check the RSM guidance for the entry format, since the page does not state it.",
      "If you win, claim your prize before 30 September of the academic year in which you gained it.",
    ],
    about: [
      "The Tim David Prize is awarded by the Paediatrics and Child Health Section of the Royal Society of Medicine. It recognises early-career work in child health from people still in training.",
      "It is open to medical students, paediatric trainees and International Medical Graduates. First prize is GBP 250 with a year of RSM membership, second is GBP 150 and third is GBP 100.",
      "The 2027 deadline is 11:59pm on Sunday 10 January 2027. Read the RSM entry guidance before you start, as the format is set there.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "deai-erasmus-mundus-joint-master-in-data-engineering-and-artificial-intelligence-2027-29": {
    eligibility: [
      "A bachelor’s degree (180 ECTS) from a university listed in WHED or the Times Higher Education, ARWU or QS rankings",
      "Final-year bachelor students may apply before they have their diploma",
      "English at CEFR B2, for example IELTS Academic 5.5 or TOEFL iBT 72",
      "Applicants who held an Erasmus Mundus Joint Master scholarship before cannot get a full DEAI scholarship",
      "One nationality can make up no more than 10% of selected applicants",
    ],
    documents: [
      "Completed online application form",
      "Cover letter",
      "Reference letters, uploaded by the stated deadline",
      "English proficiency certificate",
      "Proof of bachelor’s degree (required for self-funded and partial grant applicants)",
      "Financial guarantor documents (self-funded applicants who need a student visa)",
    ],
    benefits: [
      "Full scholarship: participation costs covered plus EUR 1,400 a month for up to 24 months",
      "Partial scholarship: tuition and participation costs covered, with no monthly allowance",
      "Self-funded tuition: EUR 4,500 a year for programme-country students and EUR 9,000 a year for partner-country students",
    ],
    howToApply: [
      "Open the DEAI online application, which opens on 20 October 2026 for the grant period.",
      "Fill in the form and upload your cover letter, English certificate and degree details.",
      "Enter your referees so they can upload reference letters.",
      "Submit by 11:00 UTC on 11 January 2027. The deadline is strict.",
      "Make sure reference letters arrive by 18 January 2027.",
      "A joint committee scores and ranks applicants, and the selected list goes to the European Commission for approval. The page gives no final result date.",
      "Self-funded and partial grant applications open on 1 March 2027, with deadlines of 15 May for non-EU and 30 May for EU applicants.",
    ],
    about: [
      "DEAI is an Erasmus Mundus Joint Master in Data Engineering and Artificial Intelligence, coordinated at the Université libre de Bruxelles. Students study at several partner universities and earn a joint degree.",
      "It suits bachelor’s graduates with strong computer science or IT backgrounds. Scoring looks at your share of computer science credits, grades, other studies, professional IT or BI experience, your cover letter and your references.",
      "The grant round for the 2027 to 2029 intake closes on 11 January 2027 at 11:00 UTC, with reference letters due 18 January. Brief your referees early so they upload on time.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "senss-esrc-student-led-studentships-2027-social-sciences-phd": {
    eligibility: [
      "Your research topic must fall within one of the six SENSS themes",
      "You need a supervisor at one of the eight partner universities",
      "Graduates with an undergraduate degree, or equivalent professional experience, are encouraged to apply",
      "Applicants from under-represented backgrounds are especially encouraged",
      "A ring-fenced award is available for an asylum seeker or refugee",
      "Home students should complete the equal opportunities form",
    ],
    documents: [
      "Application for a place at your chosen SENSS university, made with your proposed supervisor",
      "Online SENSS application on HEIApply (do not use the example form)",
      "Letter of support from a collaborative partner, if your proposal has one",
      "Applicant guidance notes, which you must read before drafting",
    ],
    benefits: [
      "Fully funded studentship starting in October 2027 (the page gives no amounts)",
      "Applicants with only an undergraduate degree get support for a master’s as well as the PhD",
    ],
    howToApply: [
      "Find a supervisor through your university’s SENSS Operational Lead, staff directories or Google Scholar.",
      "Contact the supervisor before you start your application.",
      "Apply for a place at your chosen SENSS university.",
      "Submit your SENSS funding application through the Apply link on the SENSS page (HEIApply) by 12pm GMT on Monday 11 January 2027. Your home university may set an earlier deadline.",
      "Your university assesses it, then the SENSS Thematic panel ranks it, and the SENSS Management Board makes final awards.",
      "You are told by mid-April 2027 whether you have won a studentship.",
    ],
    about: [
      "SENSS is the Economic and Social Research Council funded Doctoral Training Partnership for social sciences in the South East of England. Its student-led competition funds PhDs that applicants design themselves.",
      "You need a topic that fits one of six themes and a supervisor at one of eight partner universities. Graduates who hold only an undergraduate degree can apply, and they are funded for a master’s too.",
      "The deadline is 12pm GMT on 11 January 2027, and your own university may ask for an earlier date. Results come by mid-April 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "fisher-family-summer-fellows-program-2027-stanford-cddrl-formerly-draper-hills": {
    eligibility: [
      "You are a mid-career practitioner, typically with at least 10 to 12 years of experience",
      "You work in democracy, development or the rule of law, in a leadership role. The programme is for practitioners, not academics",
      "You are a citizen of, and live in, a country where democracy is not well established",
      "Applicants from the U.S., Canada, Australia, Japan and EU member states are not accepted. Exceptions may be made for people living abroad because of war or conflict",
      "You are at least 28 years old at the start of the programme",
      "You are not enrolled in a full-time degree programme",
      "You have strong written and spoken English",
      "You can attend the whole programme, 18 July to 6 August 2027",
    ],
    documents: [
      "Applicant, academic and career, and financial information in the online form",
      "CV in English, 1 to 3 pages, .doc or .pdf, under 10 MB",
      "Nine essay answers of about 150 words each, plus a proposed TED-style talk title and description",
      "Video elevator pitch of 2 minutes or less, MP4 or MOV, under 250 MB, titled with your full name",
      "English language proficiency section",
      "Personal certification",
      "Two or three letters of recommendation, at least one from your current supervisor, on official letterhead, in English, .doc or .pdf",
    ],
    benefits: [
      "Accommodation, meals and local transportation during the programme are covered by Stanford",
      "A limited travel fund is available for those who cannot afford airfare or need partial support. Priority goes to need and to very high fares",
    ],
    howToApply: [
      "Create an account on the SlideRoom portal and start the application. It autosaves, but you cannot edit it after you submit.",
      "Fill in your applicant, academic and career, and financial information.",
      "Upload your CV and write the nine essay answers and your talk title and description.",
      "Record and upload your elevator pitch video.",
      "Ask two or three referees to send letters of recommendation, including one from your current supervisor. Applications with fewer than two letters are not reviewed.",
      "Submit everything, letters included, by 11:59 pm PST on Tuesday 12 January 2027.",
      "Selection is announced by April 2027. Do not email about your status before then. You pay your own airfare to California.",
    ],
    about: [
      "The Fisher Family Summer Fellows Program is run by Stanford’s Center on Democracy, Development and the Rule of Law, part of the Freeman Spogli Institute for International Studies. It takes about 25 to 30 mid-career practitioners each year.",
      "It is for leaders working on democracy, development and the rule of law in countries where democracy is not well established. You spend three weeks at Stanford, from 18 July to 6 August 2027, and must attend all of it.",
      "Applications close at 11:59 pm PST on 12 January 2027, with all letters due by then. Selection is announced by April 2027. Stanford covers housing, meals and local transport, but you pay your own airfare.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "saba-international-development-grant-2027": {
    eligibility: [
      "You must be formally affiliated with a university or institution",
      "You must not currently hold a SABA International Development Grant",
      "Coordinators and faculty of ABAI-recognised or accredited international programmes can apply",
      "People aiming to develop an ABAI-recognised or accredited programme can apply if they meet the programme requirements",
      "Projects should build lasting systems or infrastructure, not one-time events",
      "One-time workshops, for-profit events, stipends, admin support and refreshments are not funded",
    ],
    documents: [
      "Online application form",
      "Detailed itemised budget statement",
      "After an award: a short report on how funds were used, with an expenditure outline, due 1 April of the following year",
    ],
    benefits: [
      "Awards of US$1,000 to US$5,000",
      "Up to 10 grants a year",
      "The top-scoring non-US winner may receive up to US$1,000 more to present at the annual convention, paid after attending and presenting",
    ],
    howToApply: [
      "Read the grant priorities. The board favours lasting, systems-level projects that strengthen behaviour analysis in a region.",
      "Plan a budget that itemises every expense and avoids ineligible costs.",
      "Complete the online form through “Apply Now” on the SABA grant page before 13 January 2027.",
      "The SABA Board of Directors reviews all applications.",
      "Applicants are notified in June 2027.",
      "Winners send a short spending report by 1 April of the following year.",
    ],
    about: [
      "The Society for the Advancement of Behavior Analysis (SABA) funds this grant to grow behaviour analysis around the world, especially where people and organisations lack resources. It is administered with the Association for Behavior Analysis International.",
      "It suits people with a university or institutional base who want to build programmes, training or research capacity in their own region. Projects that leave lasting infrastructure rank above single events.",
      "Each award is US$1,000 to US$5,000, and up to ten are made a year. The deadline is 13 January 2027, and you will hear in June 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mrc-capacity-building-clinical-research-training-fellowship-january-2027-round": {
    eligibility: [
      "You must be a registered healthcare professional, such as a nurse, midwife, pharmacist, doctor, dentist, vet or clinical psychologist",
      "You need a PhD or equivalent, usually awarded five or more years ago",
      "You should have done no substantial academic research since your PhD",
      "You must be at a suitable point in clinical training, with clear plans to finish specialty training",
      "You need the support of an eligible UK research organisation and plan to stay clinically active in the UK",
      "Doctors are expected to have completed MRCP exams or equivalent",
      "International applicants must be registered with a UK regulator such as the GMC or HCPC, or plan to be by the start date",
      "You cannot apply if you applied for an MRC fellowship in the last year or twice before",
    ],
    documents: [
      "Summary in plain English (550 words)",
      "Vision (750 words)",
      "Approach with a Gantt chart or diagram (2,800 words)",
      "Reproducibility and statistical design (500 words)",
      "Applicant capability in R4RI format (2,000 words)",
      "Career history (450 words), clinical activities and training (500 words), and career development (1,000 words)",
      "PhD details (75 words)",
      "Sponsor statements and mentor statements",
      "Host organisation support statement from the head of department (1,000 words)",
      "Resources and costs (1,000 words)",
      "Data management and sharing plan following the MRC template",
      "Facilities (250 words)",
      "Ethics and RRI, animal, GMO and human participation sections, as they apply",
      "Project partner letters of support as one PDF, if relevant",
      "Related applications and joint funder details, if relevant",
    ],
    benefits: [
      "MRC funds 80% of full economic cost and 100% of permitted exceptions",
      "No funding cap, but costs must be justified",
      "Covers your salary, research consumables, equipment, travel, training, data costs and NHS research costs where relevant",
      "Usually three years, never less than two, and up to four for patient-oriented projects",
      "Up to two clinical sessions a week, or four for craft specialties",
      "Up to 12 months can be spent at a second organisation, overseas or in industry",
      "Joint funding is available with some charities and royal colleges",
    ],
    howToApply: [
      "Check the eligibility rules and secure a UK host organisation and its research office.",
      "Start the application on the UKRI Funding Service. Je-S is not used.",
      "Fill in every section with the word limits, and add sponsor, mentor and head of department statements as text.",
      "Your research office checks and submits it. Only the lead organisation can submit, and it cannot be changed afterwards.",
      "The call closes at 4:00pm UK time on 13 January 2027. Late applications are not accepted.",
      "An eligibility check takes about four weeks. Shortlisted applicants are interviewed in 20 to 25 minutes, expected 30 June to 1 July 2027.",
      "Fellowships start between October 2027 and January 2028.",
    ],
    about: [
      "The Medical Research Council, part of UKRI, runs this fellowship to train clinicians who combine patient care with research. It is for healthcare professionals who already hold a PhD and now want to build a research career alongside clinical practice.",
      "What sets it apart is that there is no funding cap and you can keep clinical time. Costs must still be justified and offer value for money.",
      "The call opened on 21 October 2026 and closes at 4:00pm UK time on 13 January 2027. Interviews are expected on 30 June and 1 July 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "simons-foundation-fellows-to-faculty-award-2027-autism-neuroscience": {
    eligibility: [
      "You must hold a PhD, MD, MD/PhD or equivalent doctoral degree",
      "You must be in a non-independent, mentored position such as a postdoc",
      "You must not have accepted a tenure-track or equivalent offer before award notification",
      "You must not hold substantial PI-level funding such as an NIH R01 or a SFARI Pilot Award",
      "You must not hold other career development awards for transition to independence",
      "You can apply for no more than two years across this programme and its predecessors",
      "No citizenship requirement",
      "Simons Foundation and Flatiron Institute employees cannot apply",
    ],
    documents: [
      "Proposal narrative, up to 5 pages, on the SAM template",
      "Graphical abstract, up to 1 page",
      "Biosketch, up to 5 pages, plus a link to your publication list",
      "Personal statement, up to 1 page",
      "Optional note of up to 100 words on an atypical training path",
      "Mentored training confirmation letter from your institution",
      "Three confidential letters of reference, at least one from your current scientific mentor",
      "Budget for the two-year postdoctoral award",
      "Current and pending funding report",
      "Generative AI disclosure and affiliation disclosure",
      "Statement of changes (SFARI resubmissions only)",
      "Signing official and financial officer details",
    ],
    benefits: [
      "Faculty Research Award of US$200,000 a year for 3 years (US$600,000), including 20% indirect costs",
      "Optional Postdoctoral Award of US$110,000 a year for up to 2 years, from 1 September 2027",
      "The postdoctoral award includes an US$85,000 stipend, US$10,000 career development allowance and US$15,000 for health insurance and benefits",
      "The faculty award must be activated within 12 months of starting your faculty position",
    ],
    howToApply: [
      "Choose your area: SFARI, SCPAB or SCENE. Each area needs its own tailored application.",
      "Create an account in the Simons Award Manager (SAM) and click “Create Application” for that area.",
      "Complete the proposal tab, contacts, budget, and publications and funding sections.",
      "Invite three referees in SAM. They must accept, then upload their PDF letters before the deadline.",
      "Click “Send for Sign-off”. Your signing official then submits it. Contact them early.",
      "The deadline is 12:00 noon Eastern Time on 13 January 2027. Submission is impossible afterwards.",
      "Interviews run from 14 May to 16 June 2027 depending on area. Decisions come in early to mid-July, and awards start on 1 September 2027.",
    ],
    about: [
      "The Simons Foundation runs the Fellows-to-Faculty Award to help autism and neuroscience postdocs become independent faculty. It is offered through three programmes: SFARI, SCPAB and SCENE. The note says this is the last call for SCPAB.",
      "The award is built like a faculty job application. You describe your future lab, not a three-year project, and show you are ready to run one. It pairs a postdoctoral award with a larger faculty research award.",
      "The deadline is noon Eastern Time on 13 January 2027. Interviews are in May and June 2027, and decisions follow in early to mid-July.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "geneva-graduate-institute-master-s-financial-aid-2027-28": {
    eligibility: [
      "Awards are based on academic excellence, financial need and available funds",
      "You must apply for aid in the January round, together with your master’s admission application",
      "You need a bachelor’s degree from an accredited university, held or awarded before enrolment",
      "Admission decisions are made without regard to financial information",
      "Stipend holders must live in Switzerland or neighbouring France",
      "Income above CHF 32,000 in the academic year may reduce your aid",
    ],
    documents: [
      "Online master’s application with the financial aid request",
      "Proof of income, tax statements and bank statements",
      "Other relevant financial documents",
      "External scholarship offers, if you have any",
      "Transcripts and degree certificates",
      "Two or three referees, preferably academic (at least two letters are required)",
      "Motivation letter",
      "CV of one to two pages",
      "English proficiency at CEFR C1 or higher, such as IELTS 7.0 or TOEFL iBT 100+",
    ],
    benefits: [
      "Full or partial scholarship of up to CHF 20,000, for two years",
      "And/or a tuition reduction",
      "Stipends are paid monthly, and reductions are applied to your student account",
      "Master’s tuition is CHF 5,000 a year for Swiss residents and CHF 8,000 for non-residents",
    ],
    howToApply: [
      "Plan to apply in the January round. Master’s financial aid cannot be requested later.",
      "Submit your master’s application online by the deadline, 14 January 2027, with a CHF 100 fee. The aid section of the site gives 15 January, so confirm with the Admission Office.",
      "Request financial aid in the same application and upload your financial documents as PDFs.",
      "Referee letters are due one week later, on 21 January 2027. Upload all files online, not by email or post.",
      "Report any external scholarships. Do not contact donors or foundations yourself.",
      "The aid decision usually arrives with your admission letter, and it is final.",
      "For the second year, apply for renewal in April and May.",
    ],
    about: [
      "The Geneva Graduate Institute offers master’s financial aid to students in international affairs and development. It is awarded for academic excellence and financial need, and it is decided together with your admission.",
      "You do not fill in a separate scholarship form. Aid is requested inside the master’s application, and only the January round counts. Admission staff decide on merit without looking at your finances first.",
      "Awards go up to CHF 20,000 for two years, and the main deadline for September 2027 entry is 14 January 2027.",
    ],
  },

  // Checked 2026-12-05 against each call’s official page.
  "mipdal-erasmus-mundus-joint-master-in-intellectual-property-and-data-law-2027-28": {
    eligibility: [
      "You need a law degree of at least 240 ECTS (four years), or a law-related degree with at least 50% law courses",
      "Final-year students can apply if 80% of their credits are already proven, and get a conditional offer",
      "You should be a top student, roughly equal to UK upper second class honours",
      "The two countries where you study must differ from your country of residence when you enrol",
      "You need English at C1 for the English-taught tracks (B2+ only in exceptional cases), with a certificate under two years old at the start of studies",
      "Native speakers and graduates from listed English-, Spanish- or French-speaking countries are exempt from language proof",
      "Only applications complete by 15 January 2027 are considered for Erasmus Mundus scholarships",
    ],
    documents: [
      "CV (Europass format recommended)",
      "Copy of your ID card",
      "Degree certificates for all university studies",
      "Officially certified transcript with an official English translation",
      "Officially certified language certificate",
      "Statement of Purpose",
      "Academic reference letter on institutional letterhead (a professional reference if you left university at least three years ago)",
    ],
    benefits: [
      "Erasmus Mundus scholarships cover tuition and a monthly living allowance",
      "Up to 12 scholarships a year, and up to 60 over five years",
      "Scholarship holders do not pay the second-semester top-up fee at QMUL (£20,050) or Exeter (£12,000)",
      "Self-funded fees are €9,990 a year for EU and UK students and €11,990 for non-European students",
    ],
    howToApply: [
      "Check the language and degree rules on the MIPDaL admission page, and join an online admission clinic (4 January 2027, 3:00 pm CET) if you have questions.",
      "Create your account on the MIPDaL application portal at application.mipdal.eu.",
      "Upload all documents as PDFs, including your Statement of Purpose and one reference letter. Templates are optional.",
      "Submit a complete application by 15 January 2027 to be considered for a scholarship. Incomplete files are not evaluated.",
      "Applications without a scholarship request close on 15 March 2027, and late ones on 15 June 2027.",
      "If accepted, pay the non-refundable €700 first instalment (self-funded students), with the balance due 31 July.",
      "Check the portal or contact the coordinator for interview and result dates, which the page does not state.",
    ],
    about: [
      "MIPDaL is an Erasmus Mundus Joint Master in Intellectual Property and Data Law, taught across several European universities. It trains lawyers for a field that sits between innovation, technology and data protection.",
      "It suits law graduates with strong grades who are ready to study in two different countries. The programme uses a portal-based application, and only complete files are passed on for review.",
      "Competition for scholarships is intense, with 541 applications for the 2026/2027 intake. The scholarship deadline is 15 January 2027. Later rounds exist, but they carry no scholarship.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "international-machine-learning-competition-imlc-2026-27-qualification-round": {
    eligibility: [
      "You are a current high school or university student of any level; no machine learning experience is needed",
      "Gap-year students who plan to start university soon can also enter",
      "You compete in one of three age groups: Junior (10th grade and below, under 16), Youth (11th to 13th grade, or 16 and older) or Senior (first year of university and above, or 19 and older)",
      "Your group is set by your age or grade on 13 December 2026",
    ],
    howToApply: [
      "Solve the qualification problems online at your own pace, alone or in a group. You do not need to solve every problem.",
      "Write up your solutions and submit them as PDF or picture files through the official submission form on imlco.org by 13 December 2026, 23:59 UTC. There is no separate registration and no entry fee.",
      "Aim for the qualifying score for your group: 15, 17 or 20 points depending on age group.",
      "Check your result on 28 December 2026. Qualifiers can then register for the Pre-Final Round, which costs €12 (financial aid and fee waivers are available).",
      "Pre-Final: a research paper is released on 22 January 2027, followed by a supervised 60-minute exam between 24 and 26 January 2027. The Final Round exam is on 23 February 2027 and results come out on 1 March 2027.",
    ],
    about: [
      "The International Machine Learning Competition (IMLC) is an independent educational programme, run mostly online by a team based in Germany. It teaches students how machine learning works by having them solve problems, from the basics up to current research, and is meant to supplement the school curriculum rather than replace other competitions.",
      "It is open to school and university students of any level, with no experience required, in three age groups: Junior, Youth and Senior. The Qualification Round is online and at your own pace, so you can work alone or with friends, and entry is free.",
      "The Qualification Round closes on Sunday 13 December 2026 at 23:59 UTC, with results on 28 December. Qualifiers move on to a Pre-Final exam in late January 2027 and a timed Final Round on 23 February 2027. Everyone who takes part gets a participation certificate, and top finalists earn Gold, Silver or Bronze Honours.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "ihs-ai-and-the-workforce-faculty-research-grant-program-2027-up-to-us-20-000": {
    about: [
      "The Institute for Humane Studies (IHS) funds scholars who study how artificial intelligence changes work. This request for proposals backs long-term research on employment, productivity, occupational change, economic opportunity and innovation, and it especially welcomes interdisciplinary projects.",
      "It is for academic faculty whose research fits these topics. Grants go up to $20,000, with larger awards possible for exceptional projects. Money can pay for conference travel with a scheduled presentation, archival research travel, research assistants, datasets, LLM subscriptions, journal submission fees and book publication costs. Living expenses, hardware, retroactive costs and overhead are not covered.",
      "IHS expects results such as peer-reviewed papers, policy white papers or shareable research databases. Applications close on 15 December 2026 through the IHS online form, and decisions are announced on 15 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "icts-tifr-s-n-bhatt-memorial-excellence-fellowship-2027-summer-research-programme-bengaluru": {
    about: [
      "The S. N. Bhatt Memorial Excellence Fellowship is a summer research programme at the International Centre for Theoretical Sciences (ICTS-TIFR) in Bengaluru. It places science, mathematics and engineering students with ICTS faculty and postdoctoral fellows to work on frontier research.",
      "It is open to Indian and foreign students: undergraduates who will have finished their third or fourth year by May 2027, exceptional undergraduates who will have finished their second year, and master’s students who are not in their final year. Research areas cover five physical and natural science areas and four mathematical science areas. Selected students receive a stipend and accommodation, and the programme normally runs from mid-May to mid-July.",
      "Apply online through the ICTS portal by 15 December 2026, 5:00 PM IST. Your referees have until 31 December 2026 to send their letters. Applications are reviewed in January and results are announced in February 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "allianz-x-social-shifters-movenow-social-innovation-challenge-2026-us-90-000": {
    about: [
      "The Allianz MoveNow Social Innovation Challenge is run by Allianz together with Social Shifters, a Scottish charity. It backs youth-led social and environmental startups and projects, especially from underserved communities, with grant funding, leadership learning and exposure. The total prize pool is $90,000.",
      "You enter in one of three focus areas: Financial Confidence in the Digital Economy, Closing the Health Gap, or Community-Led Climate Resilience. Founders must be aged 18 to 30 and must lead the venture. Awards of $5,000 and $10,000 are given, $30,000 per category. Finalists also get free founder support, learning materials and an Allianz business mentor.",
      "Submissions close on 18 December 2026 at 5pm UTC, through the challenge’s awards platform. Scoring runs from 25 January to 26 February 2027, finalists are announced in March, live pitching happens in May, and grants are allocated in June.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "fao-champion-award-2027-us-50-000": {
    about: [
      "The FAO Champion Award is the highest honour given by the Food and Agriculture Organization of the United Nations. It recognises actions with a transformative impact on food security and the 2030 Agenda, and it carries a cash prize of USD 50,000.",
      "Members, institutions and individuals can be nominated. Nominations are proposed by national, regional or global institutions and go through the FAO Representative in the country (or the Regional or Subregional Representative where there is none), who passes them to the Awards Secretariat. A nominee should show a significant contribution to FAO’s goals, advocacy that led to large-scale adoption of measures, or large programmes that cut poverty, hunger and malnutrition sustainably.",
      "The call opens in November 2026 and closes in December 2026. Screening takes place in January and February 2027 and the selection in March 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "fao-award-for-achievement-2027-us-10-000": {
    about: [
      "The FAO Award for Achievement recognises outstanding performance by individuals or institutions that have had a real impact in running programmes related to FAO’s work. This includes fisheries, forestry, climate, land and water, and animal and plant health.",
      "Any entity or individual can be nominated, including FAO teams and employees, for outstanding technical cooperation or humanitarian work at country level. National or regional institutions send proposals to the FAO Representative, or to the Regional or Subregional Representative where there is none. FAO Representatives and UNDP Resident Representatives can also nominate. The award covers work from the biennium before the current one.",
      "The call for nominations opens in November 2026 and closes in December 2026, with screening in January and February 2027. The FAO Director-General presents the award at a ceremony during World Food Day.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "digital-humanism-fellowship-2027-28-iwm-vienna-eur-3-400-a-month": {
    about: [
      "The Digital Humanism Fellowship is run by the Institute for Human Sciences (IWM) in Vienna and funded by the Austrian and Polish governments. It supports research on how technology and humankind interact, in three areas of AI: (geo)politics, society and culture. Projects that simply use digital tools for humanities research are not eligible.",
      "It is open to academics from any discipline and country who are enrolled in a doctoral programme or hold a PhD obtained no more than four years before the deadline. Fellows spend three consecutive months in Vienna between September 2027 and June 2028. The stipend is EUR 3,400 a month for postdocs and EUR 2,750 for doctoral candidates, and it covers living, travel, insurance and research costs. Fellows also get an office and lunches on workdays.",
      "Four fellowships are awarded, one reserved for a researcher with Polish citizenship. Applications close on 14 January 2027 at 23:59 CEST, and applicants are told the result by 30 April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "hertie-school-human-rights-scholarship-master-of-international-affairs-berlin": {
    about: [
      "The Human Rights Scholarship is a full scholarship from the Hertie School in Berlin for students of its Master of International Affairs (MIA). It is for applicants of any nationality who want to protect human rights within global governance and politics. At least two scholarships are offered, each worth €39,500.",
      "You cannot apply until you hold an admission offer, and you may apply for only one full scholarship per year. Recipients are also eligible for the TSH Talent Foundation Changemaker Scholarship. Shortlisted candidates are interviewed by a faculty member.",
      "MIA admission deadlines are 1 December (Early Bird), 15 January for non-EU/EEA applicants and 15 February for EU/EEA applicants. You then have two weeks after your offer to submit the scholarship application.",
    ],
    howToApply: [
      "Apply for the Master of International Affairs through the Hertie School’s standard application. Deadlines: 1 December (Early Bird), 15 January for non-EU/EEA applicants, 15 February for EU/EEA applicants.",
      "Wait for your admission offer. You cannot apply for scholarships before you are admitted.",
      "Within two weeks of the offer, open the Funding Application and apply for the Human Rights Scholarship. You may apply for only one full scholarship per year.",
      "Upload a one-page personal statement on your interest in human rights and how the Hertie School could support it.",
      "If shortlisted, attend an interview with a faculty member.",
      "Send questions to studentfunding@hertie-school.org.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  // Checked 2026-12-07 against each call’s official page.
  "novo-nordisk-foundation-postdoc-fellowship-for-research-abroad-2027-bioscience-and-basic-biomedicine": {
    eligibility: [
      "PhD obtained within 5 years of the fellowship start date (PhD students can apply with a supervisor declaration)",
      "At least one first-author paper accepted or published",
      "Considerable prior link to the Danish education or research community, such as a Danish master’s degree, PhD or several years of research at a Danish institution",
      "A clear intention of returning to Denmark after the stay abroad",
      "Support from the lab head at the foreign host institution",
      "A Danish research institution that will employ you and administer the grant",
      "If a postdoc stay abroad has already started, it must be under 1 year at the time of application",
    ],
    documents: [
      "Application submitted online through the NORMA system",
      "Project description, budget and applicant CV and publication list entered in the application tabs",
      "Hosting letter from the Danish administering institution, signed by the head of the institute",
      "Support letter from the institution abroad, signed by the head of the laboratory",
      "Short CV of the head of the laboratory abroad (max 2 pages)",
      "If still completing the PhD: statement from your PhD supervisor confirming completion before the fellowship starts",
      "All uploads in PDF format",
    ],
    benefits: [
      "Up to DKK 4.75 million per grant, about DKK 1.2 million per year",
      "Total of up to DKK 9.5 million available, up to two fellowships in 2027",
      "Fellowship of up to 4 years: 2-3 years abroad plus up to 1 year in Denmark",
      "Final year of funding paid only once the fellow returns to Denmark",
    ],
    howToApply: [
      "Read the application guidelines linked from the Novo Nordisk Foundation call page; they list what the application must contain.",
      "Apply through the Foundation’s online application system using the “Apply” button on the call page. The call opened on 28 October 2026.",
      "Submit before 12 January 2027, 2:00 pm Copenhagen time.",
      "Results are announced in May 2027. Grant questions go to the Foundation’s Grant Management team.",
    ],
    about: [
      "The Novo Nordisk Foundation Postdoc Fellowship for Research Abroad helps promising young researchers in bioscience and basic biomedicine go abroad from Denmark for research training and then return. Up to two fellowships are awarded in 2027, worth up to DKK 4.75 million each.",
      "Each fellowship pays for 2 to 3 years at a university, hospital or research institution abroad, followed by up to a year of reintegration at a Danish institution. The final grant year is paid only if the fellow returns to Denmark.",
      "Apply through the Foundation’s online system between 28 October 2026 and 12 January 2027, 2:00 pm Copenhagen time. Results are announced in May 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "imperial-college-business-school-advisory-board-scholarship-2027-28-full-time-mba": {
    howToApply: [
      "Apply for the Full-Time MBA at Imperial College Business School. There is no separate scholarship application.",
      "You must be self-funded, with exceptional academic merit, a record of professional achievement and genuine financial need that would otherwise stop you enrolling.",
      "Submit a strong GMAT or GRE score and professional references with your MBA application.",
      "If you receive an offer, you are invited to complete a video assessment as part of scholarship selection.",
    ],
    about: [
      "The Advisory Board Scholarship at Imperial College Business School covers full tuition fees for the Full-Time MBA, for Home and Overseas students alike. It is built for people with exceptional academic merit and a track record of professional achievement who could not otherwise afford to enrol.",
      "There is no separate scholarship form. You apply for the MBA, include a strong GMAT or GRE score and professional references, and must be self-funded. Offer holders are invited to a video assessment as part of the selection.",
      "Scholarship decisions follow the MBA admission rounds, so apply early. The listing deadline is 12 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "weidenfeld-hoffmann-scholarships-and-leadership-programme-2027-28-university-of-oxford": {
    howToApply: [
      "Choose a new full-time graduate course at Oxford on the eligible list, and check that you are ordinarily resident in an eligible country.",
      "In the University of Oxford Scholarships section of the graduate application form, select the Weidenfeld-Hoffmann Scholarships and Leadership Programme. MBA applicants tick the scholarship box in the funding section.",
      "Upload the 2027/28 Weidenfeld-Hoffmann Scholarships Statement with your application, using the template on the official page.",
      "Submit by your course’s December or January deadline. Applications after that are not considered for the scholarship.",
      "If shortlisted, take part in an interview, likely online in April 2027.",
    ],
    about: [
      "The Weidenfeld-Hoffmann Scholarships and Leadership Programme at the University of Oxford supports graduates and professionals from developing and emerging economies who could not otherwise fund Oxford study. Scholars also join a leadership programme alongside their degree.",
      "Your course must be a new full-time graduate programme on the eligible list, and you must show a link between your subject and a career that improves public life in your home country or region. Deferred offers for 2027–28 and current Oxford students (other than existing scholars) are not eligible. The award covers course fees and a living-cost grant.",
      "You apply through the Oxford graduate application form by your course’s December or January deadline, with a scholarship statement. Interviews for shortlisted candidates are likely in April 2027. Chevening-Weidenfeld-Hoffmann applicants apply through the Chevening website.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "ice-research-and-development-enabling-fund-2026-27-call": {
    about: [
      "The Institution of Civil Engineers (ICE) Research and Development Enabling Fund backs projects that benefit its members and the wider infrastructure community. It is open to anyone working on such projects, at any stage of their career.",
      "ICE assesses applications on whether they answer its current calls and how likely the project is to be delivered. If an application succeeds, funding is released as key project milestones are met.",
      "The fund reopened on 1 November 2026 and closes on 30 December 2026. After that date a panel reviews all eligible applications together. The fund’s terms document sets out the eligibility rules and application guidelines.",
    ],
    howToApply: [
      "Read the Research and Enabling Fund terms on the ICE website to check your project qualifies.",
      "Show how your project benefits ICE members and the infrastructure community, and how it answers the current calls.",
      "Submit the application form between 1 November and 30 December 2026.",
      "The panel reviews all eligible applications after the closing date. Funding is released as you reach agreed project milestones.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "ku-leuven-master-mind-scholarship-2027-28": {
    benefits: [
      "Tuition of about €1,200 a year (EEA tariff)",
      "€10,750 in total for the full programme",
      "One year for a 60 ECTS master’s or two years for a 120 ECTS master’s",
      "Three scholarships are available",
    ],
    howToApply: [
      "Submit a complete application for an eligible KU Leuven master’s programme by 15 January 2027, 23:59 CET. Applications opened on 15 October 2026.",
      "Attach the KU Leuven Scholarships & Master Mind Candidacy Form to your application under the document type “Annexe”.",
      "Register your scholarship candidacy in the online registration tool before the same deadline.",
      "Take any required English test before 15 January 2027; results can be added later.",
      "If you are nominated you are told by 10 March 2027 and must send a one-minute motivational video by 16 March 2027.",
      "Results are posted on the website at the end of March. No personal message means you were not selected.",
    ],
    about: [
      "The Master Mind Scholarship is funded by the Flemish Ministry of Education and Training for outstanding international students taking a master’s degree in Flanders or Brussels. It is open to all nationalities, and the details are marked as preliminary until January 2027.",
      "You must be admitted to an eligible KU Leuven master’s programme and have a high GPA from a previous degree earned outside Flanders. The scholarship pays about €1,200 a year in tuition and €10,750 in total for the programme, and three are available. Selection looks at academic results, awards, motivation, experience and leadership.",
      "One application also puts you in the running for the Inspiring the Outstanding Scholarship and, if your nationality qualifies, the KU Leuven ASEAN, Africa and Central and South America scholarships. Deadline: 15 January 2027, 23:59 CET.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "barcelona-school-of-economics-ramon-areces-scholarships-2027-28-master-s-in-economics-or-finance": {
    howToApply: [
      "Apply to your BSE master’s programme (Economics or Finance) and submit your completed application before 15 January 2027. Everyone who does is considered for all funding; later applicants compete only for what is left.",
      "There is no separate funding form. Send the standard documents: transcripts, diploma, passport, CV, statement of purpose, English proof and two referee letters, and pay the €100 non-refundable application fee.",
      "Funding offers are made only to applicants who first receive an admission offer. The admissions team emails the decision and any financial award.",
      "To accept, pay the reservation fee, which is due even if you receive funding.",
    ],
    about: [
      "The Ramón Areces Foundation funds full-fee scholarships for the Economics and Finance master’s programmes at the Barcelona School of Economics (BSE). They are part of BSE’s merit-based funding, which comes from public and private sponsors and BSE’s own resources.",
      "Only applicants with outstanding academic records receive a financial offer, and only after being admitted. BSE’s merit funding includes tuition waivers of 25%, 50%, 75% or 100% and a limited number of fully funded scholarships, and about €550,000 is awarded each year.",
      "Apply before 15 January 2027 to be considered for all funding. Funding decisions arrive with your admission decision by email.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "clark-university-presidential-scholarship-2027-bachelor-s-worcester-usa": {
    benefits: [
      "Full tuition for all four years",
      "On-campus housing and meals for all four years",
    ],
    howToApply: [
      "Apply for admission to Clark University as a first-year student by the university’s deadline. There is no separate application for the Presidential Scholarship.",
      "The scholarship committee considers all admitted students, based on your admission application, not financial need.",
      "Finalists are invited to interview.",
      "Merit scholarship recipients are told at the time of admission.",
      "For deadlines and details for international students, contact the Office of Financial Assistance at finaid@clarku.edu.",
    ],
    about: [
      "The Presidential Scholarship is Clark University’s top merit award, given to about five exceptional students each year. It covers full tuition plus on-campus housing and meals for all four years at Clark in Worcester, Massachusetts, whatever your family’s finances.",
      "Awards are based on academic achievement and leadership potential. You cannot apply separately: the committee reviews everyone admitted, so your admission application is your scholarship application. Finalists are invited to interview.",
      "Recipients are notified at the time of admission. The listing deadline is 15 January 2027, so submit a complete admission application by then.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "icma-scholarship-programme-2027-online-capital-market-diplomas-for-africa-asia-pacific-and-latin-america": {
    eligibility: [
      "You are a citizen of a country in Africa, Asia Pacific or Latin America",
      "You are aged 19 to 30 when you apply",
      "You have a good level of education, which need not be a university degree",
      "You are interested in financial markets and have good English",
      "You may be a student, already working in finance, or looking to move into it",
    ],
    documents: [
      "Completed 2027 application form, with the diploma you want marked",
      "500-word statement on your background, why you should receive a scholarship and how the diploma supports your career plans",
      "CV with nationality, country of residence and full contact details",
      "Passport or national ID card",
      "Academic records and proof of education",
      "Two reference letters, with the referees’ contact details",
    ],
    benefits: [
      "Full course and exam fees for one ICMA Diploma, studied online over 12 months",
      "Choice of Debt Capital Markets, Securities & Derivatives, Financial Market Operations or Sustainable Finance",
      "ICMA pays exam fees once per level; you must pass the foundation and advanced exams to continue",
    ],
    howToApply: [
      "Download the 2027 application form and choose your diploma: Debt Capital Markets, Securities & Derivatives, Financial Market Operations or Sustainable Finance.",
      "Write your 500-word statement and prepare your CV, ID, academic records and two reference letters.",
      "Send everything in a single email to scholarships@icmagroup.org by 15 January 2027. Incomplete applications are not considered or answered.",
      "Selection takes place in the last two weeks of January 2027, and shortlisted candidates may be invited to a virtual interview.",
      "Winners are announced by 5 February 2027. If you hear nothing, you were not selected; ICMA does not give feedback.",
    ],
    about: [
      "The ICMA Scholarship Programme is run by the International Capital Market Association. Launched in 2021, it gives 15 scholarships each year to junior or early-career market professionals who could not otherwise afford a financial qualification.",
      "It is for citizens of Africa, Asia Pacific and Latin America aged 19 to 30. The scholarship pays the full course and exam fees for one ICMA Diploma, studied online over 12 months through self-study and virtual classes. You must pass the foundation and advanced exams to keep it.",
      "Send a complete application by email by 15 January 2027. Selection happens in late January and winners are announced by 5 February 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "nucphys-erasmus-mundus-joint-master-in-nuclear-physics-2027-29-scholarship": {
    about: [
      "NucPhys is a two-year, 120 ECTS joint European master’s in nuclear physics. It began in 2017–18 and is now in its last Erasmus Mundus project, which started in 2025–26. Six universities run it: Sevilla, Barcelona, Caen Normandie, Complutense de Madrid, Padova and Catania, with about 30 associated research institutions and companies.",
      "Applicants apply for the 2027–2029 intake through the Student Application Form linked from the programme website; the application procedure is on the site’s application and admission pages.",
      "The application period for 2027–2029 closes on 15 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "telme-erasmus-mundus-joint-master-in-foreign-language-learning-for-a-multicultural-and-inclusive-environment-2027-29-scholarship": {
    about: [
      "TELME is a two-year, 120 ECTS Erasmus Mundus Joint Master that trains you to teach, design and manage foreign language learning in multicultural and inclusive settings. Five universities run it: Rennes 2 (France), Åbo Akademi (Finland), Limerick (Ireland), Burgos (Spain) and Adam Mickiewicz in Poznań (Poland). Graduates earn two national master’s degrees from two host universities.",
      "EU scholarships pay €1,400 a month for up to 24 months towards travel, visa, installation and living costs; about 12 scholarships are expected for each cohort. Health and accident insurance is covered for all enrolled students. You should reach B2 level in both languages of your chosen track.",
      "Applications open on 3 October 2026 and close on 10 January 2027 for entry in September 2027. Apply through master-telme.fr, with a separate application for each language track.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "cambridge-africa-climate-collaborative-research-fund-2026-27-call": {
    benefits: [
      "Research Catalyst Grant: up to £25,000",
      "Research Project Grant: up to £80,000",
      "Workshop Grant: up to £50,000",
    ],
    howToApply: [
      "Form a pair: one applicant at the University of Cambridge and one at an African university, both at post-doctoral level or above. All disciplines are eligible.",
      "Read the Guidance for Applicants 2026-27 and the FAQs for the full eligibility rules.",
      "The Cambridge applicant registers through the online form using a @cam.ac.uk email address, then invites the Africa-based applicant, who registers and edits the form with them.",
      "Choose your grant type: Research Catalyst, Research Project or Workshop.",
      "Submit by 15 January 2027. If you are eligible but cannot register, email africaclimatecollaborative@cambridge-africa.cam.ac.uk.",
    ],
    about: [
      "The Africa Climate Collaborative Research Fund is run by Cambridge-Africa at the University of Cambridge. It starts or strengthens research partnerships that tackle key challenges in climate resilience and sustainability.",
      "Applications come from pairs of researchers at post-doctoral level or above, one at Cambridge and one at an African university, in any discipline. There are three grant types: a Research Catalyst Grant of up to £25,000, a Research Project Grant of up to £80,000 and a Workshop Grant of up to £50,000.",
      "The Cambridge applicant registers first and invites their African partner to join the form. The deadline is 15 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "sage-impact-entrepreneurship-europe-2027-grants-of-us-10-000-to-us-50-000-for-software-startups": {
    about: [
      "The Sage Impact Entrepreneurship Program, run with Village Capital, supports early-stage startups building business software that helps small and medium-sized businesses become more sustainable, inclusive and efficient. In 2027 it will support 55 startups across Europe and the US, split into a Core Cohort and a lighter Community Cohort.",
      "Your startup must be a for-profit company with headquarters or operations in France, Germany, Portugal, Spain or the UK, a working product, less than US$1.5 million raised in equity, at least one full-time founder in those countries and a clear social or environmental focus. Core Cohort grants are US$50,000 for the top two peer-selected startups, US$25,000 for the next two and US$10,000 for the rest, plus workshops, mentoring and two years of Sage products.",
      "Applications opened on 23 November 2026 and close on 15 January 2027. Selection runs January to February, the cohort is announced in March 2027 and the Core Cohort starts with a virtual sprint week on 6 to 8 April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "discovery-foundation-awards-for-healthcare-in-rural-and-underserved-areas-2027-south-africa": {
    documents: [
      "Application form for the award you want (Individual, Institutional or Distinguished Visitor)",
      "The Discovery Foundation application guide booklet, which lists the criteria for each award",
    ],
    howToApply: [
      "Download the Discovery Foundation application guide and read the criteria for the award you want.",
      "Choose one of the three Rural and Underserved Areas awards: Individual (specialist training for MMed registrars and senior doctors), Institutional (a one-year grant to build training and capacity) or Distinguished Visitor (grants to institutions serving rural communities, with clinicians giving guidance and mentorship).",
      "Download and complete the application form for that award.",
      "Submit it by 15 January 2027, following the submission route given in the guide.",
    ],
    about: [
      "The Discovery Foundation funds specialised healthcare training, academic medicine and research in South Africa, with a focus on rural and underserved areas. It makes its awards each year to doctors and institutions in the public healthcare sector.",
      "The Rural and Underserved Areas awards come in three types. The Individual award supports specialist training, including for MMed registrars and senior doctors. The Institutional award is a one-year grant to an institution that builds training and capacity in rural or underserved areas. The Distinguished Visitor award gives grants to institutions that serve these communities, with clinicians providing guidance and mentorship.",
      "The application deadline for all three rural awards is 15 January 2027. The Academic Fellowship and Sub-specialist awards closed earlier, on 30 October 2026.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "letje-lips-amsterdam-merit-scholarship-llams-2027-28": {
    documents: [
      "Complete Master’s application in SIS, including proof of English",
      "LLAMS application form, sent to you in mid-February",
      "If selected: certified diploma or graduation statement and final transcripts by 1 August 2027",
    ],
    benefits: [
      "Four tuition fee scholarships of €23,500",
      "One full-ride scholarship of €40,000",
    ],
    howToApply: [
      "Submit your complete application for a one-year, non-selective, English-taught Master’s at the Graduate School of Humanities in SIS by 15 January 2027, 23:59 CET, and say you want to be considered for the LLAMS. Late or incomplete applications are not considered.",
      "Wait for your conditional admission and LLAMS shortlisting, which come by 15 February 2027.",
      "In mid-February, conditionally admitted candidates who opted in get an invitation to the LLAMS application form. Submit it within two weeks.",
      "Say in the questionnaire whether you want the tuition scholarship, the full-ride scholarship or both.",
      "If selected, send your certified diploma and final transcripts by 1 August 2027. The outcome is announced by mid-May 2027.",
    ],
    about: [
      "The Letje Lips Amsterdam Merit Scholarship (LLAMS) is offered by the Graduate School of Humanities at the University of Amsterdam for the 2027–28 academic year. It gives four tuition fee scholarships of €23,500 and one full-ride scholarship of €40,000 to outstanding students from outside the EU/EEA.",
      "You must be a non-EU/EEA national, a first-time student at a Dutch university, and apply for a one-year, non-selective, English-taught Master’s at the Graduate School of Humanities. Research and Dual Master’s are not eligible. You cannot hold another scholarship, must enrol full time by 31 August 2027, and must be able to pay housing and immigration fees before you arrive.",
      "Apply for your Master’s in SIS by 15 January 2027, 23:59 CET, and opt in to the LLAMS. Shortlisted students complete a short LLAMS form, and the outcome is announced by mid-May 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-tianjin-university-2027": {
    documents: [
      "Scanned bachelor’s and master’s diplomas (or a pre-graduation certificate)",
      "Notarised bachelor’s and master’s transcripts",
      "Passport copy (ordinary passports must be valid beyond September 2027)",
      "Chinese or English language certificate",
      "Study experience resume with continuous dates from senior high school",
      "Acceptance letter from a Tianjin University supervisor",
      "Study or research plan of at least 1,000 words (PhD plans signed by the Chinese supervisor)",
      "Two recommendation letters from professors or associate professors, in Chinese or English",
      "Foreigner physical examination form completed after 30 September 2026",
      "Non-criminal record certificate valid within six months (fresh graduates may give a good conduct certificate from their university)",
      "If you are in China now: visa copy and a good conduct certificate from your university",
      "PhD applicants: published papers or a formal acceptance notice",
      "Notarised translations of any document not in Chinese or English",
    ],
    benefits: [
      "Tuition waiver and on-campus accommodation",
      "Monthly living allowance of 3,000 RMB (master’s) or 3,500 RMB (PhD)",
      "Comprehensive medical insurance",
      "Master’s: 2 to 3 years; PhD: 3 to 5 years of scholarship",
    ],
    howToApply: [
      "Apply on the China Scholarship Council website (csc.edu.cn/laihua) with Agency Number 10056 and select Type B.",
      "Download the scholarship application form after you submit the CSC application.",
      "Complete the online application in the Tianjin University application system (tju.at0086.cn/student) and upload all documents by 15 January 2027.",
      "Check your email for interview notices between 15 January and 31 March 2027. Missing an interview counts as withdrawing.",
      "CSC reviews applications in June and admission results and JW201 forms are issued from 1 to 31 July 2027. Registration is in late August to early September 2027.",
    ],
    about: [
      "Tianjin University admits international students to master’s and PhD programmes under the Chinese Government Scholarship, Type B (High-Level Postgraduate Program), which is run with the China Scholarship Council. The scholarship waives tuition, provides on-campus accommodation and medical insurance, and pays 3,000 RMB a month to master’s students or 3,500 RMB a month to PhD students.",
      "You must be a non-Chinese citizen with a bachelor’s degree and be under 35 for a master’s, or hold a master’s degree and be under 40 for a PhD. Chinese-taught programmes need HSK 5 with 180 or more; English-taught programmes need TOEFL 80 or IELTS 6.0 unless you are exempt. A supervisor’s acceptance letter is required.",
      "Apply to both the CSC and the university by 15 January 2027. The university reviews and interviews from 15 January to 31 March, and results are issued in July 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "leiden-children-s-rights-scholarship-1-advanced-ll-m-international-children-s-rights-2027-28": {
    benefits: [
      "Two scholarships of €17,900 each, towards the €22,900 tuition fee, for one year",
      "Not a full scholarship: non-EEA students must still show proof of funds for their visa or residence permit",
    ],
    howToApply: [
      "Apply online for admission to the LL.M. Advanced Studies in International Children’s Rights, pay the €100 application fee and upload a valid English test result with your programme motivation letter.",
      "In uSis, open the scholarship tab, say you are applying for the Children’s Rights Scholarship 1 and upload a separate scholarship motivation letter.",
      "In that letter give your uSis student number, your financial situation, why you cannot study without funding, why you are applying and how you will pay the rest of the tuition and living costs.",
      "Click “submit” by 1 February 2027. Your scholarship is only processed once your admission application, scholarship application and fee payment are all complete.",
      "Decisions are announced in the first week of May 2027.",
    ],
    about: [
      "The Children’s Rights Scholarship 1 is a Leiden University scholarship for students admitted to the LL.M. Advanced Studies in International Children’s Rights who could not study without financial help. Recipients are expected to go home after graduating and use what they learned to improve children’s rights there.",
      "You must be a national of a country ranked medium (113 to 151) or low (152 to 189) on the UNDP Human Development Index, show a lack of financial means and have strong motivation for the programme. Priority goes to applicants from single-parent families or families receiving social assistance. Two scholarships of €17,900 are given towards the €22,900 tuition fee.",
      "The deadline is 1 February 2027 and decisions are announced in the first week of May.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "kuiper-overpelt-study-fund-ll-m-advanced-studies-in-international-children-s-rights-leiden": {
    benefits: [
      "€20,000 towards the €22,900 tuition fee, for one year",
      "Does not cover all study costs: non-EEA students must still show proof of funds for their visa or residence permit",
    ],
    howToApply: [
      "Apply online for admission to the LL.M. Advanced Studies in International Children’s Rights, pay the €100 fee, upload a valid English test result and a programme motivation letter.",
      "In uSis, open the scholarship tab, say you are applying for the Kuiper-Overpelt Study Fund and upload a separate scholarship motivation letter.",
      "In that letter give your uSis student number, your financial situation, why you cannot study without support, why you are applying and how you will pay the rest of your costs (travel, housing, living).",
      "Submit both letters as separate documents and click “submit” by 1 February 2027. Applications are processed only when your admission application, scholarship application and fee payment are complete.",
      "Sign a letter of intent saying you will go home after graduating. Results are announced in the first week of May 2027.",
    ],
    about: [
      "The Kuiper-Overpelt Study Fund at Leiden University helps talented students from developing countries take the LL.M. Advanced Studies in International Children’s Rights, so they can later contribute to civil society, government or development in their home countries.",
      "You must be a national of a country ranked medium (113 to 151) or low (152 to 189) on the UNDP Human Development Index, meet the programme’s admission criteria, lack the means to study without the scholarship and have firm intention to return home after graduation. You cannot hold another scholarship. The fund pays €20,000 towards the €22,900 tuition fee.",
      "Apply for admission and the fund together by 1 February 2027. Results come in the first week of May.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "university-of-st-andrews-international-excellence-scholarship-2027-undergraduate": {
    benefits: [
      "Full tuition fees, paid each year for the length of the undergraduate programme (one award)",
    ],
    howToApply: [
      "Apply for a 2027 undergraduate course at St Andrews. You do not need an offer before you apply for the scholarship.",
      "Wait for your My Application login details, which can take at least two working days.",
      "In My Application, open Scholarships and Funding and complete the University of St Andrews International Undergraduate Scholarships form by 27 January 2027.",
      "Include a statement of motivation of up to 2,000 characters, one academic reference and one personal reference, each one A4 page. The referees must be different people, and the personal referee cannot be a family member or close friend.",
      "Outcomes are expected in the week of 17 March 2027 and appear under “View my applications” in My Application.",
    ],
    about: [
      "The International Excellence Scholarship at the University of St Andrews pays full tuition fees for one outstanding overseas-fee student starting a first-year undergraduate place in 2027, for the length of the programme. Direct entry into year two counts, but transfers do not, and Medicine and the BA International Honours joint courses with William and Mary are excluded.",
      "Selection is based on academic merit. You need one academic reference, one personal reference and a statement of motivation of up to 2,000 characters, and recipients are expected to join the Student Ambassadors Scheme.",
      "The application period opened on 17 August 2026 and closes on 27 January 2027. Outcomes are expected in mid-March 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "bocconi-artificial-intelligence-scholarship-2027-28-msc-in-artificial-intelligence": {
    benefits: [
      "Tuition and fee waivers of 100%, 60% or 20%; in some cases the support may cover the full programme cost",
      "Renewable each year based on merit",
    ],
    howToApply: [
      "Apply for the MSc in Artificial Intelligence at Bocconi. There is no separate form for this scholarship.",
      "Complete the “Bocconi4Access to Education 2027–2028” application, which Bocconi strongly encourages so it can assess your case fully, especially if you have financial need.",
      "Results are communicated together with other funding benefits, and timing depends on your admission session. Follow the instructions you receive to accept the award.",
      "Pay the first instalment of tuition. It is refunded by the end of December if you meet the merit requirements.",
    ],
    about: [
      "The Artificial Intelligence Scholarship is funded by Fondazione Compagnia di San Paolo and supports students of Bocconi’s MSc in Artificial Intelligence who show strong maths and science skills and a commitment to tackling societal challenges in technology, medicine and social fields.",
      "Up to half of enrolled MSc in AI students can receive it, with tuition and fee waivers of 100%, 60% or 20%. Awards go to students with outstanding academic merit, whatever their finances, or to meritorious students who declare financial need. Students with declared need get priority. Awards can be renewed each year on merit.",
      "There is no separate application, but Bocconi strongly encourages the Bocconi4Access to Education application. The listing deadline is 26 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "eso-summer-research-programme-2027-six-weeks-in-garching-travel-and-living-allowance-covered": {
    about: [
      "The ESO Summer Research Programme gives university students in astronomy or astrophysics six weeks of research experience working alongside astronomers at ESO Headquarters in Garching, Germany. It is fully funded and the 2027 programme runs from 28 June to 6 August.",
      "It is open to promising university students from any country who are not yet enrolled in a PhD programme, with priority for students from ESO Member States, Australia and Chile. ESO covers travel to and from Garching, arranges shared accommodation with utilities included and pays a living allowance. Activities include lectures, a mini-workshop, a planetarium visit and an ELT instrumentation visit.",
      "Apply through the ESO Recruitment Portal. You are responsible for any visa you need to work in Germany for the six weeks. Questions go to summerresearch@eso.org.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "cuhk-maics-diversity-inclusion-scholarship-2027-28-ma-intercultural-studies": {
    eligibility: [
      "You apply for the MA in Intercultural Studies at CUHK for 2027–28, and must already have applied through the Graduate School online system and paid the application fee",
      "The scholarship is for members of groups that are underrepresented in postgraduate programmes in Hong Kong",
      "Priority goes to applicants with financial need who are citizens of Belt and Road countries in Southeast Asia, South Asia, the Middle East, Latin America or Africa",
      "You should be a leader or trailblazer in cultural work",
      "Doctoral research plans in Cultural Studies or related fields are welcome",
    ],
    documents: [
      "Application number from the CUHK Graduate School online application",
      "Scholarship application form (PDF on the scholarship page)",
      "Portfolio of work, such as critical, scholarly or creative samples, or press articles about your achievements",
    ],
    benefits: [
      "Full tuition scholarship of HK$190,000 per year",
      "Monthly cost-of-living stipend of HK$9,000 (HK$90,000 in total), paid from the first semester",
    ],
    howToApply: [
      "Apply for the MA in Intercultural Studies through the CUHK Graduate School online system and pay the application fee. You get an application number.",
      "Download the scholarship application form from the MAICS scholarship page and fill it in.",
      "Upload the form and your portfolio of work in the Graduate School online system by 15 January 2027.",
      "Shortlisted applicants are invited to a panel interview.",
      "Results are announced by March 2027. For questions, email maics@cuhk.edu.hk.",
    ],
    about: [
      "The Department of Cultural and Religious Studies at The Chinese University of Hong Kong runs the MA in Intercultural Studies (MAICS). Its Diversity and Inclusion Scholarship opens the programme to people from groups that are underrepresented in Hong Kong’s postgraduate courses.",
      "The award is a full tuition scholarship of HK$190,000 a year plus a HK$9,000 monthly stipend. Priority goes to applicants with financial need from Belt and Road countries in Southeast Asia, South Asia, the Middle East, Latin America and Africa. It is judged on academic record, work portfolio, financial need and potential to contribute.",
      "Apply to the programme first, then send your scholarship materials by 15 January 2027. Interviews follow for shortlisted candidates, with results by March 2027. The department may leave the scholarship unawarded if no suitable candidate is found.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "turku-collegium-for-science-medicine-and-technology-tcsmt-call-2027": {
    eligibility: [
      "Postdoctoral Researcher (4 positions): your doctorate must be no more than five years old at the deadline. Documented career breaks, such as parental leave or long illness, can extend this.",
      "Postdoctoral applicants must have completed their doctorate by the end of the application period.",
      "Junior Group Leader / Collegium Researcher (4 positions): your doctorate should ideally be 3 to 9 years old at the deadline, with similar exceptions for career breaks.",
      "Junior Group Leader applicants need significant postdoctoral research experience abroad.",
      "Previous TCSMT postdocs and Collegium Researchers cannot reapply to the same position type.",
      "You can apply for only one position type in a round.",
    ],
    documents: [
      "Motivation letter (for Junior Group Leader, include your plans for building your own group)",
      "Research plan summary, maximum 2 pages",
      "CV, maximum 2 pages",
      "Publication list with your 5 most important publications marked",
      "Doctoral certificate, with an English translation if it is not in English, Finnish or Swedish",
      "ORCID iD link, preferred host faculty or department, research field and international research connections (entered in the form)",
      "Letter of support, only if you are invited to interview (postdoctoral applicants)",
    ],
    howToApply: [
      "Choose your position type (Postdoctoral Researcher or Junior Group Leader) and open its link on the University of Turku Talentti system.",
      "Fill in the electronic form with your ORCID iD link, preferred host faculty or department, research field and international research connections.",
      "Upload all documents as PDF files. You do not need an academic portfolio, even if the system suggests one.",
      "Submit before 15 January 2027 at 16:00 Finnish time. You get a confirmation and can edit until the deadline.",
      "Eligibility checks happen in January 2027 and evaluation in February to March. Interviews and final selection take place in April 2027.",
    ],
    about: [
      "The Turku Collegium for Science, Medicine and Technology (TCSMT) at the University of Turku in Finland brings together early-career researchers across science, medicine and technology. It recruits postdoctoral researchers and junior group leaders.",
      "The 2027 call offers four postdoctoral positions and four junior group leader or collegium researcher positions. Postdocs should have a recent doctorate. Group leaders should be 3 to 9 years past the doctorate with significant experience abroad.",
      "Applications close on 15 January 2027 at 16:00 Finnish time and late submissions are not considered. Selection finishes in April 2027, and positions start between 1 September and 1 December 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "dlg-frontier-food-systems-award-2027": {
    eligibility: [
      "Early Stage category: startups on the market for less than five years that are still in an early development or funding phase.",
      "Scale-up category: companies active for five to ten years with market-ready or commercially deployed solutions and clear potential for international scaling.",
      "Your solution should be an international agrifood innovation for livestock.",
    ],
    documents: [
      "Key company information",
      "Short elevator pitch",
      "Description of your unique selling proposition",
      "A specific sustainability metric",
    ],
    benefits: [
      "Prize of €10,000 in each category (Early Stage and Scale-up)",
      "Live pitch on stage at the Inhouse Farming – Feed and Food Convention, CCH Hamburg",
    ],
    howToApply: [
      "Choose your category: Early Stage or Scale-up.",
      "Complete the online application with your company information, elevator pitch, unique selling proposition and a specific sustainability metric.",
      "Submit by 15 January 2027. DLG and the jury review entries in January and February.",
      "Nominated companies are announced in March 2027.",
      "Nominees pitch live and are judged on 21 to 22 April 2027 in Hamburg.",
    ],
    about: [
      "DLG, the German Agricultural Society, created the Frontier Food Systems Award to spotlight international agrifood innovations. It rewards companies that make livestock production and food systems more sustainable.",
      "The award is for startups and scale-ups. Early Stage companies have been on the market for under five years. Scale-ups are five to ten years old with market-ready solutions. Each category wins €10,000.",
      "An independent jury judges innovation, competitive advantage, market and scaling potential, and sustainability and impact. Entries close on 15 January 2027, and finalists pitch live in Hamburg on 21 to 22 April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "mentora-scholars-transformative-leadership-academy": {
    eligibility: [
      "You must be a U.S. or Canadian undergraduate, or have completed your degree within the past year.",
      "Graduating seniors must check their commencement date against the in-person Residential Immersion (17 to 28 May 2027). If there is a clash, contact the program.",
      "You must complete the virtual Core Curriculum to attend the Residential Immersion.",
    ],
    benefits: [
      "Full scholarship from the Mentora Foundation covering program cost, tuition, room and board",
      "No application fee",
      "Scholars pay their own travel and incidental expenses",
    ],
    howToApply: [
      "Optionally attend a virtual or in-person information session.",
      "Complete the online application form through the Apply Now link on the Mentora Scholars page.",
      "Apply by the final deadline of 17 January 2027. Applications are reviewed on a rolling basis, and the early priority date was 8 November 2026, so apply as soon as you can.",
      "If admitted, complete the virtual Core Curriculum (about 10 to 11 hours) between February and April 2027.",
      "Attend the 12-day Residential Immersion at the Scarritt Bennett Center, Nashville, from 17 to 28 May 2027.",
      "Questions go to lauren.decker@mentora.institute.",
    ],
    about: [
      "Mentora Institute runs the Mentora Scholars program, also called the Transformative Leadership Academy. It is funded by the Mentora Foundation and gives students a fully paid leadership experience with no application fee.",
      "It is for U.S. and Canadian undergraduates and recent graduates. You start with a virtual Core Curriculum of about 10 to 11 hours from February to April 2027, then spend 12 days together in Nashville.",
      "The final deadline is 17 January 2027. Applications are reviewed on a rolling basis, so early applicants have an advantage.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "henan-university-chinese-government-scholarship-2027-28-type-b": {
    eligibility: [
      "You must be a non-Chinese citizen in good health.",
      "Master’s applicants need a bachelor’s degree and a strong academic record, and must be 35 or younger.",
      "Doctoral applicants need a master’s degree or higher and must be 40 or younger.",
      "Applicants should generally be overseas students. Outstanding final-year undergraduate and master’s students may also be recommended.",
      "Chinese-taught programs: HSK Level 5 with at least 180 points. If you earned a degree from a Chinese university taught in Chinese, you do not need HSK.",
      "English-taught programs: native or official English speakers are exempt. Others need IELTS 6.5 or a new TOEFL score of 86 or higher.",
      "You cannot apply if you have already applied to another university through the CSC system.",
      "You cannot hold other government or university scholarships, except one-time awards.",
    ],
    documents: [
      "The application materials listed in the ZIP file and Annexes 1 to 3 on the Henan University notice",
      "Materials uploaded online must match your original documents",
    ],
    benefits: [
      "Tuition waiver",
      "Free on-campus housing",
      "Living allowance",
      "Comprehensive medical insurance for international students",
    ],
    howToApply: [
      "Register and apply online in the CSC Study in China system (studyinchina.csc.edu.cn), choosing program type Category B and institution code 10475.",
      "Also register and apply in the Henan University International Student Online Service System (henu.17gz.org).",
      "Submit both applications by 17 January 2027 and make sure your uploaded materials match your originals.",
      "Pass the School of International Education preliminary review, then the academic department expert review. Strong candidates may get a remote interview or written test.",
      "The university sends its recommendation list to the China Scholarship Council, which makes the final selection.",
      "Admission results, the Admission Notice and the JW201 visa form arrive before the end of July 2027. Contact admissions@henu.edu.cn with questions.",
    ],
    about: [
      "Henan University in China offers Chinese Government Scholarships for 2027/28 under the Category B (High-Level Postgraduate) route, run with the China Scholarship Council. It supports international students for master’s and doctoral study.",
      "The scholarship is for non-Chinese citizens with a bachelor’s degree (master’s, age 35 or under) or a master’s degree (doctorate, age 40 or under). You need HSK 5 for Chinese-taught programs, or IELTS 6.5 or TOEFL 86 for English-taught ones.",
      "Apply in two online systems by 17 January 2027. Results come before the end of July 2027. Once admitted, you cannot change your major, study period or language of instruction.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "innoenergy-masters-energy-impact-scholarships-2027-round-2": {
    eligibility: [
      "You must apply to an InnoEnergy Masters+ programme.",
      "Energy Impact Scholarships need no separate application. All applicants are considered automatically.",
      "For the Diversity, Equity and Inclusion, Entrepreneurship or Digital Champions routes, you must be admitted and choose one route. You can apply for only one.",
      "Scholarships are limited, and an offer of admission does not guarantee one.",
      "For the Master’s in Advanced Energy Systems and AI, full waivers are limited to nationalities eligible under the Digital Europe agreement. UK applicants are not eligible for waivers.",
    ],
    documents: [
      "Short motivation video explaining why you should receive the scholarship",
      "Evidence of your entrepreneurial experience (Entrepreneurship route only)",
      "Proof of English, due by 17 January 2027",
    ],
    benefits: [
      "Full waiver of the participation fee: €19,000 per year for non-EU applicants, or €9,000 per year for EU/EEA/UK/Swiss citizens",
      "Partial Energy Impact waiver for non-EU students: €4,000 per year, so you pay €15,000",
      "Partial Diversity, Entrepreneurship or Digital Champions waiver for non-EU students: €5,000 per year, so you pay €14,000",
      "Waivers cover the participation fee only, not living costs, accommodation or insurance",
    ],
    howToApply: [
      "Start your application through the Start your application link on the InnoEnergy Masters+ site (Round 2 opened 5 November 2026).",
      "If you want a profile-based scholarship, select one route in your application: Diversity, Equity and Inclusion, Entrepreneurship or Digital Champions.",
      "Upload your short motivation video and, for Entrepreneurship, evidence of your experience.",
      "Submit by 23:59 Amsterdam time on 17 January 2027, with proof of English.",
      "Results are announced on 2 March 2027. After admission and accepting your offer, pay the €295 registration fee by 31 March 2027.",
    ],
    about: [
      "InnoEnergy Masters+ is a set of European master’s programmes in energy, backed by EIT InnoEnergy. Its scholarships cut the participation fee for students who show strong potential to make an impact in the energy transition.",
      "Energy Impact Scholarships need no extra form, because every applicant is considered. Three full scholarships are available per eligible programme, and 12 full scholarships go to the Diversity, Entrepreneurship and Digital Champions routes.",
      "Round 2 for the 2027 intake closes on 17 January 2027. Results come on 2 March 2027. Decisions are final and cannot be appealed.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "mitra-erasmus-mundus-joint-master-in-transnational-migrations-2027-29-scholarship": {
    eligibility: [
      "Bachelor’s degree (180 ECTS) in social sciences, humanities, law or foreign languages",
      "Other disciplines may be admitted with relevant professional experience",
      "B2 or higher in both French and English; a degree taught entirely in one language can serve as proof",
      "Language certificates must be no more than 5 years old",
      "Erasmus Mundus scholarship eligibility depends on your nationality (Erasmus+ eligible countries)",
    ],
    documents: [
      "Academic transcripts",
      "Bachelor’s degree",
      "European-format CV",
      "Motivation letter",
      "Draft project in MITRA",
      "English and French proficiency certificates (dated within 5 years)",
      "Short video about yourself",
      "Passport or ID card",
      "Photo",
      "Accommodation certificate or residence permit",
      "Certificate from your place of work, study or training",
    ],
    benefits: [
      "Erasmus Mundus scholarship of €1,400 per month for 24 months, limited number available",
    ],
    howToApply: [
      "Apply on the online platform at application.master-mitra.eu between 16 October 2026 and 17 January 2027 (Paris time).",
      "Upload every required document, including your language certificates and video. Incomplete applications are not considered.",
      "Apply for the Erasmus Mundus scholarship as part of this same master’s application; there is no separate form.",
      "Pre-selected candidates are invited to an oral interview on Zoom in February 2027.",
      "The admission jury meets in March 2027 and results are published in April 2027. Courses start in September 2027.",
    ],
    about: [
      "MITRA is a two-year Erasmus Mundus joint master’s in transnational migrations, led by the University of Lille with partners including Cork, Brussels (ULB), Granada, Istanbul and Dakar. It is a bilingual, interdisciplinary social sciences programme on international migration and its effects on societies.",
      "It suits graduates in social sciences, humanities or law who work comfortably in both French and English. You move between study locations in and outside Europe and combine classes with fieldwork.",
      "Applications for the 2027–29 cohort run from 16 October 2026 to 17 January 2027. Interviews follow in February and results come in April, with courses starting in September 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "eesic-erasmus-mundus-joint-master-2027-29-engineering-for-environmental-sustainability-and-international-cooperation": {
    eligibility: [
      "First-cycle degree of at least 180 ECTS in civil and/or environmental engineering or a closely related field",
      "Other bachelor’s degrees accepted with enough credits in maths, physics and chemistry, civil-environmental or structural engineering",
      "Final-year students can apply if the degree is finished by 30 June 2027 (non-EU) or 31 July 2027 (EU)",
      "English at CEFR B2: IELTS B2, TOEFL iBT with no skill below 18, FCE, Pearson, Oxford B level, or an official university statement that English was the language of teaching",
      "Scholarship holders must study full time; past EMJM scholarship holders are not eligible",
    ],
    documents: [
      "Passport or ID copy (personal information pages only)",
      "Detailed CV in English, preferably Europass",
      "Bachelor’s degree copy if already awarded (official translation if not in English)",
      "Transcript of records with courses, credits, grades, GPA and grade range (official translation if not in English)",
      "English proficiency certificate",
      "Motivation statement, written in the online form",
      "Optional: up to three referees who submit their own references",
      "Optional: extra certificates of studies, experience or merit",
      "Optional: personal video of up to 2 minutes in English, shared by open Google Drive link",
    ],
    benefits: [
      "Scholarship of €1,400 per month for the full programme (up to 24 months), covering tuition and mandatory costs",
      "Some scholarships are reserved for specific world regions",
      "Non-scholarship students pay €8,000 per year; top-ranked ones may get a 75% reduction (€2,000 per year)",
    ],
    howToApply: [
      "Open the call for applications on eesic.eu/admission and apply through the online application portal before 18 January 2027.",
      "Fill in the form, including your motivation statement, and upload your passport, CV, degree, transcripts and English certificate.",
      "Add up to three referees if you wish; they send their references themselves.",
      "Upload academic records by the 18 January 2027 deadline. If your degree is unfinished you get conditional admission.",
      "Shortlisted candidates are interviewed by the Joint Selection Committee. Questions go to eesic@unitn.it.",
    ],
    about: [
      "EESIC is a two-year, 120 ECTS Erasmus Mundus joint master’s run by the University of Trento, Instituto Superior Técnico in Lisbon and Universitat Politècnica de València. It trains engineers in environmental sustainability and international cooperation.",
      "It is for graduates in civil or environmental engineering and related fields. Some scholarships are set aside for applicants from regions such as the Western Balkans, Asia, Sub-Saharan Africa and Latin America.",
      "The 2027–29 call closes on 18 January 2027. Selection looks at grades, motivation, references, experience and an interview.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "international-short-film-festival-oberhausen-2027-73rd-edition-competitions": {
    eligibility: [
      "Films must be completed after 1 January 2026",
      "One film can enter one competition at a time; duplicates are not accepted",
      "International Competition: up to 35 minutes, produced outside Germany (co-productions allowed), German festival premiere required",
      "German Competition: up to 45 minutes, produced in Germany, no premiere rule",
      "NRW Competition: up to 45 minutes, made in North Rhine-Westphalia",
      "MuVi (music videos): up to 15 minutes, German director or production, rights holder authorisation for the music",
    ],
    documents: [
      "Completed online entry form for the right competition (International, German or MuVi form)",
      "Preview link to your film",
      "Valid email address for the result",
      "Music rights authorisation (MuVi only)",
    ],
    benefits: [
      "Almost €45,000 in prize money across the five competitions",
      "Selected filmmakers are invited to the festival in Oberhausen, 27 April to 2 May 2027",
    ],
    howToApply: [
      "Choose the right competition and its entry form on the festival website; submissions are online only.",
      "Fill in the form and add a preview link. Use the German form for German, NRW and children’s and youth entries.",
      "Submit by 18 January 2027 (22 February 2027 for MuVi). The date of receipt counts and there are no extensions.",
      "The first five films per submitter are free; each film from the sixth costs €20.",
      "Committees preview all films and results are emailed in mid-March 2027.",
    ],
    about: [
      "The International Short Film Festival Oberhausen is one of the world’s oldest short film festivals. Its 73rd edition runs from 27 April to 2 May 2027 and awards almost €45,000 across five competitions.",
      "The call is open to filmmakers with short films completed after 1 January 2026. Competitions cover international, German, NRW, children’s and youth films, and music videos (MuVi).",
      "Oberhausen is a nominating festival for the European Film Award and a qualifying festival for the short film Oscars and BAFTAs. The main deadline is 18 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "national-oxford-uehiro-prize-in-practical-ethics-2027": {
    eligibility: [
      "Full- or part-time undergraduate or graduate student at any UK university",
      "Any subject",
      "One essay of up to 2,000 words on a topic in practical ethics",
    ],
    documents: [
      "One essay of up to 2,000 words",
    ],
    benefits: [
      "Category winners receive £500",
      "Runners-up receive £200",
      "Winning essays may be considered for the Journal of Practical Ethics",
    ],
    howToApply: [
      "Write one essay of up to 2,000 words on a practical ethics topic.",
      "Email it to admin@uehiro.ox.ac.uk by 23:00 on Monday 18 January 2027.",
      "Finalists are told in the week starting 22 February 2027; two undergraduate and two graduate papers are shortlisted.",
      "Finalists present their papers publicly on Tuesday 16 March 2027 at 17:30, and winners are chosen at that event.",
    ],
    about: [
      "The Uehiro Oxford Institute runs this national essay prize to encourage students to think seriously about practical ethics. It is open to undergraduates and graduates at any UK university, in any subject.",
      "You send one essay of up to 2,000 words on any topic in practical ethics. Four finalists, two undergraduate and two graduate, must present and defend their ideas in public.",
      "Submit by 18 January 2027. The final event is on 16 March 2027, with £500 for each category winner and £200 for runners-up.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "iese-master-in-research-in-management-and-phd-fellowship-fall-2027": {
    eligibility: [
      "Open to full-time study starting in the fall 2027 semester",
      "GMAT or GRE score required",
      "TOEFL or IELTS English score required",
      "Fellowship holders must work as research assistants at least 10 hours a week from the second year",
    ],
    documents: [
      "GMAT or GRE scores",
      "TOEFL or IELTS scores",
      "University transcripts and diplomas",
      "Two letters of recommendation",
      "Updated photo",
      "Statement of purpose or motivation letter",
      "Research interests",
      "Fellowship form",
    ],
    benefits: [
      "Full tuition waiver of €30,000",
      "Tax-free stipend for five years, subject to academic progress",
      "Average net stipend of about €1,500 per month",
      "Tuition includes medical insurance",
    ],
    howToApply: [
      "Apply only through IESE’s online system, Embark. First round deadline is 20 January 2027 (11:59 PM CET); second round is rolling until 20 February 2027.",
      "Upload your test scores, transcripts, statement, research interests and photo, and complete the fellowship form.",
      "Two recommenders submit letters of recommendation.",
      "The Pre-Committee reviews complete files and invites some to interview, in Barcelona or by video.",
      "Decisions are posted in Embark: February for round one, March for round two. Accept by email within 15 days.",
    ],
    about: [
      "IESE Business School in Barcelona runs the Master in Research in Management, the first stage of its PhD in Management. It trains students for academic research careers.",
      "Admitted students receive a fellowship: a full €30,000 tuition waiver and a tax-free stipend of about €1,500 a month for five years, with research assistant duties from the second year.",
      "The first round closes on 20 January 2027 with interviews in January and February. A second round runs until 20 February 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "st-leonard-s-college-world-leading-doctoral-scholarships-2027-28-student-led": {
    eligibility: [
      "Must have applied for a PhD or doctoral programme at St Andrews",
      "Must not already hold or be enrolled in a doctorate elsewhere",
      "Not applying for a joint degree with another institution",
      "Research must fit the University’s world-leading theme",
      "Open to Scotland, rest of UK and overseas fee status, full or part time",
      "Start date between August 2027 and May 2028",
      "Assessed on academic merit; you must decline if you win another fully funded scholarship",
    ],
    documents: [
      "University transcripts, including interim transcripts for pending degrees",
      "Research proposal, or a personal statement if your course application did not need one",
      "CV or résumé",
    ],
    benefits: [
      "Full tuition fee award",
      "Annual stipend at the University rate (£20,467 in 2026–27; 2027–28 rate due by end of December 2026)",
      "Funding for 3.5 years full time or 7 years part time",
      "Not covered: visa fees, Immigration Health Surcharge, IELTS fees, travel to the UK",
    ],
    howToApply: [
      "Submit your postgraduate research course application first. You do not need an offer.",
      "Log in to My Application (login details arrive within three working days).",
      "Go to Scholarships and Funding and complete the form University of St Andrews Postgraduate Research Scholarships by 20 January 2027.",
      "This one form considers you for the World-Leading Doctoral Scholarships. Household income details are optional.",
      "Results appear on My Application in the week of 29 March 2027, with an award letter if successful.",
    ],
    about: [
      "The Graduate School at St Leonard’s College funds up to six full doctoral scholarships at the University of St Andrews. They support exceptional students whose research contributes to the University’s world-leading theme.",
      "The student-led route is for applicants who bring their own research topic, across many Schools. Supervisor-led scholarships need a separate application.",
      "Applications opened on 19 August 2026 and close on 20 January 2027. Notification is in the week of 29 March 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "bayer-foundation-scientific-fellowships-2027-international-research-stays": {
    eligibility: [
      "Master’s, PhD or medical students",
      "Students in Germany must do their placement in a second country",
      "Students outside Germany must work at a German research institution",
      "Project must start on or after 1 August 2027 and end by 31 December 2028",
      "Application and documents in English",
    ],
    benefits: [
      "Up to €10,000 in funding",
      "Fellowship of up to six months",
    ],
    howToApply: [
      "Apply through the online portal (not by email) between 10 November 2026 and 18 January 2027, 23:59 CET.",
      "Prepare all documents in English and follow the 2027 fellowship guidelines on the Bayer Foundation site.",
      "Submit before the portal closes.",
      "You are notified of the outcome by 1 April 2027.",
    ],
    about: [
      "The Bayer Foundation supports young scientists with fellowships for research stays abroad. The 2027 call funds international placements of up to six months and up to €10,000.",
      "It is for master’s, PhD and medical students. Students in Germany go abroad; students elsewhere come to a German research institution.",
      "Applications open from 10 November 2026 to 18 January 2027 and results come by 1 April 2027. Projects start from 1 August 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "nanjing-university-chinese-government-scholarship-2027-type-b-high-level-postgraduate-program": {
    eligibility: [
      "Non-Chinese citizens in good physical and mental health",
      "Master’s applicants hold a bachelor’s degree and are under 35",
      "Doctoral applicants hold a master’s degree and are under 40",
      "Chinese-taught programmes: HSK 4 (natural sciences, engineering, medicine) or HSK 5 (arts, social sciences, business)",
      "English-taught programmes: IELTS 6.0, TOEFL 85, TOEFL Essentials 9 or Duolingo 100",
      "Applicants graduating in 2027 must give a pre-graduation certificate and finish by July 2027",
      "Not open to students who hold another Chinese scholarship for 2027-2028",
    ],
    documents: [
      "Academic transcripts (doctoral applicants: bachelor’s and master’s)",
      "Highest diploma certificate",
      "Two recommendation letters from professors or associate professors",
      "HSK, or IELTS/TOEFL/Duolingo result for English-taught programmes",
      "Personal statement on the NJU template",
      "Physical examination report on NJU’s form, done within 6 months",
      "Passport information page",
      "Non-criminal record certificate, issued within 6 months",
      "Master’s dissertation abstract (doctoral applicants)",
      "Portfolio (Architecture and Urban Planning applicants)",
      "Publication list and representative papers (optional)",
      "Notarised translation of any document not in Chinese or English",
    ],
    benefits: [
      "Tuition waived",
      "Monthly stipend of RMB 3,000 (master’s) or RMB 3,500 (doctoral)",
      "Free international dormitory housing for the scholarship period",
      "Duration of 2-3 years for master’s and 4 years for doctoral",
    ],
    howToApply: [
      "Between 1 November 2026 and 20 January 2027, register in NJU’s online application system at nju.17gz.org and activate your account by email.",
      "Select CSC Scholarship Type B as the programme type, fill in every section and upload all documents, then submit.",
      "NJU gives feedback on the initial review within 3 working days. Fix any problems and resubmit before the deadline.",
      "Passing applications go to the schools for assessment in late February 2027. Pre-admission letters follow in the first half of March 2027.",
      "Before 17 March 2027, apply on the CSC website (studyinchina.csc.edu.cn) with Agency No. 10284 and Program Type B, and upload your pre-admission letter. Missing this date counts as giving up.",
      "CSC makes the final decision. NJU emails the result. New students register in early September 2027.",
    ],
    about: [
      "The Chinese Government Scholarship Type B lets Nanjing University nominate its own high-level postgraduate students. NJU reviews applications first, then passes selected students to the China Scholarship Council for the final decision.",
      "It is for international students who want a master’s or doctorate at NJU, in Chinese-taught or English-taught programmes. You must meet the language requirement for your programme, and the page is clear that applicants who do not will not be accepted.",
      "Applications are open from 1 November 2026 to 20 January 2027. After NJU’s pre-admission letter in March, you must also apply on the CSC website before 17 March 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "edinburgh-ukri-ai-cdt-in-biomedical-innovation-phd-september-2027-entry": {
    eligibility: [
      "Open regardless of nationality or domicile",
      "Fujifilm-linked projects are limited to applicants with UK home fee status",
      "Must show English proficiency through a degree certificate or an approved English test",
      "Entry qualifications follow the University of Edinburgh’s requirements by country",
      "Applicants not shortlisted at first may still be considered if places remain after the first interview round",
    ],
    documents: [
      "Online personal statement in four parts: motivation and career (300 words), technical and domain readiness (400), collaboration, communication and ethics (350), optional additional factors (150)",
      "Education details for up to two relevant degrees, with grades",
      "Two referees with name, job title, organisation and institutional email",
      "Research proposal exercise of up to two pages, extending a current AI4BI PhD project",
      "CV without a photo or personal details such as age or race",
      "Degree certificates and transcripts, including interim transcripts and any exchange transcripts",
      "Translations of non-English documents (certification not needed at this stage)",
      "Research and engagement outputs, 100 words each (optional)",
    ],
    benefits: [
      "At least 12 fully funded four-year studentships",
      "Tuition fees covered",
      "Stipend of £21,805 (2026/27)",
      "Individual budget for travel and research costs",
      "Allowances for sick pay, maternity leave and other needs",
    ],
    howToApply: [
      "Read the programme structure and the attributes the CDT looks for. An online info session runs on 8 December, 10:00-11:00, with registration required.",
      "Prepare your CV, transcripts, certificates, referee details and the two-page proposal. Missing documents mean rejection before review.",
      "Submit the online form by 13:00 UK time on 20 January 2027. Referees are only contacted if you are shortlisted.",
      "Shortlisting results come by 12 February. If shortlisted, read the 2027 project list, pick your projects and email the primary supervisor with your CV.",
      "Attend your interview between 1 and 5 March 2027.",
      "If you are offered a place, submit your documents through the University’s EUCLID portal, including an English language certificate.",
    ],
    about: [
      "The UKRI AI Centre for Doctoral Training in Biomedical Innovation (AI4BI) is based at the University of Edinburgh. It trains PhD students to use AI to tackle problems in medicine and biology.",
      "It is open to applicants of any nationality. Studentships last four years and are fully funded, with a stipend, fees and a research budget. Some Fujifilm-linked projects need UK home fee status and early contact with the project team.",
      "Applications close at 13:00 UK time on 20 January 2027. Shortlist news arrives by 12 February and interviews run from 1 to 5 March.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "eureka-globalstars-call-with-japan-2026": {
    eligibility: [
      "Project must have a civilian purpose",
      "Consortium must include companies from at least one Eureka country and from Japan",
      "No single organisation or country can hold more than 70% of the project budget",
      "Japanese applicant must be an unlisted start-up, SME or mid-sized company with main R&D in Japan and a Japan-resident principal investigator",
      "Japanese applicant must show R&D spending of at least 5% of net sales and is generally within about 10 years of founding",
      "Universities and research institutes can join as subcontractors or research partners",
      "Partner-country rules vary, so check your own country’s section and national funding body",
    ],
    benefits: [
      "Japanese start-ups and SMEs can receive a NEDO grant of up to two thirds of eligible costs, capped at 100 million yen per project",
      "European partners are funded through their national or regional funding bodies",
    ],
    howToApply: [
      "Contact your national funding body early and check your country’s rules and national deadline. Some are earlier than the central one.",
      "Create an account on the Eureka Globalstars application portal, one per consortium, between 7 October 2026 and 20 January 2027.",
      "Complete one application form in English for the consortium, and have each partner fill in a partner form.",
      "The Japanese partner must also file a national application through J-Grants by 12:00 noon Japan time on 20 January 2027.",
      "National funding procedures run from 26 April 2027, and projects are expected to start in August 2027.",
    ],
    about: [
      "Eureka is an intergovernmental network that backs market-driven innovation across borders. Globalstars extends that support to partners outside Europe, and this call links European companies with Japanese ones through the Japanese agency NEDO.",
      "It is for small companies, start-ups and their research partners who want to build a joint innovation project with a Japanese company. Each side applies for funding through its own national route.",
      "Applications open on 7 October 2026 and close on 20 January 2027. National funding decisions follow from 26 April 2027, with projects due to start around August 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "hiv-science-geneva-2027-media-scholarship-programme-ias-2027-and-hivr4p-2027-fully-covered": {
    eligibility: [
      "Aged 18 or over at the time of the conference",
      "Journalists, media or communications specialists, or social media creators",
      "Social media creators must work in the HIV response or related fields, or have strong ties to key populations, with over 30,000 followers across listed platforms",
      "Applications must be in English; machine translation is fine and imperfect English is not penalised",
      "You can apply for the media scholarship or the general scholarship, not both",
    ],
    benefits: [
      "Covers attendance at both HIVR4P 2027 and IAS 2027 in Geneva",
      "Number of scholarships is limited and full support is not guaranteed",
    ],
    howToApply: [
      "Create or log in to your account on the HIV Science Geneva 2027 conference site.",
      "Open the media scholarship form and describe your background, experience, motivation and the expected benefit to your community.",
      "Submit it in English by 23:59 CET on 20 January 2027.",
      "Results are emailed to all applicants by the end of March 2027. Do not book travel before you hear, as earlier costs are not reimbursed.",
    ],
    about: [
      "HIV Science Geneva 2027 brings together HIVR4P 2027 (10-12 July) and IAS 2027 (12-15 July). It is organised by the International AIDS Society. The media scholarship helps reporters and communicators attend and cover the science.",
      "It is for journalists, communications specialists and social media creators who want to tell accurate HIV stories to their audiences. A limited number of places are offered, and it is separate from the general scholarship.",
      "Applications close at 23:59 CET on 20 January 2027, with results by the end of March.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "milena-jesenska-fellowship-for-journalists-2027-28-iwm-vienna-eur-3-400-a-month": {
    eligibility: [
      "Professional journalists from across Europe, including Armenia, Azerbaijan, Georgia and Turkey",
      "Cultural journalists, broadly defined, with several years of print, broadcast or online experience",
      "Outstanding professional record; entry-level journalists and students are rejected",
      "One fellowship application per academic year",
      "Previous fellows must wait three academic years before reapplying",
    ],
    documents: [
      "Motivation letter",
      "Project description (max 550 characters including spaces)",
      "Project proposal (max 7,500 characters including spaces) covering objectives, state of research, methods and work plan",
      "CV with publication list",
      "Two recommendation letters, at least one from an editor, fellow journalist or publisher",
      "All in English, combined into one PDF with Latin-character file names",
    ],
    benefits: [
      "EUR 3,400 per month for a three-month term",
      "Free office space, internet, research facilities, administrative services and workday lunches at the IWM",
      "Fellows pay their own living, travel, housing and insurance from the stipend",
    ],
    howToApply: [
      "Prepare your motivation letter, project description, project proposal and CV with publications in English, and merge them into one PDF with Latin-character file name.",
      "Submit through the online form on the IWM call page by 23:59 CET on 20 January 2027. Email applications are not considered.",
      "After you apply, a webform is sent so your two recommenders can submit their letters directly.",
      "A jury selects finalists. You are notified by email by 30 April 2027, without feedback.",
      "The fellowship is a three-month stay in Vienna between September 2027 and June 2028.",
    ],
    about: [
      "The Milena Jesenská Fellowship is run by the Institute for Human Sciences (IWM) in Vienna, in cooperation with ERSTE Stiftung. It gives experienced journalists time away from deadlines to work on a project.",
      "It is for cultural journalists from across Europe, including the South Caucasus and Turkey, with several years of experience. Fellows work for three months at the IWM, with an office and research facilities.",
      "The deadline is 23:59 CET on 20 January 2027, and the fellowship takes place between September 2027 and June 2028.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "lesia-ukrainka-junior-visiting-fellowship-2027-28-iwm-vienna": {
    eligibility: [
      "Humanities or social sciences scholars enrolled in a doctoral programme, or with a PhD gained no earlier than 20 January 2023",
      "Projects on global issues in culture, society or politics with reference to Ukraine, especially feminism, literary history, anti-imperialism, and illness and disability",
      "Candidates based in Ukraine are preferred",
      "One fellowship in this round prioritises transformation, historical change and reconstruction",
      "One fellowship application per academic year; past fellows wait three academic years",
    ],
    documents: [
      "Motivation letter",
      "Project description (max 550 characters including spaces)",
      "Project proposal (max 7,500 characters including spaces) with objectives, state of research, methods and work plan",
      "CV with publication list",
      "Two recommendation letters, submitted directly by recommenders before the deadline",
      "All in English, combined into one PDF with Latin-character file names",
    ],
    benefits: [
      "EUR 3,400 per month for postdocs, or EUR 2,750 per month for doctoral candidates",
      "Four-month term at the IWM in Vienna",
      "Free office space, internet, research facilities, administrative services and workday lunches",
    ],
    howToApply: [
      "Write your motivation letter, short project description, project proposal and CV with publications, in English.",
      "Merge everything into one PDF with Latin-character file names.",
      "Apply through the online form on the IWM call page by 23:59 CET on 20 January 2027. Email applications are not accepted.",
      "Make sure your two recommenders submit their letters directly before the deadline.",
      "A jury selects finalists. You are told by email by 30 April 2027, without feedback.",
    ],
    about: [
      "The Lesia Ukraïnka Fellowship is offered by the Institute for Human Sciences (IWM) in Vienna through its Ukraine and the World Program. It supports early-career scholars working on Ukraine in a global context.",
      "It is for doctoral candidates and recent PhDs in the humanities and social sciences. Candidates based in Ukraine are preferred. Fellows spend four months in Vienna between September 2027 and June 2028.",
      "The deadline is 23:59 CET on 20 January 2027. Decisions are emailed by 30 April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "paul-celan-fellowship-for-translators-2027-28-iwm-vienna": {
    eligibility: [
      "Translators working with Eastern European languages, from East to West, West to East, or between two Eastern European languages",
      "Texts must be canonical or key contemporary works in the humanities, social sciences or cultural studies",
      "Fiction and poetry are not accepted",
      "Works by Eastern European authors and female scholars are given special emphasis",
      "Need a publisher’s contract or letter of intent",
      "One application per academic year; past fellows wait three academic years",
    ],
    documents: [
      "Letter of motivation",
      "Project description (max 550 characters including spaces)",
      "Project proposal (max 6,000 characters including spaces)",
      "CV with bibliography of translations and other relevant publications",
      "Publisher’s contract or letter of intent",
      "Proof that you hold the translation and publication rights, or an option on them",
      "All in English, combined into one PDF with Latin-character file names",
    ],
    benefits: [
      "EUR 3,400 per month for a three-month term in Vienna",
      "Free office space, internet, research facilities, administrative services and workday lunches",
    ],
    howToApply: [
      "Get a publisher’s contract or letter of intent and proof of your translation rights.",
      "Write your motivation letter, project description, proposal and CV with translation bibliography, in English.",
      "Merge everything into one PDF with Latin-character file names.",
      "Submit through the online form on the IWM call page by 23:59 CET on 20 January 2027. Emailed applications are not considered.",
      "Decisions are emailed by 30 April 2027. The fellowship is a three-month stay between September 2027 and June 2028.",
    ],
    about: [
      "The Paul Celan Fellowship is run by the Institute for Human Sciences (IWM) in Vienna, in cooperation with the S. Fischer Stiftung. It gives translators time and space to finish important translations.",
      "It is for translators of humanities, social science and cultural studies works involving Eastern European languages. Fiction and poetry are excluded, and you need a publisher’s contract or letter of intent.",
      "The deadline is 23:59 CET on 20 January 2027, with decisions by 30 April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "spacemed-erasmus-mundus-joint-master-2027-29-physiology-and-medicine-of-humans-in-space-and-extreme-environments": {
    eligibility: [
      "Bachelor’s in life sciences, psychology or kinesiology (180 ECTS), a master’s in engineering, a medical degree, or a degree with significant study of humans in space or extreme environments",
      "English at B2: IELTS 6.5, TOEFL or Cambridge B2 First, certificate under three years old",
      "Native English speakers give a declaration on honour; those who studied in English can submit a certificate from their university",
      "The OLS test is not accepted",
      "Scholarship: never held an Erasmus Mundus scholarship, and no more than two scholars per nationality",
    ],
    documents: [
      "CV (Europass recommended)",
      "Original degree certificate(s) and transcripts; translations must be certified",
      "Proof of English proficiency",
      "Two recommendation letters: one from a faculty official of your degree institution and one from an employer, internship or academic supervisor",
      "Motivational video, MP4, under one minute, in English",
      "Valid ID: passport or national identity card (dual nationals upload both in one PDF)",
      "Proof of residency dated within 12 months before the deadline",
      "Additional language certificates if relevant",
    ],
    benefits: [
      "Erasmus Mundus scholarship of EUR 1,400 per month for 24 months",
      "Participation fee waiver for scholarship holders",
      "About 20 scholarships awarded each year",
      "Travel, accommodation and visa costs are not covered",
    ],
    howToApply: [
      "Create an account on the SpaceMed application platform and open the Application EMJM SpaceMed campaign (open from 21 October 2026).",
      "Fill in the forms in English and tick your interest in the EMJM scholarship on the same form. There is no separate scholarship application.",
      "Upload every required document before 23:59 CET on 21 January 2027. Post and email are not accepted, and incomplete files are rejected.",
      "Files are examined in February and March 2027.",
      "Admission letters go out in early April 2027. Admission and scholarship are separate decisions.",
    ],
    about: [
      "SpaceMed is an Erasmus Mundus Joint Master co-funded by the European Union. It trains students in the physiology and medicine of humans in space and extreme environments, taught across several partner universities.",
      "It suits graduates in life sciences, engineering, medicine or related fields. Selection mostly rewards academic excellence. Scholarship places are few, but you can still be admitted as a self-funded student.",
      "The 2027 campaign runs from 21 October 2026 to 21 January 2027, with decisions in early April 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "nthu-international-student-scholarship-for-fall-2027-degree-admission-national-tsing-hua-university-bachelor-s-and-master-s": {
    about: [
      "National Tsing Hua University in Hsinchu, Taiwan, offers this scholarship to international students who apply for its degree programmes. The Office of Global Affairs runs it.",
      "It supports bachelor, master and doctoral applicants. Master and bachelor students receive NTD 5,000 a month, and doctoral students receive NTD 10,000 to 40,000 a month depending on the programme. Tuition and credit fees are waived.",
      "You do not file a separate form. You tick the scholarship option inside the normal international admission application, so strong applicants should apply early and read the scholarship regulation PDF on the page.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "lee-kong-chian-nus-stanford-fellowship-on-contemporary-southeast-asia-2027-28": {
    documents: [
      "Full curriculum vitae, including publications",
      "Project statement of up to three pages: central research questions, contribution to Southeast Asian scholarship, planned research and writing, expected outcomes",
      "Detailed schedule for the fellowship period, including anticipated dates at Stanford",
      "Sample of published English-language work related to the project",
      "Full contact details (with email) for three academic referees",
    ],
    howToApply: [
      "Open the online Qualtrics application form from the APARC fellowship page.",
      "Fill in the form and upload your CV, three-page project statement, fellowship schedule and published work sample.",
      "Enter the names and emails of three academic referees.",
      "Submit everything by 25 January 2027 (Pacific Time).",
      "Wait for results, which are announced by spring 2027. Questions go to kilimpan@stanford.edu.",
    ],
    about: [
      "The Lee Kong Chian NUS-Stanford Fellowship is the flagship part of a partnership between the National University of Singapore and Stanford, set up in 2007. Fellows appointed through Stanford are hosted at the Shorenstein Asia-Pacific Research Center (APARC) on the Stanford campus.",
      "It is for professionals in the social sciences or humanities whose work focuses on contemporary Southeast Asia. All nationalities and career stages can apply. Fellows receive a US$8,000 monthly stipend and a round-trip economy flight, and spend two to three quarters at Stanford.",
      "The appointment runs from 1 September 2027 to 30 June 2028. Applications close on 25 January 2027 (Pacific Time) and results come by spring 2027. NUS appointees are hosted at NUS and apply through the NUS portal, so be sure you use the Stanford route.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "bocconi-graduate-merit-awards-2027-28-master-s-of-science": {
    howToApply: [
      "Submit the regular Bocconi MSc admission application. No separate scholarship form is needed.",
      "Check your admission result. Any award is communicated together with it.",
      "Accept the scholarship online within the enrolment deadline.",
      "Upload an updated CV, which may be shared with Bocconi's Fundraising unit.",
      "Lift the enrolment reserve by 30 September 2027. For the second year, earn at least 50 credits by 10 September 2028.",
    ],
    about: [
      "Bocconi University in Milan funds these awards from its own resources and from donors, alumni and foundations. They give a 100 percent waiver of tuition and fees to first-year MSc students starting in 2027-28.",
      "Selection is based mainly on academic achievement, with the full admission file reviewed. International, Italian and Bocconi candidates are all considered. A committee named by the Rector decides, and its decisions are final.",
      "There is no separate scholarship application. Most awards go out in the earlier admission rounds, so applying early gives you the best chance. Winners must renew each year by earning at least 50 credits.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  // Checked 2026-12-07 against each call’s official page.
  "reach-oxford-scholarship-2027-entry-university-of-oxford": {
    about: [
      "Reach Oxford is the University of Oxford's scholarship for undergraduates from low-income countries. It exists for talented students who cannot study for a degree at home for political or financial reasons, or because suitable facilities are not available.",
      "It covers new undergraduates in all subjects except medicine. You must first apply to Oxford for admission and hold an offer, because the University cannot consider scholarship applications from students without a place. Competition is very high and there is no extra funding for those who are not selected.",
      "For 2027 entry the scholarship deadline is 12 noon UK time on 26 January 2027. Selection takes place in April 2027 and outcomes come by the end of May 2027.",
    ],
    eligibility: [
      "Applying to Oxford for undergraduate entry in 2027 and holding an offer of a place",
      "National of a low-income country that receives official development assistance",
      "Unable to study for a degree at home for political or financial reasons, or because facilities do not exist",
      "Highest academic ability, with financial need and social commitment",
      "Intend to return to your home country after your studies",
      "Medicine is not covered",
      "Undergraduate scholarship applications can only be considered once",
    ],
    benefits: [
      "Course fee covered",
      "Annual living-costs grant",
      "One return air fare per year",
    ],
    howToApply: [
      "Apply to Oxford for admission through the normal undergraduate process, as only offer holders can be considered for the scholarship.",
      "Check the Reach Oxford page in January 2027, when the 2027 entry application details are published.",
      "Submit your scholarship application by 12 noon UK time on 26 January 2027.",
      "If you hold a deferred offer, apply in January of the year you will start your course.",
      "Selection takes place in April 2027 and outcomes are sent by the end of May 2027. If your college does not take part in the scheme, successful applicants are moved to a participating college.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "epog-erasmus-mundus-joint-master-scholarship-2027-29-economic-policies-for-the-global-bifurcation": {
    documents: [
      "Completed online application form",
      "Full CV (Europass format optional)",
      "Scanned diploma (at least 180 ECTS)",
      "Scanned academic transcripts for all higher education",
      "Proof of English (and Portuguese for Minor C4)",
      "Statement of purpose, maximum 500 words, with your chosen Major(s)/Minor(s) in order of preference",
      "Two recommendation letters from professors or job supervisors",
      "Scanned valid passport (EU citizens may use an ID card)",
      "Optional: details of other funding",
    ],
    howToApply: [
      "Create an account on application.epog.eu and open the EPOG-JM campaign.",
      "Fill in the online form and upload all documents there, not by email.",
      "Choose your Major(s) and Minor(s) in your statement of purpose, in order of preference.",
      "Ask two referees to provide recommendation letters.",
      "Submit by 27 January 2027, 13:00 Paris time.",
      "Be available for a video interview in March 2027. Results come at the end of March.",
    ],
    about: [
      "EPOG is an Erasmus Mundus Joint Master run by a university consortium. It trains economists in heterodox, policy-focused approaches to the global economy. The 2027-29 cohort is a two-year programme starting in September 2027.",
      "It is for graduates with at least 180 ECTS in economics, or another field with 24 ECTS in economics and 6 ECTS in statistics or econometrics. A clear motivation for heterodox economics matters, and English is required unless you are a native speaker or studied entirely in English.",
      "Applications close on 27 January 2027 at 13:00 Paris time. Interviews are held by video in March 2027 and results come at the end of March. Selection weighs academic record (35%), languages (30%), motivation and letters (20%) and background (15%).",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "york-university-president-s-international-scholarship-of-excellence-2027": {
    documents: [
      "Valid York Reference Number, issued 4 to 5 business days after your admission application",
      "9-digit York Student ID (starting with 2) and your date of birth, entered on the PISE form",
    ],
    howToApply: [
      "Submit your online admission application to York University.",
      "Wait 4 to 5 business days for your York Reference Number.",
      "Open the PISE application form and enter your 9-digit York Student ID and date of birth.",
      "Complete the form before 11:59 PM EST on 27 January 2027.",
      "Contact York Admissions for result dates, as the page does not state them.",
    ],
    about: [
      "York University in Toronto offers the President's International Scholarship of Excellence to top international undergraduates. It is worth CAD 45,000 per year, renewable for up to three years, so up to CAD 180,000 in total.",
      "It is for applicants with an A average (or equivalent) in high school who also show leadership through extracurricular activities or community work. To renew, you keep at least a B average and complete at least 24 credits each year.",
      "The deadline is 11:59 PM EST on 27 January 2027. You must apply for admission first, because the scholarship form needs your York Reference Number.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "global-coop-erasmus-mundus-joint-master-scholarship-2027-29": {
    howToApply: [
      "Go to application.epog.eu and click Register to create an account. Returning applicants log in and choose Submit a new application.",
      "Select the EPOG-JM & GLOBAL COOP 2027-29 campaign.",
      "Complete the form and upload your documents before 27 January 2027, 13:00 Paris time.",
      "Send questions to application@epog.eu.",
    ],
    about: [
      "GLOBAL COOP is an Erasmus Mundus Joint Master that shares one application campaign with EPOG-JM for the 2027-29 intake. It is a two-year programme run by a university consortium.",
      "Applications for both masters go through application.epog.eu and close on 27 January 2027 at 13:00 Paris time. Check the programme pages for the eligibility rules that apply to GLOBAL COOP in particular.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "global-youth-impact-summit-2027-funded-seats-paris": {
    documents: [
      "Recent headshot photo (png, jpg or jpeg, maximum 1 MB)",
      "Two written answers of up to 250 words each: your main challenge and why GYIS 2027 suits you, and your impact and next step after GYIS",
    ],
    howToApply: [
      "Open the scholarship application form on the CGAD GYIS site.",
      "Fill in your personal details, including date of birth, country, email and phone.",
      "Answer the two selection questions (250 words each) and upload your headshot.",
      "Pay the non-refundable fee of USD 16.99 plus USD 6 charges (USD 22.99 total) by card or PayPal.",
      "Submit by 27 January 2027. Successful applicants get an award letter confirming their funding category.",
    ],
    about: [
      "The Global Youth Impact Summit is organised by the Council for Global Affairs and Development (CGAD). The 2027 edition takes place in Paris from 25 to 28 March 2027 with 160 delegate seats. CGAD states it is independent and not an official UN event.",
      "It is open to people aged 15 to 45 of any nationality. No language test or academic background is needed, and English is the working language. Fully Funded seats cover airfare support, accommodation, meals and a visa invitation letter.",
      "Scholarships are awarded on merit against a common rubric, and the deadline is 27 January 2027. Note the non-refundable application fee of USD 16.99, plus USD 6 in service charges.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "nine-dots-prize-2026-27-who-gains-from-saving-nature": {
    documents: [
      "Summary of up to 3,000 words answering the set question",
      "Outline of the short book, up to 1,000 words, with provisional chapter headings",
      "Justification of up to 1,000 words showing you can finish the book in seven months",
      "Each file in Word (.doc or .docx) or open document format, no larger than 5 MB",
    ],
    howToApply: [
      "Read the Submission Guidance for Applicants 2026 and the Prize Rules 2026 PDFs.",
      "Prepare three Word or open-format files: summary, outline and justification, each within its word limit.",
      "Select Submit now on the submissions page and follow the guided form. You can save and return by email link.",
      "Upload the three files and submit before 12 noon GMT on 27 January 2027.",
      "Look for a confirmation email. If it does not arrive within five days, write to questions@ninedotsprize.org.",
    ],
    about: [
      "The Nine Dots Prize is run by the Kadas Prize Foundation, with support from Cambridge University Press, CRASSH and the University of Cambridge. It rewards creative thinking on a big contemporary question.",
      "Cycle Six asks: Who gains from saving nature? The winner receives US$100,000 and writes a short book of 25,000 to 40,000 words, published by Cambridge University Press.",
      "You send a 3,000-word summary plus two supporting documents. The deadline is midday GMT on 27 January 2027, and entries over the word limits are disqualified.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "mcm-icm-2027-mathematical-and-interdisciplinary-contest-in-modeling": {
    howToApply: [
      "The advisor registers through Register for Contest on the COMAP site with a valid email, then logs in via Advisor Login.",
      "Click Register Team, enter billing details and pay USD 100 per team by 3:00 p.m. Eastern on 28 January 2027.",
      "Record the team control number issued after payment and add team member names before the contest opens.",
      "Solve the problem between 5:00 p.m. 28 January and 8:00 p.m. 1 February (Eastern). Submit one PDF (25 pages maximum, no names) named with the control number.",
      "Submit through COMAP's online page by 9:00 p.m. Eastern on 1 February 2027, then check Advisor Login to confirm receipt. Results are out on 8 May 2027.",
    ],
    about: [
      "MCM/ICM is run by COMAP. Teams of one to three students from the same school tackle a real-world modelling problem over a long weekend. It is open to undergraduate and high school students.",
      "Each team needs an advisor, who registers it and pays a non-refundable USD 100 fee per team. ICM teams pick problem D, E or F when registering.",
      "Registration closes at 3:00 p.m. Eastern on 28 January 2027, and the contest runs from 5:00 p.m. that day to 8:00 p.m. on 1 February. Results are available on 8 May 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "global-excellence-scholarship-postgraduate-january-2027-university-of-dundee": {
    documents: [
      "Evidence of your final academic qualifications (final degree results)",
      "Offer letter for a full-time, on-campus taught Master's programme confirming international fee status",
    ],
    howToApply: [
      "Apply for and secure an offer on a full-time, on-campus taught Master's programme with a fee of 22,250 pounds or more, starting January 2027.",
      "Check your country is on the eligible countries list on the scholarship page.",
      "Do not fill in a separate scholarship form. There is no separate application.",
      "Send your final academic qualifications to the University Admissions Team as evidence of your degree.",
      "Admissions reviews your qualifications and confirms the award. Awards are not made on predicted grades.",
      "Complete this by the deadline of 29 January 2027 at 23:59 UK time.",
    ],
    about: [
      "The University of Dundee offers this automatic award to international students joining a taught Master's programme in January 2027. It is a straightforward way to cut the cost of postgraduate study in Scotland.",
      "It is for applicants from a long list of eligible countries holding a UK First Class degree or equivalent. You need an offer on a full-time, on-campus programme with a fee of 22,250 pounds or more. The award is worth 8,000 pounds.",
      "The main difference is the process. You do not complete a scholarship application. You prove your final qualifications to Admissions, who confirm the award. Study starts on 11 January 2027 and the deadline is 29 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "ljmu-vice-chancellor-s-phd-scholarships-2027": {
    documents: [
      "Student information (Word template from the call page)",
      "Lay summary of up to 250 words for a non-specialist reader",
      "Research proposal and training plan",
      "Statement linking the project to University Strategy 2030 or a relevant Faculty plan",
      "Equal Opportunities monitoring form, sent by the student directly with their name at the top",
    ],
    howToApply: [
      "Find a lead supervisor at LJMU who is permanent staff at Lecturer or Senior Lecturer level or above. Applications without a named supervisor are not accepted.",
      "Download the Word application template from the LJMU call page and complete it with your supervisor.",
      "The lead supervisor emails the application to VCScholarships@ljmu.ac.uk on your behalf.",
      "Email the Equal Opportunities monitoring form yourself to VCScholarships@ljmu.ac.uk, with your name at the top. Do not send it through your supervisor.",
      "International applicants should email International Admissions to check eligibility, English language and visa requirements.",
      "Do not complete the formal PGR application until the outcome is known. Applications close at 5pm on 29 January 2027 and results come by 15 April 2027.",
    ],
    about: [
      "Liverpool John Moores University runs the Vice-Chancellor's PhD Scholarships to fund doctoral research across its faculties. Up to 20 studentships are available, and up to three are ring-fenced for UK applicants from under-represented ethnic minority backgrounds.",
      "The scholarships are open to UK and international applicants, full-time or part-time. Full-time awards run for three years and cover course fees, a stipend and a 1,600 pound yearly bench fee paid to the lead supervisor. Part-time awards run for six years.",
      "What sets the process apart is that your supervisor submits the application for you. A faculty panel and then a university panel review it, with your academic record double weighted. The deadline is 5pm on 29 January 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "fund-for-investigative-journalism-grants-january-2027-round": {
    howToApply: [
      "Check your story fits: nonpartisan investigative reporting that exposes wrongdoing. Foreign stories need a strong US angle and must be published in English by a US outlet.",
      "Choose the grant type: Regular (up to 10,000 dollars) or Seed (for preliminary reporting). Each has its own form on Submittable.",
      "Prepare your budget in FIJ's budget format (Word or PDF), with a rationale for every item such as hours times rate or a trip breakdown.",
      "For a Regular grant, get a Letter of Commitment from a news outlet on letterhead. Authors send a signed book contract and filmmakers a letter of support from a distributor or broadcaster. Seed applicants do not need one.",
      "Submit one proposal only through Submittable by 29 January 2027, 11:59pm ET.",
      "Decisions for Regular grants come about six weeks after the deadline.",
    ],
    about: [
      "The Fund for Investigative Journalism is a US nonprofit that makes grants for nonpartisan investigative reporting with real impact. Staff screen proposals and the Board of Directors votes on the eligible ones.",
      "It supports freelancers, staff reporters and media outlets working in print, online, broadcast, books, documentaries or podcasts. Regular grants go up to 10,000 dollars and Seed grants fund early work such as records requests and first trips. Grants cover out-of-pocket costs and reporting time.",
      "The Board looks for stories that break new ground and expose corruption or abuse of power. It encourages proposals for ethnic media and from journalists of color. The Winter 2027 deadline for Regular and Seed grants is 29 January 2027, 11:59pm ET.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  // Checked 2026-12-07 against each call’s official page.
  "novo-nordisk-foundation-postdoctoral-fellowships-at-the-university-of-oxford-2027": {
    documents: [
      "Support letter from your Danish PI endorsing the research",
      "Support letter from your Oxford PI endorsing the research",
      "Host letter from the Danish administering institution, signed by the head of institute or another authorised signatory, confirming it will administer the grant for the whole period and confirming Danish Government travel insurance cover",
      "CV of the Danish PI",
      "Recommendation letter from a former advisor",
      "PhD completion letter from your supervisor confirming graduation before the start date, only if you have not finished your PhD",
      "Documentation of leave of absence and the Oxford department bench fee policy, only if requested",
      "In the online form: your CV (max 4,000 characters), publication list (max 5,000), summary of own research (max 2,000), project summary and detailed description (max 20,000 characters), and budget in DKK",
      "All uploads must be PDF. Other appendices are not permitted",
    ],
    eligibility: [
      "PhD in natural and technical sciences, biomedicine or biotechnology obtained within 5 years of the start date, or a PhD student whose supervisor confirms graduation before the start",
      "Agreed host PI at Oxford as primary research mentor for the whole stay",
      "No more than one year as a postdoc at Oxford when you apply",
      "Confirmed Danish host institution and host PI",
      "Link to the Danish education or research system, such as a Danish degree, Danish citizenship or several years at a Danish institution",
      "Interdisciplinary project with potential impact on human health or sustainability",
      "Only one NNF postdoctoral application at a time",
    ],
    benefits: [
      "Three-year fellowship: two years at Oxford, then up to one year at a Danish institution",
      "Up to about DKK 1.2 million per year, maximum DKK 3.6 million per fellowship",
      "Budget can include salary, relocation up to DKK 110,000 and living-abroad expenses up to DKK 70,000 a year",
    ],
    howToApply: [
      "Confirm you have a PhD (or supervisor confirmation of graduation before start) within 5 years and a link to the Danish education or research system.",
      "Agree your project with a host PI at Oxford, and a Danish host institution and host PI who will employ you and administer the grant.",
      "Read the Application Guidelines (PDF) and the FAQ on the Novo Nordisk Foundation call page.",
      "Submit through the Foundation's online application portal using the Send application link on the call page.",
      "State any co-funding in the application, and submit only one NNF postdoctoral application at a time.",
      "Apply before 29 January 2027, 2:00pm Copenhagen time. Results are announced in June 2027.",
    ],
    about: [
      "Novo Nordisk Fonden is a Danish foundation. Through its Committee on Interdisciplinary Research it funds Danish-linked postdoctoral researchers to train abroad at the University of Oxford and then bring that expertise home.",
      "This call suits recent PhDs in natural and technical sciences, biomedicine or biotechnology with a Danish connection. Projects must be interdisciplinary and have potential impact on human health or sustainability. The grant is up to DKK 3.6 million over three years.",
      "The structure is distinctive. You spend the first two years at Oxford and the last year, up to one year, at a Danish host institution. The call opened on 30 September 2026 and closes on 29 January 2027, with results in June 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  // Checked 2026-12-07 against each call’s official page.
  "novo-nordisk-foundation-postdoctoral-fellowships-at-mit-2027": {
    documents: [
      "Support letter from your Danish PI endorsing the research",
      "Support letter from your MIT PI endorsing the research",
      "Host letter from the Danish administering institution, signed by the head of institute or another authorised signatory, confirming it will administer the grant for the whole period and confirming Danish Government travel insurance cover",
      "CV of the Danish PI",
      "Recommendation letter from a former advisor",
      "PhD completion letter from your supervisor confirming graduation before the start date, only if you have not finished your PhD",
      "Documentation of leave of absence, only if requested",
      "In the online form: your CV (max 4,000 characters), publication list (max 5,000), summary of own research (max 2,000), project summary and detailed description (max 20,000 characters), and budget in DKK",
      "All uploads must be PDF",
    ],
    eligibility: [
      "PhD in natural and technical sciences, biomedicine or biotechnology obtained within 5 years of the start date, or a PhD student whose supervisor confirms graduation before the start",
      "Agreed host PI at MIT as primary research mentor for the whole stay",
      "No more than one year as a postdoc at MIT when you apply",
      "Confirmed Danish host institution and host PI",
      "Link to the Danish education or research system, such as a Danish degree, Danish citizenship or several years at a Danish institution",
      "Interdisciplinary project with potential impact on human health or sustainability",
      "Only one NNF postdoctoral application at a time",
    ],
    benefits: [
      "Three-year fellowship: about two years at MIT, then up to one year in Denmark",
      "Up to about DKK 1.2 million per year, maximum DKK 3.6 million per fellowship",
      "Budget can include salary, relocation up to DKK 110,000 and living-abroad expenses up to DKK 70,000 a year",
    ],
    howToApply: [
      "Confirm you have a PhD (or supervisor confirmation of graduation before start) within 5 years and a link to the Danish education or research system.",
      "Agree your project with a host PI at MIT, and a Danish host institution and host PI who will employ you and administer the grant.",
      "Read the Application Guidelines (PDF) and the FAQ on the Novo Nordisk Foundation call page.",
      "Submit through the Foundation's online application portal using the Send application link on the call page.",
      "State any co-funding in the application, and submit only one NNF postdoctoral application at a time.",
      "Apply before 29 January 2027, 2:00pm Copenhagen time. Results are announced in June 2027.",
    ],
    about: [
      "Novo Nordisk Fonden is a Danish foundation. Through its Committee on Interdisciplinary Research it funds Danish-linked postdoctoral researchers to train abroad at the Massachusetts Institute of Technology and then bring that expertise home.",
      "This call suits recent PhDs in natural and technical sciences, biomedicine or biotechnology with a Danish connection. Projects must be interdisciplinary and have potential impact on human health or sustainability. The grant is up to DKK 3.6 million over three years.",
      "The structure is distinctive. You spend the first two years at MIT and the last year, up to one year, at a Danish host institution. The call opened on 30 September 2026 and closes on 29 January 2027, with results in June 2027.",
    ],
  },

  // Checked 2026-12-06 against each call’s official page.
  "mims-clinical-research-fellowships-2027-umea-university-infection-medicine": {
    howToApply: [
      "Check you hold a medical degree and a PhD, are an active clinician and work in a strong research environment in Sweden, usually a university hospital.",
      "Contact MIMS early if you need help finding collaborators, including Nordic EMBL researchers.",
      "Prepare one combined PDF in English: 2-page CV with other funding, publication list, 1-page motivation letter and research description of up to 5 pages.",
      "Add letters of support from collaborators, copies of your PhD and MD certificates and medical license, and names of up to three references.",
      "Email the PDF to crfmims@umu.se by Friday 29 January 2027.",
      "An independent expert panel reviews applications and may interview shortlisted applicants.",
    ],
    about: [
      "The Laboratory for Molecular Infection Medicine Sweden (MIMS) is the Swedish node of EMBL and part of Umeå University. It is funded by the Knut and Alice Wallenberg Foundation and Kempestiftelserna. This call supports clinicians who want to do research in infection medicine.",
      "It is for early-career physician-scientists with an MD and PhD working in Sweden. Each fellow gets paid research time of 50% over two years at their institution (up to 1.2 million SEK) and a two-year postdoc salary with research costs (up to 2.4 million SEK).",
      "Fellows also gain access to collaborators, infrastructure, training and mentorship across Umeå and the Nordic EMBL Partnership. Applications are emailed as one PDF and are due on 29 January 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "aalto-university-excellence-scholarship-2027": {
    eligibility: [
      "You must be a fee-paying (non-EU/EEA) applicant to an Aalto master’s programme",
      "You need a bachelor’s degree of at least 180 ECTS credits or three years’ study from a recognised institution (or complete it by 31 July 2027)",
      "You need proof of language skills in the programme’s language of instruction",
      "You can apply to a maximum of two study options",
      "Only a very limited number of scholarships are awarded",
    ],
    documents: [
      "Online application form on Studyinfo.fi",
      "Bachelor’s degree certificate (a Diploma Supplement alone is not accepted)",
      "Official transcript of records with courses, grades, credits and dates",
      "Authorised translations if documents are not in English, Finnish or Swedish",
      "Passport or photo ID showing citizenship",
      "Proof of language proficiency",
      "Portfolio as PDF for art, design and architecture options; GMAT or GRE scores for some business and economics options",
      "Any other documents required by your chosen study option (all files as PDF)",
    ],
    benefits: [
      "Tuition fee waiver (annual fees would be €15,000 business, €17,000 technology and multidisciplinary, €20,000 art and architecture)",
      "Does not cover living costs, which Aalto puts at about €800 a month or more",
    ],
    howToApply: [
      "Choose up to two master’s study options and check their extra requirements.",
      "Apply on Studyinfo.fi from 7 December 2026 to 5 January 2027, 23:59 Finnish time.",
      "Answer “yes” to the scholarship question on the application form. This is how you are considered for the Aalto Excellence Scholarship.",
      "Upload all documents as PDFs by 12 January 2027, 23:59, separately for each study option.",
      "Pay the €100 application fee within seven days of submitting (non-EU/EEA citizens; no waivers).",
      "Scholarship decisions arrive with admission decisions and cannot be appealed. Certified documents are needed only after admission.",
    ],
    about: [
      "The Aalto University Excellence Scholarship is a tuition fee waiver for non-EU/EEA students admitted to Aalto’s master’s programmes in Finland. Only a very limited number are awarded each year.",
      "There is no separate form. You answer “yes” to the scholarship question in your master’s application. It waives tuition (€15,000 to €20,000 a year depending on field) but not living costs, which Aalto estimates at €800 a month or more.",
      "For autumn 2027 the application opens on 7 December 2026 and closes on 5 January 2027. Documents are due by 12 January 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "york-wolfson-humanities-phd-scholarships-2027-28": {
    eligibility: [
      "Open to UK, international (non-EU) and international (including EU) students of any nationality, full-time or part-time",
      "You must be applying for or hold an offer for a PhD in a listed department, such as History, English and Related Literature, Language and Linguistic Science, Philosophy, History of Art or Archaeology",
      "You must start your PhD in September 2027; deferrals are not allowed",
      "You should have an outstanding record, usually a first-class undergraduate degree and a relevant Master’s",
      "You must live in the UK for the whole study period, within reasonable distance of the university, apart from fieldwork or conferences",
      "You must show potential to make an impact in your field",
    ],
    documents: [
      "Completed online application form (a PDF copy lets you preview the questions; you can edit after submitting until the closing date)",
      "Philosophy applicants only: a draft application sent to Dr Louise Richardson for feedback",
      "Bank details for stipend payments, asked for only if you win",
    ],
    benefits: [
      "£38,000 a year, £114,000 over three years, for each of three scholarships",
      "Tuition at the UK (home) rate; international students must cover the difference from other sources",
      "Maintenance, research, travel and training costs where funds remain",
      "Stipend paid quarterly in September, December, March and June",
    ],
    howToApply: [
      "Check your PhD department is on the Wolfson list and that you hold or are applying for a place starting September 2027.",
      "Download the PDF of the application form to prepare your answers.",
      "Philosophy applicants: send a draft to Dr Louise Richardson by 5pm GMT on Wednesday 6 January 2027 to get feedback.",
      "Submit the online form by 5pm GMT on Wednesday 20 January 2027. You can edit your answers until then.",
      "Your application goes to the relevant scholarship panel. Send questions to pgr-finance@york.ac.uk.",
    ],
    about: [
      "The Wolfson Humanities PhD Scholarships at the University of York fund doctoral research in the humanities. Three scholarships are awarded, each worth £38,000 a year for three years, and they are open to students of any nationality.",
      "They are for students with an outstanding record, usually a first-class degree and a relevant Master’s, starting a PhD in History, English, Linguistics, Philosophy, History of Art or Archaeology in September 2027. Tuition is covered at the UK rate only, so international students must find the fee difference elsewhere.",
      "Applications close at 5pm GMT on 20 January 2027. Philosophy applicants must send a draft to Dr Louise Richardson by 6 January 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "university-of-groningen-nl-scholarship-2027-28": {
    eligibility: [
      "You must not be a national of an EEA country (EU countries plus Iceland, Liechtenstein and Norway); Swiss and Surinamese students are not eligible",
      "You must study in the Netherlands and not already hold a Dutch degree",
      "You must hold an admission offer for a listed University of Groningen master’s programme",
      "You need strong results in your bachelor’s or undergraduate studies",
      "You must not have received the NL Scholarship before",
    ],
    documents: [
      "Admission offer letter from the University of Groningen",
      "Motivation letter explaining why you are the right candidate",
      "The NL Scholarship application form with its required materials",
    ],
    benefits: [
      "€5,000, paid in instalments after you arrive in the Netherlands",
      "Awarded for one year, once only; it is not a full-tuition scholarship",
    ],
    howToApply: [
      "Check your master’s programme is on the University of Groningen NL Scholarship list and that you meet the rules.",
      "Apply for admission to the University of Groningen (rug.nl/howtoapply) and get your offer letter.",
      "Write your motivation letter.",
      "Submit the NL Scholarship application form with all materials by the 1 February deadline.",
      "Applicants are ranked on academic merit (results, research activities and overall evaluation of earlier education) and on the motivation letter.",
    ],
    about: [
      "The NL Scholarship is a Dutch scholarship scheme for students from outside the European Economic Area who will start a master’s programme in the Netherlands. The University of Groningen awards it to selected students admitted to listed programmes.",
      "It gives €5,000 for one year, paid in instalments after you arrive. It is not a full-tuition scholarship, so plan your other funding. Ranking is based on academic results, research activities and your motivation letter.",
      "The deadline on the university page is 1 February. You need an admission offer first, so apply to your programme early.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "university-of-oregon-international-cultural-service-program-icsp-scholarship-2027-28": {
    eligibility: [
      "Open to new and continuing international students at the University of Oregon",
      "You must meet ICSP programme requirements to keep the award each year",
      "You must complete 66–80 hours of cultural service each year",
    ],
    benefits: [
      "Partial tuition waiver covering about half of tuition",
      "Renewable every year until you finish a UO degree",
    ],
    documents: [
      "The ICSP Scholarship Application form, submitted online",
    ],
    howToApply: [
      "Read the ICSP page on isss.uoregon.edu, including the cultural service commitment of 66–80 hours a year.",
      "Fill in the ICSP Scholarship Application at isss.uoregon.edu/icsp/application.",
      "Submit by 1 February 2027, 4:00 pm Pacific time.",
      "Send questions to icsp@uoregon.edu.",
    ],
    about: [
      "The International Cultural Service Program (ICSP) at the University of Oregon pairs a partial tuition waiver with service to the community. Scholars share their home cultures with schools and community groups or help at international events on campus.",
      "The award covers about half of tuition and renews every year until you complete a UO degree, as long as you meet the programme requirements. Both new and continuing international students may apply.",
      "You commit to 66–80 hours of cultural service a year. Applications for 2027–28 are due by 1 February 2027, 4:00 pm Pacific time.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "hzdr-summer-student-program-2027-paid-eight-week-research-stay-in-dresden": {
    about: [
      "The Summer Student Program is run by the Helmholtz-Zentrum Dresden-Rossendorf (HZDR), a research centre in Dresden. It places senior undergraduate students in working research groups for the summer, so you do real science alongside HZDR scientists.",
      "It is built for enrolled students in natural sciences, life sciences, medicine, technology and related fields. You need strong grades, very good English and a recommendation letter from a professor or scientist. PhD students and anyone with an existing HZDR contract or stipend cannot apply.",
      "Stays last at least eight weeks between 1 July and 30 September 2027. You must be present in calendar weeks 30 to 34, with no exceptions. Applications close on 24 January 2027 and decisions come by the end of March 2027.",
    ],
    eligibility: [
      "Enrolled senior university student in natural sciences, life sciences, medicine, technology or a related field",
      "Strong grades",
      "Very good English",
      "Letter of recommendation from a professor or scientist, preferably from your own university",
      "Available for at least 8 weeks between 1 July and 30 September 2027, including calendar weeks 30 to 34",
      "PhD students and people with an existing HZDR contract or stipend are not eligible",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "astron-jive-summer-student-programme-2027-paid-dwingeloo-netherlands": {
    about: [
      "The Summer Student Programme is run jointly by ASTRON, the Netherlands Institute for Radio Astronomy, and JIVE, the Joint Institute for VLBI ERIC. You spend 10 to 12 weeks on a research project, supervised by ASTRON or JIVE staff, based near the Dwingeloo Observatory.",
      "It is open to MSc-level students in astronomy, physics, computer science or a comparable field. Up to seven places are offered: six astronomy projects and one engineering or instrumentation project. You rank three preferred research topics when you apply.",
      "Participants are expected to start in the third week of June 2027. Applications close on 24 January 2027 at 23:59:59 CET.",
    ],
    eligibility: [
      "MSc-level student in astronomy, physics, computer science or a comparable field",
      "A contact at your university who agrees to act as your referee",
      "Available for 10 to 12 weeks, starting in the third week of June 2027",
    ],
    benefits: [
      "Stipend of 190 euros per week for up to three months",
      "Full travel reimbursement",
      "Accommodation near the Dwingeloo Observatory",
      "A bicycle for the full period",
    ],
    documents: [
      "Proof of Studentship naming one contact at your university who can act as your referee",
      "Three preferred research topics, chosen in the online application",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "densys-2-0-erasmus-mundus-joint-master-2027-29-decentralised-smart-energy-systems": {
    about: [
      "DENSYS is a two-year Erasmus Mundus Joint Master in decentralised smart energy systems. It is run by a consortium of universities led by the University of Lorraine in France, and has taken about 20 to 24 students per cohort since 2020.",
      "It is open to applicants worldwide with a bachelor's degree in science or engineering, such as mechanical, aeronautical, chemical, electrical or energy engineering. Funding options are an EMJM scholarship, a reduced participation fee, or a self-funded place. The programme aims for 40% women on its main admission list.",
      "For the 2027-29 intake, the application platform closes on 27 January 2027 at 18:00 Paris time. You can save your form and submit early, but you cannot submit without both reference letters.",
    ],
    eligibility: [
      "Open to applicants of any nationality",
      "Bachelor's degree or equivalent from an internationally recognised university, in science or engineering such as mechanical, aeronautical, chemical, electrical or energy engineering",
      "Other technical or natural science degrees qualify only if they include applied thermodynamics, heat transfer, fluid dynamics, mathematics and numerical methods",
      "Final-year bachelor's students can apply if they hold the degree before enrolment in early September",
      "Average grade of at least 3.0 out of 4.0",
      "English: TOEFL iBT 92 (at least 22 in writing), IELTS Academic 6.5 (at least 5.5 in writing), or Cambridge CAE or CPE grade C",
      "English test exempt if you studied at least 60 ECTS in English during your bachelor's in an EU/EEA country, Switzerland or certain English-speaking countries, or hold a bachelor's from certain African countries",
      "Anyone who already received an Erasmus Mundus Joint Master scholarship cannot receive another, but can apply self-funded or with reduced fees",
    ],
    documents: [
      "Europass CV (PDF)",
      "Motivation letter, one page, 11pt font",
      "Self-introduction video of 3 to 5 minutes, accessible without login until the end of March",
      "Notarised copies of your bachelor's degree and transcripts, translated into English if needed",
      "Two reference letters, uploaded by your referees through a link the platform emails them",
      "ID card or passport copy",
      "English test certificate, unless exempt",
      "ID photo",
      "Proof of employment, if relevant",
    ],
    howToApply: [
      "Create your application on the DENSYS application platform (densys-app.univ-lorraine.fr).",
      "Complete the form and upload all documents. You can save your progress and submit early.",
      "Ask your two referees to upload their letters through the link the platform emails them. Tell them to check spam, as missing letters are the most common last-minute problem.",
      "Submit before 27 January 2027, 18:00 Paris time. The platform will not accept a submission without both reference letters.",
      "The University of Lorraine checks eligibility, then two reviewers from partner institutions score each application out of 100 points.",
      "The Admission Board emails results: admission with a scholarship, admission with a fee reduction, admission as self-funded, or non-admission.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "prosperous-future-grant-programme-2027-round-5": {
    about: [
      "Prosperous Future is a grant programme of the Nordic Council of Ministers that funds civil society cooperation across the Nordic and Baltic region. Applications are handled through a dedicated portal run by the Nordic Council of Ministers Office in Lithuania.",
      "It is for civil society organisations from Denmark, the Faroe Islands, Finland, Greenland, Iceland, Norway, Sweden, Aland, Estonia, Latvia, Lithuania and Poland. Civil society actors linked to Ukraine, and democratic, independent partners linked to Belarus or Russia, can join as project partners. Projects should show strong cooperation between at least three eligible countries.",
      "Round 5 is open from 18 November 2026 to 27 January 2027, 23:59. Grants are between 45,000 and 65,000 euros from a total budget of about 950,000 euros, for projects running 1 June 2027 to 31 August 2028.",
    ],
    eligibility: [
      "Civil society organisation based in the Nordic or Baltic region or Poland",
      "Partnership of organisations from at least three eligible countries",
      "Partners linked to Ukraine are welcome",
      "Democratic, independent partners linked to Belarus or Russia can take part as project partners",
      "Project runs between 1 June 2027 and 31 August 2028",
    ],
    benefits: [
      "Grants of 45,000 to 65,000 euros per project",
      "Total programme budget of about 950,000 euros",
    ],
    howToApply: [
      "Read the call and guidelines on the programme portal at www.ncmprosperousfuturegrants.org.",
      "Build a partnership of civil society organisations from at least three eligible countries.",
      "Complete the online application form on the portal.",
      "Submit by 27 January 2027, 23:59.",
      "Send questions to the programme office at prosperousfuture@norden.lt.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "minaret-doctoral-network-15-funded-phd-positions-law-religion-and-governance": {
    eligibility: [
      "Hold a degree that lets you start a doctorate, such as a Master’s in law, political science, sociology, anthropology, economics, development studies, Islamic studies or a related field",
      "No doctoral degree and no more than four years of full-time research experience",
      "MSCA mobility rule: you have not lived or worked/studied in the host country for more than 12 months in the 36 months before recruitment",
      "Strong research and language skills",
      "Willing to do international fieldwork and secondments",
    ],
    benefits: [
      "Full-time EU MSCA employment contract (36 months, may vary by host) within a 48-month programme",
      "Monthly living, mobility and family allowances under MSCA rules",
      "Two secondments (one academic, one non-academic), each 2 to 6 months",
      "Joint supervision, plus training in methods, ethics, Open Science and transferable skills",
    ],
    documents: [
      "Cover letter",
      "Research proposal (2 to 3 pages recommended)",
      "CV",
      "Degree certificates and academic transcripts",
      "Contact details for two academic referees",
      "Writing sample",
      "All of the above combined into a single PDF (requirements may vary by host institution)",
    ],
    about: [
      "MINARET is an EU-funded doctoral network that studies how law, religion and governance interact in Muslim-majority and post-imperial settings. It is coordinated from Lund University and offers 15 fully funded PhD positions under the Marie Skłodowska-Curie Actions.",
      "The positions are for early-career researchers with a Master’s in law, politics, social science or Islamic studies who want interdisciplinary research with policy impact. Each position sits at a different host, including Lund, Leiden, Sciences Po, Zurich, Birmingham, Granada, Sabanci and Marmara.",
      "The deadline is 31 January 2027 and the programme starts in September 2027. You apply to each host through its own vacancy page, so pick your topic and host carefully before you start.",
    ],
    howToApply: [
      "Read the 15 position descriptions (DC1 to DC15) and choose the topic and host institution that fit your research",
      "Open that position’s vacancy page through the link on the MINARET call page; applications go through the host’s own link",
      "Prepare one PDF with your cover letter, 2 to 3 page research proposal, CV, transcripts and certificates, referee contacts and a writing sample",
      "Submit it through the host’s application link by 31 January 2027",
      "Expect a September 2027 start if selected; send general questions to the coordinator, Dr Rustamjon Urinboyev",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "university-of-glasgow-computing-science-phd-excellence-bursaries-2027-28": {
    eligibility: [
      "Open to home and international applicants",
      "You must not have started a PhD at Glasgow already",
      "Excellent Honours undergraduate degree or a Master’s in Computer Science or a closely related field",
      "Not open to applicants based at University of Glasgow Singapore",
    ],
    benefits: [
      "Fee scholarship for 3 years",
      "Home students: standard tuition fee of £5,238 per year (2027-28)",
      "International students: £10,000 per year towards tuition",
    ],
    about: [
      "The School of Computing Science at the University of Glasgow offers Excellence Bursaries to strong new PhD students. They are fee scholarships that reduce the tuition you would otherwise pay for three years.",
      "They suit applicants with an excellent Honours degree or Master’s in computer science or a close field, from the UK or abroad. You must not have started a PhD at Glasgow before, and Glasgow Singapore applicants are excluded.",
      "The deadline is 31 January 2027, for a start in early October 2027 or shortly after. You do not fill in a separate bursary form. You apply for the PhD and choose the right funding source.",
    ],
    howToApply: [
      "Submit a postgraduate research application to the University of Glasgow through its online application system",
      "Choose “Univ of Glasgow Scholarship” as your funding source",
      "Upload a Research Plan describing what you want to work on, plus details of other relevant experience or skills",
      "Arrange for two reference letters to be provided",
      "Submit everything by 31 January 2027 for an October 2027 start; contact socs-pgr-enquiries@glasgow.ac.uk with questions",
    ],
    documents: [
      "Postgraduate research application",
      "Research Plan",
      "Two reference letters",
      "Details of any other relevant experience or skills",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "landis-gyr-foundation-residency-zug": {
    eligibility: [
      "Zug residencies are only for Swiss writers and literary translators, or people officially resident in Switzerland",
      "Outstanding body of work; not suitable for start-of-career applicants",
      "No age limit",
      "Good German or English",
      "Past recipients wait three years after their final report; after three unsuccessful applications, wait three years",
      "Zug is not suitable for children or families, and pets are not allowed",
    ],
    benefits: [
      "Free lodging in a studio apartment in the annex of the former Maria Opferung convent",
      "Monthly stipend of CHF 3,600 (mandatory social insurance deducted)",
      "Stay of one, two or three months",
      "Travel is organised and paid by the resident",
    ],
    documents: [
      "Motivation letter (PDF, max 3 MB)",
      "Portfolio covering the last 3 to 5 years: CV, grants and awards, previous residencies, with hyperlinks and no sample texts for literature or translation (PDF, max 3 MB)",
      "Project description of your planned activities (PDF, max 3 MB)",
      "Submit in German, French, Italian or English",
    ],
    about: [
      "The Landis & Gyr Foundation runs artist and writer residencies in several European cities. The Zug residency hosts Swiss writers and literary translators in a studio in a former convent annex, and the foundation also invites writers from East-Central and Southeast Europe.",
      "It is for established writers and translators with outstanding work, not people at the start of a career. You stay one to three months, with free lodging and a CHF 3,600 monthly stipend.",
      "This call is for the 2028 residencies and closes on Sunday, 31 January 2027. The jury meets in March 2027, and final decisions go out by the end of May 2027.",
    ],
    howToApply: [
      "Open the Landis & Gyr Foundation application platform via the APPLY button on its website",
      "Apply for one location only (Zug) and name your first and second preferred time periods",
      "Upload the three PDFs: motivation letter, portfolio and project description, each 3 MB or less",
      "Submit by Sunday, 31 January 2027",
      "Unsuccessful applicants are told in writing by early April 2027, and final decisions come by the end of May 2027",
      "If your stay is granted, send a final report within two months after it ends",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "gijc27-fellowships-global-investigative-journalism-conference-rotterdam": {
    eligibility: [
      "Professional print, online, TV, video, radio, documentary or multimedia journalists, including freelancers",
      "Priority for journalists from Global South countries and historically underrepresented groups",
      "Investigative or data journalism experience is a plus",
      "Applicants outside the eligible-country list who cannot pay for the conference can still apply and explain in “Additional Notes”",
      "Working English, as the application and sessions are in English",
    ],
    benefits: [
      "Round-trip airfare to Rotterdam or the nearest major airport",
      "Airport to conference hotel transport",
      "Four nights of hotel accommodation",
      "Breakfast on conference days and lunch on full conference days",
      "Conference registration, cocktail reception and awards dinner",
      "Partial fellowships may be offered; per diem, visa fees and home-airport transport are not covered",
    ],
    documents: [
      "Online application form completed in English",
      "“Additional Notes” section, used to explain your situation if you are outside the eligible-country list",
      "Your choice on whether to be considered for a partial fellowship",
    ],
    about: [
      "The Global Investigative Journalism Network runs fellowships so reporters who could not otherwise attend can join the Global Investigative Journalism Conference. GIJC27 takes place in Rotterdam, with conference days from 20 to 23 October.",
      "The fellowships suit working journalists across all media, including freelancers in developing or transitioning countries. Priority goes to journalists from the Global South and underrepresented groups, and investigative or data experience helps.",
      "The full fellowship covers flights, four hotel nights, registration and meals at the conference. Applications close on 31 January 2027. After the event, fellows write a story about GIJC27 or present what they learned.",
    ],
    howToApply: [
      "Check the eligible-country list on the GIJC27 fellowships page",
      "Complete the online form linked as “Apply for a Fellowship”, in English",
      "Say whether you want to be considered for a partial fellowship, and use “Additional Notes” if you are outside the list and cannot cover costs",
      "Submit by 31 January 2027; individual status updates are not sent, so send questions to fellowships@gijn.org",
      "If chosen, plan a GIJC27 story or a presentation to colleagues after the conference",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "bevisioneers-the-mercedes-benz-fellowship-2027-28": {
    eligibility: [
      "Aged 18 to 28 on 31 January 2027 (not 29 or older, not under 18)",
      "Good spoken and written English, assessed through your written answers and interview video",
      "Able to join a 24-month hybrid e-learning programme in English",
    ],
    benefits: [
      "Year 1: online innovation modules, local hub gatherings, international travel to Regional Summits, venture coaching and 1:1 mentoring",
      "Project scholarships of up to €15,000 available at the end of year 1",
      "Year 2 (Acceleration Year): support to scale your project, project scholarships, a cost-of-living stipend and scaling mentors",
    ],
    documents: [
      "Written application: personal details, your project idea, learning and financial needs, self-assessment test",
      "Scan of your passport or national ID",
      "Recorded video interview about your environmental challenge and solution (mandatory)",
      "Optional financial support section: household income declaration and two non-family employed referees confirmed by email",
    ],
    about: [
      "beVisioneers is a two-year fellowship for young people who want to solve environmental and social problems with their own projects. The DO School in Hamburg runs it and Mercedes-Benz funds it.",
      "It is for people aged 18 to 28 on the closing date. Year 1 is an intensive online course with coaching, mentoring and summits, with project scholarships of up to €15,000. Year 2 helps you scale, with a cost-of-living stipend.",
      "Applications for the 2027/28 intake close on 31 January 2027 at 23:59 Central European Time. A video interview is part of the application, so plan time to record it.",
    ],
    howToApply: [
      "Press the “Apply now! Fellowship year 2027/28” button on the beVisioneers platform",
      "Fill in the written application: personal details, project idea, learning and financial needs and the self-assessment test",
      "Upload a scan of your passport or national ID",
      "Record the mandatory video interview about your environmental challenge and solution (you get up to five attempts)",
      "If you want financial support, declare household income and give two non-family referees who confirm by emailed link",
      "Submit by 31 January 2027, 23:59 CET; shortlisted candidates are invited to a live interview",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "asia-house-fellowship-2027-2028": {
    eligibility: [
      "Master’s and/or PhD completed by October 2027",
      "Fluent written and spoken English",
      "Early in your career",
      "Strong interest and knowledge in economic, political or commercial issues affecting Asia and/or the Middle East",
      "Open to all nationalities and locations; can be done remotely",
    ],
    benefits: [
      "£24,000 stipend, paid in equal instalments over 12 months",
      "Research support during the fellowship",
      "Access to Asia House contacts in the public and private sectors",
      "Personalised mentorship and event participation",
      "Published research shared with Asia House’s senior business and policy network",
    ],
    documents: [
      "CV (max two pages) with academic research background and leadership experience",
      "Personal statement (max two pages): why you want to be a Fellow and an example of driving a project independently",
      "Research outline (up to two pages) on geopolitics, trade and investment; technology; or energy security, industrial policy and sustainability",
      "Contact details for two professional or academic referees",
    ],
    about: [
      "Asia House is a London-based centre for Asia and Middle East business and policy engagement. Its 12-month fellowship funds early-career researchers to produce original work aimed at senior business leaders and policymakers.",
      "You choose a research area: geopolitics, trade and investment; technology such as AI and digital infrastructure; or energy security, industrial policy and sustainability. The fellowship pays £24,000 and can be done remotely, and it is open to all nationalities.",
      "Applications close at 23:59 on 31 January 2027, and late applications are not accepted. You need a Master’s or PhD completed by October 2027.",
    ],
    howToApply: [
      "Download the Asia House Fellowship brochure from the fellowship page",
      "Choose one of the three research areas and outline your proposed research",
      "Complete the online form “Asia House Fellowship 2027/2028” on Workable",
      "Attach your two-page CV and two-page personal statement, and give contact details for two referees",
      "Submit by 23:59 on 31 January 2027; candidates who reach interview stage receive feedback",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "jsps-unu-postdoctoral-fellowship-programme-2027-unu-ias-tokyo": {
    eligibility: [
      "PhD received on or after 2 April 2021 (adjusted for parental leave), or due by end of July 2027 after passing your defence",
      "Citizen of a country with diplomatic relations with Japan",
      "Not a Japanese national (including dual citizens) or permanent resident of Japan",
      "Not a past recipient of a JSPS Standard or Pathway Fellowship",
      "Professional or research experience, fluent English, and a PhD in a field related to your chosen programme",
      "A host researcher at a Japanese institution confirmed before you apply (UNU-IAS researchers cannot host)",
    ],
    benefits: [
      "Maintenance allowance of JPY 362,000 per month",
      "Settling-in allowance of JPY 200,000",
      "Round-trip airfare",
      "Overseas travel insurance",
      "24-month fellowship; research costs may be covered by a Grant-in-Aid applied for by your host",
    ],
    about: [
      "The JSPS–UNU Postdoctoral Fellowship brings recent PhDs to Japan for two years, hosted by a Japanese institution and nominated through the United Nations University Institute for the Advanced Study of Sustainability (UNU-IAS) in Tokyo. The Japan Society for the Promotion of Science funds it.",
      "It is for early-career researchers whose policy-relevant proposals, including gender issues, fit one of four programmes: Governance for Climate Change and Sustainable Development, Biodiversity & Society, Water & Resource Management, or Innovation & Education.",
      "Applications close at 23:59 JST on 31 January 2027. Successful candidates hear by May 2027 and must start in Japan by 30 November 2027.",
    ],
    howToApply: [
      "Find and confirm a host researcher at an eligible Japanese institution yourself; UNU-IAS cannot help with this",
      "Pick one of the four research programmes and prepare a policy-relevant proposal that includes gender issues",
      "Complete the online application form in English by 31 January 2027, 23:59 JST",
      "UNU-IAS reviews applications and shortlisted candidates have an online interview",
      "UNU-IAS nominates candidates to JSPS; if nominated you submit an official JSPS application through UNU-IAS, and JSPS can take up to three months to decide",
      "Successful candidates are notified by May 2027; email fellowships@unu.edu with questions",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "ohchr-minorities-fellowship-programme-2027-geneva": {
    eligibility: [
      "Member of a national, ethnic, linguistic or religious minority",
      "Indigenous people should apply to the separate Indigenous Fellowship Programme",
      "Over 18; no formal education needed if you show relevant experience",
      "Good working knowledge of English, as the 2027 programme is in English",
      "Able and willing to train others in your community on return",
      "Proposed and supported by your organisation or community",
    ],
    about: [
      "The OHCHR Minorities Fellowship Programme is run by the United Nations Human Rights Office. It trains members of minority communities in human rights and UN mechanisms so they can advocate for their communities when they return home.",
      "The 2027 programme takes place in Geneva and is taught only in English. It is for people from national, ethnic, linguistic or religious minorities, backed by their organisation or community. Formal education is not required if you have relevant experience.",
      "Apply online before 23:59 Geneva time on 31 January 2027. Only completed applications count, and only pre-selected candidates are contacted.",
    ],
    howToApply: [
      "Confirm you belong to a national, ethnic, linguistic or religious minority and that your organisation or community will support you",
      "Open the online application form on the OHCHR 2027 call page",
      "Complete both Part I and Part II; incomplete applications are not considered",
      "Submit before 23:59 Geneva time on 31 January 2027, ideally well ahead of it",
      "Only pre-selected candidates are contacted",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "cfsei-2027-student-competition-on-cold-formed-steel-design": {
    eligibility: [
      "University students working in teams",
      "Teams submit an Intent to Participate by 1 November 2026 to get an industry mentor",
      "The mentor only advises; the team must do all design work",
      "Design must follow ASCE/IBC, Risk Category I",
      "Cold-formed steel must be the main structural system",
    ],
    documents: [
      "Design narrative with design criteria and loads used",
      "Fully dimensioned 2D shop drawings: floor and roof plans, wall sections or opening elevations, and connection details",
      "Calculation package showing gravity and lateral load paths, with at least one hand calculation",
      "All items sent as PDFs by email",
    ],
    benefits: [
      "1st place: $2,000, plaque, 2027 Expo registration and Expo stipend",
      "2nd place: $1,500, plaque and 2027 Expo registration",
      "3rd place: $1,000, plaque and 2027 Expo registration",
      "Winners may present at the CFSEI Expo in Milwaukee on 24 May 2027",
    ],
    about: [
      "The Cold-Formed Steel Engineers Institute (CFSEI) runs this yearly student design contest to promote higher education in cold-formed steel and reward creative problem-solving. Teams take on a real-style design brief and work to engineering standards.",
      "The 2027 challenge is to design a modern ice shanty for three people on Lake Winnebago, Wisconsin, replacing one lost to fire. It must fit an 8 by 10 ft flatbed trailer and weigh no more than 3,000 lb. Entries are judged on technical correctness, constructability, presentation and detail.",
      "Teams that file an Intent to Participate by 1 November 2026 get an industry mentor. Final submissions are due 31 January 2027. Not every prize is guaranteed; awards go out only when entries reach a good standard.",
    ],
    howToApply: [
      "Get a free student membership with CFSEI if you do not have one.",
      "Submit the Intent to Participate form on the CFSEI website by 1 November 2026 to be matched with a mentor.",
      "Download the competition information document and design to its brief.",
      "Prepare the design narrative, shop drawings and calculation package as PDFs.",
      "Email the PDFs to the address on the CFSEI competition page by 31 January 2027.",
      "Winners may present at the CFSEI Expo in Milwaukee on 24 May 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "pan-african-re-insurance-journalism-awards-2027-12th-edition": {
    eligibility: [
      "Business and financial journalists from African countries",
      "Work may be in English, French or Arabic",
      "Entry must have been published or broadcast between 1 February 2026 and 31 January 2027",
      "Topics are re/insurance, such as trends, innovation, regulation, financial inclusion, climate resilience, health insurance or digital transformation",
    ],
    documents: [
      "Your entry: the published or broadcast story",
      "Your name and media organisation",
      "Publishing or broadcasting date",
      "A short profile with details of your experience",
      "A photo",
    ],
    benefits: [
      "Overall Winner: $2,000",
      "Category winners: $1,500 each",
      "1st runners-up: $1,000 each",
      "2nd runners-up: $500 each",
      "Certificates and trophies for winners",
    ],
    about: [
      "The Pan-African Re/Insurance Journalism Awards are sponsored by Continental Reinsurance. They are the continent's longest-running programme recognising good reporting on re/insurance, and this is the 12th edition.",
      "The awards are open to business and financial journalists across Africa working in English, French or Arabic. Categories cover broadcast, print, online and social media in English, plus one open category each for French and Arabic entries. Judges look at the quality of the information and how well the story explains what insurance does for people and communities.",
      "Entries open on 29 October 2026 and close on 31 January 2027. Work must have been published between 1 February 2026 and 31 January 2027.",
    ],
    howToApply: [
      "Check that your story was published or broadcast between 1 February 2026 and 31 January 2027.",
      "Pick your category: English broadcast, print, online or social media, or the French or Arabic category.",
      "Go to the awards page on continental-re.com and use the Submit link to open the 2027 submissions page.",
      "Enter your name, media organisation, publication date, a short experience profile and a photo, and add your story.",
      "Submit before the 31 January 2027 deadline. Download the guidelines PDF on the awards page for full rules.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "archdaily-student-project-awards-2027-making-the-city": {
    eligibility: [
      "Currently studying architecture, urban planning, landscape architecture, interior design or product design",
      "Undergraduate or Master's students",
      "Must be an ArchDaily Campus subscriber",
      "One project per student",
      "Group projects allowed, but one person submits under their own account",
      "Project can be existing or new, and must fit the theme Making the City",
    ],
    documents: [
      "Visual material such as plans, sections, drawings, models, 3D views or renderings",
      "Written material",
      "A statement of intent",
      "Completed online submission form",
    ],
    benefits: [
      "$1,500 cash prize",
      "Showcase across ArchDaily channels with a winners section and editorial coverage",
      "Travel to Milan to build a prototype at Dropcity, shown during Milan Design Week with a public lecture",
      "Possible partial realisation of the project at Dropcity",
    ],
    about: [
      "ArchDaily runs the Student Project Awards with Dropcity, Milan's centre for architecture and design. This is the second edition, themed Making the City.",
      "Students pick an urban need, problem or opportunity in their own city and answer it with a spatial intervention, structure, system or device. The question behind the awards is what architecture can enable in the city. Open to undergraduate and Master's students in architecture and related design fields.",
      "Submissions open on 2 November 2026 and close on 31 January 2027 at 11:59 pm CET. The longlist comes in mid-February, the shortlist in early March and winners in mid-March 2027.",
    ],
    howToApply: [
      "Subscribe to ArchDaily Campus if you are not already a member.",
      "Read the awards brief on the ArchDaily Campus awards page.",
      "Choose an existing project that fits the theme or make a new one.",
      "Fill in the online submission form with your visuals, written material and statement of intent. For a group, one member submits under their account.",
      "Submit by 11:59 pm CET on 31 January 2027 and watch for the confirmation email.",
      "Results: longlist mid-February, shortlist early March, winners mid-March 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "kurzfilm-festival-hamburg-2027-competitions": {
    eligibility: [
      "International and German Competitions: films of any genre up to 30 minutes, not older than January 2026",
      "Triple Axel Competition: films up to 3 minutes on the theme POP, made after January 2025",
      "Junges Kurzfilm Festival MO&FRIESE: films made after January 2025",
      "Deadline 31 January 2027; the 43rd festival runs 1 to 6 June 2027",
    ],
    documents: [
      "Your film, submitted online through Shortfilmdepot or FilmFreeway (International and German Competitions)",
      "Film details and entry information requested on the submission platform",
    ],
    benefits: [
      "Hamburg Short Film Award: EUR 3,000",
      "Deframed Award: EUR 2,000",
      "Semra Ertan Short Film Award: EUR 1,500 (German Competition)",
      "Triple Axel Award: EUR 1,000 (audience vote)",
      "Other awards include the Kodak, ARTE and German Film Critics awards and a European Film Awards nomination; festival total EUR 15,500",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "monaco-ocean-protection-challenge-2027": {
    eligibility: [
      "Students, recent graduates and early-stage entrepreneurs from anywhere in the world",
      "Business Concepts track: students and recent graduates with an idea or early project and no registered company",
      "Start-ups track: companies legally set up less than three years ago",
      "Project must tackle an ocean challenge, such as marine biodiversity, restoration, sustainable aquaculture, pollution, maritime decarbonisation or blue tech",
    ],
    benefits: [
      "Business Concepts Award and Start-ups Award, plus special prizes",
      "Selected teams invited to Monaco for mentoring, expert exchanges and networking",
    ],
    about: [
      "The Monaco Ocean Protection Challenge is run by the Prince Albert II of Monaco Foundation, the International University of Monaco, the Oceanographic Institute Prince Albert I of Monaco Foundation and Monaco Impact. It backs new ideas that protect the ocean.",
      "It is open worldwide to students, recent graduates and early-stage entrepreneurs. There are two tracks: Business Concepts for ideas without a company, and Start-ups for companies under three years old. Projects can cover biodiversity, restoration, sustainable aquaculture, pollution, maritime decarbonisation and blue technologies.",
      "Applications close on 31 January 2027 at 23:59 Monaco time. Finalists present to the jury at the Grand Finale at the Oceanographic Museum of Monaco on 10 June 2027.",
    ],
    howToApply: [
      "Decide your track: Business Concepts if you have no company, or Start-ups if your company is under three years old.",
      "Go to the Monaco Ocean Protection Challenge website (monaco-opc.com) and open the 2027 application.",
      "Complete and submit it before 23:59 Monaco time on 31 January 2027.",
      "Shortlisted candidates are announced in February 2027 and finalists are chosen in late April.",
      "Finalists present at the Grand Finale at the Oceanographic Museum of Monaco on 10 June 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "hamad-bin-khalifa-university-graduate-scholarships-2027": {
    eligibility: [
      "Open to graduate applicants applying to an HBKU college and programme",
      "International applicants apply by 1 February 2027",
      "Qatari and resident applicants seeking funding apply by 15 March 2027",
      "Up to two applications allowed per academic year",
      "Admissions team checks eligibility before the college reviews your application",
    ],
    documents: [
      "Completed online application form",
      "Supplementary documents uploaded to your applicant account after applying",
      "Contact details for your references",
    ],
    howToApply: [
      "Create an account through the Apply Now link on the HBKU graduate admissions page (opens 1 October 2026).",
      "Choose your college and programme and submit the application; you can submit up to two per academic year.",
      "Use the confirmation email to log back in, upload your supplementary documents and add your reference contacts.",
      "Apply by 1 February 2027 if you are an international applicant, or by 15 March 2027 if you are Qatari or a resident applying for funding.",
      "Admissions checks your file and passes it to the college. If accepted, you receive an offer letter.",
    ],
    about: [
      "Hamad Bin Khalifa University (HBKU) in Qatar offers graduate programmes across its colleges, with funding available through its scholarships page. Applications for 2027 entry open on 1 October 2026.",
      "You apply through one online system by choosing a college and programme. You can submit up to two applications per academic year. After applying, you upload supporting documents and name your referees, then the admissions team checks your file before the college decides.",
      "International applicants must apply by 1 February 2027. Qatari and resident applicants who want funding have until 15 March 2027. Accepted applicants receive an offer letter.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "vu-fellowship-programme-vufp-2027-28": {
    eligibility: [
      "Non-EU/EEA passport holders who pay the higher tuition fee and do not hold Dutch nationality",
      "Bachelor's GPA equal to at least a Dutch 8.0 out of 10; only the bachelor's GPA counts",
      "Conditionally or fully admitted to a full-time, English-taught Master's at VU Amsterdam starting September 2027",
      "February starts and joint programmes where VU does not run admissions are excluded",
      "No degree obtained in the Netherlands and not currently enrolled in a Dutch Bachelor's or Master's",
      "One programme only, and one application only",
    ],
    documents: [
      "Completed VUFP-NLS application form for 2027-2028, all questions answered",
      "Proof of bachelor's GPA or transcript, or latest grades if you have not graduated",
      "Grading scale explanation showing how your GPA was calculated",
      "Everything combined in one PDF uploaded in the Scholarship section of your VU dashboard",
    ],
    benefits: [
      "Tuition fee waiver for a one- or two-year Master's; year two needs 100% of ECTS in year one",
      "No living-cost allowance",
      "Applying also enters you for the NL Scholarship: a one-time EUR 5,000 for year one, with only about 20 to 25 awards a year",
    ],
    about: [
      "The VU Fellowship Programme (VUFP) is a merit-based tuition fee waiver from Vrije Universiteit Amsterdam, funded with support from VUvereniging. It is for talented students from outside the EU/EEA who pay the higher tuition fee.",
      "It covers tuition only, so you must pay for housing, food and insurance yourself. Selection looks at academic results and motivation, plus future plans and extracurricular activities. A GPA of 8.0 on the Dutch scale is only the minimum, and very few applicants win. Recipients act as international student ambassadors during their Master's.",
      "Apply from 1 November 2026 to 1 February 2027 (23:59 CET). Results are expected in mid-March, and you must reply by the end of March.",
    ],
    howToApply: [
      "Register for your Master's in Studielink from 1 October 2026 and complete it in your VU dashboard. The advised programme deadline is 1 December 2026.",
      "Wait until you are conditionally admitted; you must have this before you can apply for VUFP.",
      "Fill in the VUFP-NLS application form for 2027-2028 (older versions are not accepted).",
      "Combine the form, your GPA proof or transcript and the grading scale explanation into one PDF.",
      "Upload the PDF in the Scholarship section of your VU dashboard (Complete Registration page) by 23:59 CET on 1 February 2027.",
      "Expect results in mid-March 2027 and accept or decline the offer by the end of March; unanswered offers are withdrawn after two weeks.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "novo-nordisk-foundation-postdoctoral-fellowships-at-eth-zurich-2027": {
    eligibility: [
      "PhD in natural or technical sciences, biomedicine or biotechnology, obtained within 5 years of the fellowship start (leave of absence does not count)",
      "Current PhD students can apply if their supervisor confirms they will finish before the start date",
      "A host Principal Investigator at ETH Zurich who will mentor you throughout",
      "No more than one year as a postdoc at ETH Zurich at the time of application",
      "A Danish host institution that will employ you and administer the grant",
      "A link to Danish research or education, such as a Danish degree, citizenship or several years of research in Denmark",
      "An interdisciplinary project with potential impact on human health or sustainability",
    ],
    documents: [
      "Application submitted in the NNF NORMA portal, with CV (max 4,000 characters) and publication list (up to 10 publications)",
      "Research proposal and budget completed in NORMA",
      "Support letter from the ETH host PI (PDF)",
      "Support letter from the Danish PI (PDF)",
      "Host letter from the Danish administering institution, signed by the head of institute or another authorised signatory (PDF)",
      "CV of the Danish PI (PDF)",
      "Recommendation letter from a former advisor (PDF)",
      "PhD completion letter from your supervisor, only if you have not yet finished your PhD",
      "Documentation of any leave of absence, provided on request",
    ],
    benefits: [
      "Up to DKK 3.6 million per grant, about DKK 1.2 million per year over three years",
      "Two years at ETH Zurich followed by a return year at a Danish institution",
      "Relocation costs of up to DKK 110,000 over the grant period",
      "Living-abroad costs of up to DKK 70,000 a year, plus DKK 55,000 a year if you have children",
      "Conference costs of up to DKK 50,000 per budget year",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "rice-business-plan-competition-2027": {
    eligibility: [
      "Student-driven startup with at least two current student founders or management team members",
      "At least one graduate-level student on the team",
      "Students from any university or country can take part",
      "Raised no more than $500,000 in equity before July 1, 2026",
      "Earned no more than $300,000 in revenue in any 12-month period before July 1, 2026",
      "Seeking funding and a viable investment opportunity",
      "Post-docs and certificate-program students are not accepted",
    ],
    documents: [
      "Completed online application in the RBPC portal with all questions answered",
      "2-5 page executive summary as a PDF",
      "Written confirmation of commitment on the application if your team is invited",
    ],
    benefits: [
      "Over $1 million in prizes for the competition",
      "Mentoring and feedback from sector specialists",
      "Chances to pitch to investors",
      "Access to a network of 700+ alumni",
    ],
    about: [
      "The Rice Business Plan Competition is run by the Jesse H. Jones Graduate School of Business at Rice University in Houston. It is billed as the world’s largest and richest student startup competition, and it draws graduate founders from around the globe.",
      "It is for student-led startups with at least two current students, including a graduate student, that are still early in raising money and revenue. Teams from any university or country can enter, in sectors such as energy, clean technology, life science, hard tech, digital enterprise and consumer products.",
      "Applications open on 9 November 2026 and close on 29 January 2027 at 11:59 PM CST. Invited teams are announced on 16 February, and the live competition runs 8 to 10 April 2027 at Rice.",
    ],
    howToApply: [
      "Read the 2027 RBPC Eligibility and How to Apply document and check your startup meets the funding and revenue limits.",
      "Preview the application questions on the RBPC site and prepare your answers with your team.",
      "Apply in the RBPC portal at rbpc.poetic.io between 9 November 2026 and 29 January 2027, 11:59 PM CST. Answer every question and complete all text fields.",
      "Upload your 2-5 page executive summary as a PDF.",
      "If invited on 16 February 2027, confirm your commitment in writing on the application by 5:00 PM CST on 22 February, then prepare for the 8-10 April competition in Houston.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "rotary-global-grant-scholarships-districts-5180-5190-sacramento-nevada": {
    eligibility: [
      "Accepted into a graduate degree programme at an international university",
      "Study must fit one of Rotary’s seven focus areas: peace and conflict prevention, disease prevention and treatment, water and sanitation, maternal and child health, basic education and literacy, community and economic development, or environment",
      "Outbound applicants need a tie to District 5180 (greater Sacramento) or 5190 (Nevada), such as living, working or studying there",
      "Inbound applicants must be accepted at a college or university in or near the district, such as Sac State or UC Davis",
      "Professional goals should match Rotary Foundation humanitarian work",
    ],
    documents: [
      "Global Grant Scholarship Application for 2027-28 (PDF)",
      "Essay submitted with the application",
      "University acceptance letter, needed before the April interview",
    ],
    about: [
      "Rotary Districts 5180 and 5190 cover the greater Sacramento area and Nevada. Their Global Grant Scholarship programme backs graduate students whose studies connect to Rotary’s humanitarian work, and it is run by the district’s Global Scholarship Subcommittee.",
      "It suits two groups. Outbound scholars with a tie to the district can study abroad, and inbound scholars already admitted to a university in or near the district can study here. Awards are paid from three district endowments, two for outbound and one for inbound scholars.",
      "Your local Rotary club must receive your application by 30 January 2027. Clubs send sponsored applications to the district chair by 12 March, interviews follow in April, and final decisions come on 15 July 2027.",
    ],
    howToApply: [
      "Download the Global Grant Scholarship Application for 2027-28 from the district page and write your essay.",
      "Give the completed application and essay to a local Rotary club by 30 January 2027.",
      "Your club sponsors you and sends the application to the District Global Grants Scholarship Chair by 12 March 2027.",
      "In April 2027, once you hold a university acceptance letter, attend the district interview.",
      "Final decisions are announced on 15 July 2027. Winners attend a required orientation in August 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "beijing-foreign-studies-university-chinese-government-scholarship-2027-type-b": {
    eligibility: [
      "Citizen of a country other than China with a valid ordinary passport",
      "Under 40 for doctoral study, under 35 for master’s study",
      "Master’s degree with excellent grades for doctoral applicants; bachelor’s degree with excellent grades for master’s applicants",
      "HSK and/or IELTS (or equivalent) scores, with the level set by each school",
      "No HSK certificate needed if you earned a degree from a Chinese university taught in Chinese",
      "Good health and a clean conduct record",
      "Cannot hold another Chinese government or institutional scholarship at the same time",
    ],
    documents: [
      "Signed student affirmation (template on the BFSU system)",
      "Notarized diploma or pre-graduation certificate, and notarized transcripts, with notarized translation if not in Chinese or English",
      "Chinese and English language certificates",
      "First page of a passport valid beyond October 2027",
      "Personal statement and CV (over 800 words)",
      "Two recommendation letters from associate professors or above",
      "Research proposal: at least 1,500 words for master’s, at least 3,000 words for doctoral (emailed to the prospective supervisor before submission)",
      "Physical examination record in English, valid for 6 months",
      "Non-criminal record report issued within 6 months of applying",
      "Students currently in China also need a visa or residence permit page, enrollment certificate, transfer or dropout certificate, and a recommendation letter and transcript from their current university",
    ],
    benefits: [
      "Full tuition exemption",
      "Free BFSU accommodation, or RMB 700 a month (master’s) or RMB 1,000 a month (doctoral) if renting off campus",
      "Living subsidy of RMB 3,000 a month (master’s) or RMB 3,500 a month (doctoral)",
      "Medical insurance in China",
      "International travel is not covered",
    ],
    about: [
      "This is the Chinese Government Scholarship (Type B) offered through Beijing Foreign Studies University. It is funded by China’s Ministry of Education, and the China Scholarship Council evaluates the candidates BFSU recommends.",
      "It covers master’s and doctoral study that starts on 1 September 2027, taught in Chinese and/or English. Doctoral programmes last 4 years and master’s programmes 2 or 3 years. Tuition is waived and a monthly living subsidy is paid.",
      "You apply twice. The BFSU online system is open until 31 January 2027, and the CSC system runs from 5 January to 28 February 2027. Candidates who pass BFSU review receive a pre-admission notice before moving on to CSC.",
    ],
    howToApply: [
      "Register at study.bfsu.edu.cn, choose Chinese Government Scholarship (B) and your doctoral or master’s category, and upload your documents before 31 January 2027, Beijing time.",
      "Download the Application Form for Foreign Students to BFSU and email it to wsclxb@bfsu.edu.cn.",
      "Email your research proposal to your prospective supervisor before you submit it. Watch your email for exam notices from BFSU.",
      "If you receive a Pre-admission Notice, register at campuschina.org between 5 January and 28 February 2027, using BFSU agency number 10030 and scholarship category B.",
      "Download the application form from the CSC system once finished. BFSU sends recommended candidates to CSC for expert review.",
      "Successful applicants download the JW201 form and the Admission Notice from the CSC system.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "radboud-scholarship-programme-2027-28": {
    eligibility: [
      "Non-EU/EEA passport holder who does not qualify for the lower EU/EEA tuition fee",
      "Bachelor’s degree from outside the Netherlands, with no prior Dutch education or degrees",
      "Fully admitted to an English-taught Master’s at Radboud starting 1 September 2027",
      "Meets the programme’s English proficiency requirement",
      "Able to meet Dutch visa conditions",
      "Enrolled full-time in the programme",
      "Outstanding grades; Erasmus Mundus and joint-degree Master’s programmes are excluded",
    ],
    documents: [
      "Master’s application in OSIRIS with the scholarship option ticked",
      "Two reference letters, preferably academic",
      "CV",
      "Proof of English proficiency, recommended before 14 February 2027",
      "Motivation letter, which is part of the selection criteria",
    ],
    benefits: [
      "Tuition reduced to €2,771 (amount to be confirmed), against about €19,000 for a typical programme",
      "Covers visa, residence permit, health insurance and liability insurance",
      "Up to 32 scholarships across faculties",
      "Renewal for a second year if you pass all first-year courses",
      "Does not cover living costs; can be combined with the NL Scholarship",
    ],
    about: [
      "Radboud University in Nijmegen runs this scholarship through its Student Life and International Mobility team. It is paid from the university’s Profiling Fund and is meant for talented non-EEA students taking a full English-taught Master’s.",
      "Up to 32 awards are shared across faculties: Science 10, Social Sciences 8, Nijmegen School of Management 6, Arts 3, Law 3, and Philosophy, Theology and Religious Studies 2. Each faculty committee judges grades, ambition shown in your motivation letter and the strength of two references.",
      "Submit by 31 January 2027, 23:59 CET, and complete your file by 14 February. Final decisions are expected in mid-April 2027.",
    ],
    howToApply: [
      "Apply for your English-taught Master’s through OSIRIS and tick that you want to be considered for the Radboud Scholarship Programme.",
      "Upload two reference letters and your CV. You can reuse them if already uploaded for admission.",
      "Submit by 31 January 2027, 23:59 CET. Student Admissions checks the file and may return it for the handling fee or corrections.",
      "Make sure the application is complete by 14 February 2027, 23:59 CET, including proof of English proficiency. Incomplete files are not considered.",
      "Faculty committees assess applicants and may hold interviews. Decisions come in mid-April 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "nanyang-business-school-phd-programme-august-2027-intake": {
    eligibility: [
      "Open to international applicants and those without a business background",
      "No age or nationality restriction",
      "GMAT or GRE normally required (waived for Singapore citizens, PRs and Singapore university graduates; others may request a case-by-case waiver)",
      "Guide scores: GMAT 650 or more, or GRE verbal plus quantitative of 319 or more with writing of 3.5 or more",
      "TOEFL or IELTS if your bachelor’s degree was not taught in English; guide scores TOEFL 100 or IELTS 7",
      "Master’s taught in English may support a waiver of the English test",
    ],
    documents: [
      "Official transcripts with grading scale and stamp, and degree certificates (proof of enrolment if still studying)",
      "GMAT or GRE score report",
      "TOEFL or IELTS score report if required",
      "Two academic referee reports submitted online",
      "Research proposal of about 2-3 pages",
      "Statement of objectives",
      "CV",
      "Passport photo and identity document",
      "Official English translations of any non-English documents",
    ],
    about: [
      "Nanyang Business School at NTU Singapore runs this research PhD, with funding routes that include the NTU Research Scholarship, the Provost Graduate Award and the Nanyang President’s Graduate Scholarship. Each route has its own page with award details.",
      "It welcomes applicants from anywhere, including those without a business degree. Your single application doubles as your scholarship application, and you can also apply self-funded.",
      "Applications for the August 2027 intake run from 1 October 2026 to 31 January 2027. Shortlisted candidates are interviewed, usually between December and January, and outcomes are released from February to May.",
    ],
    howToApply: [
      "Choose your specialisation and, if you have research questions, contact that division’s PhD Coordinator.",
      "Apply online through the NTU graduate admissions portal between 1 October 2026 and 31 January 2027.",
      "Pick your funding route: NTU Research Scholarship, Provost Graduate Award, Nanyang President’s Graduate Scholarship, NTU-MOET Project 89 (Vietnamese lecturers and administrators) or self-funding.",
      "Upload your documents and give your two academic referees’ institutional email addresses so they can submit reports online.",
      "Shortlisted candidates are invited to interview; outcomes come between February and May 2027, then international students receive Student Pass information.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "eu-core-erasmus-mundus-joint-master-in-control-of-renewable-energy-systems-2027-29": {
    eligibility: [
      "First university degree of 180 ECTS or equivalent, after at least three years of Bachelor of Science level study",
      "Degree in Mechanical, Electrical or Process Engineering; if you hold both mechanical and electrical qualifications you also need knowledge of automatic control",
      "Graduation before 31 July",
      "Fluent written and spoken English",
      "English test certificate no older than 3 years if English is not your native language: IELTS 6.5, TOEFL iBT 80, Cambridge B2 First 173, C1 Advanced 160, or TOEIC 800",
      "Exemption if you studied in English, with an official confirmation letter from your university",
    ],
    documents: [
      "CV, with an explanation if your studies took longer than normal",
      "Scan of the first pages of your passport or your identity card",
      "Certified degrees, transcripts and diploma supplement if available, with official English translations",
      "Motivation letter on the mandatory EU-CORE template",
      "Recognised international English test certificate or exemption letter",
    ],
    about: [
      "EU-CORE is an Erasmus Mundus Joint Master in Control of Renewable Energy Systems, coordinated from Centrale Nantes in France. It trains engineers to control and manage renewable energy systems across a joint international programme.",
      "It is aimed at graduates with a three-year bachelor’s in mechanical, electrical or process engineering who are fluent in English. No recommendation letters are needed, which keeps the file simple, but a recognised English test or university exemption letter is mandatory.",
      "The 2027-29 application closes on 31 January 2027 at 23:59. Only applications submitted by the deadline are processed, and no extra documents are accepted afterwards.",
    ],
    howToApply: [
      "Go to eu-core.ec-nantes.fr and click Open New Application. You receive an email with your personal ID and password.",
      "Fill in the online form with your ID and password. You can edit it until you press Confirm on the last screen.",
      "Upload your CV, passport or ID scan, certified degrees and transcripts, EU-CORE motivation letter and English certificate. You can replace files until you confirm.",
      "Review the application as evaluators will see it, then submit before 31 January 2027, 23:59. Nothing can be added after the deadline.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "itc-faculty-early-bird-programme-2027-university-of-twente": {
    eligibility: [
      "Unconditionally admitted to the MSc in Geo-Information Science and Earth Observation, or the MSc in Spatial Systems & Society (Spatial Engineering)",
      "From a country on the programme’s eligible list (the Netherlands and many EU states are not on it)",
      "Not eligible for Dutch study grants and loans",
      "Enrolling at the University of Twente for the first time",
      "Meets Netherlands entry visa conditions, if applicable",
      "Able to pay the remaining tuition fee by 1 March 2027",
    ],
    documents: [
      "Unconditional admission letter for one of the two MSc programmes",
      "Completed Early Bird application form (linked from the Apply now button)",
    ],
    benefits: [
      "40% tuition fee waiver for each academic year, about €18,104 of the €45,260 total for the MSc",
      "Second-year renewal if you meet progress requirements",
      "Waiver covers tuition only, not insurance, residence permit or living costs",
    ],
    about: [
      "The ITC Early Bird Programme is offered by the ITC Faculty of the University of Twente in the Netherlands. A selection committee awards a 40% tuition waiver to students from eligible countries who secure admission early.",
      "It is for students unconditionally admitted to the MSc in Geo-Information Science and Earth Observation or the MSc in Spatial Systems & Society. You pay the remaining tuition yourself, so you must be able to cover it.",
      "The deadline is 31 January 2027 and is strict. Results are sent by 5 February 2027, and the remaining tuition must reach the ITC bank account by 1 March 2027.",
    ],
    howToApply: [
      "Apply to one of the two eligible MSc programmes through the University of Twente online system and obtain unconditional admission.",
      "Submit the Early Bird application form by 31 January 2027. Late applications are not accepted.",
      "Wait for the result, which is sent by 5 February 2027.",
      "If selected, confirm you can pay the remaining tuition. ITC issues an adjusted invoice.",
      "Pay the remaining tuition into the ITC bank account by 1 March 2027. Late payments are not accepted.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "mastercard-foundation-scholars-program-at-carnegie-mellon-university-africa-2027-master-s-in-ai-engineering-and-it": {
    eligibility: [
      "Citizen of an African country",
      "Admitted to CMU-Africa: MS in Information Technology, MS in Electrical and Computer Engineering or MS in Engineering Artificial Intelligence",
      "Bachelor’s degree completed, or in the final year of one",
      "Exceptional academic record",
      "Demonstrated leadership potential and commitment to giving back and transforming Africa",
      "From a disadvantaged background",
      "Good written and spoken English",
    ],
    documents: [
      "Online application with three short essays (300 words each, plus one optional)",
      "Video essay answering a random prompt (30 seconds to prepare, up to 180 seconds to record)",
      "Concise CV",
      "Unofficial transcript with a grading scale document, certified by your institution",
      "Contact details for three recommenders (they are contacted by CMU-Africa)",
      "Valid national ID or passport",
      "Duolingo English Test, IELTS or TOEFL score if applying after the early deadline",
      "Financial aid form, sent after you are admitted",
    ],
    benefits: [
      "Full tuition and fees",
      "Health insurance",
      "Travel and basic living expenses",
      "Leadership training, career coaching and internship support",
      "Orientation, project and entrepreneurship support, and well-being resources",
    ],
    about: [
      "The Mastercard Foundation Scholars Program at Carnegie Mellon University Africa funds talented African graduate students who have strong academics but face financial barriers. It is run from CMU-Africa in Kigali, Rwanda, with the Mastercard Foundation.",
      "It covers master’s study in Information Technology, Electrical and Computer Engineering, or Engineering Artificial Intelligence. Scholars get more than money: leadership training, career coaching, internships, community service projects and an alumni network.",
      "You do not apply for the scholarship separately. You first apply for admission, then admitted students receive the financial aid form. The early admission deadline is 15 December and the final deadline is 15 January 2027.",
    ],
    howToApply: [
      "Apply for admission to MSIT, MS ECE or MS EAI through the CMU-Africa online application (opens 1 October).",
      "In Step 1, upload your CV, unofficial transcript and grading scale, ID or passport, and list three recommenders.",
      "Write the three short essays and record the video essay in one sitting, as it cannot be re-recorded.",
      "Apply by 15 December to have CMU-Africa pay your Duolingo English Test fee. The final deadline is 15 January 2027, and later applications need a valid DET, IELTS or TOEFL score.",
      "Complete the competency tests in Step 2.",
      "If admitted, fill in the financial aid form you receive. The Scholars Selection Committee then chooses awardees.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "padi-foundation-grants-2027": {
    benefits: [
      "Proposals with budgets up to USD 12,000 considered; most awards fall between USD 5,000 and 10,000",
      "Diving physiology proposals on diver safety can exceed the cap",
    ],
    about: [
      "The PADI Foundation funds research and education about aquatic environments. It backs projects that improve understanding of aquatic ecosystems, the physics and physiology of sport diving, and the hazards that climate change poses to people and coastal and ocean ecosystems.",
      "Grants are small and targeted: budgets up to USD 12,000, with typical awards of USD 5,000 to 10,000. The foundation generally does not fund overhead, salaries, dive training or standard diving equipment, so build your budget around the project itself.",
      "The 2027 window opens 1 November 2026 and closes 15 January 2027. Successful applicants are told by 1 May 2027, with funds paid shortly after.",
    ],
    howToApply: [
      "Register on the Common Grant Application website, or log in if you have used it before.",
      "Start your PADI Foundation proposal in the system once the window opens on 1 November 2026.",
      "Keep the budget within USD 12,000 and leave out overhead, salaries, dive training and standard diving gear.",
      "Submit by 15 January 2027.",
      "Wait for the decision, which is sent by 1 May 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "library-company-of-philadelphia-fellowships-2027-28": {
    documents: [
      "Project abstract of about 150 words",
      "Narrative proposal of up to 2,000 words",
      "CV of up to 4 pages",
      "Writing sample of up to 25 pages (dissertation and postdoctoral applicants)",
      "Optional cover letter",
      "Letters of recommendation uploaded directly by your recommenders: one for short-term fellowships, two for dissertation fellowships",
    ],
    eligibility: [
      "Postdoctoral applicants need a PhD by 1 September of the residency year",
      "Barra Foundation fellowship is limited to foreign nationals living outside the US",
      "One application covers all eligible fellowships",
    ],
    about: [
      "The Library Company of Philadelphia is a historic research library that runs short-term, dissertation and postdoctoral fellowships so scholars can work in its collections. The 2027-28 cycle is open to researchers at several career stages.",
      "You submit a single application for all the fellowships you qualify for. Dissertation applicants are considered first for long-term awards, then for short-term awards if they are not chosen.",
      "Applications opened on 1 September 2026 and close on 17 January 2027. Decisions are made by 2 April 2027.",
    ],
    howToApply: [
      "Choose the fellowship type that fits your stage: short-term, dissertation or postdoctoral.",
      "Prepare one PDF with your abstract (about 150 words), narrative proposal (up to 2,000 words), CV (up to 4 pages) and, if required, a writing sample (up to 25 pages).",
      "Complete the online application form before 17 January 2027.",
      "Ask your recommenders to upload their letters directly through the form: one letter for short-term, two for dissertation.",
      "Await the decision, due by 2 April 2027.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "cern-summer-student-programme-2027-member-and-non-member-states": {
    eligibility: [
      "Bachelor’s or Master’s student, not a PhD candidate",
      "At least 6 semesters (3 years) of full-time study completed by the start date, in physics, engineering, computer science or a related field",
      "Never taken part in the CERN Summer Student Programme",
      "Not worked at CERN for more than 3 months under any other status",
      "Good English",
      "Enrolled full-time for the whole summer",
    ],
    benefits: [
      "Net subsistence allowance of CHF 94 per calendar day",
      "Coverage under CERN’s health insurance scheme (students paid by a national agency bring their own)",
      "Travel expenses to Geneva, depending on your circumstances",
      "Physics lecture programme and IT lectures by Openlab",
      "Help finding accommodation on or near the CERN site",
    ],
    about: [
      "CERN, the European particle physics laboratory in Geneva, runs its Summer Student Programme for university students who want hands-on experience. You join a team, work on a real project and attend a lecture series on physics and computing.",
      "The programme is for Bachelor’s and Master’s students in physics, engineering, computer science and related fields, from CERN Member and Non-Member States. It lasts two months, fully on site in Geneva, with an ideal start date of 14 June 2027.",
      "Applications close on 21 January 2027 at 23:59 Geneva time. Students receive a daily allowance of CHF 94 and health insurance.",
    ],
    howToApply: [
      "Open the CERN careers listing and click Apply now to go to the SmartRecruiters form (allow about 15 minutes).",
      "Upload your CV in English or French.",
      "Upload an academic reference letter, your enrolment certificate and official transcripts, in English or French.",
      "Add any other document you think is relevant.",
      "Submit before 21 January 2027 at 23:59 Geneva time.",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "smaccs-erasmus-mundus-joint-master-in-smart-cities-and-communities-2027-29": {
    eligibility: [
      "Bachelor's degree in engineering or science (mechanical, electrical, civil, physics, maths, computer science); arts, social science, business and law degrees are not eligible",
      "Degree awarded before 15 September of the start year; final-year students may apply",
      "B2 English shown by TOEFL iBT 90, IELTS 6.5 (5.5 per band), TOEIC 850 or Cambridge certificate, unless degrees were taught entirely in English in an exempt country",
      "Willing to complete the programme over two consecutive academic years",
    ],
    documents: [
      "Signed online application form",
      "One-page motivation letter",
      "Proof of English language proficiency (e.g. TOEFL or IELTS)",
      "CV (Europass template recommended)",
      "Copies of awarded degrees",
      "Copies of academic transcripts",
      "Copies of professional experience or certificates",
      "Copy of passport identity page",
      "Two referees, at least one academic, who upload their own reference letters",
      "Sworn English translations of any non-English documents",
    ],
    about: [
      "SMACCs is a two-year Erasmus Mundus Joint Master's in Smart Cities and Communities delivered by a consortium of the University of Mons, the International Hellenic University, the University of the Basque Country and the University of Vaasa. It suits engineers and scientists aiming at R&D, PhD study or careers in energy, transport, ICT, buildings and smart cities.",
      "Each edition takes a maximum of 40 students. The scholarship round for the 2027-29 intake closes on 1 February 2027, with interviews for top-ranked scholarship applicants in April 2027 and decisions by 9 May 2027. Self-funded applicants have later deadlines of 30 April (visa needed) and 8 June 2027.",
    ],
    howToApply: [
      "Complete the online application form on the SMACCs application platform (smaccs-apply.ihu.edu.gr) by 1 February 2027 if you want scholarship consideration",
      "Sign the form and upload it with all annexes as PDF or JPG files in a single .zip archive; incomplete files are rejected",
      "Name two referees, at least one academic, and give them your Application ID so they upload letters within 15 days after the deadline",
      "If ranked highly, attend a remote interview in April 2027",
      "Await your decision, due by 9 May 2027",
      "If admitted, present original documents at registration and obtain University of the Basque Country authorization for foreign qualifications",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "utrecht-university-nl-scholarship-2027-28-master-s": {
    eligibility: [
      "Non-EU/EEA passport holder not eligible for Dutch study grants, loans or statutory tuition fees",
      "Never previously enrolled at a Dutch institution (exchange does not count)",
      "Applying to a participating international master's at Utrecht University starting 1 September 2027",
    ],
    benefits: [
      "€5,000, €10,000 or €15,000, paid in the first year even for two-year programmes",
    ],
    documents: [
      "Master's programme application",
      "NL Scholarship application form completed in OSIRIS",
      "Statement of Financial Resources showing a realistic plan to cover costs for the full programme",
    ],
    about: [
      "The NL Scholarship is Utrecht University's partial scholarship for non-EU/EEA students starting an international master's in September 2027. It is awarded at three levels, €5,000, €10,000 or €15,000, paid in the first year.",
      "Selection weighs your academic background, your motivation and how studying in the Netherlands supports your goals, and the quality and feasibility of your financial plan. Applications close on 1 February 2027 at 23:59 CET, and results are targeted for mid-April.",
    ],
    howToApply: [
      "Apply to an eligible master's programme at Utrecht University",
      "Log in to the OSIRIS Online Application",
      "On your dashboard open 'NL Scholarship' via 'View/Edit'",
      "Complete all required questions, including the Statement of Financial Resources, and submit by 1 February 2027, 23:59 CET; submissions cannot be corrected afterwards",
      "Wait for results, targeted for mid-April 2027",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "um-nl-brightlands-talent-scholarship-2027-28-maastricht": {
    eligibility: [
      "Non-EU/EEA, Swiss or Surinamese nationality, with no dual nationality from those countries",
      "Admitted or applied to a participating UM master's programme linked to a Brightlands campus",
      "Never enrolled in a degree-seeking programme in the Netherlands (exchange is fine)",
      "Under 35 on 1 September 2027",
      "GPA of at least 7.5/10 or equivalent; preference for candidates without a master's degree",
      "Commitment to act as a Brightlands and UM ambassador",
    ],
    benefits: [
      "Living expenses of €20,150 for 13 months (one-year master's) or €38,750 for 25 months (two-year master's)",
      "Tuition fees, health and liability insurance, visa costs, Pre-Academic Training and first ISAP block paid by UM",
      "Accommodation provided until 16 July 2028",
    ],
    documents: [
      "CV, maximum two A4 pages",
      "Motivation letter on the UM template",
      "Official transcript showing GPA 7.5/10 or higher plus a grading-system explanation",
      "Personal statement of financial need",
      "Reference letter from a professor, lecturer or employer dated no earlier than February 2026",
      "Referee contact details with work phone and institutional email",
    ],
    about: [
      "The UM NL Brightlands Talent Scholarship is Maastricht University's full scholarship for high-achieving non-EU/EEA students entering master's programmes connected to a Brightlands campus. It covers tuition, insurance, visa costs, accommodation and a living allowance.",
      "Apply to your master's via Studielink by 10 December 2026, then submit the scholarship form by 1 February 2027, 23:59 CET. Faculties shortlist a top five for online interviews, applicants hear their status in April 2027, and final outcomes are set by early May.",
    ],
    howToApply: [
      "Apply to a participating UM master's programme via Studielink with your full file by 10 December 2026 (pay any handling fee by the same date) to get a student ID",
      "Log in with your UM account and submit the online scholarship form with all documents before 1 February 2027, 23:59 CET; you can submit only once",
      "Upload your reference letter and give referee contact details",
      "Attend an online interview if shortlisted by your faculty",
      "Receive your status in April 2027, with final results by early May, then sign and return the award letter",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "itm-dgd-predoctoral-grants-2027-institute-of-tropical-medicine-antwerp": {
    eligibility: [
      "Primary residence in a low- or middle-income country and nationality of a DGD-eligible country",
      "Not also a national of a high-income country, and no more than 1 year of professional activity in a high-income country in the 3 years before 1 February 2027",
      "Never on ITM's payroll",
      "High PhD potential but lacking some research competences",
      "Supervisor at both the home institute and ITM who declare support",
      "Proposal aligned with the Health We Share themes (epidemic preparedness, tropical infectious diseases, SRHR, policy support)",
    ],
    benefits: [
      "Living allowance of €28/day (max 6 months in Antwerp) plus housing allowance",
      "Bench fee of €1,470/month for training costs",
      "Return travel ticket, insurance of €63/month and €200 indirect travel costs",
      "Grant period of 3 to 6 months; up to 5 grants awarded",
    ],
    documents: [
      "Cover page with candidate and supervisor details",
      "Motivation letter",
      "CV with Master's and postgraduate transcripts and description of current employment",
      "Training and activities programme (max 3 pages) with learning objectives, outcome theme, timeline and bench fee justification",
      "Abstract of the envisaged PhD project (1-2 pages)",
      "Letters of acceptance and support from home institute and ITM supervisors",
      "Description of supervision team and assessment method",
    ],
    about: [
      "The Institute of Tropical Medicine Antwerp, with funding from Belgian Development Cooperation (DGD), awards up to five pre-doctoral grants in 2027. They fund a 3 to 6 month tailored training programme for early-career researchers from eligible low- and middle-income countries who show PhD potential.",
      "Applications are due by 1 February 2027, 5 p.m. Belgian time. The ITM PhD Committee evaluates in March 2027 and candidates are notified by 15 April 2027 at the latest. The grant can start between 15 June 2027 and 14 June 2028.",
    ],
    howToApply: [
      "Prepare the application using the call's Annex 1 structure, with support from your home and ITM supervisors",
      "Assemble the cover page, motivation letter, CV and transcripts, training programme, PhD abstract and supervisor letters",
      "Email the complete application by 1 February 2027, 5 p.m. Belgian time, to Ann Verlinden (averlinden@itg.be), copying Nathalie Brouwers (nbrouwers@itg.be)",
      "The ITM PhD Committee evaluates in March 2027 and the Management Committee decides",
      "Candidates and supervisors are notified by 15 April 2027",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "khalifa-university-phd-scholarships-fall-2027-engineering-and-science": {
    about: [
      "Khalifa University in Abu Dhabi offers merit-based PhD scholarships in engineering and science, considered through the regular PhD admission application. Awards weigh academic achievement, research potential, field of study and fit with university priorities.",
      "Support can include full or partial tuition, a monthly stipend, accommodation, medical insurance, visa processing and travel for students living abroad, plus conference support and international research internships subject to funding.",
      "Only PhD programmes are open for Fall 2027, and applications close on 1 February 2027. An admission interview is part of the process, so prepare your research statement carefully.",
    ],
    howToApply: [
      "Select your PhD programme and check the admission requirements on the KU postgraduate admissions page.",
      "Submit the online application at pgapply.ku.ac.ae and tick your interest in scholarship consideration.",
      "Pay the AED 200 application fee (including VAT) on submission.",
      "Upload your documents as PDF, Word or scanned images on the application Status Page.",
      "Attend the admission interview if shortlisted; accepted applicants later submit official originals before registering.",
      "Chinese nationals applying for the CSC-KU Joint PhD must also apply to the China Scholarship Council after receiving an offer.",
    ],
    eligibility: [
      "Regular PhD: Bachelor's CGPA of at least 3.0/4.0 and Master's CGPA of at least 3.25/4.0",
      "Direct PhD: Bachelor's CGPA of at least 3.5/4.0 and GRE quantitative score of at least 150, studying full-time",
      "English proficiency: TOEFL iBT 91 (test centre) or IELTS 6.5, or equivalent",
      "Non-UAE qualifications need a UAE Ministry of Education equivalency certificate",
    ],
    benefits: [
      "Full or partial tuition coverage, depending on the award",
      "Monthly stipend (amount not stated for general PhD awards)",
      "Textbooks, accommodation and medical insurance",
      "Visa support and travel to and from the UAE for students living abroad",
      "CSC-KU Joint PhD: AED 9,200 monthly stipend from KU plus a CSC stipend, full tuition and free accommodation",
    ],
    documents: [
      "Certified degree certificates",
      "Ministry of Education equivalency certificate (non-UAE institutions)",
      "Official transcript showing the grading scale",
      "English test score report",
      "GRE score report for Direct PhD (institution code 0822)",
      "Detailed CV",
      "Statement of Purpose (500-1,000 words)",
      "Research Statement (500-1,000 words)",
      "Passport-style photo on a white background",
      "Passport copy, plus UAE visa and Emirates ID if residing in the UAE",
      "Family Book (UAE nationals only)",
      "Application fee of AED 200",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "danish-government-scholarship-2027-at-sdu-s-nderborg-master-s": {
    about: [
      "The Danish Government Scholarship at SDU Sønderborg is a full tuition fee waiver offered through the Danish Government Scholarship programme and administered by the University of Southern Denmark. It is aimed at non-EU/EEA students starting a master's degree on the Sønderborg campus.",
      "Eligible programmes are the MSc in Engineering Physics, Electrical Engineering, Mechanical Engineering, Mechatronics and Software Engineering. There is no separate scholarship form: applying for admission to the programme is your scholarship application, so a strong, complete admission file is what counts.",
      "Your admission application must be in by 1 February 2027. Awards are decided on your bachelor's grade point average and an online interview, normally held between 19 and 27 February, with invitations sent by email after 15 February.",
    ],
    howToApply: [
      "Choose an eligible Sønderborg master's programme and make it your top priority, since applicants who rank several SDU programmes are only considered if this master's is first.",
      "Apply for admission through SDU's online application by 1 February 2027; there is no separate scholarship application.",
      "Upload every required document at the time you submit, because documents sent by email are not accepted.",
      "Check your email regularly after 15 February for a short-notice invitation to an online interview with programme representatives.",
      "Prepare for a few technical questions on the programme's entry requirements; interviews normally run 19 to 27 February.",
    ],
    eligibility: [
      "Non-EU/EEA citizen",
      "Enrolling in an eligible master's programme at the Sønderborg campus",
      "Not a recipient of Danish SU (State Educational Grant and Loan Scheme) support",
      "Master's programme is your top priority if you apply to several SDU programmes",
      "Admission application submitted by 1 February, even if you hold a Danish residence permit",
    ],
    benefits: [
      "Full tuition fee waiver for the standard programme length (two years for MSc programmes), covering 30 ECTS per semester, renewed with satisfactory progress of normally 30 ECTS per semester",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "scripps-research-surf-summer-undergraduate-research-fellowship-2027": {
    documents: [
      "Two recommendation letters, submitted by your recommenders through the online system",
      "Unofficial college transcript (clear and legible)",
      "Resume or CV",
      "Personal statement of up to two pages",
      "Ranked research field interests and host lab preferences",
      "One-line description of your education or career goals",
    ],
    about: [
      "The Summer Undergraduate Research Fellowship (SURF) is run by the Scripps Research education office and places undergraduates in a faculty lab for a 10-week summer of hands-on research. Prior research experience is not required, which makes it a realistic first step into a science career.",
      "It is open to undergraduates enrolled in and earning a degree from a US college or university, including international students; students studying abroad are not eligible. Participants receive a stipend and housing.",
      "The 2027 programme runs 1 June to 6 August. Applications are due by 11:59 PM Pacific on 1 February 2027, with no rolling admissions. Finalists interview in late February and decisions follow by the end of March.",
    ],
    howToApply: [
      "Open the Apply to SURF button on the SURF page; the application window runs from 1 November to 1 February.",
      "Complete the form, ranking your research field interests and host lab preferences and adding a one-line career goal.",
      "Upload your unofficial transcript, resume or CV and a personal statement of up to two pages.",
      "Enter your two recommenders so they can submit letters through the online system before the deadline.",
      "Submit everything by 11:59 PM Pacific on 1 February 2027; there are no rolling admissions.",
      "Finalists interview in late February and are notified of decisions by the end of March.",
    ],
    eligibility: [
      "Undergraduate enrolled in and receiving a degree from a US college or university",
      "International students at US institutions may apply",
      "Students studying abroad are not eligible",
      "No prior research experience required",
    ],
    benefits: [
      "Stipend, housing and travel support for the 10-week programme",
    ],
  },

  // Checked 2026-12-07 against each call’s official page.
  "utokyo-amgen-scholars-program-2027-tokyo": {
    documents: [
      "Academic transcript in English, all pages scanned",
      "Certificate of enrollment from your university",
      "Proof of English proficiency, if applicable (for example TOEFL iBT 72 or IELTS 5.5; TOEFL ITP not accepted)",
      "One-page CV",
      "Two recommendation letters, one from a faculty member at your current institution",
      "Statement of purpose and questionnaire completed in the online system",
    ],
    about: [
      "The UTokyo Amgen Scholars Program is an eight-week summer research programme at the University of Tokyo for undergraduates from eligible Asian institutions who are considering a Ph.D. It is funded through the Amgen Scholars initiative and ends with the Amgen Scholars Asia Symposium at Kyoto University.",
      "Selected scholars get accommodation near the Hongo or Yayoi campus, round-trip travel and a JPY 280,000 stipend, so cost is largely covered. Host professors are assigned, and you must not contact them directly.",
      "Applications open 1 November 2026 and close at 3 p.m. JST on 1 February 2027, with no late submissions. Results come in middle to late March, and the programme runs 3 June to 5 August 2027.",
    ],
    howToApply: [
      "Create a TAO account on the University of Tokyo admissions site.",
      "Start the UTokyo Amgen Scholars Program application and nominate your two recommenders early, since you cannot submit until both letters are in.",
      "Complete the statement of purpose and questionnaire online and upload your transcript, enrollment certificate, CV and English proficiency proof as unencrypted PDFs.",
      "Submit by 3 p.m. JST on 1 February 2027; changes are impossible after submission and late applications are not accepted.",
      "Expect screening results in middle to late March 2027.",
    ],
    eligibility: [
      "Undergraduate at an eligible institution in the Asian region awarding a bachelor's degree or equivalent",
      "Completed at least the first year and not graduating before the programme begins",
      "Will resume undergraduate study for at least one semester or quarter after the programme",
      "Strong academic record and interest in pursuing a Ph.D.",
      "English proficiency (TOEFL iBT 72 or IELTS 5.5 if English is not your first language and your degree is not taught in English)",
      "Not pursuing a second bachelor's degree",
    ],
    benefits: [
      "Off-campus accommodation near the Hongo or Yayoi campus",
      "Round-trip airfare for international students, or train tickets for domestic students, plus Asia Symposium coverage",
      "Stipend of JPY 280,000 for meals, personal expenses and local transport",
      "Extra transport allowance if assigned to a campus other than Hongo or Yayoi",
    ],
  },
}

// 8 Dec 2026 backfill: sections written from each official page, merged into the entries above.
export const backfill2026Dec08 = {
  "commonwealth-shared-scholarships-2027": {
    about: [
      "Commonwealth Shared Scholarships are funded by the UK government through the Commonwealth Scholarship Commission (CSC) for talented people from low- and middle-income Commonwealth countries who could not otherwise afford UK study. They cover one-year taught Master’s courses at UK universities that have bid for places, and you apply to the course through the CSC’s online system.",
      "You must be a citizen of, or hold refugee status in, an eligible Commonwealth country and live there. You need at least an upper second-class (2:1) bachelor’s degree by September 2027 (or a lower second plus a relevant postgraduate qualification), and you must not have studied or worked for more than one academic year in a high-income country.",
      "Applications close at 16:00 GMT on 10 December 2026 (after an extension) for study starting in September or October 2027. Applications are shared with universities in March 2027 and the CSC confirms each award once the university has agreed admission terms.",
    ],
    howToApply: [
      "Choose an approved Master’s course at a participating UK university and check that university’s own deadlines and entry requirements; you need to secure admission separately.",
      "Apply through CSC Central (portal.csccentralonline.org.uk). The CSC accepts no applications or documents sent any other way, and there is no application fee.",
      "Upload your passport or national ID, full transcripts for all higher education (with certified translations if not in English) and at least two signed references as PDFs.",
      "Submit before 16:00 GMT on 10 December 2026. Applications cannot be edited after submission, and incomplete ones are ineligible.",
      "Wait for the university to contact you if it provisionally selects you; you may apply to several courses but accept only one scholarship.",
      "Submit the Health and Disability Form when asked, so the CSC can issue your Confirmation of Award.",
    ],
    aboutOrg: [
      "The Commonwealth Scholarship Commission in the UK (CSC) is a UK government programme with international development goals. It has funded scholars from Commonwealth countries to study in the UK for decades, with a focus on people who will contribute to development in their home countries.",
    ],
    process: [
      "UK universities run their own recruitment and nominate candidates to the CSC. Applications are shared with universities in March 2027. After the CSC confirms your eligibility, the university notifies provisionally selected candidates.",
      "Once admission terms are agreed, the CSC issues a Confirmation of Award, after you submit a Health and Disability Form.",
    ],
    selection: ["The CSC selects on candidate merit, the quality of your proposal or study plan, and your potential impact on the development of your home country."],
    tips: [
      "Link your answers to each selection criterion, especially development impact in your home country.",
      "Draft answers offline and paste them in; refreshing or using the browser back button can lose data.",
      "Ask referees to comment on your ability, motivation and development potential.",
      "Two-factor authentication is required at every login, and the system is very busy near the deadline.",
      "Read the eligibility checklist first; studying or working over a year in a high-income country makes you ineligible.",
    ],
  },

  "mrc-laboratory-of-molecular-biology-international-phd-programme-2027": {
    aboutOrg: [
      "The MRC Laboratory of Molecular Biology (LMB) is a research institute on the Cambridge Biomedical Campus and part of UK Research and Innovation. It welcomes applications from qualified students of all nationalities. In 2026 it recruited 22 postgraduates from more than 460 applicants.",
    ],
    process: [
      "Applications close on 8 December 2026, but they are reviewed as they arrive. Shortlisting starts from 14 December 2026, interviews from 18 January 2027 and offers from 25 January 2027. The Postgraduate Office is closed from 23 December 2026 to 5 January 2027.",
      "You apply through the University of Cambridge portal for the four-year PhD in Biological Science starting October 2027, and you are automatically considered for any MRC funding you qualify for.",
    ],
    selection: ["Places are awarded through a competitive selection. You need a degree in a relevant subject and strong English (IELTS-equivalent 7.0 overall with 7.0 in speaking, listening and writing and 6.5 in reading for non-native speakers)."],
    tips: [
      "Apply to up to three supervisors and list them in order of preference in the portal’s Research Supervisor box.",
      "Submit one LMB Statement of Interest per project (up to three).",
      "Do not email documents or project choices to the Postgraduate Office; use the portal only.",
      "Give both referees notice: one senior academic from your latest university and one scientist who supervised your practical research.",
      "Upload PDFs that are not password-protected.",
    ],
  },

  "cambridge-trust-international-scholarships-2027-28-phd": {
    aboutOrg: [
      "The Cambridge Trust is the University of Cambridge’s main funder of international graduate study. It offers scholarships for PhD applicants from outside the UK and Ireland, tenable at any College and in any subject except premium-rate courses.",
    ],
    process: [
      "There is no separate form: your application deadline is the funding deadline of the course you apply to, and the Applicant Portal has no extra questions. About 60 awards are offered for 2027/28.",
      "Awards are decided from mid-February to the end of July. Most offers go out in February and March; partner-funded awards that involve interviews are often decided from April to June. Unclaimed awards are reallocated, so you stay under consideration until the end of July.",
    ],
    selection: ["Awards are based on academic ability, research potential, examination results and references. Your department ranks applicants and only those highly ranked are considered."],
    tips: [
      "Check the funding deadline for your specific course; it is the one that counts.",
      "If you have heard nothing by the end of July, assume the application was unsuccessful.",
      "The award covers international fees, maintenance, student visa cost and the Immigration Health Surcharge, with up to 6 months more maintenance for thesis writing on application.",
    ],
  },

  "cambridge-biosciences-dtp-bbsrc-phd-studentships-2027-entry": {
    aboutOrg: [
      "The Cambridge Biosciences DTP is a BBSRC-funded Doctoral Landscape Award programme run by the University of Cambridge with partners including the Babraham Institute, NIAB and the Wellcome Sanger Institute. It trains PhD students in the biological sciences.",
    ],
    process: [
      "Applications close on 8 December 2026. Supervisors shortlist candidates for an online interview, and successful candidates then have a second online interview with the DTP Research Committee. Interview workshops for all applicants run on 17 December and 7 January (2 pm UK time), and a third on 11 February for second-stage invitees.",
      "About 25 studentships are available for 2027 entry, with up to 30% of the cohort open to international candidates. Funding covers fees and a stipend (£21,805 for 2026–27), plus visa and Immigration Health Surcharge for international students.",
    ],
    selection: ["Applicants should normally hold or expect a high 2:1 or equivalent; a pass in a relevant UK Master’s exceeds the minimum. You answer short written questions on motivation, problem-solving, independence, recent developments, research process and technical skills."],
    tips: [
      "Apply through the Applicant Portal under “BBSRC DTP PhD in Biological Sciences” and choose up to two projects.",
      "Copy and paste project references and exact titles from the advertisements.",
      "Do not email CVs or transcripts; they will not be considered.",
      "Applications with references missing at the deadline are withdrawn.",
      "English test results are not needed to apply but may be required if you get an offer.",
    ],
  },

  "um-nl-global-studies-scholarship-2027-28-maastricht": {
    aboutOrg: [
      "Maastricht University’s International Services Desk runs the scholarship together with the UM Scholarship Office and the Global Studies selection committee. The scholarship is for talented students from countries eligible for OECD Official Development Assistance who want to study the Global Studies bachelor’s programme.",
    ],
    process: [
      "The date that matters first is 10 December 2026: by then your Studielink application to Global Studies and your complete admission file must be in. The scholarship form itself is open from 1 October 2026 until 1 February 2027 (23:59 CET). After the deadline the Desk checks completeness and passes applications to the Global Studies admissions office, which ranks them and proposes a top five in March 2027.",
      "The selection committee interviews the top five online and decides; others may go on a reserve list. You are notified in April 2027 and your final status (selected, waitlisted or rejected) is set by early June 2027. Selected students sign and return the award letter and must attend a mandatory three-week Pre-Academic Training from the first week of August 2027.",
    ],
    selection: ["The committee looks for academic excellence (at least 75% of the maximum grade on your transcript), demonstrable financial need and strong personal development potential, and expects you to act as an active Global Studies and UM ambassador, including at least one information session."],
    tips: [
      "You can submit the scholarship form only once, so upload every document before you submit.",
      "The reference letter must be dated no earlier than 1 February 2025 and come from a professor, teacher, principal, counsellor, lecturer or employer, not a family member.",
      "Use the UM templates for the motivation letter, and keep your CV to two A4 pages.",
      "Check the exclusions: dual nationals of an EU/EEA country, Switzerland or Suriname are not eligible, and you must be 35 or younger on 1 September 2027.",
      "Air tickets and a cleaning fee of about €75 are not covered; housing is provided only in year one.",
    ],
  },

  "maastricht-university-nl-high-potential-scholarship-2027": {
    about: [
      "The Maastricht University NL-High Potential Scholarship offers 18 full scholarships each year to highly talented students from outside the EU/EEA who are admitted to a participating full-time UM master’s programme. It is funded by the Maastricht University Scholarship Fund and the NL Scholarship of the Dutch Ministry of Education, Culture and Science. The page says only about 2% of applicants are awarded it.",
      "It covers tuition, visa costs, health and liability insurance (€700) and living expenses of €20,150 for 13 months (a one-year master’s) or €38,750 for 25 months (a two-year master’s), about €1,550 a month. You need a GPA of at least 7.5 out of 10, must be 35 or younger on 1 September 2027, and must not have studied a degree programme in the Netherlands before.",
      "Your master’s application and complete file are due by 10 December 2026. The scholarship form opens on 1 October 2026 and closes on 1 February 2027 (23:59 CET).",
    ],
    howToApply: [
      "Apply to a participating UM master’s through Studielink and get your UM student ID; your complete admission file (and handling fee, if the programme asks for one) is due by 10 December 2026.",
      "Log in with your UM account and submit the online scholarship form before 1 February 2027, 23:59 CET. Only one application is allowed and documents cannot be replaced afterwards.",
      "Upload your CV (two A4 pages at most), motivation letter on the UM template, transcript with explanation of the grading system, a personal statement of financial need and a reference letter dated no earlier than February 2026.",
      "Give the contact details of one referee, including a work phone number and a work or institutional email.",
      "If your faculty ranks you in its top five you are invited to an online interview in March 2027; results arrive in April and final status by early May 2027.",
      "Sign and return the award letter, then plan for the mandatory three-week Pre-Academic Training from the first week of August 2027.",
    ],
    aboutOrg: [
      "The UM International Services Desk at Maastricht University manages this scholarship. It is financed by the Maastricht University Scholarship Fund and the NL Scholarship, which the Dutch Ministry of Education, Culture and Science funds for talented students from outside the EU/EEA.",
    ],
    process: [
      "After 1 February 2027 the Desk checks that applications are complete and sends them to each faculty, which ranks its top five candidates in February. In March the Desk confirms selections and invites candidates to online interviews. Candidates are notified in April 2027 and final status (selected, waitlisted or rejected) is set by early May 2027.",
    ],
    selection: ["The page publishes no scoring criteria. It asks for academic excellence shown by a GPA of at least 7.5 out of 10, a motivation letter, a personal statement of financial need and a reference letter, and prefers candidates without a master’s degree. Awardees agree to become active UM NL High Potentials and UM ambassadors."],
    tips: [
      "Complete your master’s file by 10 December 2026 even though the scholarship form stays open until 1 February 2027.",
      "Accept the housing offer: refusing the room provided until 16 July 2028 cancels the scholarship, and two-year students must find housing for year two.",
      "Air tickets and the cleaning fee of about €75 payable to Maastricht Housing are not covered.",
      "Your reference letter must follow the UM guidelines and cannot come from a family member.",
    ],
  },

  "um-social-justice-scholarship-globalisation-and-law-maastricht-2027-28": {
    about: [
      "The UM NL Social Justice Scholarship is for students from outside the EU/EEA, Switzerland and Suriname who apply to Maastricht University’s full-time master’s in Globalisation and Law for 2027–2028. It supports UM’s diversity and inclusivity values and its Global Engagement Policy 2024–2030, and is meant for people with a proven contribution to the rule of law and/or human rights.",
      "It pays living expenses of €20,150 over 13 months (about €1,550 a month), health and liability insurance of €700, and covers visa costs, tuition, Pre-Academic Training and the first ISAP block at cost. You need a GPA of 7.5 out of 10 or higher and must be 35 or younger on 1 September 2027.",
      "Your master’s application and complete file are due by 10 December 2026. Applications for the scholarship opened on 1 October 2026 and registration requirements must be met by 1 February 2027.",
    ],
    howToApply: [
      "Apply to the Globalisation and Law master’s through Studielink and get your UM student number; submit the complete file by 10 December 2026.",
      "Log in with your UM account and complete the online scholarship form; you can apply for one scholarship only.",
      "Upload your CV (two A4 pages at most), motivation letter on the UM template, transcript with a grading-system explanation, personal statement of financial need and a reference letter dated no earlier than February 2026.",
      "Add the contact details of one referee with a work phone number and work or institutional email.",
      "If shortlisted by the Law Faculty in March 2027, take part in an online interview by the end of March; prepare an action plan on how your studies will strengthen human rights or the rule of law.",
      "Check your result in April 2027 and sign and return the award letter to the Services Desk.",
    ],
    aboutOrg: [
      "The UM International Services Desk at Maastricht University runs this scholarship, which supports the university’s values of diversity and inclusivity and its Global Engagement Policy 2024–2030.",
    ],
    process: [
      "After 1 February 2027 the Desk checks completeness and sends applications to the Law Faculty in February. The faculty selects and ranks its top three candidates, shortlists in March and holds online interviews by the end of March 2027. Results come in April, with final statuses (selected, waitlisted or rejected) by early May 2027.",
    ],
    selection: ["The page publishes no scoring criteria. It states that the Law Faculty selects and ranks its top three candidates, looks for a proven contribution to the rule of law and/or human rights, and that selected candidates prepare an action plan on how their studies will help strengthen human rights or the rule of law."],
    tips: [
      "Show concrete evidence of work on human rights or the rule of law; it is an eligibility condition, not a bonus.",
      "A room is mandatory until July 2028; refusing it cancels the scholarship.",
      "The three-week Pre-Academic Training from the first week of August 2027 is compulsory.",
      "Air tickets and a cleaning fee of about €75 are not covered.",
    ],
  },

  "warwick-chancellor-s-international-scholarships-2027-phd": {
    about: [
      "Warwick’s Doctoral College runs the PGR Scholarships 2027 competition for Autumn 2027 entry. The Faculty Chancellors and Interdisciplinary Chancellors streams are open to any nationality or fee status, and cover an eligible Warwick PGR course (PhD, MPhil/PhD, EngD or the PhD stage of a Masters+PhD) starting October 2027. Current PGR students cannot apply.",
      "Awards cover full fees, a tax-free stipend at the UKRI rate for 3.5 years, a £5,000 Research Training and Support Grant, paid leave for family and medical reasons, up to 8 weeks’ annual leave, and possible support with UK visa costs for eligible international applicants.",
      "Deadlines are all at 16:59 GMT with no late submissions: course applications 7 December 2026, scholarship applications 10 December 2026 and references 21 December 2026. Offers are released on 5 March 2027.",
    ],
    howToApply: [
      "Read the assessment criteria and applicant guidance notes on the Warwick scholarships page.",
      "Submit your course application first (deadline 7 December 2026, 16:59 GMT) and wait for your 7-digit applicant ID, allowing at least 48 hours.",
      "Register an applicant account and submit the scholarship application with supporting documents by 10 December 2026, 16:59 GMT; allow well over 36 hours to complete it.",
      "For the Interdisciplinary Chancellors stream, include a statement and an interdisciplinary project linked to a Research Spotlight or Research Centre.",
      "Make sure your references arrive by 21 December 2026; expect a mid-stage notification by 25 January 2027 and offers by 5 March 2027.",
    ],
    aboutOrg: [
      "The University of Warwick’s Doctoral College supports postgraduate research students and runs the university’s PGR scholarship competitions. Its team is based at the Wolfson Research Exchange and can be reached by phone or email, or in person on Wednesdays.",
    ],
    process: [
      "After the 10 December 2026 deadline applications are assessed against competency-based criteria, with references due by 21 December 2026. Applicants hear at the mid-stage by 25 January 2027, and offers are released by email by 5 March 2027.",
    ],
    selection: ["Applications are assessed against competency-based criteria set out in the applicant guidance notes linked from the competition page. For the Interdisciplinary Chancellors stream, your project must also be interdisciplinary and linked to a Research Spotlight or Research Centre."],
    tips: [
      "The course deadline (7 December) comes before the scholarship deadline (10 December); you cannot submit the scholarship form without your applicant ID.",
      "There are no late submissions, so aim to finish well before 16:59 GMT.",
      "Read the guidance notes: the assessment criteria are in a separate document.",
      "The Doctoral College takes queries by phone or email.",
    ],
  },

  "ueg-research-fellowship-2027": {
    about: [
      "United European Gastroenterology (UEG) offers two Research Fellowships of €50,000 each for 12 months. Each fellow works with a European principal investigator on a basic or clinical research project in digestive diseases.",
      "You must be a UEG Associate and a clinical or basic researcher, with a PhD completed in the last five years or training in gastroenterology, hepatology or surgery (current or finished within five years), and hold no permanent academic position. Main carers of children may get an extended limit. You must live in Europe, a Mediterranean-bordering country or a country with a UEG National Member Society.",
      "Applications close on 10 December 2026. One fellowship is reserved for a top-ranked candidate from an Inclusiveness Target Country as defined by COST Actions.",
    ],
    howToApply: [
      "Download the official call and criteria (PDF) from the UEG research fellowships page.",
      "Secure a host institution before you start; UEG does not match applicants with hosts but gives a list of potential hosts for reference, and you may choose any suitable institution.",
      "Make sure you are a UEG Associate and meet the career-stage rules.",
      "Submit your application through the UEG portal (my.ueg.eu) by 10 December 2026.",
    ],
    aboutOrg: [
      "United European Gastroenterology (UEG) is a European association for digestive health, headquartered in Vienna, Austria. It runs UEG Week, publishes research and advocacy materials, and supports early-career researchers.",
    ],
    process: [
      "Applicants must first meet the basic criteria; the UEG Research Committee makes the final decision. One fellowship is reserved for a top-ranked candidate from an Inclusiveness Target Country. A recipient can receive the grant only once. The page does not state a result date.",
    ],
    tips: [
      "Contact a host institution early, because one is required before you apply.",
      "Read the official call PDF for the full criteria and scoring details.",
      "Early-career researchers from Inclusiveness Target Countries are especially encouraged to apply.",
      "Look at past awardees’ projects for examples of topics and host pairings.",
    ],
  },

  "university-of-manchester-international-partnership-phd-studentships-2027-28-biology-medicine-and-health": {
    aboutOrg: [
      "The University of Manchester’s Faculty of Biology, Medicine and Health runs the International Partnership PhD Studentships through its Doctoral Academy. They are fully funded four-year PhDs that combine study in Manchester with funded time at a partner institute in France, the Netherlands, Sweden, Norway, Germany, Portugal, Italy or Austria.",
    ],
    process: [
      "Projects were announced and applications opened on 13 November 2026; they close on Friday 11 December 2026. Supervisors nominate candidates and, if you are not nominated, you are told your application was unsuccessful. Nominated candidates are invited by email to an interview day in the week of 22 February 2027, on Teams with a panel of up to three academics, where you give a presentation of no more than 10 minutes on your project.",
      "Studentships are awarded in the week of 8 March 2027 and begin in October 2027. Funding is an annual stipend at the UKRI rate, tuition fees at the home or international rate, a £5,000 a year Research Training Support Grant and £1,000 towards research travel. Relocation, visas and the health surcharge are not covered.",
    ],
    selection: ["The recruitment committee assesses your interview, CV, academic record and references. You need at least an upper second-class UK honours degree or equivalent in a relevant subject; many successful applicants also hold a Master’s, and international awards go only to candidates of exceptional quality."],
    tips: [
      "You may apply for up to two projects, but each needs its own application with a tailored supporting statement.",
      "Contact the project supervisor before applying; the page calls this one of the most important steps.",
      "In the online form choose Postgraduate Research, 2027/28, then under funding “Uni of Manchester scheme” and “International Partnership PhD Studentship”, status “Awarded”, “Fully Funded”.",
      "Applications missing any required document are not processed; a research statement is not required.",
      "Check your English language eligibility early. Questions go to the Doctoral Academy admissions team.",
    ],
  },

  "ucc-futures-scholars-programme-phd-scholarships-2027": {
    about: [
      "The UCC Futures Scholars Programme is University College Cork’s flagship institutional doctoral scholarship, supported through the Research Ireland Empower programme and managed by the UCC Doctoral Institute. It is open to full-time PhD proposals in any discipline and any nationality, and winners are recognised as Government of Ireland Postgraduate Scholarship holders.",
      "Each award has three parts that you must accept together: a €25,000 annual stipend, a tuition contribution of up to €5,750 a year (UCC waives any remaining non-EU fee component) and at least €5,000 a year for eligible research costs.",
      "The call closed to new submissions at 5 pm on 11 December 2026. Interviews are online on 9–12 February 2027, award decisions come at the end of February and the scholarship starts on 1 October 2027.",
    ],
    howToApply: [
      "Agree your project with a prospective Lead Supervisor, who must be eligible under UCC policy, have a contract to 30 September 2031 and an active Pure profile; a supervisor can lead only one application.",
      "Complete the official Word application form (English or Irish) with a written proposal of at most 2,700 words, and add no extra materials or hyperlinks, which can make the application ineligible.",
      "The Lead Supervisor submits the application through Pure by 5 pm on 11 December 2026; applicants have no direct Pure access. Hard copies and emailed forms are not accepted.",
      "Keep 9–12 February 2027 free for the online interview (a presentation of up to 3 minutes plus a structured interview).",
      "If awarded, upload your documents in UCC Apply by 1 April 2027.",
    ],
    aboutOrg: [
      "The UCC Doctoral Institute coordinates doctoral education at University College Cork. The Futures Scholars Programme is its institutional scholarship, funded through Research Ireland’s Empower programme.",
    ],
    process: [
      "Stage one checks eligibility, completeness, word limits and unauthorised materials. Each application then receives three reviews, panels rank them and roughly three applicants per scholarship are shortlisted in mid-January 2027. Shortlisted applicants are interviewed online on 9–12 February 2027 (AHSS panel 9–10 February, STEM 11–12 February, provisionally).",
      "The UCC Futures Scholarship Board merges the AHSS and STEM rankings and confirms funding recommendations without reassessing. Applicants are classed as Awarded, Reserve or Not Awarded; awards depend on available funding and on Research Ireland confirming UCC’s allocation. Appeals are accepted only on procedural grounds within 10 working days.",
    ],
    selection: ["Applications are scored on the applicant profile and researcher development and training plan (45%), the quality of the research project (45%) and the research environment, ecosystem and/or interdisciplinarity (10%)."],
    tips: [
      "Contact your Lead Supervisor early and check the Pure profile well before the deadline (pure@ucc.ie can help).",
      "Confirm that any qualification you are completing will finish by 30 September 2027.",
      "Server traffic is heavy on the last day, so submit well ahead of 5 pm.",
      "If the Call Document and the FAQs differ, the Call Document takes precedence.",
      "Only applicants who reach interview get written feedback.",
    ],
  },

  "tarbell-institutional-grants-for-ai-journalism-december-2026-round": {
    about: [
      "The Tarbell Center for AI Journalism funds reporting on artificial intelligence. Its Institutional Grants are for media outlets, newsroom departments, verticals and new media ventures worldwide, nonprofit or for-profit, that want to build capacity to cover AI. Individual reporters should use the separate Reporting Grants ($1,000–$20,000).",
      "Grants range from $50,000 to $500,000 or more, and most are one year long for now. Applicants should predominantly cover one or more of eight topics, among them AI policy, accountability reporting on frontier AI companies, investigations into AI lobbying, AI incidents, AI in China and AI’s effect on labour markets.",
      "This round closes on 11 December 2026. Applications go through an Airtable form.",
    ],
    howToApply: [
      "Check that your outlet or distribution platform can accept grant funding and that your coverage fits at least one of the eight focus areas.",
      "Fill in the Airtable application form on the Tarbell Institutional Grants page before 11 December 2026.",
      "Describe the planned activities, preferred grant duration and a proposed budget, and list any existing funding for the project.",
      "Give an overview of the team and roles, and your current or projected audience and reach, with specific examples of planned work.",
      "Send questions to grants@tarbellcenter.org.",
    ],
    aboutOrg: [
      "The Tarbell Center for AI Journalism has offered individual reporting grants since late 2024 and launched Institutional Grants to build outlets’ capacity for AI reporting. It aims to distribute at least $10 million by the end of 2027, and past partners include Bloomberg, CBS News, CNBC, Fortune, the Guardian and MIT Technology Review.",
    ],
    process: [
      "Tarbell’s grants team mainly identifies potential grantees proactively. Open-round applications are reviewed, but only proposals Tarbell is very likely to fund receive a formal evaluation. Grantees keep full editorial control but must disclose the funding using wording Tarbell approves in advance, and co-publishers must include it too.",
    ],
    selection: ["Tarbell weighs potential for impact, reach, influence and track record, the counterfactual (work unlikely to happen otherwise), feasibility and viewpoint diversity."],
    tips: [
      "Show concrete reach and examples of planned work; the programme favours established audiences and influential reporting.",
      "Be ready to explain why the work would not happen without the grant.",
      "Plan for the funding disclosure wording Tarbell must approve in advance.",
    ],
  },

  "nivea-connect-gen-z-research-grants-2026-20-000-30-000": {
    about: [
      "The NIVEA CONNECT 2026 Gen Z Research Grants fund early-stage studies on social connection among young people, roughly ages 14–29. NIVEA CONNECT provides the money and the Social Connection Institute (SCI) runs the programme. Researchers worldwide can apply.",
      "The total pot is €100,000, with four or five seed grants of €20,000–€30,000 each. Projects run through the end of 2027, and eligible work includes pilot studies, exploratory research, feasibility studies, methodological development and targeted additions to an existing research programme.",
      "Applications opened on 13 November 2026 and close on 11 December 2026, with funding decisions expected in mid-January 2027.",
    ],
    howToApply: [
      "Download and read the Application Guide from the SCI NIVEA CONNECT page.",
      "Complete the Application Form (a PDF on the same page).",
      "Email the completed form to grants@socialconnectioninstitute.org before 11 December 2026.",
      "Send questions to info@socialconnectioninstitute.org well before the deadline.",
      "Wait for funding decisions in mid-January 2027.",
    ],
    aboutOrg: [
      "The Social Connection Institute (SCI) provides scientific leadership for the NIVEA CONNECT grants, coordinates peer review and administers the awards. It also supports dissemination of the funded research findings.",
    ],
    process: [
      "SCI coordinates peer review of the applications after the 11 December 2026 deadline, and funding decisions are made in mid-January 2027. Funded projects run through the end of 2027.",
    ],
    tips: [
      "The Application Guide is the only linked source with more detail, so read it before writing.",
      "Frame your project as a seed study: pilot, exploratory or feasibility work on social connection in Gen Z.",
      "Ask questions early; the deadline is 11 December 2026.",
    ],
  },

  "2027-wfeo-hackathon-on-sustainable-transport-engineering": {
    about: [
      "The WFEO Hackathon on Sustainable Transport Engineering is run by the World Federation of Engineering Organizations as part of World Engineering Day. Teams of three to five, led by an engineering student or a young engineer under 30, develop solutions to challenges released on 20 November 2026. Multidisciplinary and international teams are welcome and entry is free.",
      "The prize pool is €7,000: €4,000 for first place, €2,000 for second and €1,000 for third, split evenly among each winning team’s members. Submissions are due on 12 December 2026 at 23:59 UTC and winners are announced on 4 March 2027 at the WFEO World Engineering Day celebration in Rome.",
    ],
    howToApply: [
      "Register individually through the registration link on the Hackathon page or the Humanitix event page.",
      "Form a team of 3 to 5 members, or find teammates through the WFEO Hackathon Facebook group. Participants under 18 need a parent or guardian’s consent.",
      "Pick up the challenges released on 20 November 2026 and develop your solution.",
      "Submit a 5-minute video, a team photo and a written submission in English (add English subtitles if the video is in another language) by 12 December 2026, 23:59 UTC.",
      "Top submissions are shortlisted as finalists; winners are announced on 4 March 2027.",
    ],
    aboutOrg: [
      "The World Federation of Engineering Organizations (WFEO) is the international federation of national engineering organisations. It leads World Engineering Day and runs this hackathon through that programme (contact: wed@wfeo.org).",
    ],
    process: [
      "Registrations opened on 14 September 2026 and challenges were released on 20 November 2026. After the 12 December submission deadline the top submissions advance to a finalist stage, and winners are announced on 4 March 2027 in Rome.",
    ],
    selection: ["Judging weights: Innovation and Creativity 15%; Engineering Design and Technical Quality 20%; Technical Feasibility and Practical Implementation 20%; Affordability and Sustainability 15%; Inclusiveness, Scalability and Societal Impact 20%; Prototype Functionality and Demonstration 10%."],
    tips: [
      "Spend effort on feasibility and societal impact: together with technical quality they carry 60% of the score.",
      "Show a working prototype or demonstration in your video; it is scored separately (10%).",
      "Keep the video to 5 minutes and add English subtitles if needed.",
      "Prize money is split evenly among team members, so agree the team before you start.",
    ],
  },

  "nfte-world-series-of-innovation-2026-27-impact-and-imagination-leagues": {
    about: [
      "The World Series of Innovation (WSI) is a free, online global competition from NFTE (Network for Teaching Entrepreneurship) for students aged 5 to 24. Each challenge is aligned with the UN Sustainable Development Goals and sponsored by companies, and educators, parents, mentors, community leaders and sponsors can join to support student teams.",
      "Challenges launched on 9 September 2026 at 9:00 AM EST, and submissions are due on 13 December 2026 at 11:59 PM EST. Judging and announcements run from February to April 2027. Participants work through the design thinking process: empathise, define, ideate, prototype and test.",
    ],
    howToApply: [
      "Go to innovation.nfte.com, the entry site named on the NFTE event page, and choose a challenge that matches your age league.",
      "Work through the design thinking stages (empathise, define, ideate, prototype, test) on a real-world problem linked to the UN Sustainable Development Goals.",
      "Submit your solution by 11:59 PM EST on 13 December 2026.",
      "Wait for judging and announcements between February and April 2027.",
    ],
    aboutOrg: [
      "NFTE (Network for Teaching Entrepreneurship) runs the World Series of Innovation as a free online competition where young people solve company-sponsored challenges tied to the UN Sustainable Development Goals.",
    ],
    process: [
      "After the 13 December 2026 deadline (11:59 PM EST) entries are judged, with judging and announcements between February and April 2027. The event page lists no specific prizes beyond “prizes and recognition” and does not state judging criteria.",
    ],
    tips: [
      "Follow the design thinking steps: your entry is meant to show how you explored the problem, tested ideas and refined them.",
      "Pick a real-world problem tied to the challenge’s Sustainable Development Goal.",
      "Check innovation.nfte.com for the exact challenge briefs and entry steps; the event page does not list them.",
    ],
  },

  "international-machine-learning-competition-imlc-2026-27-qualification-round": {
    about: [
      "The International Machine Learning Competition (IMLC) is an independent educational programme held mainly online for current high school and university students worldwide, including gap-year students about to start university. Most of the team and infrastructure are in Germany. You compete in the Junior, Youth or Senior group according to your age or grade on 13 December 2026.",
      "The Qualification Round closes on 13 December 2026 at 23:59 UTC and needs no registration: you submit solutions through the official form, alone or in a group, as PDF or image files. Results come on 28 December 2026. Qualified participants move to a supervised Pre-Final exam on 24–26 January 2027 and a Final Round on 23 February 2027.",
    ],
    howToApply: [
      "Work through the Qualification Round problems at your own pace; no registration is needed.",
      "Submit your solutions as PDF or image files (Word and ZIP files are not accepted) through the official submission form by 13 December 2026, 23:59 UTC. You can edit your submission until the deadline through your participant account.",
      "Leave your name, school and email out of the file itself.",
      "Check your results on 28 December 2026. Qualified participants pay a €12 registration fee for the Pre-Final Round (financial aid is available).",
      "Pre-Final: receive a research paper from 22 January 2027 and sit a supervised 60-minute exam between 24 and 26 January; results come by 8 February 2027.",
      "Final Round: choose an exam slot in advance for the 40-minute online exam on 23 February 2027; results on 1 March 2027.",
    ],
    aboutOrg: [
      "IMLC describes itself as an independent educational programme for school and university students, held mainly online with its team and infrastructure mostly in Germany. All participants receive a participation certificate.",
    ],
    process: [
      "The Qualification Round is online and self-paced; thresholds to advance are 15, 17 or 20 points depending on your group (Junior, Youth, Senior). The Pre-Final Round gives a research paper and a 60-minute supervised exam with three problems worth 4, 6 and 8 points (thresholds of 8, 10 or 12 out of 18). The Final Round is a 40-minute online exam of about 30 questions; participants scoring at least 50% share Gold, Silver and Bronze honours in a 1:2:3 ratio.",
    ],
    tips: [
      "Show your approach and steps, not just final answers.",
      "Submit early and check your upload under the Login page; if uploads fail, try another browser or a compressed file.",
      "Practise with past problems and solutions on the Training page; English is recommended, though other languages are accepted.",
      "The site gives different prize totals ($2,500 on the homepage, 1,500 USD in the FAQ), so do not count on a specific figure.",
    ],
  },

  "wgsss-esrc-doctoral-training-partnership-general-studentships-2027-28-wales": {
    about: [
      "The Welsh Graduate School for the Social Sciences (WGSSS) is a consortium of seven Welsh universities offering 15 training pathways, funded by the ESRC and Medr. Its General Competition funds PhD projects that applicants design themselves, starting in 2027/28.",
      "The deadline is 14 December 2026 (11:55 pm per the advert links), but institutions may set earlier deadlines, so check the advert for your university. Shortlisted applications reach WGSSS on 18 February 2027, awards are agreed on 22–26 March 2027 and formal offers are processed in June 2027.",
    ],
    howToApply: [
      "Choose a pathway offered by the Welsh university you want to attend; not every pathway is available at every university.",
      "Contact a supervisor, the admissions team or a Pathway Convenor to develop your project.",
      "Apply through the advert link for your chosen institution, with the WGSSS Studentship Application Form (Word), an academic CV (two pages maximum), degree certificates and transcripts, English language proof if relevant, and the ESRC Equality and Diversity Monitoring form (not used in assessment).",
      "Request two academic or professional references yourself so they arrive with your application. You can submit only one project proposal across all partner universities.",
      "If shortlisted, attend an interview with a pathway panel; successful candidates must accept or decline the funding letter within two weeks.",
    ],
    aboutOrg: [
      "WGSSS is the ESRC-recognised Doctoral Training Partnership for Wales, bringing together seven universities and 15 pathways for social science doctoral training. It is funded by the ESRC and Medr and also offers one studentship co-funded with Coleg Cymraeg Cenedlaethol, for a PhD completed in Welsh.",
    ],
    process: [
      "The institution first reviews your application to decide whether to offer a PhD place. Shortlisted applicants are interviewed by a pathway panel and successful candidates are nominated by the Pathway Lead to the WGSSS Management Board, after your potential supervisor completes an Initial training needs assessment (DNA).",
      "A sub-group of the Management Board reviews the nominees and WGSSS notifies them. After accepting, you complete a Full DNA with the WGSSS Training Lead, which sets your training requirements and award length. The institution then sends the formal award and funding letters.",
    ],
    selection: ["WGSSS says it assesses applicants as whole people and a first-class degree is not required; describe your experiences and the challenges you have faced in your form and CV."],
    tips: [
      "Check your institution’s own advert: it may have an earlier deadline than 14 December.",
      "Incomplete applications are not progressed, so chase referees well before the deadline.",
      "Supervisors are encouraged to help develop proposals, so reach out early.",
      "The page does not state nationality or international-fee rules; check each institution’s advert before applying.",
    ],
  },

  "mastercard-foundation-scholars-program-at-sciences-po-2027-two-year-master-s-in-paris-african-students": {
    about: [
      "The Mastercard Foundation Scholars Program at Sciences Po supports students from the African continent pursuing a two-year Master’s in Paris. Selected Scholars have their full financial needs covered and receive support throughout their two years of study.",
      "You must hold African citizenship (dual citizenship that includes a non-African country makes you ineligible; refugees with UNHCR status also qualify), be under 35 on 1 September of the application year, hold or be completing a bachelor’s degree from a listed partner university (or any university if you completed a recognised bridge or mentoring programme), and not hold or be pursuing a Master’s.",
      "There are two deadlines: 23 November 2026 for an admission decision by 11 February 2027, and 14 December 2026 for a decision by 1 April 2027. Scholarship results are communicated in April 2027 whichever you choose.",
    ],
    howToApply: [
      "Check the minimum academic requirements table for your home university; applicants below the threshold are automatically ineligible.",
      "Submit an eligibility request on the programme’s application platform.",
      "At the same time, create a Master’s application on the Sciences Po admissions platform, otherwise you cannot receive the application fee waiver later.",
      "If found eligible, follow the email instructions and complete the Master’s application with all documents before the short deadline in that email.",
      "If shortlisted, attend a roughly 25-minute online interview on Zoom; a selection committee makes the final decision.",
    ],
    aboutOrg: [
      "Sciences Po is a French university in Paris specialising in social sciences. Its Mastercard Foundation Scholars Program funds African students for two-year Master’s degrees and provides support from the moment an offer is accepted, including online information sessions before arrival.",
    ],
    process: [
      "Admission to a two-year Sciences Po Master’s through the International Graduate Admissions Procedure is required. Eligibility does not guarantee admission, an interview or a scholarship, and admitted applicants who are not selected must find other funding. An offer is valid only for the year it is issued; deferring admission by a year forfeits eligibility.",
    ],
    selection: ["Applications are assessed on barriers to education, commitment to Africa’s development and potential for transformative leadership. Young women, refugees and displaced persons, and persons with disabilities receive particular consideration."],
    tips: [
      "Ask for recommendation letters early, and have them sent from institutional rather than personal email addresses, which can make an application incomplete.",
      "Show a clear link between your chosen programme, your background and your career goals.",
      "Use concrete personal experiences in your own voice; the programme says AI-generated written work may lead to a lower evaluation.",
      "Prepare to discuss major African and global challenges and to show ambition through entrepreneurial or public service projects.",
      "Create the Master’s application at the same time as the eligibility request to keep the fee waiver.",
    ],
  },

  "humboldt-residency-programme-2027-oceanic-horizons-six-week-funded-residency": {
    about: [
      "The Humboldt Residency Programme 2027, themed “Oceanic Horizons: Navigating the Future of Our Blue Planet”, brings 12 people from different fields to Brandenburg and Berlin for six weeks. They develop new ideas together and communicate them to audiences beyond academia. Places are split between 5 Humboldt alumni, 3 early career researchers (PhD in progress or finished less than four years before August 2027) and 4 civil society practitioners such as journalists, artists, designers, or people from politics, entrepreneurship, NGOs or consulting.",
      "Participants must not be based in Germany and must attend in person for the whole residency, 2 August to 10 September 2027. Funding covers a monthly allowance, a travel allowance, accommodation at Schloss Wiepersdorf (two weeks) and an aparthotel in Berlin (four weeks), a budget for public events or final outputs, and family accommodation and childcare help where needed.",
      "Applications are due on 14 December 2026 and reviewed on a rolling basis; the selection committee meets in mid-February 2027 and decisions come at the end of February.",
    ],
    howToApply: [
      "Decide which group you apply under (alumni, early career researcher or civil society practitioner) and check its criteria, including that you are not currently based in Germany.",
      "Apply online only, through the Humboldt Foundation’s application portal, by 14 December 2026.",
      "Upload a CV (three pages at most, PDF) and a video introduction of at most 60 seconds, in 16:9 landscape (mp4, mov, avi or mpeg).",
      "Upload the video to Smash (fromsmash.com) and paste the link into the application form.",
      "Join the digital info session on 24 November 2026, 2:00–3:00 pm CET (registration required), or send questions to residency[at]avh.de.",
      "Expect a decision at the end of February 2027 and keep 29 June 2027 (virtual kick-off) and 2 August–10 September 2027 free.",
    ],
    aboutOrg: [
      "The Alexander von Humboldt Foundation runs this residency as one of its sponsorship programmes. It brings together Humboldt alumni, early career researchers and civil society practitioners from outside Germany around a shared theme, and asks them to communicate their ideas beyond academia.",
    ],
    process: [
      "Applications are reviewed on a rolling basis after the 14 December 2026 deadline. The selection committee meets in mid-February 2027 and applicants hear at the end of February. The programme starts with a virtual kick-off on 29 June 2027, then runs 2–13 August at Schloss Wiepersdorf and 13 August–10 September in Berlin with excursions to Northern Germany and the North and Baltic Sea coasts. Participants finalise outputs remotely in September–October, and a virtual wrap-up event is on 26 October 2027.",
    ],
    tips: [
      "Record the video in a well-lit, quiet space and avoid backlighting; a smartphone is fine and production quality is not judged.",
      "Keep the video to 60 seconds, landscape 16:9.",
      "Civil society practitioners must not be academics and need a clear link to the oceans theme.",
      "Attendance for the entire residency is mandatory, so check your availability for 2 August–10 September 2027 first.",
    ],
  },

  "epfl-excellence-fellowships": {
    about: [
      "The EPFL Excellence Fellowships give CHF 10,000 per semester for up to four semesters (two to three semesters of coursework plus one for the Master’s project) to outstanding students admitted to an EPFL Master’s programme. Awards are limited and based on academic excellence, qualifications and motivation. Fellows pay their own tuition and living costs from the fellowship, and completers receive a certificate of excellence.",
      "External candidates with a bachelor’s from a foreign university apply through EPFL’s online Master’s form and tick the box for fellowship consideration; the application must be paid and validated by 15 December, and reference letters are uploaded a week later. You may apply to only one Master’s programme per year, and people who already hold or are enrolled in a Master’s at EPFL are not eligible.",
    ],
    howToApply: [
      "Apply to your EPFL Master’s programme through EPFL’s online Master’s application form and tick the box asking for fellowship consideration.",
      "Pay the application fee and have the application validated by 15 December.",
      "Upload your reference letters one week after the deadline.",
      "EPFL students changing field also apply by 15 December through the online form, with two recommendation letters due 31 January; EPFL students continuing in the same field apply directly to their section by 31 January with a CV, motivation letter, transcript and two professor letters.",
      "Wait for the notification in late March; waitlisted candidates may be offered a place if someone declines.",
      "If you win, open a Swiss bank or postal account after arrival to receive the payments, and declare any other scholarships.",
    ],
    aboutOrg: [
      "EPFL (École polytechnique fédérale de Lausanne) is a Swiss federal institute of technology. Its Excellence Fellowships are awarded by an Excellence Fellowships Committee after programme sections screen applications.",
    ],
    process: [
      "Programme sections screen applications and the Excellence Fellowships Committee makes the awards. Successful candidates are notified in late March. A second-year renewal requires a weighted average of at least 5.0 (6 is the maximum, 4 a pass) and at least 50 credits; language, admission and out-of-plan courses do not count, and there are no exceptions.",
    ],
    selection: ["Awards are based on academic excellence, qualifications and motivation. The fellowship cannot be combined with other substantial scholarships."],
    tips: [
      "Do not skip the fellowship tick-box on the Master’s form; it is how you are considered.",
      "Apply to only one Master’s programme: you can only submit one per year.",
      "Plan for the renewal rule: a weighted average of 5.0 and 50 credits.",
      "The fellowship does not cover tuition separately; it is a CHF 10,000 per semester payment to you.",
    ],
  },

  "epfl-master-excellence-fellowships-2027-chf-10-000-per-semester-plus-housing": {
    about: [
      "The EPFL Master Excellence Fellowships give CHF 10,000 per semester for up to four semesters to outstanding students admitted to an EPFL Master’s programme. Awards are limited and based on academic excellence, qualifications and motivation. Fellows pay their own tuition and living costs from the fellowship, and external candidates can reserve a room in a student residence.",
      "External candidates with a foreign bachelor’s apply through EPFL’s online Master’s form, tick the box for fellowship consideration, and must have paid fees and validated the application by 15 December. Reference letters are uploaded one week later. You may apply to only one Master’s programme per year and may not already hold or be enrolled in a Master’s at EPFL.",
    ],
    howToApply: [
      "Apply to your chosen EPFL Master’s programme on EPFL’s online Master’s form and tick the box for fellowship consideration.",
      "Pay the application fee and validate the application by 15 December.",
      "Upload your reference letters one week after the deadline.",
      "If you want a student residence room, reserve it as an external candidate; the page does not say it is free.",
      "Wait for notification in late March; fellows must declare any other scholarships and open a Swiss bank or postal account on arrival.",
    ],
    aboutOrg: [
      "EPFL (École polytechnique fédérale de Lausanne) is a Swiss federal institute of technology in Lausanne. Its Master Excellence Fellowships are decided by an Excellence Fellowships Committee after programme sections screen applications.",
    ],
    process: [
      "Sections screen applications and the Excellence Fellowships Committee makes the awards, with notifications in late March. Waitlisted candidates may be offered places if others decline. Renewal for the second year needs a weighted average of at least 5.0 and at least 50 credits.",
    ],
    selection: ["Awards are based on academic excellence, qualifications and motivation."],
    tips: [
      "Tick the fellowship box on the Master’s application; there is no separate form for external candidates.",
      "Applications are for one programme only per year.",
      "The fellowship cannot be combined with other substantial scholarships.",
    ],
  },

  "p-e-o-international-peace-scholarship-2027-28": {
    about: [
      "The P.E.O. International Peace Scholarship (IPS) Fund provides scholarships for international women students pursuing graduate study at an accredited college or university in the U.S. or Canada. Awards go up to $12,500 and are based on demonstrated need; they are not meant to cover all academic or personal expenses, so you must show other resources such as family funds, tuition waivers, work, other scholarships or assistantships.",
      "You must be a woman from outside the U.S. and Canada, plan to return home to make a positive impact and foster global peace, and have a full year of formal coursework remaining while enrolled and in residence for the whole school year. First-time applicants who are doctoral students finished with coursework and only writing a dissertation are not eligible. Applications are accepted from 15 September to 15 December each year, and awards are announced in May.",
    ],
    howToApply: [
      "Read the IPS Policies and Procedures document on the P.E.O. page.",
      "Check the IPS Application Calendar for the dates that apply to your term of study.",
      "Complete the IPS Form through the link on the page between 15 September and 15 December.",
      "List all other resources you will use to meet your estimated expenses.",
      "Wait for the announcement in May.",
    ],
    aboutOrg: [
      "P.E.O. International is an organisation whose membership is a community of like-minded women. Its International Peace Scholarship Fund provides scholarships for international women students to pursue graduate study in the U.S. or Canada.",
    ],
    process: [
      "Applications are accepted from 15 September to 15 December each year, and awards are announced in May. The page says awards are based on demonstrated need but does not describe the selection process in more detail.",
    ],
    tips: [
      "Document every other funding source you will use; you must list them when applying.",
      "Check the coursework and residency rules carefully, especially if you are a doctoral student.",
      "Online courses, research, internships and practical training are not funded unless combined with formal coursework.",
      "U.S. or Canadian citizens and permanent residents are not eligible.",
    ],
  },

  "ens-psl-international-selection-2027": {
    about: [
      "The ENS-PSL International Selection lets foreign students who are already in a university degree join the normaliens community in Paris. There are two tracks, Arts & Humanities and Sciences, and you must be under 26 on 16 October 2026. Arts & Humanities students receive a €1,000 grant for three years and a room on an ENS-PSL campus, and graduates earn a master’s degree and the ENS diploma; the Sciences track also offers accommodation and a grant.",
      "Applications open on 16 October 2026 and close on 15 December 2026 at 14:00 Paris time, through the OnePSL30 platform. Arts & Humanities applicants need at least three years of foreign university study and no more than 10 months’ residence in France; Sciences applicants need at least one year of foreign undergraduate study. You cannot have applied to the International Selection before.",
    ],
    howToApply: [
      "Create your application on the OnePSL30 platform, choosing the Arts & Humanities or Sciences track.",
      "Upload all required documents. Arts & Humanities: CV, a motivation letter in French (1–3 pages), a research project (3 pages with a bibliography of 10 works), university transcripts and high school diploma. Sciences: high school diploma, transcripts, CV and a cover letter (1–3 pages) covering your interest and study plan.",
      "Request 2 to 4 recommendation letters through the platform by entering referees’ email addresses, and avoid @icloud.com addresses for yourself and referees.",
      "Submit before 14:00 Paris time on 15 December 2026; incomplete applications and emailed applications are not processed.",
      "If shortlisted, sit the second-stage tests: Arts & Humanities 15–26 February 2027 (one written and two oral tests in French); Sciences 3–19 March 2027 (a scientific oral and an interview, in French or English).",
    ],
    aboutOrg: [
      "ENS-PSL (École normale supérieure) is a higher-education institution in Paris with a community of students known as normaliens. Its International Selection recruits foreign students into that community in the arts and humanities and in the sciences.",
    ],
    process: [
      "Stage 1 is application review and shortlisting: shortlists appear from 21 January 2027 (Arts & Humanities) and 27 January 2027 (Sciences). Stage 2 for Arts & Humanities is a written test and two oral tests by videoconference in French (15–26 February 2027), including a 20–30 minute interview on your background and project. Stage 2 for Sciences is a scientific oral test in your discipline and an interview on scientific culture and motivation (3–19 March 2027).",
      "Results: Arts & Humanities admissions from 9 March 2027, Sciences from 26 March 2027. The page also lists 2027 milestone dates, so confirm the year on OnePSL30.",
    ],
    tips: [
      "Arts & Humanities applicants should be fluent in French; Economics, Linguistics and Cognitive Studies candidates may submit some documents in English.",
      "Ask referees early: letters are requested through the platform and the page advises against waiting for the final days.",
      "Read the FAQ and the reports from previous sessions for what the juries expect.",
      "Do not use @icloud.com email addresses, for you or your referees.",
    ],
  },

  "chen-institute-science-prize-for-ai-accelerated-research-2026": {
    aboutOrg: [
      "The prize is run by the Chen Institute together with Science, the journal of the AAAS, which hosts the entry page and the prize management system. It recognises early-career scientists whose work advanced an empirical science through AI-associated techniques.",
    ],
    process: [
      "Entries close on 13 December 2026 through Science’s prize management system. Review and selection of winners runs from January to March 2027, the announcement is in July 2027 and the award ceremony is in October or November 2027.",
    ],
    selection: ["Entrants must be early-career scientists in an AI-related field holding an M.D., Ph.D. or M.D./Ph.D. earned within the last 10 years. The essay, a fundamental advance in an empirical science that depended on an AI-associated technique, must focus on the entrant’s own contribution, though the research may be a team effort."],
    tips: [
      "The entrant must be a single individual, even if the research was a team effort; write about your own contribution.",
      "Do not use AI, machine learning or similar tools to create or edit the submission or its figures without explicit permission from Science.",
      "Include at least one peer-reviewed paper from the previous three calendar years; a preprint can serve as the second paper.",
      "Use the current page: an older “How to Enter” timeline belongs to the previous cycle.",
    ],
  },

  "politecnico-di-milano-merit-based-international-scholarships-2027-28": {
    about: [
      "Politecnico di Milano offers merit-based scholarships to talented international candidates admitted to an English-taught Master of Science that starts in the first semester of 2027/28. Recipients get a full tuition-fee waiver and pay only a non-refundable administrative fee of about €170, and some awards add a gross allowance of up to €10,000 a year.",
      "You must be an international student admitted to the first year of an English-taught MSc and have submitted your admission application in the Early bird period, with the application fee paid between 1 October and 1 December 2026. A valid English language certificate is due by 4 March 2027, and the detailed deadlines are in the call document linked from the page.",
    ],
    howToApply: [
      "Submit your MSc admission application in the Early bird period and pay the application fee between 1 October and 1 December 2026.",
      "Complete the scholarship application form through Politecnico di Milano Online Services.",
      "Upload your documents, including a portfolio if your programme requests one.",
      "Submit a valid English language proficiency certificate by 4 March 2027.",
      "Check the call PDF for the detailed deadlines, number of awards and exact amounts, which the web page does not list.",
    ],
    aboutOrg: [
      "Politecnico di Milano is a technical university in Milan. Each year it offers merit-based scholarships to international candidates admitted to its English-taught Master of Science programmes.",
    ],
    process: [
      "Admission and scholarship are assessed together. The page does not give the number of awards or the results timeline; both are in the call document (PDF) linked from the scholarships page.",
    ],
    selection: ["Assessment is based on your previous education and how well it matches the Master’s requirements, the documents you provide and the scholarship application form. GPA and academic achievements, including a portfolio where requested, carry the most weight."],
    tips: [
      "Only Early bird applicants who paid the fee between 1 October and 1 December 2026 are considered.",
      "Read the call PDF: exact amounts per scholarship and detailed deadlines are only there.",
      "The Italian Ministry of Foreign Affairs and the “Invest your Talent in Italy” programme offer other scholarships if you are not selected.",
    ],
  },

  "noha-erasmus-mundus-joint-master-in-international-humanitarian-action-2027-29": {
    about: [
      "NOHA’s Joint Master’s in International Humanitarian Action is a two-year, four-semester, 120 ECTS interdisciplinary programme taught across a network of European and partner universities, with compulsory mobility in at least two countries, one in an EU or associated country, both different from your country of residence. It has been selected again as an Erasmus Mundus programme.",
      "The Erasmus Mundus scholarship is €1,400 a month for up to 24 months (up to €33,600), covering travel, visa, installation and subsistence, and is the same regardless of nationality. There are 4 places for Programme-country candidates, 8 for Partner-country candidates and 4 for targeted regions, with no more than 10% for one nationality. The scholarship deadline is 15 December 2026 at 23:59 GMT; self-funded candidates (€4,000 a semester) have later deadlines.",
    ],
    howToApply: [
      "Apply online through the NOHA application system by 15 December 2026, 23:59 GMT, for the Erasmus Mundus scholarship.",
      "Upload a passport copy, diploma and transcripts (with official translations if not in English), an English CV (Europass preferred), language proof and two English reference letters.",
      "Add proof of residence issued within the last 12 months; national IDs, passports and utility bills are not accepted. Keep each file under 2MB.",
      "Make sure you have graduated before the deadline: only graduated candidates are eligible for the scholarship, and incomplete applications are ruled out.",
      "Wait for Erasmus Mundus results by the end of March 2027; rejected candidates may appeal within 7 days without adding documents.",
    ],
    aboutOrg: [
      "NOHA is a network of universities offering the Erasmus Mundus Joint Master’s in International Humanitarian Action. Applications are handled by the NOHA Master’s Secretariat (nohamasters@deusto.es).",
    ],
    process: [
      "The call opened on 1 October 2026. Scholarship applications close on 15 December 2026, the central deadline for ordinary and self-funded candidates is 1 April 2027, and candidates without EU citizenship or a valid EU residence permit have until 1 July 2027. The Joint Admissions Board makes the final decisions, with Erasmus Mundus results by the end of March 2027 and self-funded results in summer 2027.",
    ],
    selection: ["Criteria include academic and research background, professional experience, motivation, multicultural sensitivity, language ability, references, interviews (if any), and nationality and gender balance."],
    tips: [
      "Apply well before 15 December if you want the scholarship, with every document complete and in the right format.",
      "English at C1 is required (for example IELTS 6.5 with no component below 6.0), with exemptions for native speakers and those whose whole BA was taught in English.",
      "Check national requirements for your chosen universities early: French C1 for Aix-Marseille, Spanish B2 for Deusto’s first semester, and extra rules at Groningen, Warsaw and Uppsala.",
    ],
  },

  "neurasmus-erasmus-mundus-joint-master-in-neuroscience-2027-29-scholarship-round": {
    about: [
      "Neurasmus is a competitive European joint master’s programme in neuroscience with limited places. The Erasmus Mundus (EMJM) scholarship round runs from 1 September to 15 December at 12:00 CET, and the self-funded round opens on 19 November 2026 and closes on 20 February 2027 at 10:00 CET.",
      "Applications go through the online system only; paper or emailed applications are not considered and late applications are rejected automatically. Selected candidates are contacted for an interview in mid-February, and final results are published in March.",
    ],
    howToApply: [
      "Read the “How to apply” and “Scholarships and eligibility criteria” pages linked from the key dates page of the Neurasmus site.",
      "Submit your application in the online system before 12:00 CET on 15 December for the EMJM scholarship round.",
      "Do not send paper or emailed applications; they are not taken into account.",
      "Candidates with serious health conditions or disabilities should contact the office by 10 February.",
      "Expect an interview invitation in mid-February and results in March; for questions write to neurasmus-application@u-bordeaux.fr.",
    ],
    aboutOrg: [
      "Neurasmus is the Erasmus Mundus joint master’s in neuroscience coordinated from the University of Bordeaux, whose helpdesk handles applications.",
    ],
    process: [
      "The scholarship round closes on 15 December at 12:00 CET. Selected candidates are interviewed in mid-February and final results are published in March. If you are not selected and believe your complete file was not processed properly, you can ask the head office for details.",
    ],
    tips: [
      "Submit well before the deadline: late applications are rejected automatically.",
      "The key dates page omits the year, so check on the official site that the dates apply to the 2027–29 intake.",
      "Use the online system only.",
    ],
  },

  "sabanc-graduate-business-school-phd-in-management-spring-2027-term": {
    about: [
      "Sabancı University’s Graduate Business School runs a full-time PhD in Management, and all doctoral students are accepted with scholarships. The Spring 2027 term application deadline is 11 December 2026, and applications go through the online system only; emailed applications cannot be evaluated.",
      "Applicants submit an official transcript, two recommendation letters (referees must be entered in the online form, since uploaded letters are invalid), a passport-sized photo, an English statement of purpose and a statement of personal and professional purpose, plus one of GMAT, ALES, GRE or GAT with minimum scores such as GMAT 600 or GRE Quantitative 157. A master’s applicant needs a “Master with Thesis” degree and a BA applicant a minimum 3.00/4.00 GPA, and English proof such as TOEFL iBT 88 is required.",
    ],
    howToApply: [
      "Apply only through the Sabancı Graduate Business School online application system by 11 December 2026.",
      "Enter your two referees’ details in the online form; uploaded recommendation letters are invalid.",
      "Upload your official transcript, photo, statement of purpose in English and statement of personal and professional purpose.",
      "Add one accepted exam result (GMAT, ALES, GRE or GAT) and an accepted English proficiency score.",
      "Check the current requirements on the official PhD page before submitting; older announcements list other dates.",
    ],
    aboutOrg: [
      "Sabancı University’s Graduate Business School in Istanbul offers a full-time PhD in Management whose doctoral students are all accepted with scholarships.",
    ],
    tips: [
      "Do not email documents; emailed applications cannot be evaluated.",
      "Referees must be entered in the online form, not uploaded as letters.",
      "Older pages show December 2023 and 2024 deadlines; the Spring 2027 date is 11 December 2026.",
    ],
  },

  "ait-scholarships-for-master-s-programmes-january-2027-intake-civil-and-environmental-engineering-food-agriculture-and-natural-resources": {
    about: [
      "AIT (Asian Institute of Technology) considers admitted applicants for its scholarships automatically: you do not apply separately. Once you have submitted the online application you are considered for every scholarship you are eligible for whose deadline has not passed. The scholarships page gives 10 December 2026 as the deadline for the January 2027 intake.",
      "Scholarships are open to all nationalities who meet AIT’s English requirement (IELTS Academic or AIT EET of 5.0 or above for a master’s) and hold a four-year bachelor’s degree from a recognised university. Full scholarships need a CGPA above 3.5 and an official English score of 6 in writing and overall. Applicants to the one-year master’s and the AITSPIN Professional Master’s are not eligible.",
    ],
    howToApply: [
      "Submit your online application to AIT for the January 2027 intake before 10 December 2026; there is no separate scholarship form.",
      "Meet the English requirement (IELTS Academic or AIT EET of 5.0+ for a master’s; 6 in writing and overall for full scholarships).",
      "Check that you are not applying to the one-year master’s or the AITSPIN Professional Master’s, which are excluded.",
      "Contact admissions@ait.ac.th or 02-524 5032 to confirm the date, because the general admissions page lists 20 December for overseas applicants.",
    ],
    aboutOrg: [
      "The Asian Institute of Technology (AIT) is an international graduate institute in Thailand. It considers all admitted applicants automatically for the scholarships and fellowships they qualify for.",
    ],
    tips: [
      "There is no separate scholarship application: the admission application is the scholarship application.",
      "Full scholarships need a CGPA above 3.5 and an official English score of 6.",
      "The Thai-only RTG Fellowship and ADB-JSP have their own rules and deadlines.",
    ],
  },

  "capes-pipd-postdoctoral-fellowship-overseas-round-2": {
    about: [
      "The Programa Institucional de Pós-Doutorado (PIPD) of CAPES funds postdoctoral research at Brazilian graduate programmes (PPGs). It aims to strengthen national research groups, integrate postdocs with PPG projects and support internationalisation, and fellows may do a postdoctoral stay abroad under the rules of CAPES’s international relations directorate.",
      "The overseas round 2 accepts applications from 13 November to 9 December 2026, with activities starting in March–April 2027. Each CAPES-rated PPG with a grade of 6 or 7 anywhere in Brazil, or a grade of 5 in the North region or in a Northeast, Center-West, South or Southeast municipality with an IDHM below 0.750, receives one postdoctoral fellowship. The page does not state the fellowship value.",
    ],
    howToApply: [
      "Check that the graduate programme (PPG) you would join qualifies for a PIPD fellowship by its CAPES grade and region.",
      "Submit the online form and the mandatory documents through the CAPES system at inscricao.capes.gov.br between 13 November and 9 December 2026.",
      "Include the “Declaração de Anuência” and, for a stay abroad, the co-supervisor declaration using the CAPES template.",
      "Applications go through documentary analysis and appeals are considered; questions go to pipd@capes.gov.br.",
    ],
    aboutOrg: [
      "CAPES is the Brazilian federal agency that supports graduate education. Its PIPD funds postdoctoral fellows at rated graduate programmes, paid as monthly fellowship instalments.",
    ],
    process: [
      "Applications are analysed documentarily and appeals are considered. Awards and implementation depend on CAPES budget availability. The page does not describe selection criteria beyond eligibility.",
    ],
    tips: [
      "The overseas call has two rounds: round 1 was 15–30 July 2026 and round 2 is 13 November–9 December 2026.",
      "Ask your host PPG early, since the fellowship attaches to the programme and its grade.",
      "Awards depend on CAPES budget, so complete every mandatory document.",
    ],
  },

  "commonwealth-shared-scholarship-2027-28-msc-global-mental-health-king-s-college-london-and-ucl-with-lshtm": {
    aboutOrg: [
      "The Commonwealth Scholarship Commission in the UK (CSC) is a UK government programme with international development goals. Under the Commonwealth Shared Scholarships scheme UK universities bid for places on specific Master’s courses and nominate candidates to the CSC.",
    ],
    process: [
      "Applications close at 16:00 GMT on 10 December 2026 (after an extension) and are shared with universities in March 2027. After the CSC confirms eligibility, the university notifies provisionally selected candidates; once admission terms are agreed the CSC issues a Confirmation of Award, after you submit a Health and Disability Form.",
    ],
    selection: ["The CSC selects on candidate merit, the quality of your proposal or study plan and your potential impact on the development of your home country."],
    tips: [
      "Apply only through CSC Central (portal.csccentralonline.org.uk); the CSC accepts nothing sent any other way.",
      "Applications cannot be edited after submission, so draft your answers offline and check them first.",
      "Ask referees to comment on your ability, motivation and development potential.",
      "You must be a citizen of, or hold refugee status in, an eligible Commonwealth country and live there, with at least a 2:1 degree.",
    ],
  },

  "crossculture-programme-ccp-fellowships-2027": {
    aboutOrg: [
      "The CrossCulture Programme (CCP) is run by ifa (Institut für Auslandsbeziehungen), the German institute for foreign cultural relations, to strengthen civil societies. The 2027 fellowships are on-site and the 2027 key topic is democratic resilience.",
    ],
    process: [
      "The 2027 call ran from 19 October to 8 December 2026, with a closing time of 23:59 CET. Applications go through the CCP portal; the portal does not allow saving drafts, and incomplete applications, emailed applications and late applications are not considered.",
    ],
    tips: [
      "Complete the form in one sitting: the portal cannot save drafts. ifa asks applicants to write it themselves, without AI.",
      "You need at least two years of professional or volunteer work in a civil society organisation in your home country, and must be at least 23.",
      "Students and people receiving other funding in the same year, such as another fellowship, are not eligible.",
      "Upload an English CV and a recommendation letter from your home organisation or employer.",
      "Questions on eligibility, especially health or funding, go to crossculture@ifa.de.",
    ],
  },

  "france-excellence-eiffel-scholarship-2027-via-l-institut-agro-montpellier-master-s-and-phd": {
    about: [
      "L’Institut Agro Montpellier nominates candidates for the France Excellence Eiffel scholarship, 2027 edition. For a master’s the candidate must be 29 or younger (born after 31 March 1997) and the grant is €1,200 a month, lasting up to 12 months when entering M2 or 24 months when entering M1; for a PhD the candidate must be 35 or younger (born after 31 March 1991) and the grant is €2,000 a month. Tuition is not included.",
      "The institute’s own deadline for complete applications is 9 December 2026. The institution, not the student, submits the file to Campus France, whose deadline for institutions is 6 January 2027, and results are announced from 12 April 2027.",
    ],
    howToApply: [
      "Contact the institute’s Eiffel contact and send your complete file by 9 December 2026; students cannot apply to Campus France directly.",
      "Prepare a passport copy, a one-to-two-page CV, your diploma and ranking, and your transcripts for the last three years.",
      "PhD applicants asking for 12 or 18 months also need a co-tutelle or co-supervision agreement.",
      "The institute submits its nominations to Campus France by 6 January 2027; do not submit through several institutions.",
      "Results are emailed to laureates and institutions from 12 April 2027.",
    ],
    aboutOrg: [
      "L’Institut Agro Montpellier is a French higher-education institution for agriculture, food and the environment. The Eiffel Excellence Scholarship is run by Campus France for the French government, and the institute selects and submits its own candidates.",
    ],
    process: [
      "The institute checks files by 9 December 2026 and submits its nominations to Campus France, whose institutional deadline is 6 January 2027. Results are announced in early April 2027, by email from 12 April.",
    ],
    tips: [
      "If a student submits several applications, all of them are cancelled.",
      "The PhD 36-month option is limited to first-year PhD enrolment and the number of those awards is capped.",
      "The institute’s homepage shows a separate notice for applications open until 15 December 2026; confirm with the institute’s Eiffel contact which date applies to you.",
    ],
  },

  "lpi-summer-intern-program-in-planetary-science-2027": {
    about: [
      "The LPI Summer Intern Program in Planetary Science places undergraduates for 10 consecutive weeks, 7 June to 13 August 2027, in Houston, at the Lunar and Planetary Institute or at NASA Johnson Space Center. Selected interns receive at least $13,351 in financial support for their Houston stay, from which housing is paid directly to the housing vendor.",
      "You need at least 50 semester hours of credit and enrolment in a bachelor’s degree programme in the semester before the summer. Citizens of countries on the U.S. Department of State Designated Countries List are not eligible. Applications close at 11:59 p.m. U.S. Central Time on 14 December 2026 and acceptances go out in March 2027.",
    ],
    howToApply: [
      "Complete the online application form on the LPI Summer Intern Program site by 11:59 p.m. U.S. Central Time on 14 December 2026.",
      "Upload your official transcript and a resume or CV.",
      "Provide two (maximum three) recommendation letters through the online application; letters sent by email or after the deadline are not accepted.",
      "Wait for notification in March 2027 and be ready to decide within two days of an offer.",
    ],
    aboutOrg: [
      "The Lunar and Planetary Institute (LPI) in Houston supports planetary science research and education. Its summer interns work at the LPI or at NASA Johnson Space Center.",
    ],
    process: [
      "Applications close on 14 December 2026 and acceptances are notified in March 2027. Selected applicants should be prepared to decide within two days of notification. The programme runs 7 June to 13 August 2027.",
    ],
    tips: [
      "Ask your recommenders early: letters must arrive through the online application before the deadline.",
      "Check the Department of State Designated Countries List before applying; citizens of listed countries are not eligible.",
      "Use the current stipend figure of at least $13,351; older programme years listed much smaller amounts.",
    ],
  },

  "mbzuai-scholarship": {
    about: [
      "MBZUAI (Mohamed bin Zayed University of Artificial Intelligence) in Abu Dhabi runs the master’s admissions that scholarships attach to. The MSc in Machine Learning and the MSc in Statistics and Data Science list a final application deadline of 15 December 2026 (5 p.m. GST), with decisions by 31 March 2027 and offer responses by 15 April 2027. The MSc in Applied AI offers no scholarships.",
      "You need a STEM bachelor’s degree from a recognised university with a minimum CGPA of 3.0 or 3.5 out of 4.0 depending on the programme, a CV, a statement of purpose, at least two referees (one a course instructor or research advisor, one a work supervisor), and English proof for non-native speakers such as IELTS Academic 6.5 or TOEFL iBT 90.",
    ],
    howToApply: [
      "Apply through the MBZUAI graduate admissions portal (open since 7 September 2026) before 5 p.m. GST on 15 December 2026.",
      "Upload transcripts and degree certificates (or an expected graduation letter; senior-level students can apply first with a transcript copy).",
      "Add your CV, statement of purpose and the details of at least two referees.",
      "Submit an accepted English test (for example IELTS Academic 6.5 or TOEFL iBT 90) if you are a non-native speaker.",
      "Submit only one application per cycle; decisions come by 31 March 2027 and offers must be answered by 15 April 2027.",
    ],
    aboutOrg: [
      "MBZUAI is a graduate-level AI university in Abu Dhabi. Admissions are highly competitive and space in each incoming cohort is limited.",
    ],
    process: [
      "The portal opened on 7 September 2026 and the final deadline for the MSc in Machine Learning and the MSc in Statistics and Data Science is 15 December 2026. Decisions are notified by 31 March 2027 and offers must be accepted by 15 April 2027. The Master in Applied AI has a later deadline (28 February 2027), an interview for a select group, and no scholarships.",
    ],
    tips: [
      "Confirm the scholarship terms with MBZUAI: no scholarship-specific deadline is stated for the general MSc programmes.",
      "GPA minimums differ by programme (3.0 or 3.5 out of 4.0) and an older policy document says 3.2, so check your programme page.",
      "Only one application is allowed per cycle.",
    ],
  },

  "vanderbilt-university-phd-in-epidemiology-fall-2027-funded": {
    aboutOrg: [
      "The PhD in Epidemiology is run by the Vanderbilt University School of Medicine and admits through the Vanderbilt Graduate School. Admitted students receive a full tuition scholarship, a stipend ($40,000 for 2026–27), health insurance and coverage of fees, and domestic and international students get the same core financial support.",
    ],
    process: [
      "For the University Graduate Fellowship (UGF) your application file must be complete by 15 December; departments nominate applicants and decisions are announced in early March. The page links to the Graduate School’s application portal under “Apply Now” and does not describe further steps.",
    ],
    selection: ["The UGF is highly competitive and departments nominate applicants. The Provost’s Graduate Fellowship ($10,000 stipend) and the VICTR Scholars Program require U.S. citizenship or permanent residency, and the Harold Stirling Vanderbilt Funds are awarded by invitation only."],
    tips: [
      "Have your file complete by 15 December so you are considered for the University Graduate Fellowship.",
      "International applicants receive the same base funding as domestic ones, but the Provost’s and VICTR fellowships are limited to U.S. citizens and permanent residents.",
      "Fellowships can supplement other funding, so they can stack with your base award.",
    ],
  },

  "boise-state-international-undergraduate-merit-scholarships-fall-2027": {
    about: [
      "Boise State gives international undergraduates merit scholarships of $5,000 to $17,000 a year, combining Non-Resident Scholarships (Ridgeline and Summit) with Global Scholarships. First-year applicants (fewer than 14 transferable credits) can receive Ridgeline $5,000, Summit $10,000 and Global $5,000–$7,000; transfer applicants get Ridgeline Transfer $5,000 or Summit Transfer $10,000 plus Global $5,000–$7,000.",
      "You are considered automatically once you apply for admission, with no separate merit application, provided all admission materials arrive by 15 December 2026 for Fall 2027. You need an unweighted cumulative GPA of 3.100 or higher: 3.100–3.299 earns $5,000 a year, 3.300–3.499 $10,000, 3.500–3.749 $15,000, 3.750–3.999 $16,000 and 4.000+ $17,000.",
    ],
    howToApply: [
      "Apply for undergraduate admission to Boise State for Fall 2027 and submit every required item by 15 December 2026: the application, fee, English proficiency scores, transcripts and a passport photo copy.",
      "Choose an eligible major; Construction Management, Nursing, Pre-Nursing, Radiological Science, Pre-Radiological Science and self-supported or fully online programmes are ineligible.",
      "Apply as a first-time, degree-seeking undergraduate: exchange, second-degree, non-degree and Pathway students are ineligible.",
      "Find your offer in your admission letter; the Financial Aid and Scholarships Office then follows up by email to your Boise State student address.",
      "Contact the International Admissions Office (interntl@boisestate.edu) with questions.",
    ],
    aboutOrg: [
      "Boise State University’s International Admissions Office awards these merit scholarships to international undergraduates who are Idaho non-residents for tuition purposes and attend an accredited school.",
    ],
    process: [
      "There is no separate merit scholarship application. Non-Resident Scholarships are guaranteed to eligible students who meet the deadline, while Global Scholarships depend on availability; if funds run short, priority goes to applicants in the order their admission files were completed. First-year scholarships renew for up to four years (eight semesters) and transfer scholarships for two years (four semesters).",
    ],
    tips: [
      "Complete your admission file early: Global Scholarship funding is limited and goes in order of completed files.",
      "Scholarships can be combined, up to $17,000 a year in total.",
      "Submit the separate Boise State scholarship application if you also want other non-admissions awards.",
    ],
  },

  "ai-and-the-workforce-faculty-research-grants": {
    about: [
      "The Institute for Humane Studies (IHS) AI and the Workforce Faculty Research Grants fund research on how AI affects employment, productivity, occupational change, economic opportunity and innovation over time. Awards are up to $20,000, with larger awards possible for exceptional projects, and interdisciplinary proposals are especially welcome.",
      "Expected deliverables are peer-reviewed publications, policy white papers or shareable research databases. The deadline is 15 December 2026 and decisions are made on 15 January 2027.",
    ],
    howToApply: [
      "Check that your planned expenses are eligible: conference travel with a scheduled presentation, archival research travel, research assistants, dataset purchases, LLM subscriptions for specialised sources, journal submission fees, book publication costs and manuscript preparation.",
      "Do not budget living expenses, hardware, retroactive costs, conference travel without a presentation or institutional overhead; they are ineligible.",
      "Open the “Apply Now” form on the IHS AI and the Workforce page and submit before 15 December 2026.",
      "If you are unsure whether an expense qualifies, check the Funding FAQ or contact IHS.",
      "Expect a decision on 15 January 2027.",
    ],
    aboutOrg: [
      "The Institute for Humane Studies (IHS) supports scholars, with programmes for scholars, donors and events. This grant programme funds academic work on AI and the workforce.",
    ],
    process: [
      "Applications close on 15 December 2026 and decisions are made on 15 January 2027. The page does not describe selection criteria beyond the research topic and encouragement of interdisciplinary work.",
    ],
    tips: [
      "Frame your proposal around AI’s effect on work, productivity, occupations or opportunity, and say which deliverable it will produce.",
      "Interdisciplinary proposals are especially encouraged.",
      "Costs must be forward-looking: retroactive expenses are not covered.",
    ],
  },

  "ihs-ai-and-the-workforce-faculty-research-grant-program-2027-up-to-us-20-000": {
    aboutOrg: [
      "The Institute for Humane Studies (IHS) supports scholars, with programmes for scholars, donors and events. This grant programme funds academic work on AI and the workforce.",
    ],
    process: [
      "Applications close on 15 December 2026 and decisions are made on 15 January 2027. The page does not describe selection criteria beyond the research topic and encouragement of interdisciplinary work. Expected deliverables are peer-reviewed publications, policy white papers or shareable research databases.",
    ],
    tips: [
      "Awards are up to $20,000, with larger amounts possible for exceptional projects.",
      "Living expenses, hardware, retroactive costs, conference travel without a presentation and institutional overhead are not covered.",
      "Interdisciplinary proposals are especially welcome; check the Funding FAQ if unsure about an expense.",
    ],
  },

  "wenner-gren-wadsworth-african-fellowship-2027": {
    aboutOrg: [
      "The Wenner-Gren Foundation, based in New York, funds anthropological research. Through the Wadsworth African Fellowship it supports African students pursuing a PhD or equivalent doctorate at South African universities in anthropology, including archaeology and biological anthropology.",
    ],
    process: [
      "The online portal opens on 1 November and the deadline is 15 December, for fellowships beginning the following academic year. Final decisions are made by 15 January. One fellowship is awarded each year, worth $20,000 a year, renewable for up to two more years, with a separate award available for dissertation write-up.",
    ],
    selection: ["Reviewers look for academic excellence, clear training and research goals, and a good fit between you, your host institution and your host sponsor. Sponsor letters should show you can finish within three years of funding. Proposals must align with the Foundation’s mission; applicants in policy, public health, conservation, heritage or endangered-language work must make a strong case for their anthropological relevance."],
    tips: [
      "Contact your host sponsor before applying; you need a host sponsor at the South African university and a home sponsor from your earlier institution.",
      "Sponsor letters go directly to the Foundation by the deadline; do not send other materials such as publications or recordings.",
      "Show that you have enough funding beyond this fellowship to complete your training.",
      "Read the Foundation’s Generative AI policy before applying.",
      "If your internet access is poor, contact the Foundation at least a week before the deadline (internationalprograms@wennergren.org).",
    ],
  },

  "icts-tifr-s-n-bhatt-memorial-excellence-fellowship-2027-summer-research-programme-bengaluru": {
    aboutOrg: [
      "ICTS-TIFR (International Centre for Theoretical Sciences of the Tata Institute of Fundamental Research) in Bengaluru runs the S. N. Bhatt Memorial Excellence Fellowship summer research programme for Indian and foreign students in science and engineering. Students work with faculty and postdocs in nine areas across the physical, natural and mathematical sciences.",
    ],
    process: [
      "Applications close on 15 December 2026 at 5:00 PM IST and referees must submit by 31 December 2026, 5:00 PM IST. Postal applications must reach the Academic Office by 21 December 2026. Applications are reviewed in January and results declared in February. The programme typically runs from mid-May to mid-July, and selected candidates receive a stipend and accommodation (the amount is not stated on the page).",
    ],
    tips: [
      "Online applications are preferred; if you apply online, do not send hard copies.",
      "Postal applicants must write the programme name on the envelope.",
      "Make sure both referees submit by 31 December 2026.",
      "Eligibility: finished third or fourth year of undergraduate study by May 2027, or an exceptional undergraduate who will finish the second year, or a master’s student not in the final year by May 2027.",
      "Questions go to summer.program@icts.res.in.",
    ],
  },

  "sichuan-university-chinese-government-scholarship-2027-type-b-round-1": {
    aboutOrg: [
      "Sichuan University’s Overseas Students Office runs this Chinese Government Scholarship Type B (Chinese University Program) call for distinguished young students whom the university selects and enrols directly. It is for master’s and doctoral students only.",
    ],
    process: [
      "Round 1 runs from 1 November to 15 December 2026. Round 2 is scheduled for 16 December 2026 to 28 February 2027 but will not open if all Round 1 seats are filled. You must apply on both the CSC portal (campuschina.org, agency code 10610) and the Sichuan University portal (global.scu.edu.cn/oso). The page does not describe the review process or result dates; attachment 1 explains the CSC information system and attachment 2 lists the application materials.",
    ],
    tips: [
      "Apply early: Round 1 seats may fill before the deadline, which closes Round 2.",
      "Use both portals: the CSC system (agency code 10610) and Sichuan University’s own.",
      "Read attachments 1 and 2 on the call page for the instructions and the required materials.",
      "The scholarship covers tuition, accommodation, a living allowance and comprehensive medical insurance.",
      "Questions go to the Overseas Students Office (nic8203@scu.edu.cn).",
    ],
  },

  "hku-society-of-fellows-in-the-humanities-fellowship-2027-28": {
    aboutOrg: [
      "The Society of Fellows in the Humanities at the University of Hong Kong (HKU) recruits early-career scholars as postdoctoral Fellows. Fellows hold a three-year, non-renewable, non-tenure-track post as Research Assistant Professor.",
    ],
    process: [
      "Applications close at 23:59 Hong Kong time on 15 December 2026 and go through HKU’s careers site as PDF attachments; there is no application fee. A host department is assigned according to your research area, so you do not need to contact potential supervisors. Successful applicants are told by email by the end of February 2027, and start dates fall between June and August 2027.",
    ],
    tips: [
      "Your PhD must be awarded between 1 January 2025 and 30 June 2027; HKU PhD holders and current tenure-track employees are not considered.",
      "Do not send transcripts of graduate courses or grades.",
      "Fellows teach two courses during the appointment and submit a brief annual activity summary.",
      "Submit PDFs only, through the HKU careers site (job 537376).",
    ],
  },

  "rsf-berlin-fellowship-2027-reporters-without-borders": {
    aboutOrg: [
      "Reporters Without Borders (RSF) runs the Berlin Fellowship for journalists at significant risk. A main goal of the programme is improving participants’ digital security; strong interest in the subject is expected, but a high level of existing proficiency is not required.",
    ],
    process: [
      "Applications close on Tuesday 15 December 2026 at 12:00 CET. The fellowship runs from May to October 2027, travel dates are coordinated with selected participants, and RSF helps with obtaining the visa.",
    ],
    tips: [
      "You need at least three years of professional journalism experience, as staff or freelancer in any medium, and must be at significant risk because of your work.",
      "Only independent media workers qualify; journalists in government or politically affiliated media will not be considered.",
      "You must show that you could return to your country of residence at the end of the fellowship, which the visa requires.",
      "Prepare an online form, a passport scan, a CV and contact details for two professional references.",
      "Older RSF pages list different dates for past years; use the 2027 call.",
    ],
  },

  "university-of-sydney-international-stipend-scholarship-2027-research-periods-3-4": {
    aboutOrg: [
      "The University of Sydney offers the University of Sydney International Stipend Scholarship (USYDIS) alongside the Research Training Program stipend for research students starting in 2027. The Tuition Fee Scholarship covers 100% of tuition for up to 14 research periods, and the 2027 stipend rate is $44,293 a year plus a relocation and thesis allowance.",
    ],
    process: [
      "For research periods 3 and 4 of 2027 the scholarship submission deadline is 18 December 2026. You must also apply for admission through Sydney Courses by the deadlines in the university’s timeline table, which differ for domestic and international students; the scholarship form is a separate submission. Outcomes are issued from 26 February 2027 and finalised by 18 May 2027 for offshore applicants or 30 June 2027 for onshore applicants.",
    ],
    tips: [
      "Submit both the admission application and the separate scholarship form: one does not replace the other.",
      "Check the university’s timeline table for your admission deadline, as it differs for domestic and international students.",
      "The USYDIS terms PDF cites an older stipend rate ($41,753 for 2025); use the current 2027 figure on the scholarship page.",
    ],
  },

  "sfu-undergraduate-scholars-entrance-scholarships-fall-2027": {
    about: [
      "Simon Fraser University’s Undergraduate Scholars Entrance Scholarships (USES) reward high school graduates with excellent academics and extracurricular involvement. International students compete for the International Undergraduate Scholars Entrance Scholarship, worth $140,000 over eight terms ($17,500 a term); in limited cases an additional $8,000 per term living allowance may be offered to exceptionally talented students with demonstrated financial need.",
      "You must apply to SFU for the Fall term, graduate from high school in the admission year (or the previous year without enrolling in postsecondary courses), and hold a minimum average of 90% or 31 IB points (excluding bonus points) in the courses required for your primary program. The application closes on 20 December 2026 (11:59 pm PCT, extended from the original date), and supporting documents are due on 31 January 2027.",
    ],
    howToApply: [
      "Apply to SFU first and get your SFU student number; the scholarship application opened on 1 October 2026.",
      "Complete the USES application by 20 December 2026, 11:59 pm PCT: up to five extracurricular activities and achievements, any awards, and a 500-word essay on how your personal experiences shaped your outlook and connect to your future at SFU.",
      "Name two referees: an academic reference (teacher, counsellor, principal or IB coordinator) and a community involvement reference (a supervisor who is not a peer or family member). Ask them for permission first.",
      "Make sure the two references and your SFU admission To-Do List are complete by 31 January 2027, 11:59 pm PCT.",
      "Optionally describe your financial circumstances in the optional section.",
      "Beedie applicants who meet the minimum requirements need no separate Supplemental Application; otherwise SFU contacts you in February.",
    ],
    aboutOrg: [
      "Simon Fraser University (SFU) in Canada runs the Undergraduate Scholars Entrance Scholarships through its financial aid office, looking for applicants who “demonstrate potential to enrich the university community”.",
    ],
    process: [
      "Applications are reviewed from February to March 2027 and winners are announced from mid-March to May 2027. Winners get priority for residence offers (if they applied to residence) and front-of-the-line course enrolment for the duration of the scholarship.",
    ],
    selection: ["Applicants must meet the minimum academic average and show excellence in both academic and extracurricular activities. The page gives no detailed scoring method."],
    tips: [
      "Read the full application before writing and draft your essay in a word processor.",
      "Ask potential referees for permission before listing them.",
      "Submit early to avoid last-minute problems.",
    ],
  },

  "emmir-erasmus-mundus-migration-and-intercultural-relations-2027-29-edition-14": {
    about: [
      "EMMIR is a two-year Erasmus Mundus master’s in Migration and Intercultural Relations run by a consortium of eight partner institutions in Europe, Africa and Asia. Edition 14 covers 2027–2029.",
      "Applications for scholarship and non-fee-paying places close on 20 December 2026. Fee-paying applications stay open until places are assigned, and no later than 15 July 2027. Applications are coordinated by the University of Oldenburg (UOL) and handled in the EMundus online application manager.",
    ],
    howToApply: [
      "Read the Entry Requirements page yourself: EMMIR does not offer preliminary eligibility checks.",
      "Apply through EMundus, the online application manager, following the Application Procedures page, before 20 December 2026 for a scholarship or non-fee-paying place.",
      "See the Cost and Funding page for scholarship details, which the application page does not give.",
      "Send questions by email in advance and allow up to two weeks for a reply in busy periods.",
    ],
    aboutOrg: [
      "EMMIR is run by a consortium of eight partner institutions in Europe, Africa and Asia, with applications coordinated by the University of Oldenburg. It has no official WhatsApp, Telegram or Facebook groups, so be cautious of unofficial ones.",
    ],
    process: [
      "After the 20 December 2026 deadline a Selection Board with members from all partner institutions makes the final admission decision once the complete application has been assessed. Fee-paying applications remain open until places are assigned, no later than 15 July 2027. The Next Steps page describes what follows.",
    ],
    tips: [
      "Review the programme, EMMIR Life and Migration 101 pages to prepare a competitive application.",
      "Do not wait for a preliminary eligibility check: there is none.",
      "Apply before 20 December 2026 if you want a scholarship or non-fee-paying place.",
    ],
  },

  "utrip-2027-university-of-tokyo-research-internship-program": {
    about: [
      "UTRIP is the University of Tokyo School of Science’s inbound research programme for students enrolled in natural science or related fields at universities outside Japan. Participants commit to six consecutive weeks of full-time research with a hosting lab. You need at least one full year of a bachelor’s programme completed, must return to your home university afterwards and must meet the English requirement (TOEFL, IELTS or equivalent) unless English is your first language or you have had eight years of English-medium education.",
      "Applications run from 12 November to 25 December 2026, until 17:00 JST, and the recommendation form has the same deadline. Selected students are notified by email in mid-to-late March and results are posted on the UTRIP website in early April 2027.",
    ],
    howToApply: [
      "Review the hosting labs and projects and choose up to two, in order of preference.",
      "Submit the online application before 17:00 JST on 25 December 2026: personal information, a current email address and a mailing address that can receive shipments from March to June 2027. The system has no save function, so have everything ready.",
      "Write a 700–1,000 word personal statement covering why you chose the project, your qualifications and whether you plan to apply to the Graduate School of Science later.",
      "Attach your CV, a scanned transcript, your GPA (or a self-calculated GPA explained in the Notes section) and English test scores if required.",
      "Ask a science professor to complete the online recommendation form by the same deadline, and check that the automated link did not land in their spam folder.",
      "If selected, confirm participation by the stated date and bring original official transcripts for enrolment.",
    ],
    aboutOrg: [
      "UTRIP is run by the School of Science of the University of Tokyo. Participants join a hosting lab, attend scheduled events, submit a final report within two weeks of finishing and give an oral presentation.",
    ],
    process: [
      "Decisions are based on all submitted documents. Selected students are notified by email in mid-to-late March, must confirm participation by a stated date, and results are posted on the UTRIP website in early April 2027. Funding and stipend details are on a separate Financial Support page, not on the application page.",
    ],
    tips: [
      "No late submissions of applications or recommendation letters are considered.",
      "Priority goes to students in the third year of a four-year degree or the second year of a three-year degree.",
      "Read the FAQ before emailing; queries about applications or recommendations are answered only if sent before noon JST on 23 December 2026 (utrip.s@gs.mail.u-tokyo.ac.jp).",
      "Check your spam folder for emails from the UTRIP office.",
      "Look at past UTRIP project reports for examples.",
    ],
  },

  "university-of-manchester-president-s-doctoral-scholarship-2027-all-faculties-all-nationalities": {
    aboutOrg: [
      "The President’s Doctoral Scholar Award is the University of Manchester’s flagship funding scheme, offering fully funded PhD studentships to outstanding candidates. The Faculty of Biology, Medicine and Health has five scholarships for 2027/28 entry under the theme “Sensing the World”.",
    ],
    process: [
      "Projects and applications opened on 12 November 2026 and close on Monday 18 December 2026. Shortlisted candidates are emailed and interviewed on Teams in the week of 8 March 2027 by a panel of up to three academics, after a presentation of up to 10 minutes on your chosen project. Awards are announced in the week of 15 March 2027 and studentships begin in October 2027. Four-year awards cover home or international tuition fees plus a tax-free stipend at the UKRI rate and a £1,000 stipend enhancement.",
    ],
    selection: ["Candidates are assessed on interview performance, CV, academic record and references. You need a first-class or upper second-class honours degree (or international equivalent), a track record of research engagement and interest in the programme’s exclusive events; a master’s at merit or distinction is ideal but not required."],
    tips: [
      "Contact your potential supervisor early and mention the President’s Doctoral Scholar Award.",
      "You can apply for up to two projects, each needing a separate application and tailored supporting statement.",
      "Choose “Uni of Manchester scheme” as the funding type in the online application (Postgraduate Research, 2027/28, September intake).",
      "Incomplete applications are not processed; if you are still on a master’s, include proof of enrolment such as an offer letter.",
      "The page labels its dates “2026 entry”, but they match the 2027/28 cycle.",
    ],
  },

  "waaw-foundation-need-based-scholarship-2026-2027-african-women-in-stem": {
    aboutOrg: [
      "The WAAW Foundation supports female undergraduate students in Africa studying STEM, who volunteer and run outreach through a WAAW STEM Outreach Chapter at their university.",
    ],
    process: [
      "Applications close on 18 December 2026. The steps are an eligibility check, the online application, shortlisting, reference letters, an individual interview and then the award; the page gives no timelines or result date, and unsuccessful applicants are told to reapply the following year. The award is a one-time $500, although the page also mentions a second payment, so confirm the schedule before applying.",
    ],
    tips: [
      "You must be a woman of African origin studying in Africa in a STEM bachelor’s, in your first or second year (or third of a five-year course), under 32; medical and nursing students are excluded but pharmacy students are eligible.",
      "Have two reference letters ready (a professor at your institution and an academic supervisor, advisor or mentor), a scanned school ID and, at the second stage, a signed and sealed transcript.",
      "Be honest in your personal statement: explain your passion for STEM, your leadership and community service, and challenges you have overcome.",
      "Scholars must join or start a WAAW STEM chapter, join at least three of six outreach programmes and three monthly Fellows Meet-Ups, and submit outreach reports.",
      "Send one set of questions to scholarship@waawfoundation.org rather than repeated messages.",
    ],
  },

  "commonwealth-blue-charter-incubator-round-ii": {
    about: [
      "The Commonwealth Blue Charter Incubator gives government-led grants of £20,000 to £50,000 to help Commonwealth countries test ocean solutions, build capacity and generate evidence for future investment. It was launched at CHOGM in June 2022 and Round I funded eight projects. Projects run for 6 to 18 months and must support the Apia Commonwealth Ocean Declaration, in areas such as reducing marine pollution, restoring marine ecosystems, a sustainable blue economy, sustainable fisheries and the ocean–climate nexus.",
      "All 56 Commonwealth member countries can apply, each with up to two applications, and the lead applicant must be a legally established national or sub-national government body such as a ministry, department or agency. Non-governmental partners are strongly encouraged. Applications close on Monday 21 December 2026 at 23:59 GMT (extended).",
    ],
    howToApply: [
      "Confirm that your lead applicant is a government body (ministry, department or agency); each country may submit up to two applications.",
      "Read the Application Guidelines, Assessment Criteria and FAQ on the Commonwealth page.",
      "Draft your answers in the downloadable Word form, then transfer them to the SurveyMonkey Grant Application Form; only applications submitted through that link are considered.",
      "Submit by 23:59 GMT on 21 December 2026.",
      "Send questions to the Secretariat with the subject line “Blue Charter Incubator – Application Query”, or join the weekly application clinics by signing up to the mailing list.",
    ],
    aboutOrg: [
      "The Commonwealth Secretariat runs the Blue Charter, the Commonwealth’s ocean action programme. The Incubator funds government-led pilots and encourages partnerships with NGOs, research institutions, community groups and the private sector.",
    ],
    process: [
      "Ten to fifteen projects will be selected by Q2 2027. The page does not describe the review in detail and refers to the Application Guidelines and Assessment Criteria PDF. Dedicated funding windows exist for South Asia, Pacific Small Island Developing States and the Caribbean, but applicants from other countries are also considered.",
    ],
    tips: [
      "Build partnerships with non-governmental organisations; they are strongly encouraged.",
      "Draft offline in the Word form before pasting into SurveyMonkey.",
      "Tie the project explicitly to the Apia Commonwealth Ocean Declaration and one of the listed focus areas.",
      "Use the weekly application clinics for feedback before submitting.",
    ],
  },

  "aries-nerc-phd-studentships-environmental-science-for-october-2027-entry": {
    aboutOrg: [
      "The University of Plymouth is a partner in the ARIES Doctoral Training Partnership, funded by the Natural Environment Research Council (NERC), which enrolled its first cohort in October 2019. Plymouth lists 11 PhD projects: seven in the School of Biological and Marine Sciences and four in the School of Geography, Earth and Environmental Sciences.",
    ],
    process: [
      "The closing date is 16 December 2026 at 23:59 GMT. You apply through the online link in each project advert; you can apply for up to three projects, with a separate application for each. A limited number of studentships are open to international applicants, and the registering university waives the difference between home and international fees. The page does not describe the interview or result stages.",
      "Funding covers fees, a maintenance stipend (£21,805 a year at the 2026/27 rate), a research training and support grant and an extra £2,500 for external training, travel and conferences. ARIES does not cover relocation or living costs such as visa fees or the health surcharge.",
    ],
    tips: [
      "Check whether your visa conditions restrict part-time study if you are an international applicant.",
      "Academic qualifications are weighed alongside significant relevant non-academic experience.",
      "Applicants from quantitative disciplines with limited environmental science experience may receive an extra three-month stipend for advanced courses.",
      "Contact the project’s primary supervisor with project questions, and ARIES contacts (aries.dtp@uea.ac.uk) with questions about selection.",
    ],
  },

  "eth-zurich-computer-science-student-summer-research-fellowship-2027": {
    about: [
      "The ETH Zurich Department of Computer Science runs a two-month Student Summer Research Fellowship, 2 July to 27 August 2027, conducted entirely in English, where fellows work in participating hosting labs. You must be enrolled in a bachelor’s or master’s programme in computer science or a closely related field, have two years of study completed by the start date and expect to graduate in the year after the fellowship or later.",
      "Fellows receive CHF 4,000 for housing and living expenses, plus travel and visa costs (travel is claimed against receipts at the start). Applications run from 1 November to 16 December 2026, 13:00 CET, and applicants are notified by email by the end of February 2027.",
    ],
    howToApply: [
      "Register on SiROP (sirop.org), open the programme’s SiROP opportunity link and click “Apply now”; affiliating with your home institution in SiROP is optional.",
      "Prepare PDFs that are not password-protected: an English CV in Europass format, an official transcript in English, German, French or Italian (self-made transcripts and screenshots are not accepted), and a one-page English motivation letter on your research interest and goals.",
      "If your first master’s semester GPA is unavailable, add your final bachelor’s GPA.",
      "Choose one or two research areas where you already have coursework or project background; do not contact faculty directly.",
      "Submit before 13:00 CET on 16 December 2026 and wait for the result by the end of February 2027; shortlisted candidates may be interviewed.",
    ],
    aboutOrg: [
      "The Department of Computer Science at ETH Zurich hosts the fellowship in its participating labs. Applications are handled through SiROP, the research opportunities platform.",
    ],
    process: [
      "Selection is based on the submitted documents and shortlisted candidates may be interviewed, where your English may be assessed (formal proof is not needed). Applicants are notified by email by the end of February 2027, and fellows must be present for the full period, 2 July to 27 August 2027.",
    ],
    tips: [
      "Check that your university name appears in the dropdown menu in SiROP.",
      "Do not write your name in all caps or add extra text in the name field.",
      "Submit early and complete: the page advises against applying in the last minutes.",
    ],
  },

  "chinese-government-scholarship-high-level-postgraduate-program-csc-type-b-at-tongji-university-2027": {
    about: [
      "Tongji University’s Chinese Government Scholarship High-level Postgraduate Program (CSC Type B) is for non-Chinese citizens in good health: master’s applicants must be 35 or younger and doctoral applicants 40 or younger. It covers full tuition, free comprehensive medical insurance, a living allowance of RMB 3,000 a month for master’s and RMB 3,500 for doctoral students, and free on-campus housing (or an off-campus subsidy of RMB 700 or 1,000 a month if housing is full).",
      "Applications open on 25 October 2026 and close on 20 December 2026 at 23:59 Beijing time. The page found for this call is labelled for the Fall 2026 intake, so check Tongji’s International Student Office site for any 2027 update.",
    ],
    howToApply: [
      "Submit your application on Tongji’s online system and pay the non-refundable RMB 600 fee (online or by bank transfer, uploading the receipt).",
      "Complete the parallel application on the CSC system (programme type B, Tongji code 10247) and download its Application Form for the Chinese Government Scholarship.",
      "Upload electronic copies of the documents on the material checklist before 23:59 Beijing time on 20 December 2026; the system accepts no changes or supplements afterwards.",
      "Do not apply to Tongji if you have applied to another university through the CSC management system, and do not hold another Chinese government scholarship.",
      "After admission, upload the pre-admission notice in the CSC system within the stated window, get a JW202 form and apply for a study visa.",
    ],
    aboutOrg: [
      "Tongji University’s International Student Office handles applications for the Chinese Government Scholarship, which the China Scholarship Council (CSC) administers.",
    ],
    process: [
      "Tongji reviews the materials, then holds written exams or interviews organised by each college. After Tongji submits its recommended list, CSC experts review academic performance, overall ability and development potential. Your status changes to “Waiting for Admission”, then you receive an electronic admission notice. Applicants not selected may move to other scholarship or self-funded programmes at Tongji if they indicated interest. Tongji does not explain rejected applications.",
    ],
    tips: [
      "Check your application status regularly: delays caused by missed notices are your responsibility.",
      "Report to Tongji by the deadline in your admission notice or you lose your place and scholarship.",
      "Renewal depends on an annual review, and your major and study period generally cannot be changed.",
      "Program-specific requirements are in each programme’s enrolment brochure.",
    ],
  },

  "european-youth-assembly-2027-funded-seats-amsterdam": {
    about: [
      "The European Youth Assembly 2027 runs on 17–20 March 2027 in Amsterdam, organised by the Center for International Policy and Sustainability (CIPS), a Canada-based civil society organisation with no affiliation to the European Union or its institutions. It is open to applicants from all countries and backgrounds, generally aged 17–47, interested in leadership, policy, sustainability, innovation, human rights or education.",
      "There are 100 funded seats: 30 fully funded (international round-trip airfare, Amsterdam hotel, breakfast, visa invitation and support, meals and coffee breaks, certificate and speaking opportunities), 20 partially funded and 50 free Assembly passes. The page is inconsistent about what the partially funded and free-pass seats include, so check it before applying. Applications for funded seats close on 20 December 2026, and a USD 17.99 application fee applies.",
    ],
    howToApply: [
      "Fill in the single application form on the funded application page of thecips.org; the same form covers all three funded categories.",
      "Pay the USD 17.99 fee if you want to be considered for competitive funded seats; paying does not guarantee selection.",
      "Write substantive answers on your motivation, leadership and how you would contribute.",
      "Submit before 20 December 2026; the page gives no extension.",
      "If you need Schengen visa documents early, consider the Visa Invitation Letter option.",
    ],
    aboutOrg: [
      "The Center for International Policy and Sustainability (CIPS) is a Canada-based civil society organisation that organises the Assembly. The page states the programme has no affiliation with the European Union or its institutions.",
    ],
    process: [
      "Seats are awarded through a rubric-based review. The page does not say when or how selected applicants are notified. Applicants who prefer not to compete for a funded seat can take one of 150 Direct Access seats, offered first-come, first-served.",
    ],
    selection: ["The rubric covers application quality, motivation and potential, leadership and impact, relevance and contribution, diversity and representation, and overall profile."],
    tips: [
      "The USD 17.99 fee is for competitive funded-seat consideration only.",
      "Apply before 20 December 2026: no extension is stated.",
      "Show clear, specific examples of leadership and impact rather than general interest.",
    ],
  },

  "lumiere-scholars-essay-award-fall-2026-high-school": {
    about: [
      "The Lumiere Scholars Essay Award is a free, worldwide competition for high school students, who write one argumentative essay of up to 2,000 words on one of five prompts. Essays are reviewed double-blind by an Academic Advisory Committee of professors from Oxford, Cambridge, Brown, Dartmouth and Cornell. Anyone from any country enrolled in high school as of 31 December 2026 can enter.",
      "The submission deadline is 20 December 2026 at 11:59 PM EST, with a shortlist on 4 January 2027 and a virtual award ceremony on 10 January 2027. Gold wins $1,000 cash plus a $3,390 scholarship, Silver $500 plus $2,500 and Bronze $300 plus $2,000; scholarships are tuition reductions for a Lumiere programme and do not guarantee admission.",
    ],
    howToApply: [
      "Register through the official registration link and choose one of the five prompts.",
      "Write one essay in English, academic in tone, of no more than 2,000 words excluding footnotes and bibliography, using MLA 8th edition citations.",
      "Provide the email of an academic referee, such as a teacher or counsellor, who may be contacted to verify the essay.",
      "Submit by 11:59 PM EST on 20 December 2026; only one submission per participant is allowed.",
    ],
    aboutOrg: [
      "Lumiere Education runs the Lumiere Research Scholars programmes and this essay award. Entry is free, and the best essays are published on the official past winners page.",
    ],
    process: [
      "The Fall 2026 cycle opened on 14 September 2026, with an early-bird deadline of 25 October (an extra $100 on the final scholarship amount) and a free registration deadline of 30 November. After the 20 December submission deadline, the shortlist is announced on 4 January 2027, the virtual ceremony is on 10 January 2027 and a gala and symposium is at Oxford University on 9 July 2027.",
    ],
    selection: ["Judges score originality (a distinct viewpoint), analysis (thorough understanding with strong arguments), evidence (credible, integrated sources), structure (logical organisation) and presentation (polished, formal, grammatically correct writing)."],
    tips: [
      "Engage seriously with opposing arguments: essays that ignore major counterarguments are unlikely to succeed.",
      "Do not use personal anecdotes as evidence.",
      "Work must be entirely your own; collaboration and writing services are prohibited and plagiarism leads to disqualification.",
      "Current scholars and alumni of Lumiere programmes may enter but may not submit their final Lumiere paper.",
    ],
  },

  "global-citizen-prize-cisco-youth-leadership-award-2027": {
    about: [
      "Cisco and Global Citizen honour three people aged 18–35 who have contributed to ending extreme poverty through technology. Each winner receives $250,000: $225,000 in unrestricted funding and $25,000 in Cisco technology products, paid to the winner’s organisation, with quarterly written updates for three years.",
      "You must be 18–35 by 31 December 2026, apply yourself (no nominations), have a registered legal entity such as a nonprofit, for-profit, B-corp or social enterprise, and a demonstrated impact record over the last three to five years. Applications are accepted from most countries, excluding those under U.S. OFAC sanctions, and must be in English. They close on 18 December at 5 PM ET.",
    ],
    howToApply: [
      "Create a new account on the Optible AI platform, even if you applied in previous years.",
      "Part 1: personal and organisation information, including a passport scan.",
      "Part 2: a 1–2 minute pitch video, linked from an unrestricted YouTube link.",
      "Part 3: five short answers of up to 250 words each, covering the judging criteria.",
      "Part 4: proof of your organisation’s registration and supplemental details. Submit before 5 PM ET on 18 December; the draft saves automatically but submissions are final.",
    ],
    aboutOrg: [
      "Global Citizen is an advocacy organisation working to end extreme poverty, and Cisco is the technology company that co-presents the Youth Leadership Award with it. Judges include Global Citizen, Cisco and independent experts.",
    ],
    process: [
      "Up to 10 finalists are chosen and three winners are selected from them. Finalists are notified on or around 8 February 2027; the page gives no date for the winner announcement. Finalists are asked to submit three letters of recommendation.",
    ],
    selection: ["Judging criteria are Impact, Vision, Catalyst, Global Citizenship and Technology Innovation."],
    tips: [
      "Prepare three recommendation letters early (a colleague, a funder or operational partner and someone you have impacted), signed, on letterhead and less than six months old.",
      "Make sure your video link is unrestricted so judges can view it.",
      "Early-stage ideas may not qualify: show impact from the last three to five years.",
      "You may draft in another language and translate your answers for submission.",
      "Technical problems: support@optible.ai; application questions: awards@globalcitizen.org.",
    ],
  },

  "allianz-x-social-shifters-movenow-social-innovation-challenge-2026-us-90-000": {
    about: [
      "The Allianz MoveNow Social Innovation Challenge is a global grant competition run by Social Shifters with Allianz for youth-led social startups. Entries fall into three categories: Financial Confidence in the Digital Economy, Closing the Health Gap and Community-Led Climate Resilience. The total prize is $90,000, with $30,000 per category in awards of $5,000 and $10,000, and finalists also get founder support, learning materials and an Allianz business mentor.",
      "The lead founder must be 18 to 30 years old with clear decision-making authority, and the project must address a clearly defined social or environmental issue with measurable outputs. Submissions open on 7 October 2026 and close on 18 December at 5 pm UTC.",
    ],
    howToApply: [
      "Read the Competition Guidelines and FAQs on the Social Shifters page.",
      "Register through the awards platform linked on the page and choose one of the three categories.",
      "Submit before 5 pm UTC on 18 December 2026.",
      "Send questions to hello@socialshifters.co.",
    ],
    aboutOrg: [
      "Social Shifters runs the challenge with Allianz and gives eligible applicants access to year-round opportunities, including grants, paid work and training. Allianz provides finalists with a business mentor.",
    ],
    process: [
      "A first scoring round runs from 25 January to 26 February 2027. Finalists are shortlisted and announced in March, mentoring starts on 15 March, and the finals with live pitching are in May. Winning founders are announced in May and grants are allocated in June.",
    ],
    tips: [
      "Solutions for and from underserved communities are prioritised.",
      "Use AI and emerging technologies where relevant, but show responsible and ethical use of technology and personal data.",
      "Apply inclusive design and digital accessibility principles.",
    ],
  },

  "sushi-tech-challenge-2027-startup-pitch-contest-tokyo": {
    about: [
      "The SusHi Tech Challenge 2027 is a startup pitch contest run by the SusHi Tech Tokyo 2027 operations secretariat as part of SusHi Tech Tokyo. It is for startups working on sustainable cities through high technology, and the 2027 “Focus on” question is how humans should work, live and find meaning in the AX era. The grand prize winner receives ¥10 million, and 20 semifinalists can pitch to participating VCs and large companies.",
      "Your startup needs new technology or a business model with strong growth potential and an existing product or service, and you must be able to pitch at the venue on both event days (20 and 21 May 2027) and exhibit at a booth for all three days. Materials, pitch and communication are expected in English. Applications close on 18 December 2026 at 17:00 JST.",
    ],
    howToApply: [
      "Download the application guidelines PDF from the SusHi Tech Challenge page and check the eligibility rules.",
      "Prepare your entry information, pitch materials and video in English.",
      "Submit the online application form linked from the page before 17:00 JST on 18 December 2026.",
      "Keep 20–21 May 2027 free for the semifinal and final at the venue, plus the booth for all three event days.",
    ],
    aboutOrg: [
      "SusHi Tech Tokyo is an annual event run by the Tokyo metropolitan government’s SusHi Tech Tokyo Executive Committee; its operations secretariat runs the pitch contest. The previous year’s contest drew over 800 applications from around the world.",
    ],
    process: [
      "First screening (January–February 2027) reviews your entry information and pitch materials. A second screening, planned for March 2027, reviews pitch videos to pick 20 semifinalists. The semifinal is on 20 May 2027 (event day 1) and the final on 21 May 2027 (event day 2). Semifinalists get a waived ¥300,000 booth fee, and corporate partners may give special awards.",
    ],
    selection: ["Judging criteria are social impact, economic impact, global expansion potential and presentation skills."],
    tips: [
      "Show a clear social impact and a path to global expansion: these are core criteria.",
      "Prepare the materials, pitch and video entirely in English.",
      "Check the application guidelines PDF for full details before applying.",
    ],
  },

  "tor-community-fellowship-2027-paid-remote-for-digital-rights-defenders": {
    about: [
      "The Tor Community Fellowship is a six-month, part-time programme, February to July 2027, for four human rights defenders, journalists, technologists and researchers. Fellows learn about internet censorship and how Tor supports circumvention, then complete a small project on a related topic of their choice. It takes about 10 to 12 hours a month of remote training and independent work, and pays $500 a month.",
      "Eligibility is by nationality, not current residence, and is strict: the first round is open to nationals of the Democratic Republic of the Congo, Ethiopia, Kenya, Liberia, Mozambique, Rwanda, Somalia, Sudan, Tanzania, Uganda, Zambia, Zimbabwe, Bangladesh, Russia, Ukraine, Bolivia, Colombia, Cuba, Guatemala, Palestine and Syria. The call is planned to close on 17 December 2026.",
    ],
    howToApply: [
      "Check that your nationality is on the eligible list and that you have past digital rights or security engagement, such as advocacy, investigations or training.",
      "Fill in the Nextcloud application form linked in the Tor Project forum announcement before 17 December 2026.",
      "Give two professional references, which are mandatory; they can come from volunteering, community work or university professors.",
      "Expect initial responses in the second half of December 2026; questions go to zaatar@torproject.org.",
    ],
    aboutOrg: [
      "The Tor Project builds the Tor network and tools such as Tor Browser used to resist censorship and surveillance. The fellowship trains community members in internet censorship and how Tor supports circumvention.",
    ],
    process: [
      "The announcement does not describe a detailed selection process or scoring criteria. Initial responses are expected in the second half of December 2026 and the fellowship runs from February to July 2027. The Tor Project, Inc. cannot transfer funds directly to individuals in Cuba or Russia because of U.S. sanctions.",
    ],
    tips: [
      "Students without professional references can still apply, but two references are required.",
      "Without digital rights or open source experience, apply only if you can show genuine interest, for example through volunteering.",
      "You need to use English as your primary language, a computer and reliable internet for videoconferencing, and familiarity with Tor Browser, Tails and Orbot.",
      "Ineligible applicants can still learn through Tor’s Matrix channels, forum and support portal; future rounds are intended to open to more countries.",
    ],
  },
}

for (const [slug, extra] of Object.entries(backfill2026Dec08)) {
  autoRequirements[slug] = { ...autoRequirements[slug], ...extra }
}

// Backfill 2026-12-09: details written from each listing's official page.
const backfill2026Dec09 = {
"chinese-government-scholarship-university-program-csc-type-b-at-fudan-university-2027": {
  aboutOrg: [
    "Fudan University is a public university in Shanghai, founded in 1905. Its International Students Office, at 220 Handan Road, Yangpu District, handles admissions and scholarships for international students, and lists the Chinese Government Scholarship, the Shanghai Government Scholarship and the Confucius Institute Scholarship as the awards open to them.",
  ],
  process: [
    "You make two applications: the CSC form at campuschina.org (Type B, agency number 10246) and the programme application at istudent.fudan.edu.cn/apply, where you upload the signed CSC form. The first-round window runs from 5 November to 10 December 2026, Beijing time, and a RMB 800 application fee is paid online.",
    "Your programme department may invite you to an assessment. Admission results appear in the system from early March 2027 and scholarship results are emailed to admitted students. Registration is in late August or early September 2027.",
  ],
},
"shanghai-government-scholarship-at-fudan-university-2027": {
  aboutOrg: [
    "Fudan University is a public university in Shanghai, founded in 1905. Its International Students Office, at 220 Handan Road, Yangpu District, handles admissions and scholarships for international students, and lists the Chinese Government Scholarship, the Shanghai Government Scholarship and the Confucius Institute Scholarship as the awards open to them.",
  ],
  process: [
    "You apply once, through Fudan’s postgraduate application system at istudent.fudan.edu.cn/apply: choose “Self-support” as the fund source, select “Shanghai Government Scholarship” in the Scholarship section and upload the signed scholarship form. The first-round window runs from 5 November to 10 December 2026, Beijing time, and a RMB 800 application fee is paid online.",
    "Your programme department may invite you to an assessment. Admission results appear in the system from early March 2027 and Fudan emails scholarship results to admitted students.",
  ],
},
"iter-organization-internships-2027-first-batch": {
  aboutOrg: [
    "The ITER Organization is an intergovernmental organization created by a 2006 international agreement and formally established in 2007. It promotes cooperation among its members (China, Euratom, India, Japan, South Korea, Russia and the United States) on the ITER Project, which aims to show that fusion energy is scientifically and technologically feasible for peaceful use. It is the project’s overall integrator and nuclear operator, based in Saint Paul-lez-Durance, France.",
  ],
  process: [
    "Choose up to five internship topics, create a profile and complete the questionnaire in the ITER SuccessFactors portal, which logs you out after 40 minutes, so save often. Upload a CV, a cover letter stating your preferred dates and proof of nationality (a passport or national ID card; driving licences, university cards and Aadhaar cards are rejected). Only applications submitted through the website are considered, and you can track yours under “Job Management”.",
    "Start dates and length are usually agreed during interviews. Internships last up to six months, extendable to one year depending on category. ITER prepares the internship agreement, which the intern, the head of ITER Human Resources and the university representative sign before the start date. Candidates who are not selected receive a consolation letter.",
  ],
  selection: ["ITER says it looks for strong academic performance, fluent English and the ability to work in an international team. Competition is intense and only a limited number of applicants are selected."],
  tips: [
    "You must hold a passport from an ITER member (China, EU, India, Japan, Korea, Russia or the US) and be enrolled at an accredited institution there; recent graduates and UK applicants are not currently accepted.",
    "Pick the category that matches your level: A for Master’s or final two engineering years, B for Bachelor’s or two-year post-secondary, S for PhD or agreement-based programmes.",
    "Upload a passport or national ID as proof of nationality; other documents are rejected.",
    "State your preferred dates in the cover letter, as start dates and length are agreed at interview.",
    "Interns are not ITER staff, and an internship does not guarantee a staff job.",
  ],
},
"edinburgh-cdt-in-machine-learning-systems-phd-studentships-2027-entry": {
  aboutOrg: [
    "The EPSRC Centre for Doctoral Training in Machine Learning Systems is based at the University of Edinburgh’s School of Informatics, with supervisors from other schools including Engineering and Mathematics. It focuses on machine learning methods and the systems that enable them. The EPSRC is funding five intakes of about 12 PhD students each, from 2024 to 2028, and the centre works with a range of industry partners.",
  ],
  process: [
    "Applications move through four stages: application, screening, supervisor selection and offer. You first submit the online first-stage form (Round 1 is open to all applicants, with the form due on 14 December 2026), then the full EUCLID application, due in the third week of January. Shortlisting and interviews run from late January to late February, first offers go out in early March, and acceptance and post-offer visits fall in mid to late March; reserve-list offers continue to the end of May.",
    "Interviews last about an hour, in person or online, led by your prospective supervisor with an independent CDT interviewer. In-person attendees can claim up to £150 in expenses. You can accept firmly, which triggers the formal EUCLID offer, or provisionally if you are waiting on other outcomes. Round 2 is for Home applicants only and depends on studentship availability.",
  ],
  selection: ["Assessment is evidence-based and covers ten competencies, including research experience, mathematical and computational ability, scientific writing and collegiality."],
  tips: [
    "Contact suitable supervisors before applying and confirm they are interested in supporting your application; the apply page lists this as a step.",
    "Check whether any company-linked studentships suit you before you apply.",
    "Use the downloadable first-stage form template to prepare your answers, then submit the online form.",
    "Competition is strong: 385 people applied for 2026 entry, 74 were interviewed and 15 were appointed.",
  ],
},
"eea-civil-society-fund-greece-organisational-grants-call-3": {
  aboutOrg: [
    "The EEA Civil Society Fund Greece is funded by Iceland, Liechtenstein and Norway through the EEA Grants and supports civil society organisations in Greece, with €14.3 million in total. SolidarityNow is the fund operator, with the Bodossaki Foundation involved as a partner. It backs three areas: human rights, democratic values and the rule of law, and civil society resilience.",
  ],
  process: [
    "The call was published on 16 September 2026. Questions were due by 1 December 2026 and applications close on 15 December 2026, submitted through the application portal linked from the call page. The full Open Call text (English and Greek PDFs) and the FAQs page set out the stages and assessment rules.",
  ],
  tips: [
    "Check the turnover rule first: you need an average annual turnover of at least €200,000 over 2024 and 2025, and financial data for both years.",
    "Your organisation must have been legally established in Greece by 15 December 2023.",
    "Only a single project promoter may implement each grant; partnerships do not apply to this call.",
    "Capacity building is a required objective of every project, and grants fund core actions and strategic organisational development based on multiannual plans.",
  ],
},
"eea-civil-society-fund-greece-advancing-human-rights-social-justice-and-anti-discrimination-call-2": {
  aboutOrg: [
    "The EEA Civil Society Fund Greece is funded by Iceland, Liechtenstein and Norway through the EEA Grants and supports civil society organisations in Greece, with €14.3 million in total. SolidarityNow is the fund operator, with the Bodossaki Foundation involved as a partner. It backs three areas: human rights, democratic values and the rule of law, and civil society resilience.",
  ],
  process: [
    "The call was published on 16 September 2026. Questions were due by 1 December 2026 and applications close on 15 December 2026, through the application portal linked from the call page. Rapid Response grants are not part of this round: they are invited through a separate announcement later. The full Open Call text (PDF) sets out the stages and assessment rules.",
  ],
  tips: [
    "Choose the right project size: Large 24–36 months, Medium 12–24 months, Small 6–12 months; grants range from €10,000 to €200,000.",
    "Small projects are only for CSOs established by 31 December 2024 with 2025 annual revenue under €80,000, with a single promoter and no partners.",
    "Large and Medium projects need a Greek CSO established by 31 December 2023 with 2024 and 2025 financial data, and allow up to two eligible partners.",
    "Partnerships with entities from Iceland, Liechtenstein or Norway are encouraged, and up to 15% can go to capacity building.",
  ],
},

"mopga-visiting-fellowship-program": {
  aboutOrg: [
    "MOPGA (Make Our Planet Great Again) is funded by the French Ministry for Europe and Foreign Affairs in partnership with the Ministry of Higher Education, Research and Space, and implemented by Campus France. The 2027 edition is the tenth call.",
  ],
  process: [
    "Applications are submitted online through the Campus France SMApply portal between 15 September and 15 December 2026; email applications are not accepted. Selection has two stages: scientific experts appointed by the Ministry of Higher Education, Research and Space assess applications, then a scientific committee makes the final selection. Results are notified in May to June 2027 and fellows start between September and December 2027.",
  ],
  selection: ["The call aims to strengthen scientific contributions to the issues addressed at the Conferences of the Parties (COPs). Eligible areas are Earth system sciences, climate change and sustainability, energy transition, societal challenges related to environmental issues, and One Health projects with an integrated environmental or animal health dimension. Innovative approaches using advanced technologies receive particular consideration."],
  tips: [
    "Write the project description in English or French within each section’s limit.",
    "A One Health project needs a real environmental or animal health dimension to be considered.",
    "International travel is not covered and host labs receive no programme funding, so confirm your host’s support before applying.",
    "Questions go to mopga@campusfrance.org.",
  ],
},
"fine-arts-work-center-writing-fellowship-2027-28": {
  about: [
    "The Fine Arts Work Center in Provincetown runs a residential fellowship for emerging writers and visual artists. Writers apply in poetry or fiction, and the fellowship runs from 1 October to 30 April.",
    "Fellows receive an apartment and a monthly stipend of $1,300 plus a $1,000 exit stipend, according to the 2027–2028 fellowship FAQ. Each year 20 fellows are chosen, 10 writers and 10 visual artists. Writing applications close on 15 December 2026 and are submitted through SlideRoom.",
  ],
  aboutOrg: [
    "The Fine Arts Work Center in Provincetown, Massachusetts, supports emerging artists and writers through its seven-month fellowship and related awards, including the Rona Jaffe Foundation Fellowship for an emerging woman writer and a Fellowship Access Fund of $500 to $2,500 for extraordinary expenses.",
  ],
  process: [
    "Applications go through SlideRoom and are read by a jury for each genre. The 2026–2027 cohort was chosen from more than 1,300 applicants. The application fee is tiered by date, and a limited number of fee waivers are offered, generally for international applicants outside North America and Western Europe and for people supporting dependents.",
  ],
  tips: [
    "Send your writing sample with no name, publications or awards on it, as the call requires.",
    "If you write in both poetry and fiction, you need two applications, each with its own fee.",
    "Ask about a fee waiver if the fee is a barrier, especially if you are an international applicant.",
    "Selected fellows who face extraordinary expenses can request a Fellowship Access Fund award of $500 to $2,500.",
  ],
},
"harvard-program-on-u-s-japan-relations-postdoctoral-fellowship-2027-28": {
  about: [
    "The Program on U.S.-Japan Relations at Harvard’s Weatherhead Center for International Affairs offers a postdoctoral fellowship for 2027–28 to recent PhDs whose research focuses on Japan or Japan’s international role. Fellows work full-time on one major research project at Harvard.",
    "Applicants need a PhD received in 2022 or later, in a related field such as economics, history, political science or sociology; Japanese language is not required. The program’s application page lists a closing time of 5:00pm EST on 18 December 2026, with recommender letters due 8 January 2027. A funding page elsewhere on the Harvard site gives 15 December, so confirm the date before applying.",
  ],
  aboutOrg: [
    "The Program on U.S.-Japan Relations is part of the Weatherhead Center for International Affairs at Harvard University. It supports research on Japan and U.S.-Japan relations and hosts postdoctoral fellows. Questions go to rijspostdoc@fas.harvard.edu.",
  ],
  process: [
    "Submit the online application with your supplemental answers; your three recommenders send letters by 8 January 2027. If your PhD is not finished at application time, your advisers must send a formal letter by 1 August confirming completion. The funding page lists a $70,000 stipend plus shared office space and access to Harvard facilities; an older page cites $60,000 over 10 months, so confirm the current amount.",
  ],
  tips: [
    "Do not confuse this with the Weatherhead Scholars Program, which has a separate postdoctoral track and a different deadline.",
    "Your PhD must be dated 2022 or later; if still in progress, line up the adviser completion letter due by 1 August.",
    "Remind your three recommenders that their letters are due 8 January 2027.",
    "Plan to work full-time on one project at Harvard; fellows cannot work elsewhere during the fellowship.",
  ],
},
"wwf-russell-e-train-fellowship-2027-uganda-master-s-fellowship-on-human-elephant-conflict-murchison-falls": {
  about: [
    "This WWF fellowship supports a Ugandan master’s student researching human–elephant conflict along the northern edge of Murchison Falls National Park, with up to US$15,000 a year for up to two years. It aims to strengthen in-country capacity for conservation leaders and scientists.",
    "Eligibility covers Ugandan nationals with a relevant bachelor’s degree who are enrolled in, admitted to, or applying to a master’s programme at an accredited Ugandan institution. A previous Uganda call was supported by the Gerald A. and Karen A. Kolschowsky Foundation. Applications close on 15 December 2026.",
  ],
  aboutOrg: [
    "The Russell E. Train Education for Nature Program at World Wildlife Fund has given financial support to conservation leaders in Africa, Asia and Latin America for 30 years, through fellowships and alumni grants.",
  ],
  process: [
    "Apply online through the WWF Russell E. Train Fellowships page by 11:59 PM US Eastern Time on 15 December 2026. The listing notes decisions are communicated in February 2027. Final award amounts depend on the scope and needs of each proposal.",
  ],
  tips: [
    "Budget the proposal against the cap of US$15,000 a year; final amounts are set by the scope and needs of each proposal.",
    "Keep the research focused on elephant crop-raiding and human–elephant conflict at the northern border of Murchison Falls National Park.",
    "Other Russell E. Train fellowships on the same page are for other countries; only the Uganda call fits this listing.",
  ],
},
"qnx-global-hackathon-2026": {
  aboutOrg: [
    "The hackathon is sponsored by QNX and administered on Devpost. QNX makes the QNX 8.0 real-time operating system the projects must target.",
  ],
  process: [
    "Projects must be newly created between 2 November and 15 December 2026, or significantly updated in that period if they already existed. Judging has two stages: Stage One is a pass/fail check that the project fits the theme and uses the required APIs or SDKs; Stage Two scores passing entries. The rules reserve the sponsor’s and administrator’s sole right to set judging methods, which may include automated AI-driven analysis.",
  ],
  selection: ["Stage Two scores entries on four equally weighted criteria: Technological Implementation, Design, Potential Impact, and Innovation and AI Creativity."],
  tips: [
    "Show that the project really builds for or runs on QNX 8.0; naming it in the README is not enough.",
    "Judges are not required to watch beyond three minutes of the demo video, so put the key proof first.",
    "Pick one of the five categories: Robotics and Medical, Automotive and Mobility, Low-level Software, Developer Tooling and Host Tools, or Open-Source Contribution and Ports.",
    "Include an open-source license in a public repository.",
  ],
},
"global-schools-prize-2027": {
  aboutOrg: [
    "The Varkey Foundation is a London-based registered charity (No. 1145119). It also runs the Global Teacher Prize and the Global Student Prize; the Global Schools Prize was founded in 2025 by Sunny Varkey.",
  ],
  process: [
    "Online judges score and read applications to pick a longlist. After online interviews and possible school visits, a Prize Council meets in 2027 to select ten finalist schools, one per category. The Global Schools Prize Academy then chooses the overall winner through a secure online vote, subject to screening and reference checks. Schools can apply directly or be nominated, but a nominated school must still complete an application. The Top 50 finalists are announced in March 2027 (the prize page says April) and the winner in May 2027.",
  ],
  selection: ["Entrants are judged against category-specific criteria and can apply to more than one category. One example category is AI Transformation, which recognises schools that integrate AI effectively, inclusively and responsibly. See the Eligibility and Categories page for the rubric."],
  tips: [
    "Schools can enter several categories; read each category’s criteria on the Eligibility and Categories page.",
    "A nominated school must still complete its own application.",
    "Preschools, nurseries and higher education institutions are not eligible.",
  ],
},
"full-international-master-on-wine-tourism-innovation": {
  about: [
    "The International Master on Wine Tourism Transitions and Innovations (WINTOUR) is an Erasmus Mundus Joint Master coordinated by Rovira i Virgili University (URV) and funded by the Erasmus+ programme of the European Union. Up to 26 students are admitted per edition.",
    "Scholarship holders receive a full waiver of participation fees and a non-taxable monthly stipend of €1,400 for up to 24 months. The 2027–2029 cohort is the last intake with Erasmus Mundus scholarships under the 2023–2029 funding period. Four scholarships are reserved for candidates from the Western Balkans (Albania, Bosnia and Herzegovina, Kosovo, Montenegro).",
    "The first call, for scholarship applicants, runs from 10 November to 17 December 2026 at 23:59 CET, with results by the end of April 2027. A second call for self-funded students has dates still to be confirmed.",
  ],
  howToApply: [
    "Read the Application step by step section on the WINTOUR site, then use the “APPLY HERE” form during the first call (10 November to 17 December 2026, 23:59 CET).",
    "Submit the required documents showing a bachelor’s degree of at least three years and 180 ECTS, and English at CEFR B2 or above.",
    "If shortlisted, submit a two-minute video introducing yourself and your plans after the master’s.",
    "Wait for results by the end of April 2027.",
  ],
  aboutOrg: [
    "Rovira i Virgili University (URV) in Catalonia, Spain, coordinates the WINTOUR master. The programme is funded by the European Union’s Erasmus+ programme, with scholarships managed by the EACEA.",
  ],
  process: [
    "Selection has four steps. Staff first check that documents are complete and minimum requirements are met. Applications then receive a document assessment and provisional ranking. Shortlisted candidates submit a two-minute video. Scores produce a single ranked list, and scholarships go to the highest-ranked candidates in the first call, with reserve lists covering withdrawals. No more than 10% of scholarships can go to students of the same nationality. You must not have already received an Erasmus Mundus Joint Masters scholarship.",
  ],
  selection: ["Criteria are academic background and grade average, English proficiency, skills in Spanish, French and Portuguese, work experience and international mobility, and a motivation letter with a professional project."],
  tips: [
    "Apply in the first call to be considered for an Erasmus Mundus scholarship; the second call is for self-funded students.",
    "Skills in Spanish, French and Portuguese score in the ranking, so list them.",
    "Prepare the two-minute video on your plans after the master’s in case you are shortlisted.",
    "Previous Erasmus Mundus Joint Masters scholarship holders are not eligible.",
  ],
},

"mozilla-foundation-fellowship-2027-2028": {
  process: [
    "Applying is a two-stage process. The first stage is a Letter of Intent, due Thursday 17 December 2026 at 11:59 PM Pacific; late submissions are not accepted and no extensions are given. Primary review happens at this stage, and only a small number of shortlisted applicants are invited to submit a full application. Invitations go out on 16 February 2027, full applications are due 12 March 2027 and final applicants are notified by 30 April 2027.",
    "The Fellowship starts on 1 June 2027 and runs for 12 months. Mozilla plans to fund 10 Fellows across two tracks: Embedded Fellows receive $100,000 in total ($75,000 stipend plus a $25,000 project budget) and Independent Fellows receive $125,000 in total ($100,000 stipend plus a $25,000 project budget). Stipends are paid monthly with no taxes withheld, and Fellows can claim up to $500 for tax advice.",
  ],
  selection: [
    "Mozilla says it looks for people who are trailblazing, rigorous and community-driven. On rigor it wants proof that you can build, that people use what you built, and the discipline to get through the unglamorous part of the work; your authority comes from what you have made, not your title. On community, it wants you to build with communities, not for them.",
  ],
  tips: [
    "Only individuals can receive funding, and you must be able to receive money from a U.S.-based 501(c)(3) and hold a bank account in your own name that accepts U.S. funds. U.S. citizenship or residency is not required.",
    "You can apply with an early idea or wireframe, but the proposal must include a pathway to a prototype or working tool that the public can benefit from by the end of the Fellowship.",
    "A project tied to a for-profit entity is allowed only if you clearly make the public benefit case and its outputs are openly usable without buying a commercial product.",
    "Fellows can be students or employed during the Fellowship.",
  ],
},

"guizhou-normal-university-chinese-government-scholarship-2027-28-type-b": {
  process: [
    "You apply online through the Chinese Government Scholarship system at campuschina.org, using Agency Number 10663 and Type B. The university runs an eligibility review, which may include a written exam or interview, then recommends candidates to the China Scholarship Council (CSC), whose review decides the final result. Results are expected in about 2 to 3 months and can be checked in the Chinese Government Scholarship Information Management System (studyinchina.csc.edu.cn).",
    "After admission you must register on time. If you cannot arrive on schedule, submit a written request in advance; failing to register within two weeks after the deadline without a valid reason forfeits the scholarship. Originals of your diploma and transcript, physical examination form, no-criminal-record certificate and language certificate are required at enrollment.",
  ],
  selection: [
    "The process combines individual application, institutional recommendation, expert review and merit-based admission. The university looks at strong academic background, professional competence and future development potential. Outstanding HSK results, and relevant research or creative work such as papers or personal works, count in your favour.",
  ],
  tips: [
    "Choose Type B and enter Agency Number 10663 when you apply on Campus China.",
    "For Chinese-taught programmes you need HSK Level 4 with a score of 230 or above, unless you earned a Chinese-taught degree at a Chinese university; a higher HSK score gets priority.",
    "You cannot hold another Chinese government or admitting-institution scholarship (one-time awards excepted); doing so means cancellation and repayment of all funds received.",
    "Age guideline: generally under 35 for master’s and under 40 for doctoral applicants.",
    "Questions go to Ms. Liu at lxs@gznu.edu.cn.",
  ],
},

"gbd-fellowship-2027": {
  aboutOrg: [
    "The GBD Fellowship is run by the Institute for Health Metrics and Evaluation (IHME) in Seattle, which produces the Global Burden of Disease (GBD) estimates. Fellows are embedded in IHME research teams and contribute to GBD estimates and related publications. Visa sponsorship is available through the University of Washington.",
  ],
  process: [
    "The programme page gives a deadline of 21 December 2026 at 11:59 PM Eastern for the September 2027 cohort, and applications are reviewed on a rolling basis. The page also carries a leftover banner about a different, earlier deadline, so confirm the date with IHME if in doubt. The fellowship runs two years in person in Seattle, with a possible third year that is renewed annually based on performance and funding. The published salary schedule is $105,000 in year one, $108,156 in year two and $112,488 in year three.",
  ],
  selection: [
    "IHME looks for a strong quantitative foundation (for example epidemiology, demography, biostatistics, economics or computer science), research experience in data analysis and statistics, strong R or Python programming, and working familiarity with GBD concepts such as DALYs, YLLs and uncertainty intervals.",
  ],
  tips: [
    "You need a PhD, MD, DPhil or foreign equivalent; current doctoral students may apply if they finish before the September 2027 start.",
    "If GBD is new to you, IHME points applicants to its GBD Learning Center to learn DALYs, YLLs and uncertainty intervals.",
    "The role is full time and in person in Seattle, not remote or hybrid, and fellows cannot be enrolled in another programme or hold another position.",
    "Total postdoctoral appointment time is capped at five years.",
  ],
},

"max-planck-weizmann-joint-postdoctoral-program-2027-starts": {
  aboutOrg: [
    "The Max Planck-Weizmann Joint Postdoctoral Program is a partnership between the Max Planck Society (MPG) in Germany and the Weizmann Institute of Science (WIS) in Israel, financed equally by both. Fellows work on joint projects hosted by researchers at a Max Planck Institute and at Weizmann.",
  ],
  process: [
    "You first contact researchers at both MPG and WIS to agree a joint project, then submit the application online. After submission you receive an email with unique links so each referee can upload a recommendation letter. The programme has two application cycles a year; the next deadline is 21 December 2026 for positions starting between March 2027 and September 2027.",
    "Funding runs for four years, with two years at each institution. At the Max Planck Society pay follows German guidelines (taxable annual salary of €67,311 at level 2 and €72,800 at level 3); at Weizmann fellows receive an untaxed fellowship of 212,088 NIS (level 2) or 220,920 NIS (level 3) a year. Fellows also get €3,000 a year for conferences, workshops and seminars.",
  ],
  selection: [
    "The joint selection process is based on academic excellence, shown through publications and recommendations. Each host PI must also declare that funds are available to support the candidate.",
  ],
  tips: [
    "Line up hosts at both institutions before applying; a joint support letter from the MPG and WIS hosts is required.",
    "You need at least three recommendation letters, one from your PhD advisor, and a research statement of up to 2 pages plus a plan for splitting the four years between the two institutes.",
    "You must start within four years of completing your PhD or MD, and you cannot apply in collaboration with your PhD advisor.",
    "Candidates of any nationality may apply and there is no age limit.",
  ],
},

"conservation-food-health-foundation-grants": {
  aboutOrg: [
    "The Conservation, Food & Health Foundation is administered through GMA Foundations in Boston, Massachusetts (2 Liberty Square, 5th Floor). It accepts grant applications through an online portal.",
  ],
  process: [
    "The foundation uses a two-phase system: a short concept application, then a limited number of invited full proposals. Concept applications are accepted twice a year. Cycle 1 opens 15 October, concept deadline 22 December, invitations on 15 January, full proposals due 15 February and grants awarded on 1 July. Cycle 2 opens 1 May, concept deadline 15 June, invitations 15 July, full proposals 15 August and awards 1 December. You are told within a month of the concept deadline whether you are invited to submit a full proposal. If a deadline falls on a weekend or U.S. holiday it moves to the next business day.",
  ],
  tips: [
    "Submit only one application per review cycle.",
    "In the portal, click APPLY on your dashboard and enter the access code CFHgrants; the portal does not send a code automatically.",
    "Non-U.S. organisations without a U.S. tax ID should enter 12-1234567 as the Tax ID to register.",
    "Preview the concept questionnaire in the PDF linked on the How to Apply page before you start.",
  ],
},

"ice-research-and-development-enabling-fund-2026-27-call": {
  aboutOrg: [
    "The Institution of Civil Engineers (ICE) runs the Research and Development Enabling Fund, which is funded through ICE member donations. It supports research projects that fit ICE’s themes.",
  ],
  process: [
    "The fund reopened on 1 November 2026 and stays open until 30 December 2026. After that, all eligible submissions are reviewed by the Panel, and the outcome is communicated by the end of February 2027. You apply by emailing ICE your completed application form after reading the form and the terms and conditions.",
  ],
  selection: [
    "The Panel is particularly interested in applications relating to ICE’s themes of net-zero carbon, supporting the Sustainable Development Goals and ensuring social value in infrastructure. Funding that directly answers one or more of the call themes is limited to a maximum of £25,000 in the first instance unless exceptional circumstances can be shown, with additional funding up to a total of £50,000 if appropriate.",
  ],
  tips: [
    "Applications are open to any ICE member at any career level, including associate members.",
    "Read the application form and the fund’s terms and conditions before you apply.",
    "Link your project explicitly to one or more of the call themes, since that decides the funding limit.",
  ],
},

"open-call-for-emerging-african-storytellers": {
  aboutOrg: [
    "Africa No Filter is an advocacy organisation that works to shift stereotypical narratives about Africa. The Kekere Storytellers Fund is its micro-grant for emerging African storytellers whose published work offers fresh perspectives on the continent.",
  ],
  process: [
    "Applications are made through Africa No Filter’s grantmaking platform, where applicants get a portal to track their status. They are assessed on a rolling basis. The call stays open until the end of the year, or until 12 to 14 storytellers are selected, whichever comes first. Only one person per team submits and is responsible for completing the work; you can apply only once.",
  ],
  tips: [
    "Join the African Narrative Collective before you apply; membership is a condition.",
    "Budgets above USD 3,000 are not eligible, and equipment purchases and hosting or attending events are not funded.",
    "Filmmakers are not eligible here; the page refers them to the Last Mile Film Fund.",
    "Show past work such as published features or documentaries to prove related experience and a passion for narrative change.",
    "Apply early: the call can close before the end of the year once 12 to 14 storytellers are chosen.",
  ],
},
"jilin-university-bridging-medicine-programme-2027-pre-mbbs-self-funded": {
  process: [
    "You submit your application and materials through the Jilin University international student system. The College of International Education does a preliminary review of academic background, language, identity and health. The academic training unit then re-reviews your file and holds an online interview, and the College notifies you of the admission decision. Teaching runs from early March to June 2027.",
  ],
  tips: [
    "This is a self-funded pre-medical course, not a scholarship: tuition is RMB 12,000 and the dormitory costs RMB 750 to 1,500 a month.",
    "Any infectious or chronic condition must be fully cured before you apply, so prepare the Foreigner Physical Examination Form carefully.",
    "Check the university’s “List of Application Materials for International Undergraduate Students” for the full document list.",
    "Questions go to study@jlu.edu.cn.",
  ],
},
"planthealth-erasmus-mundus-joint-master-2027-29-plant-health-in-sustainable-cropping-systems": {
  aboutOrg: [
    "PlantHealth is run by a consortium of five universities in four countries: Universitat Politècnica de València (Spain), Università di Padova (Italy), University of Göttingen (Germany), AgroParisTech and L’Institut Agro (France). The PlantHealth secretariat at Universitat Politècnica de València handles applications and questions (planthealth@upv.es).",
  ],
  process: [
    "The first call for Master intake 12 (2027/2029) opens on 1 October 2026 and closes on 31 December 2026 (CET); the form is online only. Results are published at the end of February 2027. Only your latest application counts. A second round in May to June 2027 is for self-funded candidates only.",
  ],
  tips: [
    "Apply in the first call: only it is considered for scholarships.",
    "Nothing is accepted by post or email; upload every document and translation to the online form.",
    "Referees must use the official PlantHealth template, signed and stamped by their institution or company.",
    "The Board assigns mobility pathways, so your preferred pathway may not be granted.",
  ],
},
"eu4m-erasmus-mundus-joint-master-in-mechatronic-engineering-2027-29": {
  aboutOrg: [
    "EU4M is delivered by a consortium that lists the University of Oviedo, Hochschule Karlsruhe, ENSMM and the University of Skövde (HiS). Applications and questions go to the Erasmus Mundus Office in Oviedo (secre_uo@eu4m.eu).",
  ],
  process: [
    "Scholarship applicants apply by 15 January. Applicants get an informal notice of selection results between 1 and 15 March and the official decision on 15 April. Accepted students confirm their place by 30 June, complete enrolment documents by 15 July, and enrolment ends 31 July. Self-paying applicants apply by 15 May and get a decision on 15 June. The site gives these as an indicative calendar for each edition, so dates may change.",
  ],
  tips: [
    "Apply by 15 January to be considered for the EMJM scholarship; 15 May is for self-paying students only.",
    "Final-year students must add a written statement from their degree office confirming enrolment and expected completion date.",
    "Plan your language certificates: B1 in your first-year country’s language and A2 in the second-year country’s.",
    "Validated paper copies and a legalised diploma are needed only if you are selected.",
  ],
},
"nus-medicine-graduate-studies-award-phd-august-2027-intake": {
  aboutOrg: [
    "The award is offered by the Yong Loo Lin School of Medicine at the National University of Singapore, through its graduate research programmes.",
  ],
  process: [
    "There is no separate award application. You apply for a full-time PhD at NUS Medicine through GradApp by 31 December for the August intake, and the school’s admission committee picks up to 10 top candidates a year from its admission applicants. Late applications move to the next intake.",
  ],
  tips: [
    "Do not look for an award form: the award is decided from your programme admission application.",
    "You need First Class Honours or the highest distinction, or an equivalent, and must be eligible for the Ministry of Education subsidy.",
    "Winners may not take a job or hold another scholarship without approval.",
    "Hard copies of documents are not needed; apply online.",
  ],
},
"chinese-government-scholarship-csc-type-b-at-zhejiang-university-2027": {
  aboutOrg: [
    "Zhejiang University describes itself as a comprehensive, research-oriented institution with 13 disciplines. Most graduate programmes are taught in Chinese, with some English-taught options. Master’s programmes run 2 to 3 academic years and doctoral programmes 3 to 4. Applications are handled by its International College.",
  ],
  process: [
    "Complete the online application in the university’s system and pay the non-refundable RMB 800 application fee before the 31 December 2026 deadline (Beijing time, inclusive). The university reviews materials, and qualified applicants take a video interview arranged by their academic school. Admission results are released in batches in the application system, and the admission notice is downloaded there; hard copies are no longer provided. New students are expected to enrol in early September 2027.",
  ],
  selection: [
    "For admission the university looks at research ability, academic performance, language proficiency and video interview performance.",
  ],
  tips: [
    "Submit materials only once, by the earliest applicable deadline, and select every scholarship you want at that time; scholarships cannot be added later.",
    "Your passport must be valid on or after 1 March 2028.",
    "Materials must be in Chinese or English, or come with notarised translations; nothing is accepted by email or hard copy.",
    "Budget for the non-refundable RMB 800 application fee.",
  ],
},
"waho-doctoral-and-master-s-scholarships-in-public-health-2026-2027-36-awards": {
  aboutOrg: [
    "The West African Health Organisation (WAHO) describes its mission as “Promoting better health through regional integration.” It is headquartered in the Biotechnology, ICT Free Zone, north of Grand-Bassam. This call is run with the Association Galien Africa and offers 36 scholarships (12 PhD, 24 Master’s) in public health.",
  ],
  process: [
    "The deadline was extended to 31 December 2026. The full rules and themes are in the Master’s and PhD calls for application PDFs on the WAHO page. Technical problems go to research.grants@wahooas.org before the deadline.",
  ],
  tips: [
    "Read the separate Master’s and PhD call PDFs: they hold the full rules and the list of public health themes.",
    "The deadline was extended to 31 December 2026, so use the extended date but do not wait.",
    "Applicants must be nationals of the 12 ECOWAS Member States and under 40.",
  ],
},
"emle-erasmus-mundus-european-master-in-law-and-economics-2027-28": {
  aboutOrg: [
    "EMLE is an Erasmus Mundus Joint Master with a history of more than 30 years. Its directorship is hosted at the Institute of Law and Economics, Law Faculty, University of Hamburg. Students study at two or three partner universities and come from around 30 countries.",
  ],
  process: [
    "Applications are fully online and open on 1 September 2026; non-European applicants close on 31 December 2026 and European applicants on 15 January 2027 (23:59 CET). A reviewing committee assesses the documents, then a joint selection committee decides admissions from the final ranking. You learn your status (admitted, waiting list or rejected) by email in March, with waiting-list offers in April. Appeals go to application@emle.org within four weeks of the decision and can use only information already in the application. Originals are needed only after admission.",
  ],
  selection: [
    "Applications are scored 40% on quality of university career, 25% on the motivation letter (one page maximum), 25% on affinity to law and economics, and 10% on letters of recommendation. Erasmus+ scholarships go to the highest-ranked students.",
  ],
  tips: [
    "Recommenders must submit through the EMLE platform with the standard form; letters you send yourself are not accepted.",
    "A passport does not count as proof of residence.",
    "Rejected applicants get no individual feedback, and offers cannot be deferred to the next year.",
    "Tuition is €7,500 for European and €12,000 for non-European students, and a non-refundable first instalment secures the place.",
  ],
},

"cityuhk-dongguan-international-undergraduate-entrance-scholarship-2027-full-scholarship": {
  eligibility: [
    "Non-Chinese foreign citizen aged at least 18 as of 20 August 2026",
    "Completed high school with a strong academic record and meeting the general entrance requirements",
  ],
  documents: [
    "Application form",
    "Passport copy and proof of identity and nationality",
    "Official transcripts and educational qualification certificate",
    "English proficiency proof",
    "High school certificate or enrolment certificate",
    "CV and personal statement",
    "Digital photo",
    "Optional: reference letter, proof of special talents, competition awards, publications",
  ],
  about: [
    "City University of Hong Kong (Dongguan) offers two entrance awards to international undergraduates. The Full Scholarship covers full tuition for the four-year programme, on-campus accommodation each year, a living allowance of RMB 2,500 per month for 12 months a year, and General Medical Insurance. The International Talent Scholarship gives RMB 50,000 per year for the four years, plus General Medical Insurance.",
    "The awards are for applicants with outstanding academic performance, exceptional achievements and comprehensive excellence. The page gives no separate scholarship deadline; the general application rounds close on 31 December 2026, 31 March 2027 and 31 May 2027 (Beijing Time).",
  ],
  howToApply: [
    "Check you are a non-Chinese citizen aged 18 or over as of 20 August 2026 with a completed high school record.",
    "Apply for admission through the university’s online system at intladmissions.cityu-dg.edu.cn; the page does not state a separate scholarship form, so ask the office whether consideration is automatic.",
    "Upload the standard admission documents, adding optional proof of talents, awards or publications if you have them.",
    "Apply by 31 December 2026 for the first round; contact intladmissions@cityu-dg.edu.cn with questions.",
  ],
  aboutOrg: [
    "City University of Hong Kong (Dongguan) is a Mainland-Hong Kong joint-venture university established jointly by Dongguan University of Technology and City University of Hong Kong. Admissions questions go to its Global Engagement Office.",
  ],
  process: [
    "After your materials are processed, qualified applicants receive an invitation to an online interview. Admitted students receive conditional or unconditional offer letters. The page does not state how scholarship recipients are chosen or give result dates; the university says it will notify applicants promptly if the scholarship is updated.",
  ],
  tips: [
    "The page gives general round deadlines only (31 December 2026, 31 March 2027, 31 May 2027), so apply in the earliest round.",
    "Confirm with the Global Engagement Office whether the scholarship needs a separate request.",
    "Add evidence of special talents, competition awards or publications, which the page lists as optional supporting documents.",
  ],
},

"nanyang-president-s-graduate-scholarship-npgs-2027-28-ntu-singapore": {
  eligibility: [
    "Open to all nationalities",
    "Honours (Highest Distinction) or equivalent at Bachelor’s level",
    "Final-year students must provide official university documentation showing they are on track for that result",
    "For PhD study at NTU",
  ],
  documents: [
    "Identification documents",
    "Education qualifications in the original language with official English translation",
    "Research proposal",
    "Two referee reports",
    "Résumé, research publications and test scores (IELTS, TOEFL, GRE, GMAT or GATE) where applicable",
  ],
  about: [
    "The Nanyang President’s Graduate Scholarship is NTU’s premier PhD scholarship, granted by NTU’s President to recognise exceptional academic, research and leadership qualities. The annual tuition fee is covered, and the monthly stipend from January 2026 is S$4,300 for international students (S$4,800 for Singapore PRs, S$5,300 for citizens).",
    "Other benefits are an overseas conference allowance of up to S$5,000 per financial year, a S$500 yearly book allowance, a one-time S$1,500 IT allowance, a one-time S$600 thesis allowance and priority for campus housing. It runs for one year, renewable on good progress for up to 4 years. There is no bond, but international students do teaching or lab supervision under the Graduate Assistantship Programme.",
    "For academic year 2027–2028, applications run from 1 November to 31 December 2026 (2 November to 30 December 2026 for the National Institute of Education).",
  ],
  howToApply: [
    "Confirm you hold, or are on track for, Honours (Highest Distinction) or an equivalent Bachelor’s result.",
    "Apply to a PhD programme through the NTU online portal at gradadmissions.ntu.edu.sg/apply; National Institute of Education applicants use the NIE Graduate Programmes Application Exercise page.",
    "Upload identification, qualifications with English translation, a research proposal, two referee reports and supporting documents.",
    "Submit between 1 November and 31 December 2026 (NIE: 2 November to 30 December 2026).",
  ],
  aboutOrg: [
    "Nanyang Technological University (NTU), Singapore, grants this scholarship through its President; applications go through the NTU graduate admissions portal.",
  ],
  process: [
    "The page says the scholarship is by nomination only; it does not explain how nominations are made. Shortlisted candidates are invited for an interview and evaluated by the University. No result dates are listed; successful candidates are notified by email together with their offer of admission.",
  ],
  selection: ["NTU says the award recognises exceptional academic, research and leadership qualities; no detailed scoring is given."],
  tips: [
    "Final-year students need official university documentation showing they are on track for Highest Distinction Honours or equivalent.",
    "Prepare a strong research proposal and two referee reports, which are both required uploads.",
    "International students should expect teaching or lab supervision duties under the Graduate Assistantship Programme.",
    "Check the portal for the exact window: NIE closes on 30 December 2026, a day earlier than other schools.",
  ],
},

"emphid-erasmus-mundus-joint-master-in-public-health-in-disasters-2027-29-1-400-a-month": {
  eligibility: [
    "Bachelor’s degree (or equivalent) from a recognised institution with at least three years of study and 180 ECTS, in fields such as Health, Management and Administration, Laws, or Social or Technical sciences",
    "English at CEFR C1: IELTS 6.5 overall (6.5 writing, at least 6.0 other sections), TOEFL iBT 79 (at least 20 writing) or TOEFL paper 550",
    "Native English speakers from the UK, Ireland, USA, Australia, New Zealand or Canada taught in English are exempt; candidates from any country may apply",
  ],
  documents: [
    "Personal information and recent ID photo",
    "Passport copy",
    "Diploma and transcripts, with average mark converted to a 0–100 scale",
    "Syllabus or course descriptions in relevant fields",
    "English proficiency certificate (and any other language certificates)",
    "Motivation letter (250-word limit)",
    "CV with documented work experience and training",
    "At least two reference letters in English, signed or stamped (ideally one academic and one employer)",
    "Certificate of residence from your municipality, workplace, school or training institution",
  ],
  about: [
    "The Erasmus Mundus Joint Master in Public Health in Disasters (PHID) is delivered by a consortium in Spain, Sweden and Cyprus, with a maximum of 25 places. Candidates from any country can apply.",
    "The applications deadline is 31 December each year (the page’s calendar also lists 1 October, so confirm the date with the coordinators). The scholarship amount is not stated on this admission page; the listing title cites €1,400 a month, which should be checked against the programme’s tuition fees and scholarships section.",
  ],
  howToApply: [
    "Complete the online application.",
    "Upload digital copies of all documents in English or officially translated; originals are not needed at this stage.",
    "If you are admitted, send certified hard copies by post before the registration deadline.",
    "If you hold several nationalities, choose one when applying. Incomplete applications may be rejected.",
  ],
  aboutOrg: [
    "The programme is run by a consortium of universities in Spain, Sweden and Cyprus. The Academic Committee proposes admissions, scholarship recipients and reserve list places, and the consortium submits them to the European Commission for approval.",
  ],
  process: [
    "Stage 1 is a pre-screening for formal requirements and minimum eligibility. Stage 2 scores each application: academic track record 30%, professional and research experience 30%, personal interview 40%. Only top-ranked candidates are interviewed, in English by video, and the interview is scored 0 to 10.",
    "Approximate dates: informal results January–February; official decision on accepted students 15–31 March; enrolment opens mid-to-late May; deadline to confirm scholarship acceptance 20 June; enrolment documents due 30 June; reserve list confirmation 1 July.",
  ],
  selection: [
    "Academic record: your average mark is weighted by 0.2, with up to 20 bonus points for degrees from top-500 ranked universities, additional relevant degrees or 240-ECTS degrees.",
    "Experience: up to 3 points for relevant work (0.2 per month), up to 4 for publications and conference contributions, up to 2 for other languages and up to 2 for other academic merits.",
    "Interview: assesses motivation, fit with the programme and prior knowledge.",
  ],
  tips: [
    "Convert your average mark to a 0–100 scale; it drives the academic score.",
    "Document every month of relevant work, publications and extra languages, since each earns points.",
    "Keep the motivation letter within the 250-word limit.",
    "Get the certificate of residence early, as it is a required upload.",
    "Check the 31 December deadline with the coordinators because the calendar shows a conflicting 1 October date.",
  ],
},

"microsoft-ai-economy-institute-open-call-4-ai-and-jobs-designing-for-augmented-work-2027": {
  eligibility: [
    "Researchers affiliated with accredited universities or research institutions worldwide",
    "Up to two Principal Investigators per proposal, each with a PhD or equivalent terminal degree (such as MD, JD or DrPH) at the time of application",
    "Interdisciplinary teams are encouraged",
  ],
  documents: [
    "Applicant biosketch (11-point font): personal statement up to 300 words, one-page professional summary, up to three contributions to science, current research support and citation metrics",
    "Project Overview Form covering research question, objectives, goals, milestones, alignment with AIEI themes, methodology, expected outcomes and impact, risks, and up to three target journals",
  ],
  about: [
    "Open Call 4 of the Microsoft AI Economy Institute (AIEI) funds research on AI and jobs, focused on the organisational choices that shape whether AI augments, substitutes for, or creates human work. Each selected proposal receives one research gift of $75,000, plus a travel allowance for the in-person workshop of $7,500 (US, Canada, Mexico) or $20,000 (all others).",
    "Proposals are due 31 December 2026 at 6:00 PM Pacific. Awards are notified in February–March 2027 and the research period begins in May 2027. Research is conducted independently and findings are the authors’ own, not Microsoft’s.",
  ],
  howToApply: [
    "Confirm that each PI (maximum two) holds a PhD or equivalent terminal degree and that you are affiliated with an accredited institution.",
    "Prepare the biosketch and the Project Overview Form.",
    "Submit through the online proposal portal linked from the call page (“Submit Proposal”) by 6:00 PM Pacific on 31 December 2026.",
  ],
  aboutOrg: [
    "The AI Economy Institute is a Microsoft research group. Selected PIs join its Senior Fellows cohort for about 12 months, with bi-weekly virtual workshops, a multi-day in-person workshop, a chapter in an edited trade book on the AI economy and a manuscript submitted to an open-access journal.",
  ],
  process: [
    "Academic and industry subject-matter experts review proposals. Key dates: portal opened 19 October 2026; deadline 31 December 2026; notification February–March 2027; research starts May 2027; book chapter due June 2027; book publication January 2028; manuscript due March 2028.",
  ],
  selection: [
    "Four criteria, each weighted 25%: scientific strength, feasibility, pragmatic applicability and PI productivity. All else equal, preference goes to proposals that are cross-, multi- or interdisciplinary, use novel methods (including AI-enabled approaches), use existing datasets, compare country or regional perspectives, or deliver actionable insights.",
  ],
  tips: [
    "Address the call’s theme directly: organisational choices that decide whether AI augments, substitutes for or creates work.",
    "Show feasibility with an existing dataset or established data relationship, which the call favours.",
    "Include citation metrics (H-index, total citations, i-index) in the biosketch as required.",
    "Plan for the commitments: a book chapter by June 2027 and a manuscript by March 2028.",
  ],
},

"developpp-ventures-2026-call-100-000-non-dilutive-funding-for-african-start-ups": {
  eligibility: [
    "Start-up already active in, or planning to register in, Côte d’Ivoire, Egypt, Ghana, Kenya, Nigeria, Rwanda, South Africa or Tanzania before funding begins",
    "Start-up phase completed and initial revenues generated",
    "Privately owned, profit-oriented company with a viable business and financial plan and at least one annual financial statement",
    "Business model delivers local economic, ecological or social benefits",
    "No more than €2 million in funding received to date",
    "High growth potential, reaching break-even within three years at most",
    "Able to raise matching funds of at least the same amount from other sources",
  ],
  about: [
    "develoPPP Ventures offers African start-ups non-dilutive capital of €100,000 through a matching-funds model, meaning you must raise at least the same amount from other sources. Start-ups also receive local technical assistance from sector experts, and the page mentions potential top-up funding without stating conditions.",
    "Funding is only for business expansion in the target country and must be invested locally; it cannot pay for the start-up phase. Women-led start-ups and those promoting gender equality are especially encouraged to apply. The page says to apply before 31 December but does not state the year.",
  ],
  howToApply: [
    "Check that your start-up meets the eligibility conditions, including revenue and the €2 million funding cap.",
    "Prepare your business and financial plan and at least one annual financial statement, and line up matching funds.",
    "Apply through the “Apply now” page of the develoPPP Ventures call before 31 December.",
    "For questions contact beratung@wirtschaft-entwicklung.de or develoPPP@giz.de.",
  ],
  aboutOrg: [
    "develoPPP Ventures is funded by the German Federal Ministry for Economic Cooperation and Development (BMZ) and implemented by KfW DEG Impulse and GIZ.",
  ],
  tips: [
    "Secure at least €100,000 in matching funds from other sources before applying.",
    "You must convince other financiers of your business model, so have investor or lender interest ready.",
    "Funds must be spent locally on expansion, so show a clear in-country growth plan.",
    "The page gives no documents list or selection details; ask the programme team early.",
  ],
},

"antonio-champalimaud-vision-award-2027": {
  eligibility: [
    "Leading laboratories, organisations or collaborative projects, local, national, regional or international and of any size",
    "Work in vision research; preserving or restoring vision, or making these measures accessible to underserved populations; fighting blindness in the field; or developing new technologies for visually impaired people",
    "Odd-year awards focus on fighting blindness, mainly in developing regions, and/or innovations that improve quality of life for blind and visually impaired people",
  ],
  documents: [
    "Entry form (published online each year)",
    "Supporting material, bibliography and letters",
  ],
  about: [
    "The António Champalimaud Vision Award carries €1,000,000, usable for any purpose that benefits the laureate group or organisation except commercial purposes. This can include basic, translational or clinical research, clinical practice or public health programmes.",
    "Applications and nominations for the 2027 cycle are open under a widened scope until 31 December 2026. Entries remain active for three award cycles, and supporting material is accepted in the first half of January of the award year if the Foundation is notified.",
  ],
  howToApply: [
    "Download the 2027 entry form and guidelines from the Vision Award page.",
    "Complete the form for your organisation or nominate one, adding supporting material, bibliography and letters.",
    "Make sure it reaches the Foundation by 31 December 2026.",
    "Send an update sheet or revised materials later if needed; questions go to award@fchampalimaud.org.",
  ],
  aboutOrg: [
    "The Champalimaud Foundation (Portugal) launched the award during the “Vision 2020 – The Right to Sight” initiative with the World Health Organization and the International Agency for the Prevention of Blindness.",
  ],
  process: [
    "An international jury of world-renowned scientists and public figures judges candidates; the Foundation may request more information, and not being contacted does not mean a candidate is out of consideration. Laureates are announced each September on the Foundation’s website and social media.",
  ],
  selection: ["The jury judges the quality and distinction of the work, achievements, measurable impact and lasting effects."],
  tips: [
    "Emphasise measurable impact and lasting effects, which are named judging criteria.",
    "The award goes to groups and organisations, not individuals, so present a team or institution.",
    "Entries stay active for three cycles, so a strong entry can be updated rather than rewritten.",
  ],
},

}

for (const [slug, extra] of Object.entries(backfill2026Dec09)) {
  autoRequirements[slug] = { ...autoRequirements[slug], ...extra }
}
