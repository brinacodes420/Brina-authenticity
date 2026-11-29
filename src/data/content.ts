export type Tone = 'emerald' | 'milk' | 'pistachio' | 'burgundy' | 'peach'

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Offerings' },
  { id: 'approach', label: 'Approach' },
  { id: 'work', label: 'Work' },
  { id: 'faqs', label: 'FAQ' },
] as const

export const NAV_SECTION_IDS: string[] = [...NAV_LINKS.map((l) => l.id), 'contact']

export const MARQUEE_WORDS = ['Built to solve','Designed to last']

export const ABOUT_STATEMENT =
  'We believe the best ideas are *tempered*, not rushed. Brina is a small studio making brands and interfaces that feel as *good* as they look, polished until you can see *right* through them.'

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

export const OFFERINGS: Offering[] = [
  {
    id: 'identity',
    title: 'Brand identity',
    kicker: 'Names, marks and systems with a pulse',
    summary:
      'We distil what you are into a mark, a voice and a system people recognise from across the room, and can actually use on a Tuesday afternoon.',
    items: ['Naming and verbal voice', 'Logo and mark design', 'Colour, type and layout systems', 'Living brand guidelines'],
    timeline: '4–6 weeks',
    tone: 'emerald',
  },
  {
    id: 'interfaces',
    title: 'Interface design',
    kicker: 'Websites and products that feel inevitable',
    summary:
      'Calm, fast, accessible interfaces, designed in the browser and handed over as clean React and TypeScript your team will enjoy extending.',
    items: ['Marketing websites', 'Product and app UI', 'Design systems and tokens', 'Interactive prototypes'],
    timeline: '6–10 weeks',
    tone: 'milk',
  },
  {
    id: 'motion',
    title: 'Motion and 3D',
    kicker: 'Things that move like they mean it',
    summary:
      'Glass, liquid and light, rendered with restraint. Interactive heroes, micro-interactions and launch films that reward attention without begging for it.',
    items: ['Interactive hero experiences', '3D and glass renders', 'Micro-interaction libraries', 'Launch and product films'],
    timeline: '3–5 weeks',
    tone: 'pistachio',
  },
  {
    id: 'ideas',
    title: 'Considered ideas',
    kicker: 'Strategy you can hold in one hand',
    summary:
      'Short, sharp advisory for teams who need a point of view before pixels. It is also where our Friday letter comes from.',
    items: ['Strategy sprints', 'Brand and UX audits', 'Team workshops', 'The Friday letter'],
    timeline: '1–2 weeks',
    tone: 'burgundy',
  },
]

export interface Step {
  number: string
  title: string
  kicker: string
  body: string
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Source',
    kicker: 'Find the good beans',
    body: 'We start by listening: your customers, your constraints, your unfair advantages. Good chocolate begins with good cacao, and good work begins with a sharp brief.',
  },
  {
    number: '02',
    title: 'Temper',
    kicker: 'Heat, cool, repeat',
    body: 'Concepts are heated up and cooled down: explored wide, then cut hard. Tempering is what gives chocolate its snap, and ideas their structure.',
  },
  {
    number: '03',
    title: 'Mould',
    kicker: 'Give it a shape',
    body: 'The chosen direction becomes a real system in code, with real content, real states and real devices. You see it working, not described.',
  },
  {
    number: '04',
    title: 'Polish',
    kicker: 'Until you can see through it',
    body: 'Edges, easings, accessibility, performance. We refine until nothing distracts from the idea, then launch and stay close for the first weeks.',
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
