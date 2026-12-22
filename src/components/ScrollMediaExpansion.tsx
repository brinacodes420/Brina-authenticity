import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { motion } from 'framer-motion'
import '../styles/scroll.media.expansion.css'

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image'
  mediaSrc: string
  posterSrc?: string
  bgImageSrc: string
  title?: string
  date?: string
  scrollToExpand?: string
  textBlend?: boolean
  children?: ReactNode
}

const ScrollMediaExpansion = ({
  mediaType = 'video',
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend = false,
  children,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [viewport, setViewport] = useState({
    width:  window.innerWidth,
    height: window.innerHeight,
  })

  const sectionRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef(0)
  const expandedRef = useRef(false)
  const activeRef = useRef(false)
  const touchStartYRef = useRef<number | null>(null)

  const updateProgress = (value: number) => {
    const next = Math.min(Math.max(value, 0), 1)

    progressRef.current = next
    expandedRef.current = next >= 1

    setScrollProgress(next)
    setShowContent(next >= 0.75)
  }

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })

      setIsMobile(window.innerWidth < 768)
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)

    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting
      },
      { threshold: 0.1 }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

useEffect(() => {
  const handleWheel = (event: WheelEvent) => {
    if (!activeRef.current) return

    const current = progressRef.current

    // Keep the hero in control until expansion is complete.
    if (current < 1 && event.deltaY > 0) {
      event.preventDefault()

      updateProgress(
        current + event.deltaY * 0.0009
      )

      return
    }

    // Reverse expansion when scrolling upward.
    if (current > 0 && event.deltaY < 0) {
      event.preventDefault()

      updateProgress(
        current + event.deltaY * 0.0009
      )
    }
  }

  window.addEventListener('wheel', handleWheel, {
    passive: false,
  })

  return () => {
    window.removeEventListener('wheel', handleWheel)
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

  const textTranslateX =
    scrollProgress * (isMobile ? 80 : 100)

  const firstWord = title?.split(' ')[0] ?? ''

  const restOfTitle =
    title?.split(' ').slice(1).join(' ') ?? ''

  return (
    <div
      ref={sectionRef}
      className="scroll-expansion"
    >
      <section className="scroll-expansion__hero">

        {/* Scenic background */}
        <motion.div
          className="scroll-expansion__background"
          animate={{ opacity: 1 - scrollProgress }}
          transition={{ duration: 0.15 }}
        >
          <img
            src={bgImageSrc}
            alt=""
            aria-hidden="true"
          />

          <div className="scroll-expansion__background-shade" />
        </motion.div>

        {/* Centered expanding media */}
        <motion.div
          className="scroll-expansion__media"
          style={{
            width: mediaWidth,
            height: mediaHeight,
          }}
        >
          {mediaType === 'video' ? (
            mediaSrc.includes('youtube.com') ? (
              <iframe
                src={
                  mediaSrc.includes('embed')
                    ? `${mediaSrc}${mediaSrc.includes('?') ? '&' : '?'}autoplay=1&mute=1&loop=1&controls=0&playlist=${mediaSrc.split('v=')[1]}`
                    : mediaSrc.replace('watch?v=', 'embed/') +
                      '?autoplay=1&mute=1&loop=1&controls=0&playlist=' +
                      mediaSrc.split('v=')[1]
                }
                title={title || 'Video'}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={mediaSrc}
                poster={posterSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
            )
          ) : (
            <img
              src={mediaSrc}
              alt={title || 'Media content'}
            />
          )}

          <div className="scroll-expansion__media-shade" />

          {/* Title stays centered over the media */}
          <div
            className={`scroll-expansion__title ${
              textBlend ? 'scroll-expansion__title--blend' : ''
            }`}
          >
            <motion.h2
              style={{
                x: -textTranslateX,
              }}
            >
              {firstWord}
            </motion.h2>

            <motion.h2
              style={{
                x: textTranslateX,
              }}
            >
              {restOfTitle}
            </motion.h2>
          </div>

          {/* Media labels */}
          {(date || scrollToExpand) && (
            <div className="scroll-expansion__labels">
              {date && <p>{date}</p>}
              {scrollToExpand && <p>{scrollToExpand}</p>}
            </div>
          )}
        </motion.div>
      </section>

      {/* Content revealed after expansion */}
      <motion.section
        className="scroll-expansion__content"
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 0.7 }}
      >
        {children}
      </motion.section>
    </div>
  )
}

export default ScrollMediaExpansion