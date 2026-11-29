import Contact from './Contact'
import BrinaFooter from './brina-footer/BrinaFooter'
import { postJson } from '../lib/api'
import type { Theme } from '../hooks/useTheme'

interface Props {
  theme: Theme
}

/**
 * The closing stage: the contact section and the BRINA liquid-glass footer share one
 * backdrop. The footer is transparent glass, so this layer is what it refracts.
 * The footer component itself is used exactly as supplied.
 */
export default function Finale({ theme }: Props) {
  return (
    <div className="finale">
      <div className="finale__bg" aria-hidden="true">
        <div className="finale__layer finale__layer--light" />
        <div className="finale__layer finale__layer--dark" />
      </div>

      <Contact />

      {/* key: re-seeds the footer's own Day/Evening toggle whenever the site theme changes */}
      <BrinaFooter
        key={theme}
        defaultTheme={theme === 'dark' ? 'evening' : 'day'}
        onSubscribe={(email) => postJson('/subscribe', { email })}
      />
    </div>
  )
}
