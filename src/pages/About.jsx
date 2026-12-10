import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { whoFor } from '../data/content.js'
import { img } from '../data/images.js'
import { CtaBand, ReviewsSection } from '../components/sections.jsx'
import { Reveal, Icon, ConsultButton, Photo } from '../components/ui.jsx'

const values = [
  ['heart', 'Judgment-free', 'A comfortable, respectful experience. Every situation is handled with care and confidentiality.'],
  ['key', 'You decide', 'Vicki guides and asks helpful questions, but never decides what you keep or let go.'],
  ['calendar', 'Built around your life', 'Simple daily workflows that fit your lifestyle, so the systems stay in place.'],
  ['office', 'A bookkeeper’s precision', 'Twenty-five years of bookkeeping means paperwork, records and receipts are in good hands.'],
]

export default function About() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About Vicki', '/about']]} eyebrow="About"
        title="Meet Vicki Taylor" lead="Professional home organizer in Durango, CO, and the owner of Key 2 Organizing." />

      <section className="section">
        <div className="container about">
          <Reveal className="about__img">
            <img src="/images/vicki-taylor-portrait.webp" alt="Vicki Taylor in a purple jacket and gold key necklace" width="720" height="723" />
          </Reveal>
          <Reveal className="about__copy" delay={120}>
            <h2 className="section__title">Organization isn’t about perfection. It’s about making life easier.</h2>
            <p className="lead">Vicki spent 25 years as a bookkeeper and organized every office she worked in. Helping friends and family restore order to their homes led her to combine that experience with a passion for organizing.</p>
            <p>She is a certified bookkeeper and has completed the coursework to become a Certified Professional Organizer. Her bookkeeping background is a real advantage with paperwork: she can help you sort out which financial records to keep and what can safely be shredded.</p>
            <p>Her goal is simple: help you streamline your home and workspace so you have more time and energy for the things you enjoy. Reducing stress, saving time and finding peace at home is what Key 2 Organizing is all about.</p>
            <div className="hero__btns"><ConsultButton /><Link to="/services" className="btn btn--outline">See services</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section__head section__head--center"><h2 className="section__title">What working with Vicki feels like</h2></div>
          <div className="values">
            {values.map(([icon, t, d], i) => (
              <Reveal key={t} className="value" delay={i * 80}><span className="svc-card__icon"><Icon name={icon} /></span><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="section__title">Who Vicki helps</h2>
            <ul className="ticks">{whoFor.map(w => <li key={w}><Icon name="check" /> {w}</li>)}</ul>
          </div>
          <Photo src={img.homeMountain} alt="Beautiful homes on a hillside with mountains behind" w={900} h={620} className="rounded" />
        </div>
      </section>

      <ReviewsSection limit={3} />
      <CtaBand />
    </>
  )
}
