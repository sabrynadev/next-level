import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/barlow-condensed/latin-800-italic.css'
import '@fontsource/barlow-condensed/latin-900-italic.css'
import '@fontsource-variable/inter/wght.css'
import './styles/base.css'
import './styles/home.css'
import './styles/shop.css'
import { StoreProvider } from './context/StoreProvider'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider><App /></StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  </StrictMode>,
)
