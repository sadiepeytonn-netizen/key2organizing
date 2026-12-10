import { Link, useParams } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import NotFound from './NotFound.jsx'
import { areaBySlug, areas, business } from '../data/business.js'
import { img } from '../data/images.js'
import { ServiceGrid, CtaBand, ReviewsSection } from '../components/sections.jsx'
import { Faq, Icon, ConsultButton, CallButton } from '../components/ui.jsx'

export function areaFaqs(a) {
  const place = `${a.name}, ${a.state}`
  return [
    [`Is there a professional organizer near ${place}?`, `Yes. Vicki Taylor of Key 2 Organizing is a professional home organizer based in Durango, CO, and serves ${place} and the rest of ${a.county}.`],
    [`Do you charge for travel to ${a.name}?`, business.travelNote],
    [`What can you organize in my ${a.name} home?`, 'Kitchens and pantries, closets, bedrooms, home offices, bathrooms, craft rooms, playrooms, storage spaces and whole homes, plus unpacking and setup after a move.'],
    [`How do I get started in ${a.name}?`, `Call or text ${business.phone} or book online for a free phone consultation. ${business.consultNote}`],
  ]
}

export default function AreaPage() {
  const { slug } = useParams()
  const a = areaBySlug[slug]
  if (!a) return <NotFound />
  const place = `${a.name}, ${a.state}`
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas'], [a.name, `/service-areas/${a.slug}`]]}
        eyebrow={a.county} title={`Professional organizer in ${place}`}
        lead={`Kitchens, closets, home offices, whole homes, and unpacking and setup after a move, for homes in ${a.name}.`}
        image={a.home ? img.homeExterior : img.homeMountain} alt="Elegant home exterior">
        <div className="hero__btns"><ConsultButton /><CallButton className="btn btn--ghost-light" /></div>
      </PageHero>
      <section className="section">
        <div className="container narrow">
          <p className="lead">{a.blurb}</p>
          <p>Vicki works beside you at a comfortable, judgment-free pace. You make every decision, and she builds simple systems around the way your household actually lives, so your {a.name} home stays calm and easy to keep up.</p>
          <p className="small"><Icon name="clock" /> {business.hoursText}</p>
        </div>
      </section>
      <section className="section section--cream">
        <div className="container">
          <div className="section__head section__head--center"><h2 className="section__title">Organizing services in {a.name}</h2></div>
          <ServiceGrid />
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <Faq items={areaFaqs(a)} title={`Organizing in ${a.name}: common questions`} id="area-faq" />
          <p className="small mt">Other areas: {areas.filter(x => x.slug !== a.slug).map((x, i) => (
            <span key={x.slug}>{i ? ' · ' : ''}<Link to={`/service-areas/${x.slug}`}>{x.name}</Link></span>
          ))}</p>
        </div>
      </section>
      <ReviewsSection limit={3} />
      <CtaBand />
    </>
  )
}
