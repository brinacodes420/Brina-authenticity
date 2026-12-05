export type Tone = 'emerald' | 'milk' | 'pistachio' | 'burgundy' | 'peach'

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'products', label: 'My Craft' },
  { id: 'work', label: 'Selected Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'faqs', label: 'FAQ' },
] as const

export const NAV_SECTION_IDS: string[] = [...NAV_LINKS.map((l) => l.id), 'contact']

export const MARQUEE_WORDS = ['Built to solve','Designed to last']

export const ABOUT_STATEMENT =
  "I don't just write code. I turn *imagination* into experiences, ideas into *interfaces*, and possibilities into *digital* *realities*. I bring creativity, thoughtful design and *technology* together to build digital experiences that are purposeful, intuitive and meaningful."

export const STATS = [
  { value: 10, suffix: '', label: 'Years of craft' },
  { value: 86, suffix: '', label: 'Launches shipped' },
  { value: 31, suffix: '', label: 'Countries reached' },
  { value: 94, suffix: '%', label: 'Clients who return' },
]

export interface Offering {
  id: string
  title: string
  kicker: string
  summary: string
  items: string[]
  timeline: string
  tone: Tone
}


export const OFFERINGS = [
  {
    id: 'brand',
    title: 'Brand Identity',
    kicker: 'Building identities with meaning and character.',
    summary:
      'I bring together visual direction, colour, typography and thoughtful design to create identities that feel distinctive, consistent and recognisable.',
    items: [
      'Visual identity design',
      'Logo and mark design',
      'Colour and typography systems',
      'Brand guidelines',
    ],
    timeline: '4–6 weeks',
    tone: 'emerald',
  },
  {
    id: 'interface',
    title: 'Interface Design',
    kicker: 'Digital experiences designed with intention.',
    summary:
      'I design and build digital interfaces that balance visual appeal with clarity, usability and function.',
    items: [
      'Portfolio and business websites',
      'Web application interfaces',
      'Responsive UI design',
      'Interactive prototypes',
    ],
    timeline: '6–10 weeks',
    tone: 'milk',
  },
  {
    id: 'motion',
    title: 'Motion & 3D',
    kicker: 'Giving digital experiences another dimension.',
    summary:
      'I explore motion, depth and interaction to create digital experiences that feel immersive, expressive and memorable.',
    items: [
      'Interactive web experiences',
      'Motion and micro-interactions',
      '3D and visual effects',
      'Creative animations',
    ],
    timeline: '3–5 weeks',
    tone: 'pistachio',
  },
  {
    id: 'direction',
    title: 'Creative Direction',
    kicker: 'Turning possibilities into clear ideas.',
    summary:
      'I bring structure to creative ideas, shaping the direction, experience and details before they become a finished digital product.',
    items: [
      'Creative concept development',
      'UX and visual direction',
      'Experience planning',
      'Design refinement',
    ],
    timeline: '1–2 weeks',
    tone: 'burgundy',
  },
] as const



export interface Step {
  number: string
  title: string
  kicker: string
  body: string
}

export const STEPS: Step[] = [
  {
    number: '01',
    kicker: 'STAGE ONE',
    title: 'Discovery & Planning',
    body:
      'We start by understanding your idea, your goals and the people you want to reach. We define the product requirements, identify its essential features and establish a clear direction for the project.',
  },
  {
    number: '02',
    kicker: 'STAGE TWO',
    title: 'Design & Prototyping',
    body:
      'We turn the project direction into a considered digital experience. Through user journeys, wireframes, visual interfaces and interactive prototypes, we shape how the product will look, feel and work.',
  },
  {
    number: '03',
    kicker: 'STAGE THREE',
    title: 'Development & Testing',
    body:
      'We bring the approved designs to life through development. Functionality is built, integrations are connected and the product is tested across devices to refine its usability, performance and reliability.',
  },
  {
    number: '04',
    kicker: 'STAGE FOUR',
    title: 'Deployment & Launch',
    body:
      'We prepare the production environment, configure hosting and domains, deploy the finished product and verify its functionality. Your digital experience is ready to go live.',
  },
]


export type Category = 'Brand' | 'Product' | 'Motion'

export interface Project {
  id: string
  title: string
  client: string
  category: Category
  year: string
  tone: Tone
  blurb: string
  role: string[]
  outcome: string
  stats: { label: string; value: string }[]
}

