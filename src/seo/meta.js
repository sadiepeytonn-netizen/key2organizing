import { SITE_URL, business, areas, areaBySlug, neighborhoods } from '../data/business.js'
import { services, serviceBySlug } from '../data/services.js'
import { reviews } from '../data/reviews.js'
import { generalFaqs } from '../data/content.js'
import { areaFaqs } from '../pages/AreaPage.jsx'

const BIZ_ID = `${SITE_URL}/#business`
const SITE_ID = `${SITE_URL}/#website`
const OG_IMAGE = `${SITE_URL}/images/og-key2organizing.jpg`

export const staticRoutes = [
  '/', '/services', '/about', '/reviews', '/service-areas', '/faq', '/contact',
  ...services.map(s => `/services/${s.slug}`),
  ...areas.map(a => `/service-areas/${a.slug}`),
]

const localBusiness = (withReviews = false) => ({
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': BIZ_ID,
  name: business.name,
  alternateName: ['The Key to Organizing', 'Key to Organizing', business.legalName],
  legalName: business.legalName,
  url: SITE_URL + '/',
  logo: `${SITE_URL}/logo.png`,
  image: [OG_IMAGE, `${SITE_URL}/images/vicki-taylor-portrait.webp`],
  description: 'Professional home organizer in Durango, Colorado. Vicki Taylor organizes kitchens and pantries, closets, bedrooms, home offices and whole homes, and unpacks and sets up new homes after a move. Judgment-free, priced by the project, with a free phone consultation.',
  slogan: business.tagline,
  telephone: '+1-970-335-9270',
  priceRange: '$$',
  founder: { '@type': 'Person', name: business.owner, jobTitle: business.ownerTitle },
  address: { '@type': 'PostalAddress', addressLocality: business.city, addressRegion: business.region, postalCode: business.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  areaServed: [
    ...areas.map(a => ({ '@type': 'City', name: `${a.name}, ${a.state === 'CO' ? 'Colorado' : 'New Mexico'}` })),
    ...neighborhoods.map(n => ({ '@type': 'Place', name: `${n}, Durango, Colorado` })),
  ],
  openingHoursSpecification: business.hours.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  aggregateRating: { '@type': 'AggregateRating', ratingValue: business.googleRating, reviewCount: business.googleReviewCount, bestRating: 5 },
  ...(withReviews ? {
    review: reviews.map(r => ({
      '@type': 'Review', author: { '@type': 'Person', name: r.name }, datePublished: r.date,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 }, reviewBody: r.text,
    })),
  } : {}),
  hasMap: business.googleMapsUrl,
  sameAs: [business.googleMapsUrl],
  knowsAbout: ['Home organization', 'Decluttering', 'Kitchen and pantry organization', 'Closet organization', 'Home office and paperwork organization', 'Unpacking and move-in setup', 'Downsizing', 'Senior home organization'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Home organizing services',
    itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/services/${s.slug}` } })),
  },
})

const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL + '/', name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-US' })
const breadcrumbs = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})
const faqPage = faqs => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})
const webPage = (path, title, description, type = 'WebPage') => ({
  '@type': type, '@id': `${SITE_URL}${path}#webpage`, url: SITE_URL + path, name: title, description,
  isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-US',
})
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })
const brand = ' | Key 2 Organizing'
const ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1'

function notFound() {
  return { title: 'Page not found' + brand, description: 'That page could not be found.', canonical: null, schema: null, robots: 'noindex,follow' }
}

