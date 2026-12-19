
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { STEPS } from '../data/content'
import { clamp, prefersReducedMotion } from '../lib/api'
import BookSlider from './BookSlider'

export default function Approach() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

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
      <div className="wrap">

        {/* TOP: Section heading alone */}
        <div className="approach__heading">
          <h2
            id="approach-title"
            className="mx-auto text-6xl font-medium leading-tight md:text-9xl"
            style={{ color: '#f5f1e9' }}
          >
            𝕆𝕦𝕣 <em>𝔸𝕡𝕡𝕣𝕠𝕒𝕔𝕙.</em>
          </h2>
        </div>

        {/* BELOW: Flipbook and timeline */}
        <div className="approach__grid">

          {/* LEFT: Flipbook with description underneath */}
          <div className="approach__intro">
            <div className="approach__sticky">
              <div className="approach__visual approach__visual--book">
                <BookSlider />
              </div>

              <p className="approach__description">
                Curiosity drives the ideas. Intention shapes the details.
                Authenticity makes them Brina.
              </p>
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
      </div>
    </section>
  )
}
