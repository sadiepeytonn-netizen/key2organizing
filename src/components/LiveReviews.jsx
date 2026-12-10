import { useEffect, useState } from 'react'
import { reviews as baked } from '../data/reviews.js'
import { business } from '../data/business.js'

// Live Google reviews. Pages are prerendered with the reviews in src/data/reviews.js so search
// engines and AI tools see them. In the browser we ask /reviews.json (a Vercel rewrite to the
// ReviewSend server, which syncs Vicki's Google reviews every 30 minutes) and swap in the latest.
// If that call fails, the baked reviews stay. Only 4- and 5-star reviews with text are shown.
const initial = { rating: business.googleRating, count: business.googleReviewCount, reviews: baked, live: false }
let cache = null
let pending = null

function load() {
  if (cache) return Promise.resolve(cache)
  if (!pending) {
    pending = fetch('/reviews.json', { headers: { Accept: 'application/json' } })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(d => {
        const list = (d.reviews || [])
          .filter(r => r.rating >= 4 && String(r.text || '').trim())
          .map(r => ({ name: r.name, rating: r.rating, text: r.text, date: String(r.date || '').slice(0, 10) }))
        cache = {
          rating: Number(d.rating) || initial.rating,
          count: Number(d.count) || initial.count,
          reviews: list.length ? list : baked,
          live: list.length > 0,
        }
        return cache
      })
      .catch(() => { cache = initial; return cache })
  }
  return pending
}

export function useGoogleReviews() {
  const [data, setData] = useState(cache || initial)
  useEffect(() => {
    let on = true
    load().then(d => { if (on) setData(d) })
    return () => { on = false }
  }, [])
  return data
}
