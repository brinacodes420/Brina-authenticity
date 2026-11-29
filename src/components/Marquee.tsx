import { MARQUEE_WORDS } from '../data/content'

/** A slow, decorative ribbon of what Brina does. Duplicated once for a seamless loop. */
export default function Marquee() {
  const run = (key: string) =>
    MARQUEE_WORDS.map((word, i) => (
      <span className="marquee__item" key={`${key}-${i}`}>
        <span className={i % 2 ? 'marquee__word marquee__word--solid' : 'marquee__word'}>{word}</span>
        <span className="marquee__gem" />
      </span>
    ))

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {run('a')}
        {run('b')}
        {run('c')}
        {run('d')}
      </div>
    </div>
  )
}
