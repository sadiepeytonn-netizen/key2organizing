import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { img } from '../data/images.js'
import { CtaBand, PuzzleSteps } from '../components/sections.jsx'
import { Reveal, Photo, Icon, ConsultButton } from '../components/ui.jsx'

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Services', '/services']]} eyebrow="My services"
        title="Organizing services in Durango, CO"
        lead="Six ways Vicki can help, each planned around your home and priced by the project."
        image={img.livingWindow} alt="Spacious, sunlit living room with large windows">
        <div className="hero__btns"><ConsultButton /></div>
      </PageHero>

      <section className="section">
        <div className="container svc-list">
          {services.map((s, i) => (
            <Reveal key={s.slug} className={`svc-row ${i % 2 ? 'svc-row--flip' : ''}`}>
              <Link to={`/services/${s.slug}`} className="svc-row__img"><Photo src={s.image} alt={s.alt} w={900} h={640} /></Link>
              <div className="svc-row__copy">
                <span className="svc-card__icon"><Icon name={s.icon} /></span>
                <h2>{s.name}</h2>
                <p className="svc-row__pkg"><strong>{s.package}</strong> · {s.packageHours}</p>
                <p>{s.lead}</p>
                <p className="svc-row__price">Price: by the project</p>
                <div className="hero__btns">
                  <Link to={`/services/${s.slug}`} className="btn btn--outline">More info</Link>
                  <ConsultButton className="link-quiet" label="Book a free consultation →" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--cream">
        <div className="container narrow center">
          <h2 className="section__title">How pricing works</h2>
          <p className="lead">{business.consultNote}</p>
          <p>After your consultation you’ll get a written estimate within 1 to 5 business days. Sessions are usually 4 to 6 hours, and a signed contract and deposit reserve your dates. {business.travelNote}</p>
        </div>
      </section>

      <PuzzleSteps />
      <CtaBand />
    </>
  )
}
