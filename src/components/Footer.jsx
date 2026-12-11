import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { Icon } from './ui.jsx'
import { RatingBadge } from './sections.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src="/logo-600.webp" alt="Key 2 Organizing – Organize. Simplify. Thrive." width="600" height="651" loading="lazy" />
          <RatingBadge className="rating-badge--light" />
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map(s => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Learn more</h3>
          <ul>
            <li><Link to="/about">About Vicki</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><a href="/questions">More questions answered</a></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
          <h3 className="mt">Service areas</h3>
          <ul>{areas.map(a => <li key={a.slug}><Link to={`/service-areas/${a.slug}`}>{a.name}, {a.state}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Get in touch</h3>
          <address>
            <a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a>
            <a href={business.smsHref}><Icon name="sms" /> Text Vicki</a>
            <span><Icon name="clock" /> {business.hoursText}</span>
            <span><Icon name="pin" /> {business.city}, {business.region} {business.zip}</span>
          </address>
          <Link to="/contact" className="btn btn--purple">Book Your Free Consultation</Link>
          <ul className="mt">
            <li><a href={business.googleMapsUrl} target="_blank" rel="noopener">Find us on Google</a></li>
            <li><a href={business.googleWriteReviewUrl} target="_blank" rel="noopener">Leave a Google review</a></li>
          </ul>
          <img className="footer__badge" src="/images/iapo-member-badge.webp" width="360" height="360" loading="lazy"
            alt="International Association of Professional Organizers (IAPO) member seal" />
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {business.legalName} · {business.city}, {business.region}</span>
        <span>{business.tagline}</span>
      </div>
    </footer>
  )
}
