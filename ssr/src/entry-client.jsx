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

// Rendered client-side only, into its own root — kept out of the hydrated
// tree so it can't cause a server/client markup mismatch.
createRoot(document.getElementById('vitals-overlay-root')).render(
  <StrictMode>
    <VitalsOverlay />
  </StrictMode>,
)
