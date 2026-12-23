
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { motion } from 'framer-motion'
import '../styles/scroll.media.expansion.css'

interface ScrollExpandMediaProps {
  imageSrc: string
  bgImageSrc: string
  bgVideoSrc?: string
  title?: string
  date?: string
  scrollToExpand?: string
  textBlend?: boolean
  children?: ReactNode
  eyebrow?: string
  tagline?: string
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

const ScrollMediaExpansion = ({
  imageSrc,
  bgImageSrc,
  bgVideoSrc,
  title = 'Turning ideas into\ndigital experiences.',
  date,
  scrollToExpand,
  textBlend = false,
  children,
  eyebrow = 'Beyond the ordinary',
  tagline = 'Built to solve. Designed to last.',
}: ScrollExpandMediaProps) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  const isMobile = viewport.width < 768

  useEffect(() => {
    let frame = 0

    const updateProgress = () => {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const section = sectionRef.current
        if (!section) return

        const rect = section.getBoundingClientRect()

        const progress = clamp(
          -rect.top / window.innerHeight,
          0,
          1
        )

        setScrollProgress(progress)
      })
    }

    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })

      updateProgress()
    }

    updateProgress()

    window.addEventListener('scroll', updateProgress, {
      passive: true,
    })

    window.addEventListener('resize', updateViewport)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateViewport)
    }
  }, [])

  const initialWidth = isMobile
    ? viewport.width * 0.78
    : Math.min(viewport.width * 0.54, 450)

  const initialHeight = isMobile
    ? viewport.height * 0.58
    : Math.min(viewport.height * 0.70, 565)

  const mediaWidth =
    initialWidth + scrollProgress * (viewport.width - initialWidth)

  const mediaHeight =
    initialHeight + scrollProgress * (viewport.height - initialHeight)

  const textTranslateX = scrollProgress * (isMobile ? 180 : 150)

  const titleLines = title.split('\n')
  const firstLine = titleLines[0] ?? ''
  const secondLine = titleLines.slice(1).join(' ')

  return (
    <>
      <div
        ref={sectionRef}
        className="scroll-expansion"
      >
        <section className="scroll-expansion__hero">

          {/* Cinematic video background */}
          <motion.div
            className="scroll-expansion__background"
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.15 }}
          >
            {bgVideoSrc ? (
              <video
                src={bgVideoSrc}
                poster={bgImageSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            ) : (
              <img
                src={bgImageSrc}
                alt=""
                aria-hidden="true"
              />
            )}

            <div className="scroll-expansion__background-shade" />
          </motion.div>

          {/* Dreamy expanding image */}
          <motion.div
            className="scroll-expansion__media"
            style={{
              width: mediaWidth,
              height: mediaHeight,
            }}
          >
            <img
              src={imageSrc}
              alt="Brina digital experience"
            />

            <div className="scroll-expansion__media-shade" />

            {(date || scrollToExpand) && (
              <div className="scroll-expansion__labels">
                {date && <p>{date}</p>}
                {scrollToExpand && <p>{scrollToExpand}</p>}
              </div>
            )}
          </motion.div>

      {/* Brina hero content */}
      <div
        className={`scroll-expansion__title ${
          textBlend ? 'scroll-expansion__title--blend' : ''
        }`}
      >
        {/* Left group: move together */}
        <motion.div
          className="scroll-expansion__text-group scroll-expansion__text-group--left"
          style={{ x: -textTranslateX * (viewport.width / 100) }}
        >
          <p className="scroll-expansion__eyebrow">{eyebrow}</p>
          <h2>{firstLine}</h2>
        </motion.div>

        {/* Right group: move together */}
        <motion.div
          className="scroll-expansion__text-group scroll-expansion__text-group--right"
          style={{ x: textTranslateX * (viewport.width / 100) }}
        >
          <h2>{secondLine}</h2>
          <p className="scroll-expansion__tagline">{tagline}</p>
        </motion.div>
      </div>

        </section>
      </div>

      {children && (
        <section className="scroll-expansion__content">
          {children}
        </section>
      )}
    </>
  )
}

export default ScrollMediaExpansion
