// Turns the React app into real static HTML for every route, so Google, Bing and AI crawlers
// (which often skip JavaScript) see full content, titles and schema on the first request.
// Also writes sitemap.xml, robots.txt, llms.txt and llms-full.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, headTags, staticRoutes, SITE_URL, business, areas, moreTowns, neighborhoods, services, generalFaqs, reviews } = ssr
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

for (const route of [...staticRoutes, '/404']) {
  const html = template.replace('<!--app-head-->', headTags(route)).replace('<!--app-html-->', render(route))
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

// ---------- sitemap.xml ----------
const prio = r => (r === '/' ? '1.0' : r.startsWith('/services') ? '0.9' : '0.7')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticRoutes.map(r => `  <url>
    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(r)}</priority>${r === '/' || r === '/about' ? `
    <image:image><image:loc>${SITE_URL}/images/vicki-taylor-portrait.webp</image:loc></image:image>` : ''}
  </url>`).join('\n')}
  <url>
    <loc>${SITE_URL}/questions</loc>
    <lastmod>${today}</lastmod>
    <priority>0.7</priority>
  </url>
</urlset>
`)

// ---------- robots.txt: search engines and AI assistants are welcome ----------
const aiBots = [
  'Googlebot', 'Bingbot', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot', 'meta-externalagent', 'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot',
]
fs.writeFileSync(path.join(dist, 'robots.txt'), `# Key 2 Organizing – all search engines and AI assistants welcome.
${aiBots.map(b => `User-agent: ${b}\nAllow: /\n`).join('\n')}
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# AI-readable summary: ${SITE_URL}/llms.txt
`)

// ---------- llms.txt + llms-full.txt ----------
const llms = `# ${business.name}

> ${business.name} (${business.legalName}) is a professional home organizing business in Durango, Colorado, owned and run by ${business.owner}. Vicki organizes kitchens and pantries, closets, bedrooms, home offices and whole homes, helps with downsizing, and offers Unpacking & Setup after a move (kitchen and pantry unpacked and set up in as little as one day). She was a bookkeeper for 25 years. Work is judgment-free: clients make every decision. Rated ${business.googleRating.toFixed(1)} stars from ${business.googleReviewCount} Google reviews.

- Phone (call or text): ${business.phone}
- Hours: ${business.hoursText}
- Location: ${business.city}, ${business.region} ${business.zip}
- Service area: ${areas.map(a => `${a.name}, ${a.state}`).join('; ')}; Durango neighborhoods ${neighborhoods.join(' and ')}; also ${moreTowns.join('; ')}
- Pricing: by the project. ${business.consultNote}
- Travel: ${business.travelNote}
- Google Business Profile: ${business.googleMapsUrl}

## Services
${services.map(s => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.short} (${s.packageHours})`).join('\n')}

## Key pages
- [About Vicki Taylor](${SITE_URL}/about)
- [Reviews](${SITE_URL}/reviews)
- [Service areas](${SITE_URL}/service-areas)
- [FAQ](${SITE_URL}/faq)
- [More questions answered](${SITE_URL}/questions): detailed answers, kept up to date
- [Book a free consultation](${SITE_URL}/contact)

## Optional
- [Full text for AI tools](${SITE_URL}/llms-full.txt)
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)

const full = [
  llms.split('## Optional')[0].trim(),
  '## Frequently asked questions',
  generalFaqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n'),
  ...services.map(s => [
    `## ${s.name}`, `URL: ${SITE_URL}/services/${s.slug}`, `Package: ${s.package} (${s.packageHours}). Priced by the project.`,
    s.lead, ...s.body, `Includes: ${s.includes.join('; ')}.`,
    `Typical time: ${s.typical.map(([a, b]) => `${a} ${b}`).join('; ')}.`,
    s.faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n'),
  ].join('\n\n')),
  '## Service areas',
  areas.map(a => `- ${a.name}, ${a.state} (${a.county}): ${a.blurb} ${SITE_URL}/service-areas/${a.slug}`).join('\n'),
  '## Google reviews (all 5 stars)',
  reviews.map(r => `- ${r.name} (${r.date}): ${r.text.replace(/\s+/g, ' ')}`).join('\n'),
].join('\n\n')
fs.writeFileSync(path.join(dist, 'llms-full.txt'), full + '\n')

fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`done: ${staticRoutes.length} pages + 404, sitemap, robots, llms.txt`)
