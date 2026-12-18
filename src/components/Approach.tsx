
import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { STEPS } from '../data/content'
import { clamp, prefersReducedMotion } from '../lib/api'

const STAGE_VISUALS = [
  {
    image: '/images/approach-discovery.jpg',
    alt: 'Research, planning and product strategy',
    caption: 'Understanding the idea before shaping the solution.',
  },
  {
    image: '/images/approach-design.jpg',
    alt: 'Digital product interface and prototype design',
    caption: 'Giving the idea its structure and visual identity.',
  },
  {
    image: '/images/approach-development.jpg',
    alt: 'Digital product development and testing',
    caption: 'Building, testing and refining the experience.',
  },
  {
    image: '/images/approach-launch.jpg',
    alt: 'A completed digital product ready to launch',
    caption: 'Preparing the product for the world.',
  },
]

export default function Approach() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  const activeStep = STEPS[active] ?? STEPS[0]
  const activeVisual = STAGE_VISUALS[active] ?? STAGE_VISUALS[0]

  // Synchronise the active stage with the scrolling timeline.
  useEffect(() => {
    const list = listRef.current
    if (!list || typeof IntersectionObserver === 'undefined') return

    const items = Array.from(
      list.querySelectorAll<HTMLElement>('[data-step]'),
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )

        if (visible.length) {
          const index = Number(
            (visible[0].target as HTMLElement).dataset.step,
          )
          setActive(index)
        }
      },
      {
        rootMargin: '-45% 0px -50% 0px',
      },
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  // Animate timeline progress as the user scrolls.
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    if (prefersReducedMotion()) {
      list.style.setProperty('--progress', '1')
      return
    }

    let frame = 0

    const update = () => {
      frame = 0

      const rect = list.getBoundingClientRect()
      const progress = clamp(
        (window.innerHeight * 0.5 - rect.top) / rect.height,
        0,
        1,
      )

      list.style.setProperty('--progress', progress.toFixed(3))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      id="approach"
      className="section approach"
      data-tone="pistachio"
      aria-labelledby="approach-title"
    >
      <div className="wrap approach__grid">

        {/* LEFT: Brina introduction and changing stage visual */}
        <div className="approach__intro">
          <div className="approach__sticky">
            <SectionHead
              eyebrow="Our approach"
              id="approach-title"
              title={
                <>
                  From concept to <em>creation.</em>
                </>
              }
            >
              Curiosity drives the ideas. Intention shapes the details.
              Authenticity makes them Brina.
            </SectionHead>

            <div
              className="approach__visual"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="approach__visual-frame">
                <img
                  key={activeVisual.image}
                  src={activeVisual.image}
                  alt={activeVisual.alt}
                  className="approach__image"
                  loading="lazy"
                />
                
                

                <div className="approach__visual-overlay">
                  <span className="approach__visual-number">
                    {activeStep.number}
                  </span>

                  <span className="approach__visual-label">
                    {activeStep.title}
                  </span>
                </div>
              </div>

              <p className="approach__caption" key={active}>
                {activeVisual.caption}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Four stages of the Brina process */}
        <ol className="steps" ref={listRef}>
          {STEPS.map((step, i) => (
            <li
              key={step.number}
              className="step"
              data-step={i}
              data-active={i <= active}
              aria-current={i === active ? 'step' : undefined}
            >
              <Reveal>
                <span className="step__num">{step.number}</span>

                <div className="step__body">
                  <p className="step__kicker">{step.kicker}</p>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__text">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

      </div>
    </section>
  )
}
