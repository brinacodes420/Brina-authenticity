
import ScrollStack, { ScrollStackItem } from './ScrollStack'
import { STEPS } from '../data/content'
import GlassSurface from './GlassSurface'
import WarpText from './WarpText';

export default function Approach() {
  return (
    <section
      id="approach"
      className="section approach"
      data-tone="pistachio"
      aria-labelledby="approach-title"
    >
      <div className="wrap">
        <WarpText
          text="Our Approach."
          className="section-headline"
          color="#f5f1e9"
          fontSize="clamp(2.5rem, 7vw, 6rem)"
          fontWeight={800}
          warpStrength={0.08}
          speed={0.4}
          intro
        />

        {/* ScrollStack process cards */}
        <div className="approach__stack">
          <ScrollStack
            useWindowScroll
            stackPosition="12%"
            itemDistance={80}
            itemStackDistance={20}
            baseScale={0.98}
            itemScale={0.01}
            dimAmount={0}
            smoothScroll={false}
            blurAmount={0}
            tiltAmount={0}
            rotationAmount={0}
            snap={false}
          >
            {STEPS.map((step) => (
              <ScrollStackItem key={step.number}>
                <GlassSurface
                  width="100%"
                  height="100%"
                  borderRadius={28}
                  borderWidth={0.005}
                  brightness={45}
                  opacity={0.65}
                  blur={1}
                  backgroundOpacity={0.025}
                  saturation={1.05}
                  distortionScale={0}
                  redOffset={0}
                  greenOffset={0}
                  renderer="svg"
                  refraction={false}
                  blueOffset={0}
                  className="approach__glass-card"
                  style={{ minHeight: 340, background: 'transparent' }}
                >
                  <div className="approach__card-content">
                    <span className="step__num">{step.number}</span>

                    <p className="step__kicker">{step.kicker}</p>

                    <h3 className="step__title">{step.title}</h3>

                    <p className="step__text">{step.body}</p>
                  </div>
                </GlassSurface>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>

        {/* Brina statement */}
        <p className="approach__description">
          𝐂𝐮𝐫𝐢𝐨𝐬𝐢𝐭𝐲 𝐝𝐫𝐢𝐯𝐞𝐬 𝐭𝐡𝐞 𝐢𝐝𝐞𝐚𝐬. 𝐈𝐧𝐭𝐞𝐧𝐭𝐢𝐨𝐧 𝐬𝐡𝐚𝐩𝐞𝐬 
          𝐭𝐡𝐞 𝐝𝐞𝐭𝐚𝐢𝐥𝐬.
        </p>
      </div>
    </section>
  )
}
