import PageHero from './PageHero.jsx'
import { business } from '../data/business.js'
import ContactForm from '../components/ContactForm.jsx'
import { RatingBadge } from '../components/sections.jsx'
import { Icon } from '../components/ui.jsx'

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Contact', '/contact']]} eyebrow="Contact"
        title="Book your free consultation"
        lead="Tell Vicki a little about your space and she’ll call you for a free phone consultation." />
      <section className="section">
        <div className="container contact">
          <div className="card">
            <ContactForm source="Contact page" />
          </div>
          <aside className="contact__side">
            <div className="card">
              <h2 className="card__title">Talk to Vicki</h2>
              <address>
                <a href={business.phoneHref} className="contact__big"><Icon name="phone" /> {business.phone}</a>
                <a href={business.smsHref}><Icon name="sms" /> Send a text</a>
                <span><Icon name="clock" /> {business.hoursText}</span>
                <span><Icon name="pin" /> {business.legalName}<br />{business.city}, {business.region} {business.zip}</span>
              </address>
              <RatingBadge />
            </div>
            <div className="card card--lavender">
              <h3>How it works</h3>
              <p>{business.consultNote}</p>
              <p className="small">{business.travelNote}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
