import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { areas, moreTowns, neighborhoods, business } from '../data/business.js'
import { img } from '../data/images.js'
import { CtaBand } from '../components/sections.jsx'
import { Reveal, Icon } from '../components/ui.jsx'

export default function ServiceAreas() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Service Areas', '/service-areas']]} eyebrow="Service areas"
        title="Home organizing across Durango and the Four Corners"
        lead={`Based in Durango, Vicki works throughout La Plata and Archuleta counties in Colorado and San Juan County, New Mexico. ${business.travelNote}`}
        image={img.homeMountain} alt="Luxury homes on a hillside below the mountains" />
      <section className="section">
        <div className="container">
          <div className="area-grid">
            {areas.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <Link to={`/service-areas/${a.slug}`} className="area-card">
                  <Icon name="pin" />
                  <h2>{a.name}, {a.state}</h2>
                  <p className="small">{a.county}</p>
                  <p>{a.blurb}</p>
                  <span className="svc-card__more">Organizing in {a.name} <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="narrow center mt-lg">
            <h2 className="section__title">Also serving</h2>
            <p className="lead">{[...neighborhoods.map(n => `${n} (Durango)`), ...moreTowns].join(' · ')}</p>
            <p>Not sure if you’re in the area? Call <a href={business.phoneHref}>{business.phone}</a> and ask.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
