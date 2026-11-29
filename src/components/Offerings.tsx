
import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import GlassBead from './GlassBead'
import HoloMosaic from './HoloMosaic'
import { OFFERINGS } from '../data/content'

const COMPANION = {
  emerald: 'milk',
  milk: 'emerald',
  pistachio: 'emerald',
  burgundy: 'pistachio',
  peach: 'emerald',
} as const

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
      <HoloMosaic
        className="offerings__holo"
        color="#6B422F"
        metalColor="#1FA575"
        spectrum="pearl"
        speed={0.35}
        intensity={1.2}
        saturation={0.7}
        glitter={0.35}
        opacity={0.45}
        mouseInteraction
        flipOnClick={false}
      />

      <div className="wrap">
        <SectionHead
          eyebrow="Offerings"
          id="offerings-title"
          title={
            <>
              Four ways we <em>work with you</em>
            </>
          }
        >
          Pick a starting point. Most projects blend two or three, and every one ends with something you can ship.
        </SectionHead>

        <div className="offer" id="features">
          <Reveal className="offer__tabs-wrap">
            <div
              className="offer__tabs"
              role="tablist"
              aria-label="Offerings"
              onKeyDown={onKeyDown}
            >
              {OFFERINGS.map((offering, i) => (
                <button
                  key={offering.id}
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
                <span className="chip">
                  Typical timeline · {current.timeline}
                </span>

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

            <div className="offer__art" aria-hidden="true">
              <GlassBead
                tone={current.tone}
                className="offer__bead offer__bead--main"
              />
              <GlassBead
                tone={COMPANION[current.tone]}
                className="offer__bead offer__bead--side"
              />
              <GlassBead
                tone={current.tone}
                className="offer__bead offer__bead--dot"
              />
              <span className="offer__ring" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
