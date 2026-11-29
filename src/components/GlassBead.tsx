import type { CSSProperties } from 'react'
import type { Tone } from '../data/content'

interface Props {
  tone: Tone
  className?: string
  style?: CSSProperties
}

/** A small decorative glass orb, a quiet echo of the hero character. */
export default function GlassBead({ tone, className = '', style }: Props) {
  return <span className={`bead bead--${tone} ${className}`.trim()} style={style} aria-hidden="true" />
}
