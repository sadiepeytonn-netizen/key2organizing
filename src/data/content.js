import { business } from './business.js'

// Vicki's FAQ page, kept in her words where possible and tightened for AI answer engines:
// each answer starts with the direct answer in its first sentence.
export const generalFaqs = [
  ['What does a professional organizer do?', 'A professional organizer makes your home more functional and daily life easier. Vicki Taylor sorts and declutters with you, sets up storage, and builds simple, low-maintenance systems for kitchens, closets, bedrooms, offices and whole homes, plus unpacking and setup after a move and help with downsizing.'],
  ['Will you make me get rid of my things?', 'No. You stay in control of every decision. Vicki works alongside you, guiding and asking helpful questions, and the focus is always on keeping what matters to you.'],
  ['How much does a professional organizer cost in Durango?', `Every project is priced by the project, based on its scope, whether that’s one closet or a whole home. ${business.consultNote} You get a written estimate within 1 to 5 business days of your consultation.`],
  ['What should I expect at the initial consultation?', 'The in-home consultation lasts about an hour. Vicki tours your space, talks through your needs and priorities, and builds a focused plan for your sessions with flexible scheduling.'],
  ['How long will my project take?', 'It depends on the size of the space, how many items there are, how quickly decisions get made and how much support you want. Some projects take a few hours and others take several sessions. Vicki gives you an estimate at your consultation.'],
  ['How many hours does it take to organize each room?', 'Typical ranges: bathroom 2–6 hours, bedroom 4–10, closet 3–15, craft room 6–14+, family room 4–10, kitchen 6–12, pantry only 2–6, laundry room 3–6, mudroom 2–4, office 6–20+, and playroom or game room 4–15+.'],
  ['How are sessions scheduled and paid?', 'Sessions are usually scheduled in 4 to 6 hour blocks, and longer days are available on request. A signed contract and deposit reserve your dates. For projects with several sessions, the payment schedule is set at your second consultation.'],
  ['Do I need to buy organizing products?', 'Not necessarily. Vicki starts by clearing out excess and using the containers and baskets you already own. If you want new products, she recommends options that fit your style and your budget.'],
  ['Can you help with moving and downsizing?', 'Yes. Vicki’s Unpacking & Setup service gets your new home working fast, with your kitchen and pantry unpacked and set up in as little as one day. She also helps you simplify when downsizing.'],
  ['Do you work with busy families and professionals?', 'Yes. Many of Vicki’s clients are balancing work, children, schedules and everyday responsibilities.'],
  ['Is organizing confidential?', 'Yes. Your privacy is extremely important, and every situation is handled respectfully and confidentially.'],
  ['What areas of the home do you organize?', 'Kitchens, pantries, closets, bedrooms, bathrooms, craft rooms, game rooms, playrooms, storage spaces and home offices, as well as whole homes.'],
  ['What are the benefits of getting organized?', 'Less stress, saved time, more energy and productivity, and better sleep.'],
  ['What areas do you serve?', `Durango, CO, including South Dalton Ranch and the Glacier Club, and the surrounding area, including Bayfield, Ignacio and Pagosa Springs, CO, and Farmington and Aztec, NM. ${business.travelNote}`],
]

export const steps = [
  { n: 1, title: 'Free phone call', text: 'Tell Vicki what’s going on and what you’d love to change. No pressure, no judgment.' },
  { n: 2, title: 'In-home consultation', text: 'About an hour together in your space. Vicki listens, tours the rooms and builds your plan.' },
  { n: 3, title: 'Organize together', text: 'Sessions of 4 to 6 hours. You make every decision; Vicki brings the plan and the systems.' },
  { n: 4, title: 'Enjoy a stress-less home', text: 'Simple systems built around your life, easy to keep up for the long run.' },
]

export const whoFor = [
  'Homeowners clearing excess and reclaiming space',
  'Families getting ready for a move or settling into a new home',
  'Seniors and their loved ones downsizing',
  'Remote workers and business owners who need a working office',
  'Busy professionals balancing work, kids and schedules',
]
