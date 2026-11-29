import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Theme transitions stay off until the first frame has painted,
// so the initial load never animates from the wrong palette.
requestAnimationFrame(() =>
  requestAnimationFrame(() => document.documentElement.classList.remove('no-transition')),
)
