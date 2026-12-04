/**
 * Social media caption for one opportunity, in Merit Leaders' house format
 * (the owner's VLIR-UOS post is the model): headline, hook, key facts,
 * benefits, who it is for, link, guidance offer, contacts, sign-off and
 * hashtags. Only the details change from post to post; they come from the
 * same listing data as the flyer, so caption and flyer always agree.
 * Used for the RSS feeds that Make.com posts to Facebook, Instagram and LinkedIn.
 */
import { SITE_URL, company } from '../data/site'

const MAX = 2150 // Instagram's caption limit is 2,200 characters

const EMOJI = { scholarships: '🎓', fellowships: '🌟', grants: '💡', internships: '💼', competitions: '🏆' }
const NOUN = {
  scholarships: 'scholarship',
  fellowships: 'fellowship',
  grants: 'grant',
  internships: 'internship',
  competitions: 'competition',
}
const TAG = {
  scholarships: 'Scholarships',
  fellowships: 'Fellowships',
  grants: 'Grants',
  internships: 'Internships',
  competitions: 'Competitions',
}

// The listing's own funding label decides ("Partially Funded" wins over "full scholarships" in the amount);
// the amount text is only consulted when there is no label.
const isFullyFunded = (item) =>
  item.funding
    ? /fully[- ]funded|full funding|full scholarship/i.test(item.funding)
    : /fully[- ]funded|full funding|full scholarship/i.test(item.amount ?? '')

