
import { useEffect, useRef, useState } from 'react'
import Character from './Character'
import MoltenMetal from './MoltenMetal'
import GlassSurface from './GlassSurface'

const COPY = {
  eyebrow: 'Beyond the ordinary',
  heading: ['Turning ideas into', 'digital experiences.'],
  support:
    "I don't just write code. I turn imagination into experiences, ideas into interfaces, and possibilities into digital realities. Blending creativity, thoughtful design and technology to build things that are as meaningful as they are beautiful.",
  tagline: 'Built to solve. Designed to last.',
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const section = heroRef.current
    if (!section) return

    if (!('IntersectionObserver' in window)) {
      setIsRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -5% 0px',
      }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      id="overview"
      className={`hero ${isRevealed ? 'is-revealed' : ''}`}
      aria-labelledby="hero-title"
    >
      {/* Animated emerald background */}
      <div className="hero__molten" aria-hidden="true">
        <MoltenMetal
          colors={['#064E3B', '#10B981', '#34D399']}
          coreColor="#D1FAE5"
          backgroundColor="transparent"
          speed={0.5}
          brightness={0.8}
          opacity={1}
        />
      </div>

      <div className="backdrop" aria-hidden="true" />

      <div className="hero__main">
        {/* Character remains independent of the glass */}
        <div className="hero__stage" aria-hidden="true">
          <Character />
        </div>

        {/* Clear glass container */}
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={28}
          borderWidth={0.008}
          brightness={100}
          opacity={1}
          blur={0}
          displace={0}
          backgroundOpacity={0}
          saturation={1}
          distortionScale={0}
          redOffset={0}
          greenOffset={0}
          blueOffset={0}
          refraction={false}
          renderer="auto"
          className="hero__glass"
        >
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow reveal-item reveal-1">
              {COPY.eyebrow}
            </p>

            <h1 id="hero-title" className="hero__title reveal-item reveal-2">
              {COPY.heading.map((line) => (
                <span className="hero__line" key={line}>
                  <span className="hero__line-inner">
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero__support reveal-item reveal-3">
              {COPY.support}
            </p>

            <p className="hero__tagline reveal-item reveal-4">
              {COPY.tagline}
            </p>

            {/* Animated CTA buttons */}
            <div className="hero__cta reveal-item reveal-5">
              <a
                href="#work"
                className="button button--primary"
              >
                <span className="button__face">
                  Explore my work
                </span>

                <span
                  className="button__face-alt"
                  aria-hidden="true"
                >
                  Explore my work
                </span>

                <span
                  className="button__fill"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="button button--secondary"
              >
                <span className="button__face">
                  Let's connect
                </span>

                <span
                  className="button__face-alt"
                  aria-hidden="true"
                >
                  Let's connect
                </span>

                <span
                  className="button__fill"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </GlassSurface>
      </div>

      <a
        className="scroll-cue"
        href="#about"
        aria-label="Scroll to about"
      >
        <span />
      </a>
    </section>
  )
}
