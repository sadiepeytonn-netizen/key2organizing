import PageHero from './PageHero.jsx'
import { business } from '../data/business.js'
import { useGoogleReviews } from '../components/LiveReviews.jsx'
import { ReviewCard, CtaBand, RatingBadge } from '../components/sections.jsx'
import { Reveal } from '../components/ui.jsx'

export default function ReviewsPage() {
  const { reviews, rating, count } = useGoogleReviews()
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Reviews', '/reviews']]} eyebrow="Google reviews"
        title={`${rating.toFixed(1)} stars from ${count} Google reviews`}
        lead="Real words from Vicki’s clients in Durango and the Four Corners, straight from Google.">
        <RatingBadge />
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="reviews-masonry">
            {reviews.map((r, i) => <Reveal key={r.name + r.date} delay={(i % 2) * 80}><ReviewCard r={r} clamp={false} /></Reveal>)}
          </div>
          <div className="center-row">
            <a href={business.googleMapsUrl} className="btn btn--outline" target="_blank" rel="noopener">See reviews on Google</a>
            <a href={business.googleWriteReviewUrl} className="btn btn--purple" target="_blank" rel="noopener">Leave a review</a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
