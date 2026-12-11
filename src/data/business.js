// Facts come from Vicki's current website (key2organizing.com), her Google Business Profile
// and the ReviewSend CRM. Anything marked TODO in README.md needs her OK before launch.
export const SITE_URL = 'https://www.key2organizing.com'

// ReviewSend client id: /questions (live FAQ page) and /reviews.json (live Google reviews)
// are rewrites in vercel.json to the ReviewSend server for this id.
export const REVIEWSEND_ID = '6ed99d8b-976a-4fdf-9dd9-1acc82fe01b7'

export const business = {
  name: 'Key 2 Organizing',
  legalName: 'The Key to Organizing, LLC',
  owner: 'Vicki Taylor',
  ownerTitle: 'Professional Home Organizer',
  tagline: 'Organize. Simplify. Thrive.',
  phone: '(970) 335-9270',
  phoneHref: 'tel:+19703359270',
  smsHref: 'sms:+19703359270',
  city: 'Durango',
  region: 'CO',
  zip: '81301',
  geo: { lat: 37.2753, lng: -107.8801 },
  hoursText: 'Mon–Fri, 9 AM–5 PM · by appointment',
  hours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' }],
  googleRating: 5.0,
  googleReviewCount: 8,
  googleMapsUrl: 'https://maps.google.com/maps?cid=1919519662089407698',
  googleWriteReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJhQoU3Iqc54wR0ow3bvaAoxo',
  travelNote: 'The first 60 minutes of travel each way are included. Homes more than 60 minutes from Durango have a travel fee of $40 per hour.',
  consultNote: 'Start with a free phone consultation. The one-hour in-home consultation is $50, and that $50 comes off your final project payment if you hire Vicki for the project.',
}

// Towns from her Google Business Profile service area.
export const areas = [
  { slug: 'durango-co', name: 'Durango', state: 'CO', county: 'La Plata County', home: true,
    blurb: 'Home base. Vicki lives and works in Durango, from downtown and the Animas Valley to South Dalton Ranch, the Glacier Club, Edgemont, Durango West and the Florida Mesa.' },
  { slug: 'bayfield-co', name: 'Bayfield', state: 'CO', county: 'La Plata County',
    blurb: 'A short drive east of Durango, so there is no travel fee for Bayfield, Gem Village or the homes around Vallecito.' },
  { slug: 'ignacio-co', name: 'Ignacio', state: 'CO', county: 'La Plata County',
    blurb: 'Southeast of Durango in La Plata County, well inside the included travel time.' },
  { slug: 'pagosa-springs-co', name: 'Pagosa Springs', state: 'CO', county: 'Archuleta County',
    blurb: 'Vicki regularly works in Pagosa Springs. Ask on your free phone call how travel works for your address.' },
  { slug: 'farmington-nm', name: 'Farmington', state: 'NM', county: 'San Juan County',
    blurb: 'Vicki serves Farmington and the San Juan County towns around it, including Kirtland, Flora Vista and Bloomfield.' },
  { slug: 'aztec-nm', name: 'Aztec', state: 'NM', county: 'San Juan County',
    blurb: 'South of the state line on Highway 550, with Cedar Hill, La Boca and Spencerville nearby.' },
]
export const neighborhoods = ['South Dalton Ranch', 'Glacier Club']
export const moreTowns = ['Kirtland, NM', 'Bloomfield, NM', 'Flora Vista, NM', 'Cedar Hill, NM', 'La Boca, CO', 'Spencerville, NM']
export const areaBySlug = Object.fromEntries(areas.map(a => [a.slug, a]))
