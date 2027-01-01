
import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import Reveal from './Reveal'
import { OFFERINGS } from '../data/content'
import GlassSurface from './GlassSurface'
import WarpText from './WarpText'
import HoloMosaic from './HoloMosaic'

export default function Offerings() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const current = OFFERINGS[active]

  const select = (index: number) => {
    const next = (index + OFFERINGS.length) % OFFERINGS.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        event.preventDefault()
        select(active + 1)
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        event.preventDefault()
        select(active - 1)
        break
      case 'Home':
        event.preventDefault()
        select(0)
        break
      case 'End':
        event.preventDefault()
        select(OFFERINGS.length - 1)
        break
    }
  }

  return (
    <section
      id="products"
      className="section section--tint offerings"
      data-tone="emerald"
      aria-labelledby="offerings-title"
    >
      <div className="offerings__holo" aria-hidden="true">
        <HoloMosaic
          color="#36240e"
          metalColor="#16401d"
          spectrum="full"
          tileSize={1}
          gap={0.08}
          scatter={0.3}
          tilt={0.35}
          saturation={0.1}
          intensity={1.25}
          ripple={0.6}
          glitter={0.85}
          sheen={0.8}
          grain={0.08}
          speed={0.5}
          intro
          mouseInteraction
          flipOnClick
          roundness={0.15}
          bevel={0.35}
          rotation={0}
          swirl={1}
          bands={1.3}
          softness={0.5}
          variation={0}
          filter="none"
          filterSize={1}
          fade={0}
          opacity={1}
          mouseStrength={1}
          mouseRadius={0.25}
          lightMode={false}
        />
      </div>

      <div className="wrap">
        <WarpText
          text="My Craft."
          className="section-headline"
          color="#f5f1e9"
          fontSize="clamp(2.5rem, 7vw, 6rem)"
          fontWeight={800}
          warpStrength={0.08}
          speed={0.4}
          intro
        />

        <p className="offerings__description">
          Where ideas meet <em>intention.</em>
          A collection of disciplines I bring together to turn thoughtful ideas
          into meaningful digital experiences.
        </p>

        <div className="offer" id="features">
          <Reveal className="offer__tabs-wrap">
            <div
              className="offer__tabs"
              role="tablist"
              aria-label="My Craft"
              onKeyDown={onKeyDown}
            >
              {OFFERINGS.map((offering, i) => (
                <GlassSurface
                  key={offering.id}
                  width="100%"
                  height="auto"
                  borderRadius={40}
                  borderWidth={0}
                  brightness={50}
                  opacity={0.93}
                  blur={10}
                  backgroundOpacity={0.025}
                  saturation={1}
                  className="offer__tab-glass"
                >
                  <button
                    ref={(el) => {
                      tabs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${offering.id}`}
                    aria-selected={i === active}
                    aria-controls={`panel-${offering.id}`}
                    tabIndex={i === active ? 0 : -1}
                    className="offer__tab"
                    onClick={() => setActive(i)}
                  >
                    <span className="offer__num">0{i + 1}</span>
                    <span className="offer__name">{offering.title}</span>

                    <svg
                      className="offer__arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </GlassSurface>
              ))}
            </div>
          </Reveal>

          <div
            key={current.id}
            className="offer__panel"
            data-tone={current.tone}
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
          >
            <div className="offer__copy">
              <p className="offer__kicker">{current.kicker}</p>
              <p className="offer__summary">{current.summary}</p>

              <ul className="offer__list">
                {current.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="offer__foot">
                <a href="#contact" className="link-arrow">
                  Discuss this
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
