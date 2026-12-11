import { Link, useParams } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import NotFound from './NotFound.jsx'
import { services, serviceBySlug } from '../data/services.js'
import { business } from '../data/business.js'
import { useGoogleReviews } from '../components/LiveReviews.jsx'
import { CtaBand, ReviewCard } from '../components/sections.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { Reveal, Photo, Icon, Faq, ConsultButton, CallButton } from '../components/ui.jsx'

// A review that mentions this service, if there is one.
const keywords = {
  'kitchen-pantry': /kitchen|pantry/i, 'closet-organizing': /closet/i, 'whole-home-organizing': /home|house/i,
  'home-office': /office/i, bedrooms: /room|bedroom|dresser/i, 'unpacking-setup': /mov(e|ing)|unpack|boxes/i,
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = serviceBySlug[slug]
  const { reviews } = useGoogleReviews()
  if (!s) return <NotFound />
  // Each service shows a chosen review (Vicki's picks); falls back to a matching one.
  const pinned = s.review && reviews.find(r => r.name === s.review.name)
  const quote = pinned ? { ...pinned, text: s.review.text || pinned.text }
    : reviews.find(r => keywords[slug]?.test(r.text) && r.text.length < 900) || reviews[0]
  const others = services.filter(x => x.slug !== slug)

  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services'], [s.name, `/services/${s.slug}`]]}
        eyebrow={s.package} title={`${s.name} in Durango, CO`} lead={s.short} image={s.image} alt={s.alt}>
        <div className="hero__btns"><ConsultButton /><CallButton className="btn btn--ghost-light" /></div>
      </PageHero>

      <section className="section">
        <div className="container detail">
          <article className="detail__main">
            <p className="lead">{s.lead}</p>
            {s.body.map(p => <p key={p.slice(0, 20)}>{p}</p>)}

            <div className="detail__photos">
              {s.gallery.map((g, i) => <Photo key={i} src={g} alt={`${s.name} inspiration photo`} w={700} h={520} sizes="(max-width: 900px) 50vw, 30vw" />)}
            </div>

            <h2>What’s included</h2>
            <ul className="ticks">{s.includes.map(x => <li key={x}><Icon name="check" /> {x}</li>)}</ul>

            <h2>Is this right for you?</h2>
            <ul className="ticks ticks--purple">{s.goodFor.map(x => <li key={x}><Icon name="key" /> {x}</li>)}</ul>

            <h2>How long it takes</h2>
            <table className="hours-table">
              <thead><tr><th scope="col">Space</th><th scope="col">Typical time</th></tr></thead>
              <tbody>{s.typical.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
            <p className="small">Every home is different. Vicki gives you an estimate at your consultation. Price: by the project.</p>

            {quote && <div className="detail__quote"><ReviewCard r={quote} clamp={false} /></div>}

            <Faq items={s.faqs} title={`${s.name} questions`} id="svc-faq" />
          </article>

          <aside className="detail__side">
            <div className="card sticky">
              <h2 className="card__title">Book your free consultation</h2>
              <p className="small">{business.consultNote}</p>
              <ContactForm compact source={`${s.name} page`} />
            </div>
            <div className="card">
              <h3>Other services</h3>
              <ul className="side-links">{others.map(o => <li key={o.slug}><Link to={`/services/${o.slug}`}><Icon name={o.icon} /> {o.name}</Link></li>)}</ul>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
