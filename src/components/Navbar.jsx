import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Logo, Icon } from './ui.jsx'

const links = [
  ['/about', 'About Vicki'],
  ['/reviews', 'Reviews'],
  ['/service-areas', 'Service Areas'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setSvcOpen(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.classList.toggle('menu-open', open) }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__top">
        <div className="container nav__top-inner">
          <span><Icon name="pin" /> Durango, CO &amp; the Four Corners</span>
          <a href={business.phoneHref}><Icon name="phone" /> {business.phone}</a>
        </div>
      </div>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label={`${business.name} home`}><Logo /></Link>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <div className={`nav__dd ${svcOpen ? 'is-open' : ''}`}
            onMouseEnter={() => setSvcOpen(true)} onMouseLeave={() => setSvcOpen(false)}>
            <NavLink to="/services" className="nav__dd-link">Services</NavLink>
            <button className="nav__dd-toggle" aria-expanded={svcOpen} aria-label="Show services"
              onClick={() => setSvcOpen(o => !o)}><Icon name="chevron" /></button>
            <div className="nav__menu">
              {services.map(s => (
                <Link key={s.slug} to={`/services/${s.slug}`}><Icon name={s.icon} /> {s.name}</Link>
              ))}
            </div>
          </div>
          {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          <Link to="/contact" className="btn btn--purple nav__mobile-cta">Book Your Free Consultation</Link>
        </nav>
        <Link to="/contact" className="btn btn--purple nav__cta">Free Consultation</Link>
        <button className="nav__burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          onClick={() => setOpen(o => !o)}><Icon name={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
  )
}
