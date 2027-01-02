import { useState } from 'react'

import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Offerings from './components/Offerings'
import Approach from './components/Approach'
import Work from './components/Work'
import Faq from './components/Faq'
import Contact from './components/Contact'
import BrinaFooter from './components/brina-footer/BrinaFooter'
import Loader from './components/Loader'
import { useTheme } from './hooks/useTheme'
import TextReveal from './components/TextReveal'
import BlobCursor from './components/BlobCursor'
import PatternWaves from './components/PatternWaves'
import { postJson } from './lib/api'

export default function App() {
  const { theme, toggle } = useTheme()
  const [showLoader, setShowLoader] = useState(true)

  return (
    <>
      <BlobCursor
        material="chrome"
        size={50}
        magnify
        magnification={1.8}
        magnifyRadius={0.85}
        hideCursor
      />

      <div className="brina-website">
        {!showLoader && (
          <Nav
            theme={theme}
            onToggleTheme={toggle}
          />
        )}

        <Hero />

        <div className="pattern-stage">
          <PatternWaves
            preset="silk"
            color={theme === 'light' ? '#A4C639' : '#1FA575'}
            backgroundColor="rgba(0,0,0,0)"
            opacity={theme === 'light' ? 0.22 : 0.22}
            fade="none"
            interactive
            className="pattern-stage__waves"
          />

          <div className="pattern-stage__content">
            <Marquee />
            <About />
            <Offerings />
            <Work />
            <Approach />
            <Faq />
            <TextReveal />
            <Contact />
          </div>
        </div>

        <div className="finale">
          <div className="finale__bg" aria-hidden="true">
            <div className="finale__layer finale__layer--light" />
            <div className="finale__layer finale__layer--dark" />
          </div>
          <BrinaFooter
            key={theme}
            defaultTheme={theme === 'dark' ? 'evening' : 'day'}
            onSubscribe={(email) => postJson('/subscribe', { email })}
          />
        </div>
      </div>

      {showLoader && (
        <Loader onReveal={() => setShowLoader(false)} />
      )}
    </>
  )
}
