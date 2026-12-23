
import ScrollStack, { ScrollStackItem } from './ScrollStack'
import { STEPS } from '../data/content'
import GlassSurface from './GlassSurface'

export default function Approach() {
  return (
    <section
      id="approach"
      className="section approach"
      data-tone="pistachio"
      aria-labelledby="approach-title"
    >
      <div className="wrap">
        {/* Section heading */}
        <div className="approach__heading">
          <h2
            id="approach-title"
            className="mx-auto text-6xl font-medium leading-tight md:text-9xl"
            style={{ color: '#f5f1e9' }}
          >
            𝕆𝕦𝕣 <em>𝔸𝕡𝕡𝕣𝕠𝕒𝕔𝕙.</em>
          </h2>
        </div>

        {/* ScrollStack process cards */}
        <div className="approach__stack">
          <ScrollStack
            useWindowScroll
            stackPosition="12%"
            itemDistance={150}
            itemStackDistance={14}
            baseScale={0.98}
            itemScale={0.01}
            dimAmount={0}
            blurAmount={0}
            tiltAmount={0}
            rotationAmount={0}
            smoothScroll
            snap={false}
          >
            {STEPS.map((step) => (
              <ScrollStackItem key={step.number}>
              <GlassSurface
                width="100%"
                height="100%"
                borderRadius={28}
                borderWidth={0.025}
                brightness={32}
                opacity={0.52}
                blur={3}
                backgroundOpacity={0.08}
                saturation={1.05}
                distortionScale={-18}
                redOffset={0}
                greenOffset={0}
                blueOffset={1}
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
          𝐭𝐡𝐞 𝐝𝐞𝐭𝐚𝐢𝐥𝐬. 𝐀𝐮𝐭𝐡𝐞𝐧𝐭𝐢𝐜𝐢𝐭𝐲 𝐦𝐚𝐤𝐞𝐬 𝐭𝐡𝐞𝐦 𝐁𝐫𝐢𝐧𝐚.
        </p>
      </div>
    </section>
  )
}
