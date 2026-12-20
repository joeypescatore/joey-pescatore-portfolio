import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Geist is the site-wide sans (loaded here, used via font-family 'Geist').
// Article body text keeps its own serif (Spectral) in PostPage.css.
import '@fontsource/geist/300.css'
import '@fontsource/geist/400.css'
import '@fontsource/geist/500.css'
import '@fontsource/geist/600.css'
import '@fontsource/geist/700.css'
import '@fontsource/geist-mono/500.css'
import '@fontsource/geist-mono/600.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
