import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import GlassBead from './GlassBead'
import { PROJECTS } from '../data/content'
import type { Category, Project, Tone } from '../data/content'

type Filter = 'All' | Category
const FILTERS: Filter[] = ['All', 'Brand', 'Product', 'Motion']
const COMPANION: Record<Tone, Tone> = { emerald: 'pistachio', milk: 'emerald', pistachio: 'milk', burgundy: 'milk', peach: 'emerald' }

export default function Work() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected && !dialog.open) dialog.showModal()
    if (!selected && dialog.open) dialog.close()
  }, [selected])

  // Cursor spotlight: written straight to CSS variables, no re-render.
  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section id="work" className="section work" data-tone="burgundy" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work__top">
          <SectionHead
            eyebrow="Selected work"
            id="work-title"
            title={
              <>
                Recent things we&rsquo;re <em>proud of</em>
              </>
            }
          />
          <Reveal className="filters">
            <div role="group" aria-label="Filter projects" className="filters__row">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="filter"
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="grid" aria-live="polite">
          {visible.map((project, i) => (
            <li key={project.id} className={filter === 'All' && i === 0 ? 'grid__item grid__item--wide' : 'grid__item'}>
              <Reveal delay={i * 70}>
                <button
                  type="button"
                  className="card"
                  data-tone={project.tone}
                  onPointerMove={onMove}
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                >
                  <span className="card__art" data-v={(i % 3) + 1} aria-hidden="true">
                    <span className="card__word">{project.title.split(/[ .]/)[0]}</span>
                    <GlassBead tone={project.tone} className="card__bead card__bead--1" />
                    <GlassBead tone={COMPANION[project.tone]} className="card__bead card__bead--2" />
                    <GlassBead tone={project.tone} className="card__bead card__bead--3" />
                    <span className="card__spot" />
                  </span>
                  <span className="card__meta">
                    <span className="card__cat">
                      <i className={`dot dot--${project.tone}`} aria-hidden="true" />
                      {project.category} · {project.year}
                    </span>
                    <span className="card__title">{project.title}</span>
                    <span className="card__blurb">{project.blurb}</span>
                    <span className="card__more">
                      View case
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="case"
        aria-labelledby="case-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}
      >
        {selected ? (
          <div className="case__inner" data-tone={selected.tone}>
            <div className="case__art" data-tone={selected.tone} aria-hidden="true">
              <GlassBead tone={selected.tone} className="case__bead case__bead--1" />
              <GlassBead tone={COMPANION[selected.tone]} className="case__bead case__bead--2" />
            </div>
            <div className="case__body">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {selected.category} · {selected.year}
              </p>
              <h3 className="case__title" id="case-title">
                {selected.title}
              </h3>
              <p className="case__client">{selected.client}</p>
              <p className="case__text">{selected.outcome}</p>
              <dl className="case__stats">
                {selected.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd>{stat.value}</dd>
                    <dt>{stat.label}</dt>
                  </div>
                ))}
              </dl>
              <ul className="case__roles">
                {selected.role.map((role) => (
                  <li key={role} className="chip">
                    {role}
                  </li>
                ))}
              </ul>
              <div className="case__actions">
                <a href="#contact" className="btn btn--emerald" onClick={() => setSelected(null)}>
                  Start something similar
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}
