
import { ArcGallery, type ArcItem } from './ArcGallery'
import { PROJECTS } from '../data/content'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85'

const PROJECT_IMAGES: Record<string, string> = {
  cacao:'/images/tq.png',
  brookwell: '/images/Brookwell%20hd.png',

  lokation: '/images/lokation%20hd.png',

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
        background:
          'linear-gradient(135deg, #241713 0%, #38231c 55%, #1d120f 100%)',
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
           𝐓𝐡𝐨𝐮𝐠𝐡𝐭𝐟𝐮𝐥𝐥𝐲 𝐢𝐦𝐚𝐠𝐢𝐧𝐞𝐝. 𝐃𝐢𝐬𝐭𝐢𝐧𝐜𝐭𝐢𝐯𝐞𝐥𝐲 𝐜𝐫𝐚𝐟𝐭𝐞𝐝. 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞𝐬 
           𝐬𝐡𝐚𝐩𝐞𝐝 𝐛𝐲 𝐜𝐮𝐫𝐢𝐨𝐬𝐢𝐭𝐲, 𝐢𝐧𝐭𝐞𝐧𝐭𝐢𝐨𝐧, 𝐚𝐧𝐝 𝐭𝐡𝐞 𝐁𝐫𝐢𝐧𝐚 𝐭𝐨𝐮𝐜𝐡.
          </p>
        </div>
      </ArcGallery>
    </div>
  )
}
