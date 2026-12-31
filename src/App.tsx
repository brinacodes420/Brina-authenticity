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
import { useTheme } from './hooks/useTheme'
import TextReveal from './components/TextReveal'
import BlobCursor from './components/BlobCursor'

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
        <Marquee />
        <About />
        <Offerings />
        <Work />
        <Approach />
        <Faq />
        <TextReveal />
        <Finale theme={theme} />
      </div>

      {showLoader && (
        <Loader
          onReveal={() => setShowLoader(false)}
        />
      )}
    </>
  )
}