import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/api'

interface Props {
  to: number
  suffix?: string
  duration?: number
}

/** Counts up from 0 when scrolled into view. Writes straight to the DOM, so it never re-renders. */
export default function CountUp({ to, suffix = '', duration = 1400 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        el.textContent = `${Math.round(to * eased)}${suffix}`
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      el.textContent = `0${suffix}`
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, suffix, duration])

  return (
    <span ref={ref}>
      {to}
      {suffix}
    </span>
  )
}
