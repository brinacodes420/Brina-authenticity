
import ScrollWords from './ScrollWords'
import CountUp from './CountUp'
import Reveal from './Reveal'
import { ABOUT_STATEMENT, STATS } from '../data/content'
import WarpText from './WarpText';

export default function About() {
  return (
    <section
      id="about"
      className="section about"
      aria-labelledby="about-title"
    >
      <div className="wrap">
        <WarpText
          text="About Brina."
          className="section-headline"
          color="#f5f1e9"
          fontSize="clamp(2.5rem, 7vw, 6rem)"
          fontWeight={800}
          warpStrength={0.08}
          speed={0.4}
          intro
        />

        <div className="about__body">
          <ScrollWords
            text={ABOUT_STATEMENT}
            className="about__statement"
          />
        </div>

        <dl className="stats">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 90}
              className="stat"
            >
              <dd className="stat__value">
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                />
              </dd>

              <dt className="stat__label">
                {stat.label}
              </dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
