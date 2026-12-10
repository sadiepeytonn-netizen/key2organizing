import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { services } from '../data/services.js'
import { business, areas } from '../data/business.js'
import { steps } from '../data/content.js'
import { useGoogleReviews } from './LiveReviews.jsx'
import { Icon, Reveal, Stars, Photo, ConsultButton, CallButton } from './ui.jsx'

export function ServiceGrid({ items = services, headingLevel = 'h3' }) {
  const H = headingLevel
  return (
    <div className="svc-grid">
      {items.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 3) * 80}>
          <Link to={`/services/${s.slug}`} className="svc-card">
            <span className="svc-card__img"><Photo src={s.image} alt={s.alt} w={800} h={560} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" /></span>
            <span className="svc-card__body">
              <span className="svc-card__icon"><Icon name={s.icon} /></span>
              <H>{s.name}</H>
              <p>{s.short}</p>
              <span className="svc-card__more">Learn more <Icon name="arrow" /></span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

export function RatingBadge({ className = '' }) {
  const { rating, count } = useGoogleReviews()
  return (
    <a className={`rating-badge ${className}`} href={business.googleMapsUrl} target="_blank" rel="noopener">
      <Icon name="google" className="rating-badge__g" />
      <strong>{rating.toFixed(1)}</strong>
      <Stars n={Math.round(rating)} />
      <span>{count} Google reviews</span>
    </a>
  )
}

const fmtDate = d => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '')

export function ReviewCard({ r, clamp = true }) {
  return (
    <figure className={`review ${clamp ? 'review--clamp' : ''}`}>
      <div className="review__top"><Stars n={r.rating} /><Icon name="google" className="review__g" /></div>
      <blockquote>{r.text.split('\n').map((p, i) => <p key={i}>{p}</p>)}</blockquote>
      <figcaption>
        <span className="review__avatar" aria-hidden="true">{r.name[0]}</span>
        <span><strong>{r.name}</strong><small>Google review{r.date ? ` · ${fmtDate(r.date)}` : ''}</small></span>
      </figcaption>
    </figure>
  )
}

export function ReviewsSection({ limit = 6, title = 'Kind words from Vicki’s clients' }) {
  const { reviews } = useGoogleReviews()
  return (
    <section className="section section--lavender" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section__head section__head--center">
          <p className="eyebrow">Google reviews</p>
          <h2 id="reviews-title" className="section__title">{title}</h2>
          <RatingBadge />
        </div>
        <div className="reviews-grid">
          {reviews.slice(0, limit).map((r, i) => <Reveal key={r.name + r.date} delay={(i % 3) * 80}><ReviewCard r={r} /></Reveal>)}
        </div>
        <div className="center-row">
          <Link to="/reviews" className="btn btn--outline">Read all reviews</Link>
          <a href={business.googleWriteReviewUrl} className="link-quiet" target="_blank" rel="noopener">Worked with Vicki? Leave a review</a>
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Ready to trade the stress for serenity?', text = 'A peaceful, functional home is closer than you think. Start with a free phone consultation.' }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <img src="/logo-mark-180.webp" alt="" width="90" height="113" className="cta-band__mark" loading="lazy" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__btns">
          <ConsultButton className="btn btn--white" />
          <CallButton className="btn btn--ghost-light" label={`Call ${business.phone}`} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Signature animation: the logo's four puzzle pieces fit together, one per step,
   then the key slides in. Without JavaScript the finished puzzle shows. ---------- */
const pieces = [
  { cls: 'p1', fill: '#7f9a4f', d: 'M8 8H96V48.45A11 11 0 1 1 96 63.55V96H62A14 14 0 1 0 34 96H8Z' },
  { cls: 'p2', fill: '#f4e78c', d: 'M104 8H192V96H158A14 14 0 1 0 130 96H104V70A14 14 0 1 0 104 42Z' },
  { cls: 'p3', fill: '#cdc5ef', d: 'M8 104H40.45A11 11 0 1 1 55.55 104H96V130A14 14 0 1 0 96 158V192H8Z' },
  { cls: 'p4', fill: '#dcebc6', d: 'M104 104H136.45A11 11 0 1 1 151.55 104H192V192H104V151.55A11 11 0 1 1 104 136.45Z' },
]

export function PuzzleSteps() {
  const [active, setActive] = useState(-1)
  const refs = useRef([])
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const i = Number(e.target.dataset.i)
        if (e.isIntersecting) setActive(a => Math.max(a, i))
      })
    }, { rootMargin: '0px 0px -35% 0px', threshold: 0.4 })
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <section className="section puzzle" aria-labelledby="how-title">
      <div className="container puzzle__grid">
        <div className="puzzle__copy">
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="section__title">Every piece, in its place</h2>
          <p className="lead">Organizing with Vicki is simple and judgment-free. You make every decision, she brings the plan, the experience and the systems.</p>
          <ol className="puzzle__steps">
            {steps.map((s, i) => (
              <li key={s.n} ref={el => (refs.current[i] = el)} data-i={i} className={active >= i ? 'is-on' : ''}>
                <span className="puzzle__n" aria-hidden="true">{s.n}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          <ConsultButton />
        </div>
        <div className="puzzle__art" aria-hidden="true">
          <svg viewBox="-10 -40 220 260" className={`puzzle__svg step-${active}`}>
            {pieces.map((p, i) => (
              <path key={p.cls} className={`pz ${p.cls} ${active >= i ? 'is-in' : ''}`} d={p.d} fill={p.fill} />
            ))}
            <g className={`pz-key ${active >= 3 ? 'is-in' : ''}`}>
              <g fill="none" stroke="#6b2a8f" strokeWidth="9">
                <circle cx="100" cy="-6" r="15" /><circle cx="84" cy="12" r="15" /><circle cx="116" cy="12" r="15" />
              </g>
              <rect x="94" y="26" width="12" height="160" rx="6" fill="#6b2a8f" />
              <rect x="88" y="92" width="24" height="9" rx="4.5" fill="#55207a" />
              <path d="M94 150h-26v12h8v8h-8v12h26z" fill="#6b2a8f" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}

export function AreasStrip() {
  return (
    <section className="section section--lavender" aria-labelledby="areas-title">
      <div className="container areas-strip">
        <div>
          <p className="eyebrow">Where Vicki works</p>
          <h2 id="areas-title" className="section__title">Serving Durango and the Four Corners</h2>
          <p className="lead">{business.travelNote}</p>
          <Link to="/service-areas" className="btn btn--outline">See all service areas</Link>
        </div>
        <ul className="areas-list">
          {areas.map(a => (
            <li key={a.slug}><Link to={`/service-areas/${a.slug}`}><Icon name="pin" /> {a.name}, {a.state}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
