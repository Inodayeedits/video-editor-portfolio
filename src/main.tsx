import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './app/lib/gsap'
import { App } from './app/App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
