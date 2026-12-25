
import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { prefersReducedMotion } from '../lib/api'

interface Props {
  children: ReactNode
  /** Stagger in milliseconds. */
  delay?: number
  className?: string
}

/** Reveals on entry and resets on exit for repeatable scroll animations. */
export default function Reveal({
  children,
  delay = 0,
  className = '',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof IntersectionObserver === 'undefined' ||
      prefersReducedMotion()
    ) {
      el.classList.add('in')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
        } else {
          el.classList.remove('in')
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
