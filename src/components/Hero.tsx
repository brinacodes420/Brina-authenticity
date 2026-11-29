
import Character from './Character'
import Reveal from './Reveal'

const COPY = {
  eyebrow: 'Beyond the ordinary',
  heading: ['Turning ideas into', 'digital experiences.'],
  support:
    "I don't just write code. I turn imagination into experiences, ideas into interfaces, and possibilities into digital realities. Blending creativity, thoughtful design and technology to build things that are as meaningful as they are beautiful.",
  tagline: 'Built to solve. Designed to last.',
}

export default function Hero() {
  return (
    <section id="overview" className="hero" aria-labelledby="hero-title">
      <div className="backdrop" aria-hidden="true">
        <div className="backdrop__layer backdrop__layer--light" />
        <div className="backdrop__layer backdrop__layer--dark" />
      </div>

      <div className="hero__main">
        <div className="hero__stage">
          <Character />
        </div>

        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {COPY.eyebrow}
          </p>

          <h1 className="hero__title" id="hero-title">
            {COPY.heading.map((line, i) => (
              <span className="hero__line" key={line}>
                <span
                  className="hero__line-inner"
                  style={{ animationDelay: `${0.15 + i * 0.12}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__support">{COPY.support}</p>

          <p className="hero__tagline">{COPY.tagline}</p>

          <div className="hero__cta">
            <a href="#work" className="btn btn--emerald">
              Explore my work
              <Arrow />
            </a>

            <a href="#contact" className="btn btn--ghost">
              Let's connect
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-cue"
        aria-label="Scroll to the next section"
      >
        <span className="scroll-cue__line" aria-hidden="true" />
        Scroll
      </a>
    </section>
  )
}

function Arrow() {
  return (
    <svg
      className="btn__icon"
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
  )
}
