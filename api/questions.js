// /questions — Vicki's live FAQ page.
// The page itself comes from the ReviewSend server (her approved FAQs in the Account Manager CRM,
// so it updates on its own). This function passes it through and dresses it for her site:
// lavender background in her colors, "The Key to Organizing, CO." shortened to her business name,
// and her current phone number.
const SOURCE = 'https://reviewsend-server-production.up.railway.app/site/6ed99d8b-976a-4fdf-9dd9-1acc82fe01b7/faq'

const STYLE = `<style id="k2o-theme">
  :root { --bg: #ece7f8; --soft: #f7f5fd; --line: #d8d0ef; --brand: #6b2a8f; --ink: #2a2a2e; --muted: #55525f; }
  html, body { background: #ece7f8; }
  header { background: #f7f5fd; }
  h1, .faq h2, .cta h2 { color: #2e4220; }
  .faq { border-top-color: #d8d0ef; }
  .cta { background: #f7f5fd; border: 1px solid #d8d0ef; }
  .call { background: #6b2a8f; border-radius: 999px; }
</style>`

function tidy(html) {
  return html
    // "The Key to Organizing, CO. offers…" -> "The Key to Organizing offers…"; keep a period when it ends a sentence.
    .replace(/The Key to Organizing, CO\.(?=\s+[a-z])/g, 'The Key to Organizing')
    .replace(/The Key to Organizing, CO\.(?!\w)/g, 'The Key to Organizing.')
    .replace(/The Key to Organizing, CO\b/g, 'The Key to Organizing')
    .replace(/\(970\) 903-3249/g, '(970) 335-9270')
    .replace(/970-903-3249/g, '970-335-9270')
    .replace(/\+?1?9709033249/g, '+19703359270')
    .replace('</head>', `${STYLE}\n</head>`)
}

export default async function handler(req, res) {
  try {
    const r = await fetch(SOURCE, { headers: { Accept: 'text/html' } })
    const html = await r.text()
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400')
    res.status(r.status).send(r.ok ? tidy(html) : html)
  } catch {
    res.status(502).setHeader('Content-Type', 'text/plain').send('This page is temporarily unavailable. Please call (970) 335-9270.')
  }
}
