import { useRef } from 'react'
import characterSrc from '../../assets/character.png'
import { useGaze } from '../hooks/useGaze'

interface Props {
  className?: string
}

export default function Character({ className = '' }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const eyesRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  useGaze(stageRef, eyesRef, tiltRef)

  return (
    <div
      ref={stageRef}
      className={`stage ${className}`.trim()}
      role="img"
      aria-label="A glossy emerald glass character. Its eyes follow your cursor."
    >
      <div className="stage__ground" aria-hidden="true" />
      <div ref={tiltRef} className="stage__tilt" aria-hidden="true">
        <div className="stage__float">
          <img
            className="stage__body"
            src={characterSrc}
            alt=""
            width={829}
            height={1246}
            decoding="async"
            draggable={false}
          />
          <div ref={eyesRef} className="eyes">
            <span className="eye eye--left" />
            <span className="eye eye--right" />
          </div>
        </div>
      </div>
    </div>
  )
}
