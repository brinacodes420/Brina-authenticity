
import { useEffect } from 'react'

export default function TextReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      [
        'h1',
        'h2',
        'h3',
        'h4',
        'p',
        'li',
        'blockquote',
        '.eyebrow',
        '.button',
        'button',
        '.hero__tagline',
      ].join(',')
    )

    elements.forEach((element, index) => {
      if (element.closest('[data-no-text-reveal]')) return

      element.classList.add('text-rise')

      const siblingIndex = Array.from(
        element.parentElement?.children ?? []
      ).indexOf(element)

      element.style.setProperty(
        '--text-delay',
        `${Math.min(siblingIndex * 90, 450)}ms`
      )
    })

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      elements.forEach((element) => {
        element.classList.add('text-rise-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('text-rise-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    )

    elements.forEach((element) => {
      if (!element.closest('[data-no-text-reveal]')) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  return null
}
