import { useEffect, useMemo, useRef } from 'react'
import { clamp, prefersReducedMotion } from '../lib/api'

interface Props {
  /** Plain text; wrap a word in *asterisks* to emphasise it. */
  text: string
  className?: string
}

interface Word {
  text: string
  em: boolean
}

function parse(text: string): Word[] {
  return text.split(/\s+/).map((token) => {
    const match = token.match(/^\*(.+?)\*(\W*)$/)
    return match ? { text: match[1] + match[2], em: true } : { text: token, em: false }
  })
}

/** A statement whose words light up one by one as it scrolls through the viewport. */
export default function ScrollWords({ text, className = '' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = useMemo(() => parse(text), [text])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = Array.from(el.querySelectorAll<HTMLElement>('[data-w]'))

    if (prefersReducedMotion()) {
      spans.forEach((s) => (s.dataset.on = 'true'))
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.88
      const end = vh * 0.3
      const progress = clamp((start - rect.top) / (start - end + rect.height * 0.55), 0, 1)
      const lit = Math.round(progress * spans.length)
      spans.forEach((span, i) => {
        const on = i < lit ? 'true' : 'false'
        if (span.dataset.on !== on) span.dataset.on = on
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [words])

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} data-w="" data-on="false" className={word.em ? 'sw sw--em' : 'sw'}>
          {word.text}{' '}
        </span>
      ))}
    </p>
  )
}
