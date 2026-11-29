import { useEffect } from 'react'
import type { RefObject } from 'react'
import { clamp, prefersReducedMotion } from '../lib/api'

/** Furthest the eyes travel, as a fraction of the character's rendered width. */
const MAX_X = 0.06
const MAX_Y = 0.042
/** Whole-figure tilt toward the gaze, in degrees. */
const TILT_Y = 9
const TILT_X = 7
/** Easing factor per frame (higher = snappier). */
const EASE = 0.16
/** Scroll input is deliberately gentler than cursor input. */
const SCROLL_GAIN = 0.012
const SCROLL_LIMIT = 0.6
/** How quickly a scroll-driven gaze drifts back to rest. */
const SCROLL_RELAX = 0.965
/** Fraction of the character's height where the eyes sit. */
const EYE_LINE = 0.267

/**
 * Drives the eye + tilt layers imperatively (no React re-renders):
 * - mouse: eyes look toward the cursor and the figure tilts with them
 * - scroll (mobile / touch): eyes drift down on downward scroll, up on upward scroll
 * Only active while the character is on screen. Respects prefers-reduced-motion.
 */
export function useGaze(
  stageRef: RefObject<HTMLElement>,
  eyesRef: RefObject<HTMLElement>,
  tiltRef: RefObject<HTMLElement>,
) {
  useEffect(() => {
    const stage = stageRef.current
    const eyes = eyesRef.current
    const tilt = tiltRef.current
    if (!stage || !eyes || !tilt) return
    if (prefersReducedMotion()) return

    let width = stage.offsetWidth
    const resizeObserver = new ResizeObserver(() => {
      width = stage.offsetWidth
    })
    resizeObserver.observe(stage)

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let visible = true
    let relaxing = false // true while a scroll gaze is returning to rest
    let frame = 0
    let lastScrollY = window.scrollY

    const render = () => {
      frame = 0
      if (relaxing) {
        target.y *= SCROLL_RELAX
        target.x *= SCROLL_RELAX
        if (Math.abs(target.y) < 0.002 && Math.abs(target.x) < 0.002) {
          target.x = 0
          target.y = 0
          relaxing = false
        }
      }

      current.x += (target.x - current.x) * EASE
      current.y += (target.y - current.y) * EASE

      eyes.style.transform = `translate3d(${(current.x * MAX_X * width).toFixed(2)}px, ${(
        current.y *
        MAX_Y *
        width
      ).toFixed(2)}px, 0)`
      tilt.style.transform = `perspective(1400px) rotateY(${(current.x * TILT_Y).toFixed(2)}deg) rotateX(${(
        -current.y * TILT_X
      ).toFixed(2)}deg)`

      const settled =
        Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001 && !relaxing
      if (!settled) frame = requestAnimationFrame(render)
    }

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    // Only react while the character is actually on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) {
        target.x = 0
        target.y = 0
        relaxing = false
        kick()
      }
    })
    visibility.observe(stage)

    // --- Desktop: follow the cursor -------------------------------------
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !visible) return
      const rect = stage.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height * EYE_LINE
      // Normalise against half the viewport so the full range is reachable,
      // then ease off near the limits so the eyes never feel pinned.
      const nx = (event.clientX - cx) / (window.innerWidth * 0.5)
      const ny = (event.clientY - cy) / (window.innerHeight * 0.5)
      target.x = Math.tanh(nx * 2.4)
      target.y = Math.tanh(ny * 2.4)
      relaxing = false
      kick()
    }

    const rest = () => {
      target.x = 0
      target.y = 0
      relaxing = false
      kick()
    }

    // --- Mobile: react to scroll ----------------------------------------
    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastScrollY
      lastScrollY = y
      if (!visible || Math.abs(delta) < 1) return
      target.y = clamp(target.y + delta * SCROLL_GAIN, -SCROLL_LIMIT, SCROLL_LIMIT)
      relaxing = true
      kick()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', rest)
    window.addEventListener('blur', rest)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      if (frame) cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('mouseleave', rest)
      window.removeEventListener('blur', rest)
      window.removeEventListener('scroll', onScroll)
      eyes.style.transform = ''
      tilt.style.transform = ''
    }
  }, [stageRef, eyesRef, tiltRef])
}
