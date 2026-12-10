import { Link } from 'react-router-dom'
import { business } from '../data/business.js'
import { serviceBySlug } from '../data/services.js'
import { generalFaqs, whoFor } from '../data/content.js'
import { img } from '../data/images.js'
import { ServiceGrid, ReviewsSection, CtaBand, PuzzleSteps, AreasStrip, RatingBadge } from '../components/sections.jsx'
import { Reveal, Photo, Faq, Icon, ConsultButton, CallButton } from '../components/ui.jsx'

export default function Home() {
  const unpack = serviceBySlug['unpacking-setup']
  return (
    <>
      <section className="hero">
        <picture className="hero__bg">
          <source media="(max-width: 700px)" srcSet="/images/vicki-taylor-kitchen-1200.webp" />
          <img src="/images/vicki-taylor-kitchen.webp" alt="Vicki Taylor, professional home organizer, in a bright, organized white kitchen"
            width="2061" height="763" fetchpriority="high" />
        </picture>
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1>A calm, organized home, built around your life.</h1>
            <p className="hero__lead">Vicki Taylor helps Durango families create simple, beautiful systems for kitchens, closets, offices and whole homes, so you can enjoy “stress-less” living.</p>
            <div className="hero__btns">
              <ConsultButton />
              <CallButton />
            </div>
            <RatingBadge className="hero__rating" />
          </div>
        </div>
      </section>

      <section className="section intro">
        <div className="container intro__grid">
          <Reveal className="intro__copy">
            <p className="eyebrow">Welcome</p>
            <h2 className="section__title">Looking for the key to more joy and tranquility?</h2>
            <p className="lead">Imagine opening every cabinet and closet and knowing exactly what’s inside. Organization isn’t about perfection. It’s about making life easier, reducing stress and finding peace at home.</p>
            <p>Vicki works beside you at a comfortable, judgment-free pace. You decide what stays. She brings 25 years of bookkeeping precision, a trained organizer’s eye and simple daily routines that fit the way you live.</p>
            <ul className="ticks">
              {whoFor.map(w => <li key={w}><Icon name="check" /> {w}</li>)}
            </ul>
          </Reveal>
          <Reveal className="intro__photos" delay={120}>
            <Photo src={img.pantryWhite} alt="Organized white pantry shelves with matching containers" w={700} h={860} className="intro__p1" sizes="(max-width: 900px) 60vw, 30vw" />
            <Photo src={img.closetWood} alt="Large walk-in closet with wood floors and neatly arranged clothing" w={600} h={600} className="intro__p2" sizes="(max-width: 900px) 45vw, 22vw" />
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="svc-title">
        <div className="container">
          <div className="section__head section__head--center">
            <p className="eyebrow">Services</p>
            <h2 id="svc-title" className="section__title">How Vicki can help</h2>
            <p className="lead">Every project is planned around your home and priced by the project, from a single closet to the whole house.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <section className="section feature">
        <div className="container feature__grid">
          <Reveal className="feature__img">
            <Photo src={img.kitchenMarble} alt="Bright kitchen with marble counters and white cabinets, fully set up" w={900} h={700} />
            <span className="feature__tag"><Icon name="box" /> New service</span>
          </Reveal>
          <Reveal className="feature__copy" delay={120}>
            <p className="eyebrow">{unpack.name}</p>
            <h2 className="section__title">Moved in? Live in your home, not in boxes.</h2>
            <p className="lead">Vicki unpacks and sets up your new home with real systems, and can have your kitchen and pantry completely set up in just one day.</p>
            <p>Families relocating to Durango, seniors moving somewhere smaller, anyone who would rather spend move week settling in: step into an immaculate, fully functional home.</p>
            <div className="hero__btns">
              <Link to={`/services/${unpack.slug}`} className="btn btn--purple">About Unpacking &amp; Setup</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PuzzleSteps />

      <section className="section section--cream meet">
        <div className="container meet__grid">
          <Reveal className="meet__img">
            <img src="/images/vicki-taylor-portrait.webp" alt="Vicki Taylor, owner of Key 2 Organizing, wearing a purple jacket and a gold key necklace" width="720" height="723" loading="lazy" />
          </Reveal>
          <Reveal className="meet__copy" delay={120}>
            <p className="eyebrow">Meet your organizer</p>
            <h2 className="section__title">Hi, I’m Vicki.</h2>
            <p className="lead">I spent 25 years as a bookkeeper and organized every office I ever worked in. Helping friends and family bring order to their homes showed me what I love most.</p>
            <p>Today I help Durango families, seniors, busy professionals and business owners create homes that feel peaceful and work for real life. I’ll never judge, and I’ll never make you get rid of anything. We go at your pace, and every system is built around you.</p>
            <Link to="/about" className="btn btn--outline">More about Vicki</Link>
          </Reveal>
        </div>
      </section>

      <ReviewsSection />

      <section className="section" aria-labelledby="home-faq">
        <div className="container narrow">
          <div className="section__head section__head--center">
            <p className="eyebrow">Questions</p>
          </div>
          <Faq items={generalFaqs.slice(0, 6)} title="Common questions" id="home-faq" open={1} />
          <div className="center-row"><Link to="/faq" className="btn btn--outline">See all questions</Link></div>
        </div>
      </section>

      <AreasStrip />
      <CtaBand />
    </>
  )
}
