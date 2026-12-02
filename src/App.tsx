
import { useState } from 'react'

import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Offerings from './components/Offerings'
import Approach from './components/Approach'
import Work from './components/Work'
import Faq from './components/Faq'
import Finale from './components/Finale'
import Loader from './components/Loader'
import BlobCursor from './components/BlobCursor'
import { useTheme } from './hooks/useTheme'
import TextReveal from './components/TextReveal'

export default function App() {
  const { theme, toggle } = useTheme()
  const [showLoader, setShowLoader] = useState(true)

  return (
    <>
      <BlobCursor
        material="chrome"
        color="#10b981"
        size={55}
        trail={16}
        lag={0.55}
        goo={0.9}
        stretch={0.6}
        wobble={0.8}
        shine={1}
        hideCursor
        splash={false}
        blend="normal"
      />

      <div className="brina-website">
        {!showLoader && <Nav theme={theme} onToggleTheme={toggle} />}
        <Hero />
        <Marquee />
        <About />
        <Offerings />
        <Approach />
        <Work />
        <Faq />
        <TextReveal />
        <Finale theme={theme} />
      </div>

      {showLoader && (
        <Loader onReveal={() => setShowLoader(false)} />
      )}
    </>
  )
}
