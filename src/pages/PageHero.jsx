import { Breadcrumbs, Photo } from '../components/ui.jsx'

export default function PageHero({ crumbs, eyebrow, title, lead, image, alt, children }) {
  return (
    <section className={`page-hero ${image ? 'page-hero--img' : ''}`}>
      {image && <div className="page-hero__bg"><Photo src={image} alt={alt || ''} w={1600} h={700} sizes="100vw" eager /></div>}
      <div className="container page-hero__inner">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
