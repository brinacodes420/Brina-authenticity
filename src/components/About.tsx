import ScrollWords from './ScrollWords'
import CountUp from './CountUp'
import Reveal from './Reveal'
import GlassBead from './GlassBead'
import { ABOUT_STATEMENT, STATS } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section about" data-tone="peach" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            About Brina
          </p>
        </Reveal>
        <h2 className="sr-only" id="about-title">
          About Brina
        </h2>

        <div className="about__body">
          <ScrollWords text={ABOUT_STATEMENT} className="about__statement" />
          <GlassBead tone="emerald" className="about__bead about__bead--a" />
          <GlassBead tone="milk" className="about__bead about__bead--b" />
        </div>

        <dl className="stats">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90} className="stat">
              <dd className="stat__value">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="stat__label">{stat.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
