import { useEffect, useRef, useState } from 'react'
import SectionHead from './SectionHead'
import Reveal from './Reveal'
import { STEPS } from '../data/content'
import { clamp, prefersReducedMotion } from '../lib/api'

export default function Approach() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  // Which step is crossing the middle of the viewport.
  useEffect(() => {
    const list = listRef.current
    if (!list || typeof IntersectionObserver === 'undefined') return
    const items = Array.from(list.querySelectorAll<HTMLElement>('[data-step]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  // The vertical line fills as you scroll down the list (direct DOM write, no re-render).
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
      const progress = clamp((window.innerHeight * 0.5 - rect.top) / rect.height, 0, 1)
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
    <section id="approach" className="section approach" data-tone="pistachio" aria-labelledby="approach-title">
      <div className="wrap approach__grid">
        <div className="approach__intro">
          <SectionHead
            eyebrow="Our approach"
            id="approach-title"
            title={
              <>
                How we <em>temper</em> an idea
              </>
            }
          >
            Chocolate makers know that rushing ruins the snap. Our process borrows their patience, in four stages.
          </SectionHead>
        </div>

        <ol className="steps" ref={listRef}>
          {STEPS.map((step, i) => (
            <li key={step.number} className="step" data-step={i} data-active={i <= active}>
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
