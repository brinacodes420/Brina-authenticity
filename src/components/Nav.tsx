
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import GooeyNav from './GooeyNav'
import { useActiveSection } from '../hooks/useActiveSection'
import { NAV_LINKS, NAV_SECTION_IDS } from '../data/content'
import type { Theme } from '../hooks/useTheme'


interface Props {
  theme: Theme
  onToggleTheme: () => void
}

export default function Nav({ theme, onToggleTheme }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const active = useActiveSection(NAV_SECTION_IDS)

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((link) => link.id === active)
  )

  const logo =
    theme !== 'light'
      ? '/images/brina-dark.png'
      : '/images/brina-emrald.png'

useEffect(() => {
  const onScroll = () => {
    const hero = document.getElementById('overview')

    if (!hero) {
      setScrolled(window.scrollY > 24)
      return
    }

    const heroBottom = hero.getBoundingClientRect().bottom

    // Reveal the glass navbar near the end of the hero
    setScrolled(heroBottom <= window.innerHeight * 0.35)
  }

  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  return () => window.removeEventListener('scroll', onScroll)
}, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className="nav"
      data-scrolled={scrolled || open}
      data-open={open}
    >
      <div className="nav__bar">

        <div className="nav__glass" aria-hidden="true">
          <span className="nav__caustic" />
          <span className="nav__sheen" />
        </div>

        {/* LEFT: LOGO */}
        <a
          href="#overview"
          className="logo nav__logo"
          aria-label="Brina, back to top"
          onClick={close}
        >
          <img src={logo} alt="" className="logoo" />
          Brina
        </a>

        {/* CENTRE: GOOEY NAVIGATION */}
        <div className="nav__links">
          <GooeyNav
            items={NAV_LINKS.map((link) => ({
              label: link.label,
              href: `#${link.id}`,
            }))}
            activeIndex={activeIndex}
            theme={theme === 'light' ? 'light' : 'dark'}
            size="md"
            frame={false}
            animationTime={600}
          />
        </div>

        {/* RIGHT: ACTIONS */}
       <div className="nav__actions">
  <ThemeToggle theme={theme} onToggle={onToggleTheme} />

  <button
    type="button"
    className="burger"
    aria-expanded={open}
    aria-controls="mobile-menu"
    aria-label={open ? 'Close menu' : 'Open menu'}
    onClick={() => setOpen((v) => !v)}
  >
    <span />
    <span />
  </button>
</div>

    <a
      href="#contact"
      className="btn btn--emerald btn--sm nav__cta nav__cta--desktop"
    >
      <span className="button__face">Start a project</span>
      <span className="button__face-alt" aria-hidden="true">
        Start a project
      </span>
      <span className="button__fill" aria-hidden="true" />
    </a>

        {/* MOBILE MENU */}
        <nav
          id="mobile-menu"
          className="menu"
          aria-label="Mobile"
          data-open={open}
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="menu__link"
              style={{
                transitionDelay: `${open ? 80 + i * 45 : 0}ms`,
              }}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
      {/*   
      <STEPS  />
      <div>who are you {STEPS.number}</div>
       <div>who are you {STEPS.kicker}</div>


      { 
        <div>
        <p>whow old are you {.number}</p>
        <p>whow old are you {.kicker}</p>
        </div>
      }
          */}

      <a
        href="#contact"
        className="btn btn--emerald menu__cta"
        onClick={close}
      >
        <span className="button__face">Start a project</span>
        <span className="button__face-alt" aria-hidden="true">
          Start a project
        </span>
        <span className="button__fill" aria-hidden="true" />
      </a>
        </nav>

      </div>
    </header>
  )
}
