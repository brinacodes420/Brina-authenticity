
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
        <div
      id="work"
      className="work-arc"
      aria-labelledby="work-title"
      style={{
        background: 'linear-gradient(135deg, #241713 0%, #38231c 55%, #1d120f 100%)',
      }}
    >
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
        cursor={
          <div
            data-blob-grow
            className="flex h-20 w-20 items-center justify-center rounded-full border border-[#b7e4ce]/60 bg-[#176B4A]/90 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_8px_30px_rgba(23,107,74,0.35)] backdrop-blur-sm"
          >
            View
          </div>
        }
        className="work-arc__gallery"
      >
            <div className="pointer-events-none absolute left-0 top-0 z-10 w-full px-6 pt-12 text-center md:pt-16">
      <h2
        id="work-title"
        className="mx-auto text-6xl font-medium leading-tight md:text-9xl"
        style={{ color: '#f5f1e9' }}
      >
       𝕊𝕖𝕝𝕖𝕔𝕥𝕖𝕕 <em>𝕎𝕠𝕣𝕜.</em>
      </h2>
      <p
        className="mx-auto mt-5 max-w-3xl text-base font-medium italic leading-relaxed md:text-xl"
        style={{
          color: '#e5f3eb',
          fontFamily: '"Cormorant Garamond", serif',
          letterSpacing: '0.015em',
          textShadow: '0 2px 18px rgba(0,0,0,0.25)',
        }}
      >
        Thoughtfully imagined. Distinctively crafted. Digital experiences shaped by curiosity, intention, and the Brina touch.
      </p>
        </div>
      </ArcGallery>
    </div>
  )
}
