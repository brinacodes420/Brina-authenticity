
import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/api'

interface Props {
  to: number
  suffix?: string
  duration?: number
}

/** Counts up whenever it enters view and resets when it leaves. */
export default function CountUp({
  to,
  suffix = '',
  duration = 1400,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined'
    ) {
      el.textContent = `${to}${suffix}`
      return
    }

    let frame = 0

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        cancelAnimationFrame(frame)

        const start = performance.now()

        el.textContent = `0${suffix}`

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)

          el.textContent = `${Math.round(to * eased)}${suffix}`

          if (t < 1) {
            frame = requestAnimationFrame(tick)
          }
        }

        frame = requestAnimationFrame(tick)
      } else {
        cancelAnimationFrame(frame)
        el.textContent = `0${suffix}`
      }
    }, {
      threshold: 0.3,
    })

    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, suffix, duration])

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  )
}
