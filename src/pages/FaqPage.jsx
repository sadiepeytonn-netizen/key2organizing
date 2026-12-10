import PageHero from './PageHero.jsx'
import { generalFaqs } from '../data/content.js'
import { CtaBand } from '../components/sections.jsx'
import { Faq } from '../components/ui.jsx'

export default function FaqPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['FAQ', '/faq']]} eyebrow="FAQ"
        title="Questions about professional organizing"
        lead="Straight answers about how Vicki works, what it costs, how long it takes and where she serves." />
      <section className="section">
        <div className="container narrow">
          <Faq items={generalFaqs} title="" open={2} />
          <div className="more-q">
            <h2>Still have questions?</h2>
            <p>Find more answers on <a href="/questions">More questions answered</a>, or call or text Vicki at <a href="tel:+19709033249">(970) 903-3249</a>.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