export const PROJECTS: Project[] = [
  {
    id: 'cacao',
    title: 'Cacao & Co.',
    client: 'Bean-to-bar chocolate maker',
    category: 'Brand',
    year: '2026',
    tone: 'milk',
    blurb: 'A full identity for a bean-to-bar maker, from the glossy wordmark to the foil-stamped wrappers.',
    role: ['Naming', 'Identity', 'Packaging'],
    outcome:
      'The new identity moved Cacao & Co. from three regional stockists to national retail in nine months, with packaging that now sells itself from the shelf.',
    stats: [
      { label: 'Retail doors', value: '+240' },
      { label: 'Repeat purchase', value: '58%' },
    ],
  },
  {
    id: 'verde',
    title: 'Verdé',
    client: 'Neobank for freelancers',
    category: 'Product',
    year: '2026',
    tone: 'emerald',
    blurb: 'A calm banking app that turns irregular income into something you can plan around.',
    role: ['Product design', 'Design system', 'Front-end'],
    outcome:
      'Onboarding was rebuilt around a single question per screen. Completion rose sharply and support tickets about "where is my money" nearly disappeared.',
    stats: [
      { label: 'Onboarding completion', value: '+37%' },
      { label: 'Support tickets', value: '−44%' },
    ],
  },
  {
    id: 'nocturne',
    title: 'Nocturne',
    client: 'Audio hardware launch',
    category: 'Motion',
    year: '2025',
    tone: 'burgundy',
    blurb: 'A launch film and interactive microsite for a pair of studio headphones, shot entirely in glass.',
    role: ['Art direction', '3D', 'Interactive site'],
    outcome:
      'The microsite carried the whole launch: the first run sold out in eleven days, with the 3D hero averaging more than two minutes of attention.',
    stats: [
      { label: 'First run sold out', value: '11 days' },
      { label: 'Avg. time on hero', value: '2m 08s' },
    ],
  },
  {
    id: 'pistachio-lane',
    title: 'Pistachio Lane',
    client: 'Neighbourhood café group',
    category: 'Brand',
    year: '2025',
    tone: 'pistachio',
    blurb: 'A warm, green-and-cream identity system for a growing group of neighbourhood cafés.',
    role: ['Identity', 'Signage', 'Menu system'],
    outcome:
      'One flexible system now runs across seven sites, from the coffee cups to the shopfronts, and new cafés open on brand without a designer in the room.',
    stats: [
      { label: 'Sites on the system', value: '7' },
      { label: 'Menu print cost', value: '−30%' },
    ],
  },
  {
    id: 'halo',
    title: 'Halo Health',
    client: 'Clinic booking platform',
    category: 'Product',
    year: '2025',
    tone: 'peach',
    blurb: 'Booking that respects people who are already having a hard day: fewer steps, kinder words.',
    role: ['UX research', 'Product design', 'Accessibility'],
    outcome:
      'Booking now takes under a minute and meets WCAG AA throughout. No-shows fell after we redesigned reminders to feel like a note from a person.',
    stats: [
      { label: 'Time to book', value: '48s' },
      { label: 'No-shows', value: '−22%' },
    ],
  },
]

export const FAQS = [
  {
    q: 'What does a project with Brina look like?',
    a: 'Most engagements run four to ten weeks and follow the same four stages: source, temper, mould, polish. You get a weekly Friday update, a shared prototype from week two, and one person who is always the point of contact.',
  },
  {
    q: 'How much does it cost?',
    a: 'Brand identities typically start around $18k, websites and product work around $30k, and strategy sprints from $6k. After a short intro call we send a fixed quote, never an hourly open tab.',
  },
  {
    q: 'Do you build what you design?',
    a: 'Yes. We deliver production-ready React and TypeScript, with a documented design-token system. If you have an in-house team, we pair with them and hand over cleanly.',
  },
  {
    q: 'Can you work with our existing brand?',
    a: 'Often that is the best place to start. We audit what is working, keep what is loved, and evolve the rest, so the change feels like growth rather than a reset.',
  },
  {
    q: 'When can you start?',
    a: 'We take on a small number of projects at a time so each gets full attention. Use the form below and we will reply within two working days with our nearest start date.',
  },
]

export const PROJECT_TYPES = ['Brand identity', 'Website', 'Product UI', 'Motion / 3D', 'Not sure yet']
export const BUDGETS = ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k +']
