import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  id?: string
}

export default function SectionHead({ eyebrow, title, children, id }: Props) {
  return (
    <Reveal className="head">
      <p className="eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="head__title" id={id}>
        {title}
      </h2>
      {children ? <p className="head__lead">{children}</p> : null}
    </Reveal>
  )
}
