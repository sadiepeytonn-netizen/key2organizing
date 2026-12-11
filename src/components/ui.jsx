import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { business } from '../data/business.js'

/* ---------- Logo: the key-and-puzzle mark with the wordmark set in type ---------- */
export function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo--${size}`}>
      <img src="/logo-mark-120.webp" alt="" width="120" height="151" />
      <span className="logo__word">
        <span className="logo__name">Key <b>2</b> Organizing</span>
        <span className="logo__tag">{business.tagline}</span>
      </span>
    </span>
  )
}

export function Stars({ n = 5, label = true }) {
  return (
    <span className="stars" role={label ? 'img' : undefined} aria-label={label ? `${n} out of 5 stars` : undefined} aria-hidden={label ? undefined : true}>
      {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className={i < n ? '' : 'is-off'} />)}
    </span>
  )
}

/* ---------- Reveal-on-scroll. Content is visible without JS (SEO-safe). ---------- */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>{children}</Tag>
}

/* ---------- Unsplash photo with responsive sizes ---------- */
export function Photo({ src, alt, w = 1200, h, sizes = '(max-width: 900px) 100vw, 50vw', className = '', eager = false }) {
  const widths = [480, 800, 1200, 1600, 2000, 2600].filter(x => x <= Math.max(w, 800))
  const ratio = h ? h / w : null
  return (
    <img className={className} alt={alt} src={src(w, h)} loading={eager ? 'eager' : 'lazy'} decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      srcSet={widths.map(x => `${src(x, ratio ? Math.round(x * ratio) : undefined)} ${x}w`).join(', ')}
      sizes={sizes} width={w} height={h || Math.round(w * 0.66)} />
  )
}

export function CallButton({ className = 'btn btn--outline', label }) {
  return <a href={business.phoneHref} className={className}><Icon name="phone" /> {label || business.phone}</a>
}

export function ConsultButton({ className = 'btn btn--purple', label = 'Book Your Free Consultation' }) {
  return <Link to="/contact" className={className}>{label}</Link>
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map(([name, to], i) => (
          <li key={to}>{i < items.length - 1 ? <Link to={to}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function Faq({ items, title = 'Frequently asked questions', id = 'faq-title', open = 0 }) {
  return (
    <section className="faq" aria-labelledby={id}>
      {title && <h2 id={id} className="section__title">{title}</h2>}
      <div className="faq__list">
        {items.map(([q, a], i) => (
          <details key={q} className="faq__item" open={i < open}>
            <summary><h3>{q}</h3><span className="faq__plus" aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ---------- Icons (inline SVG, no external requests) ---------- */
const paths = {
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  sms: 'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  google: 'M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  kitchen: 'M5 3h14v18H5zM5 10h14M9 6v1M9 13v3',
  closet: 'M4 3h16v18H4zM12 3v18M9.5 11v2M14.5 11v2',
  home: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5',
  office: 'M3 18h18M5 18V8h14v10M9 8V5h6v3M8 12h8',
  bed: 'M3 18v-7h18v7M3 14h18M6 11V8h5v3M3 18v2M21 18v2',
  box: 'M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  key: 'M7.5 14a3.5 3.5 0 1 1 3.3-4.6H21v3h-2v2h-3v-2h-5.2A3.5 3.5 0 0 1 7.5 14z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
}
export function Icon({ name, className = '' }) {
  const filled = ['phone', 'pin', 'google', 'star'].includes(name)
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
