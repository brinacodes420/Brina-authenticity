
import { ArcGallery, type ArcItem } from './ArcGallery'
import { PROJECTS } from '../data/content'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85'

const PROJECT_IMAGES: Record<string, string> = {
 cacao:
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  verde:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85',
  nocturne:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85',
  'pistachio-lane':
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85',
  halo:
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85',
}

const ITEMS: ArcItem[] = PROJECTS.map((project) => ({
  image: PROJECT_IMAGES[project.id] ?? FALLBACK_IMAGE,
  title: project.title,
  caption: project.blurb,
}))

export default function Work() {
  return (
    <div id="work" className="work-arc" aria-labelledby="work-title">
      <ArcGallery
        items={ITEMS}
        ratio={1.4}
        curve={0.9}
        split={0.55}
        parallax={0.75}
        accent="#b7e4ce"
        ink="rgba(255,255,255,0.76)"
        titleWeight={600}
        captionWeight={400}
        className="work-arc__gallery"
      >
        <div className="pointer-events-none absolute left-0 top-0 z-10 w-full px-6 pt-12 text-center md:pt-16">
          <p
            className="mb-3 text-xs font-medium uppercase tracking-[0.28em]"
            style={{ color: '#a7d9bd' }}
          >
            A few things I've brought to life
          </p>

          <h2
            id="work-title"
            className="mx-auto max-w-3xl text-4xl font-medium leading-tight md:text-6xl"
            style={{ color: '#f5f1e9' }}
          >
            Ideas made <em>real.</em>
          </h2>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-0 z-10 w-full text-center">
          <p
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            Drag or scroll to explore
          </p>
        </div>
      </ArcGallery>
    </div>
  )
}
