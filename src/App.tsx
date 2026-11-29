import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Offerings from './components/Offerings'
import Approach from './components/Approach'
import Work from './components/Work'
import Faq from './components/Faq'
import Finale from './components/Finale'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Nav theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Offerings />
        <Approach />
        <Work />
        <Faq />
      </main>
      <Finale theme={theme} />
    </>
  )
}
