import { Link } from 'react-router-dom'
import PageHero from './PageHero.jsx'
import { ServiceGrid } from '../components/sections.jsx'

export default function NotFound() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Page not found', '/404']]} title="This page has been put away somewhere"
        lead="We couldn’t find that page. Try one of these instead.">
        <div className="hero__btns"><Link to="/" className="btn btn--purple">Go home</Link></div>
      </PageHero>
      <section className="section"><div className="container"><ServiceGrid /></div></section>
    </>
  )
}
