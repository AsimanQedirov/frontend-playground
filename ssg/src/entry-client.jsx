import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import VitalsOverlay from './VitalsOverlay.jsx'

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <App {...window.__INITIAL_DATA__} />
  </StrictMode>,
)

// Client-only, its own root — kept out of the hydrated tree so it can't
// cause a mismatch against the HTML that was generated at build time.
createRoot(document.getElementById('vitals-overlay-root')).render(
  <StrictMode>
    <VitalsOverlay />
  </StrictMode>,
)
