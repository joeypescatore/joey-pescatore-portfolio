// Every page that gets its own link preview (OG image + tags). The home page
// uses index.html. Every page shares the one static image public/og-image.jpg
// (the old per-page generated PNGs in public/og/ are no longer referenced).
//
// Adding a new article or case study? Add an entry here, add a matching
// rewrite in vercel.json, then run `node scripts/generate-og.mjs`.
// `npm run build` fails if a post or case-study slug is missing here.

export const SITE = 'https://www.joeypescatore.com'

export const pages = [
  {
    path: '/writing/proximity-thinking',
    file: 'writing/proximity-thinking',
    ogTitle: 'Proximity Thinking',
    title: 'Proximity Thinking (The Things We Let In Our Heads) | Joey Pescatore',
    description:
      'How the world we see online gets mistaken for the world as it is, and a habit for building a filter between what you see and what you believe.',
    image: '/og-image.jpg?v=6',
  },
  {
    path: '/eventual',
    file: 'eventual',
    ogTitle: 'Simplifying Complex Pricing Models',
    title: 'Simplifying Complex Pricing Models | Joey Pescatore',
    description: 'Case study: product design at Eventual, where Joey was the founding product designer.',
    image: '/og-image.jpg?v=6',
  },
  {
    path: '/wavform',
    file: 'wavform',
    ogTitle: 'Reinventing How Fans Find & Review Music',
    title: 'Reinventing How Fans Find & Review Music | Joey Pescatore',
    description: 'Case study: Wavform, a music rating and review app Joey designed and founded.',
    image: '/og-image.jpg?v=6',
  },
]
