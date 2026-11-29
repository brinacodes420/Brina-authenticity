
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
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

  // Change the logo according to the selected theme.
  const logo =
    theme !== 'light'
      ? '/images/brina-dark.png'
      : '/images/brina-emrald.png'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Escape closes the menu; widening the viewport resets it.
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

  // Lock page scroll behind the open mobile menu.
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
        <a
          href="#overview"
          className="logo"
          aria-label="Brina, back to top"
          onClick={close}
        >
          <img
            src={logo}
            alt=""
            className="logoo"
          />
          Brina
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav__link"
              aria-current={
                active === link.id ? 'true' : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            href="#contact"
            className="btn btn--emerald btn--sm nav__cta"
          >
            Start a project
          </a>

          <ThemeToggle
            theme={theme}
            onToggle={onToggleTheme}
          />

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

          <a
            href="#contact"
            className="btn btn--emerald menu__cta"
            onClick={close}
          >
            Start a project
          </a>
        </nav>
      </div>
    </header>
  )
}
