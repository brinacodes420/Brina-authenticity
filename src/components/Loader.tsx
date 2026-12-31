import { useEffect, useRef, useState } from 'react'
import FlexCarousel, {
  preloadFlexCarouselImages,
} from '../components/FlexCarousel'
import '../styles/Loader.css'

interface LoaderProps {
  onReveal: () => void
}

type LoaderPhase = 'logo' | 'carousel'

const delay = (ms: number) =>
  new Promise<void>(resolve => window.setTimeout(resolve, ms))

const preloadImage = (src: string): Promise<void> =>
  new Promise(resolve => {
    const image = new Image()
    const timeout = window.setTimeout(() => resolve(), 7000)

    const finish = () => {
      window.clearTimeout(timeout)
      resolve()
    }

    image.onload = finish
    image.onerror = finish
    image.src = src

    if (image.complete) finish()
  })

export default function Loader({ onReveal }: LoaderProps) {
  const [phase, setPhase] = useState<LoaderPhase>('logo')
  const revealTimer = useRef<number | null>(null)

  useEffect(() => {
    let cancelled = false

    const prepare = async () => {
      const assetsReady = Promise.all([
        preloadFlexCarouselImages(),
        preloadImage('/images/Dreamy.png'),
        preloadImage('/images/brina-loader.png'),
        preloadImage(
          'https://cdn.21st.dev/assets/localized/5bb1be92440e920def3eb36ad5a610d609240616cd8b11c0effe6b92bcafe06e.jpg'
        ),
      ])

      // Keep the logo visible briefly while assets prepare.
      await Promise.all([
        Promise.race([
          assetsReady,
          delay(5000),
        ]),
        delay(6000),
      ])

      if (!cancelled) {
        setPhase('carousel')
      }
    }

    void prepare()

    return () => {
      cancelled = true

      if (revealTimer.current !== null) {
        window.clearTimeout(revealTimer.current)
      }
    }
  }, [])

  return (
    <main className="loader-page">
      {phase === 'logo' ? (
        <div className="loader-logo-intro">
          <img
            src="/images/brina-loader.png"
            alt="BRINA"
            className="loader-logo"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      ) : (
      <FlexCarousel
        preset="liquid"
        intro="rise"
        bend={0.17}
        reach={0.24}
        dispersion={0.25}
        autoplay={true}
        interval={1}
        onReveal={onReveal}
      />
      )}
    </main>
  )
}