# Key 2 Organizing — website refresh

A rebuild of key2organizing.com for Vicki Taylor (The Key to Organizing, LLC, Durango, CO).
Same pages and services as her current site, with the new logo, her purple-jacket photo and a brighter design.

React + Vite, prerendered to static HTML for every page (`npm run build`), deployed on Vercel.

## What's on the site
- Home, Services, one page per service, About Vicki, Reviews, Service Areas (6 town pages), FAQ, Contact, 404.
- **Services (same six as before):** Kitchen & Pantry, Closet Organizing, Whole Home Organizing, Home Office, Bedrooms,
  and **Unpacking & Setup**, which replaces "Packing & Unpacking". Old Wix links redirect to the new pages (`vercel.json`).
- **Live Google reviews:** pages ship with her 8 real Google reviews (`src/data/reviews.js`). In the browser the site
  fetches `/reviews.json`, a rewrite to the ReviewSend server (`/site/<id>/reviews.json`), which serves her latest
  4–5 star reviews from the review sync. Until that endpoint is deployed the baked reviews show.
- **AEO:** FAQ answers on every page with FAQPage schema, LocalBusiness/Service/Review schema, `llms.txt` and
  `llms-full.txt`, robots.txt welcoming AI crawlers, and the live `/questions` page from the ReviewSend CRM (27 approved FAQs).
- Signature animation: the logo's four puzzle pieces fit together as you scroll through "How it works", then the key slides in.
- Leave-site popup and a mobile call/text bar.

## To confirm with Vicki before launch
- [ ] **Contact form** is in demo mode (sends nothing). Set `FORM_ENDPOINT` in `src/components/ContactForm.jsx` once she
      picks where leads go (her email or ReviewSend).
- [ ] **Consultation wording:** her old site says "free consultation" and also "$50 one-hour in-home consultation, credited
      to the project". The site says: free phone consultation, then the $50 in-home consult comes off the final payment.
- [ ] **Credentials:** the site says she is a certified bookkeeper and "completed the coursework to become a Certified
      Professional Organizer", as on her About page.
- [ ] **Gallery:** her before/after photos (teen bedroom, home office) weren't carried over. `/gallery` redirects to Services.
      Send them and we'll add a gallery.
- [ ] **Photos:** room photos are Unsplash stock (free license), served from Unsplash's CDN (`src/data/images.js`).
- [ ] **Domain:** when key2organizing.com points here, add `{"6ed99d8b-976a-4fdf-9dd9-1acc82fe01b7": {"url": "https://www.key2organizing.com/questions"}}`
      to `crm_settings.faq_pages` so her FAQ Google posts link to it.