export function getMeta(path) {
  const p = path.replace(/\/+$/, '') || '/'
  let title, description, schema

  if (p.startsWith('/services/')) {
    const s = serviceBySlug[p.split('/')[2]]
    if (!s) return notFound()
    title = s.metaTitle + brand
    description = s.metaDescription
    schema = graph(
      webPage(p, title, description),
      {
        '@type': 'Service', '@id': `${SITE_URL}${p}#service`, name: s.name, serviceType: s.name, description: s.lead,
        provider: { '@id': BIZ_ID }, url: SITE_URL + p, image: (u => u.startsWith('/') ? SITE_URL + u : u)(s.image(1200, 800)),
        areaServed: areas.map(a => ({ '@type': 'City', name: `${a.name}, ${a.state}` })),
        offers: { '@type': 'Offer', description: `${s.package}. ${s.packageHours}. Priced by the project.` },
      },
      faqPage(s.faqs),
      breadcrumbs([['Home', '/'], ['Services', '/services'], [s.name, p]]),
    )
    return { title, description, canonical: SITE_URL + p, schema, robots: ROBOTS }
  }

  if (p.startsWith('/service-areas/')) {
    const a = areaBySlug[p.split('/')[2]]
    if (!a) return notFound()
    title = `Professional Organizer in ${a.name}, ${a.state}` + brand
    description = `Home organizing in ${a.name}, ${a.state}: kitchens, closets, home offices, whole homes, and unpacking and setup after a move. Vicki Taylor, 5.0★ on Google. Free phone consultation.`
    schema = graph(webPage(p, title, description), faqPage(areaFaqs(a)), breadcrumbs([['Home', '/'], ['Service Areas', '/service-areas'], [a.name, p]]))
    return { title, description, canonical: SITE_URL + p, schema, robots: ROBOTS }
  }

  switch (p) {
    case '/':
      title = 'Key 2 Organizing | Professional Home Organizer in Durango, CO'
      description = 'Vicki Taylor organizes kitchens, pantries, closets, home offices and whole homes in Durango, CO, and unpacks new homes in as little as a day. 5.0★ on Google. Free consultation: (970) 335-9270.'
      schema = graph(localBusiness(true), website(), webPage(p, title, description), faqPage(generalFaqs.slice(0, 6)))
      break
    case '/services':
      title = 'Organizing Services in Durango, CO' + brand
      description = 'Kitchen & pantry, closet, whole-home, home office and bedroom organizing, plus unpacking & setup after a move. Priced by the project. Free phone consultation with Vicki Taylor.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), localBusiness(), breadcrumbs([['Home', '/'], ['Services', p]]))
      break
    case '/about':
      title = 'About Vicki Taylor, Professional Organizer' + brand
      description = 'Meet Vicki Taylor: 25 years as a bookkeeper, trained professional organizer and owner of Key 2 Organizing in Durango, CO. Judgment-free organizing built around your life.'
      schema = graph(webPage(p, title, description, 'AboutPage'),
        { '@type': 'Person', '@id': `${SITE_URL}/#vicki`, name: business.owner, jobTitle: business.ownerTitle, worksFor: { '@id': BIZ_ID }, image: `${SITE_URL}/images/vicki-taylor-portrait.webp`, homeLocation: { '@type': 'Place', name: 'Durango, Colorado' } },
        breadcrumbs([['Home', '/'], ['About Vicki', p]]))
      break
    case '/reviews':
      title = 'Reviews: 5.0 Stars on Google' + brand
      description = `Read what Vicki Taylor’s clients say: ${business.googleReviewCount} five-star Google reviews for home organizing, closets, kitchens and unpacking in Durango, CO.`
      schema = graph(webPage(p, title, description), localBusiness(true), breadcrumbs([['Home', '/'], ['Reviews', p]]))
      break
    case '/service-areas':
      title = 'Service Areas: Durango, Pagosa Springs, Farmington & More' + brand
      description = 'Key 2 Organizing serves Durango (including South Dalton Ranch and the Glacier Club), Bayfield, Ignacio and Pagosa Springs, CO, and Farmington, Aztec, Kirtland and Bloomfield, NM. First 60 minutes of travel included.'
      schema = graph(webPage(p, title, description, 'CollectionPage'), breadcrumbs([['Home', '/'], ['Service Areas', p]]))
      break
    case '/faq':
      title = 'Professional Organizing FAQ: Cost, Time & More' + brand
      description = 'How much a professional organizer costs in Durango, how long each room takes, what to expect at the consultation and more, answered by Vicki Taylor.'
      schema = graph(webPage(p, title, description, 'FAQPage'), faqPage(generalFaqs), breadcrumbs([['Home', '/'], ['FAQ', p]]))
      break
    case '/contact':
      title = 'Book a Free Consultation' + brand
      description = 'Book a free phone consultation with Vicki Taylor, professional organizer in Durango, CO. Call or text (970) 335-9270, Mon–Fri 9–5.'
      schema = graph(webPage(p, title, description, 'ContactPage'), localBusiness(), breadcrumbs([['Home', '/'], ['Contact', p]]))
      break
    default:
      return notFound()
  }
  return { title, description, canonical: SITE_URL + (p === '/' ? '/' : p), schema, robots: ROBOTS }
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headTags(path) {
  const m = getMeta(path)
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    m.canonical ? `<link rel="canonical" href="${m.canonical}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${business.name}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical ? `<meta property="og:url" content="${m.canonical}" />` : '',
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(m.schema || {}).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