/** A single place name for "in Belgium" / "#StudyInBelgium"; empty for multi-country or global calls. */
function place(country = '') {
  const first = country.split(/[,(/]| and | & /)[0].trim()
  return /global|worldwide|international|online|multiple|various|remote|africa$|europe$|asia$/i.test(first) ? '' : first
}

/** "environment and water" → "EnvironmentAndWater"; keeps acronyms such as "PhD" and "UK". */
const tagWord = (s = '') =>
  String(s)
    .replace(/[’']/g, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')

/** "United Kingdom" → "the United Kingdom", as in "studying in the United Kingdom". */
const withThe = (where) =>
  /^(United |Netherlands|Philippines|Czech Republic|Gambia|Bahamas|UAE$|UK$|USA?$)/.test(where) ? `the ${where}` : where

function levelTags(level = '') {
  const tags = []
  if (/undergrad|bachelor/i.test(level)) tags.push('Bachelors')
  if (/master/i.test(level)) tags.push('Masters')
  if (/phd|doctor/i.test(level)) tags.push('PhD')
  if (/postdoc/i.test(level)) tags.push('Postdoc')
  return tags
}

const shorten = (text = '', max) => {
  const s = String(text).trim()
  if (s.length <= max) return s
  const cut = s.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

/** "2027-02-28" → "28 February 2027", as in the house format. */
function longDate(iso) {
  const d = iso && new Date(`${String(iso).slice(0, 10)}T12:00:00Z`)
  if (!d || Number.isNaN(d.getTime())) return 'Rolling'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** The "Dreaming of …?" hook, worded for the kind of opportunity. */
function hook(kind, country, funded) {
  const where = country && withThe(country)
  const inWhere = where ? ` in ${where}` : ' abroad'
  const ff = funded ? 'a fully funded' : 'a'
  switch (kind) {
    case 'fellowships':
      return `Looking for ${ff} fellowship${where ? ` in ${where}` : ''} to grow your career?`
    case 'internships':
      return `Looking for an international internship${where ? ` in ${where}` : ''}?`
    case 'grants':
      return `Looking for ${funded ? 'full funding' : 'funding'} for your project or research?`
    case 'competitions':
      return 'Ready to showcase your talent on an international stage?'
    default:
      return `Dreaming of studying${inWhere} with ${ff} scholarship?`
  }
}

const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'per', 'the', 'to', 'with'])

/** "€1,400 monthly scholarship for up to 24 months" → "€1,400 Monthly Scholarship for Up to 24 Months". */
const titleCase = (s = '') =>
  String(s)
    .split(' ')
    .map((w, i) => (i && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w.replace(/(^|-)\p{Ll}/gu, (c) => c.toUpperCase())))
    .join(' ')

/** "Open to applicants worldwide" → "All Countries"; otherwise the listing's own wording. */
function eligibleCountries(item) {
  const who = String(item.nationalities ?? '').trim()
  if (!who || /\b(any|all) (countr|nationalit)|worldwide|from any country|regardless of (citizenship|nationality)|all nationalities|open to all/i.test(who))
    return 'All Countries'
  return shorten(who, 140)
}

/**
 * WhatsApp message for one opportunity, in the owner's short WhatsApp format:
 * title, host country, eligible countries, benefits, link, deadline, sign-off
 * and the WhatsApp group invitation.
 */
export function whatsappCaption(kind, item) {
  const funding = item.funding || (isFullyFunded(item) ? 'Fully Funded' : '')
  const host = [item.country, item.flag].filter(Boolean).join(' ')
  // One short bullet per benefit: "Erasmus Mundus scholarship: fee waiver plus €1,400 a month" → two bullets.
  const benefits = ((item.benefits ?? []).filter(Boolean).length ? item.benefits.filter(Boolean) : [item.amount ?? ''])
    .flatMap((b) => String(b).replace(/^[^:]{3,40}:\s+/, '').split(/;\s*/))
    .flatMap((b) => (b.includes('(') ? [b] : b.split(/,?\s+plus\s+/i)))
    .map((b) => b.trim().replace(/[.,]$/, ''))
    .filter(Boolean)
    .slice(0, 4)
    .map((b) => `- ${titleCase(shorten(b.trim(), 110))}`)

  return [
    `${item.name}${funding ? ` | ${funding}` : ''} 🌍`,
    host && `Host Country: ${host}`,
    `Eligible Countries: ${eligibleCountries(item)}`,
    benefits.length ? `Benefits:\n${benefits.join('\n')}` : '',
    `Click here to apply 📌:\n${SITE_URL}/${kind}/${item.slug}`,
    item.deadline && `Deadline: ${longDate(item.deadline)}`,
    `🔊 Shared by ${company.name}`,
    `Join our WhatsApp channel for the fastest scholarship notifications and funding opportunities:\n${company.whatsappGroup}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

export function socialCaption(kind, item) {
  const where = place(item.country)
  const funded = isFullyFunded(item)
  const flag = item.flag ?? '🌍'
  const funding = item.funding || (funded ? 'Fully Funded' : '')

  const headline = `${flag} ${String(item.name).toUpperCase()}${funding ? ` | ${funding.toUpperCase()}` : ''}`

  const intro = `${EMOJI[kind] ?? '🎓'} ${hook(kind, where, funded)} Applications are now open for the ${item.name}.`

  const facts = [
    item.country && `🌍 Country: ${item.country} ${flag}`,
    item.country && '', // one empty line, as between sections
    item.org && `🏫 Host Institution: ${item.org}`,
    item.level && `🎓 Level: ${item.level}`,
    funding && `💰 Funding: ${funding}`,
    item.deadline && `📅 Deadline: ${longDate(item.deadline)}`,
  ]
    .filter((l) => l !== undefined && l !== false && l !== null)
    .join('\n')
    .replace(/^\n+|\n+$/g, '')

  const benefitList = (item.benefits ?? []).filter(Boolean).length
    ? item.benefits.filter(Boolean)
    : String(item.amount ?? '')
        .split(/;\s*|\s+plus\s+/)
        .map((b) => b.trim().replace(/^./, (c) => c.toUpperCase()))
        .filter(Boolean)
  const benefits = (list) =>
    list.length ? `🎁 Benefits: ${list.map((b) => `• ${shorten(b, 220)}`).join('\n')}` : ''

  const forWhom = item.nationalities || item.who || item.summary
  const whoLine = forWhom ? `📌 Designed for: ${shorten(forWhom, 300)}` : ''

  const link = `${SITE_URL}/${kind}/${item.slug}`

  const guidance = [
    '🤝 NEED APPLICATION GUIDANCE?',
    `${company.name.toUpperCase()} – ${company.tagline} can help you maximize your chances of success through:`,
    '✅ Scholarship application guidance',
    '✅ Motivation letter and study plan review',
    '✅ Academic CV preparation',
    '✅ University admission support',
    '✅ Application document review',
    '✅ Step-by-step application assistance',
  ].join('\n')

  const contacts = [
    '📞 WhatsApp: +237 675 146 271',
    `📧 ${company.email}`,
    `🌐 www.${company.domain}`,
    '📘 Facebook: Merit Leaders',
    '💼 LinkedIn: Merit Leaders',
  ].join('\n')

  const tags = (count) =>
    [
      ...new Set(
        [
          tagWord(String(item.name).split(/[\s(]/)[0]).length >= 3 && tagWord(String(item.name).split(/[\s(]/)[0]),
          where && `${tagWord(where)}${TAG[kind]}`,
          where && kind === 'scholarships' && `StudyIn${tagWord(where)}`,
          funded && `FullyFunded${NOUN[kind][0].toUpperCase()}${NOUN[kind].slice(1)}`,
          ...levelTags(item.level).map((l) => `${l}${kind === 'scholarships' ? 'Scholarship' : TAG[kind].replace(/s$/, '')}`),
          ...(item.tags ?? [])
            .map(tagWord)
            .filter((t) => t.length > 2 && t.length < 25 && !/^(PhD|Masters|Bachelors|FullyFunded|UK|USA)$/i.test(t)),
          'InternationalStudents',
          'StudyAbroad',
          `${NOUN[kind][0].toUpperCase()}${NOUN[kind].slice(1)}Opportunity`,
          'GlobalEducation',
          'MeritLeaders',
        ].filter(Boolean)
      ),
    ]
      .slice(0, count)
      .map((t) => `#${t}`)
      .join(' ')

  const build = (benefitItems, who, tagCount) =>
    [
      headline,
      intro,
      facts,
      benefits(benefitItems),
      who,
      `🔗 APPLY: ${link}`,
      guidance,
      contacts,
      `📢 Shared by ${company.name.toUpperCase()}`,
      tags(tagCount),
    ]
      .filter(Boolean)
      .join('\n\n') // one empty line between sections

  // Trim the optional parts until the caption fits Instagram's limit.
  let text = build(benefitList.slice(0, 5), whoLine, 15)
  if (text.length > MAX) text = build(benefitList.slice(0, 3), shorten(whoLine, 180), 12)
  if (text.length > MAX) text = build(benefitList.slice(0, 2), '', 10)
  return text
}
