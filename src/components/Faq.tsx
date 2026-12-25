
import { useState } from 'react'
import Reveal from './Reveal'
import PatternWaves from './PatternWaves'
import { FAQS } from '../data/content'
import WarpText from './WarpText';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (

    <section id="faqs" className="section section--tint faq" data-tone="peach" aria-labelledby="faq-title">

    <PatternWaves
      preset="silk"
      color="#1FA575"
      backgroundColor="rgba(0,0,0,0)"
      opacity={0.22}
      interactive={true}
      cursorSize={0.12}
      cursorStrength={0.025}
      className="faq__waves"
    />

      <div className="wrap faq__grid">
        <div className="faq__intro">
        <WarpText
          text="Good to Know."
          className="section-headline"
          color="#f5f1e9"
          fontSize="clamp(2.5rem, 7vw, 6rem)"
          fontWeight={800}
          warpStrength={0.08}
          speed={0.4}
          intro
        />

        <p className="faq__description">
          Questions, <em>answered.</em>
          Anything else? Write to us and a real person will reply within two working days.
        </p>

          <Reveal delay={120}>
            <a href="#contact" className="link-arrow">
              Ask us directly
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </Reveal>
        </div>

        <ul className="acc">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={item.q} className="acc__item" data-open={isOpen}>
                <Reveal delay={i * 60}>
                  <h3 className="acc__q">
                    <button
                      type="button"
                      className="acc__btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      id={`faq-q-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span>{item.q}</span>
                      <span className="acc__icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="acc__panel" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                    <div className="acc__inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
