import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { initMetaPixel } from './lib/metaPixel.js'
import { initRouting } from './lib/router.js'
import './index.css'

// Outside React so StrictMode / re-renders can't initialize them twice
initMetaPixel()
initRouting()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* "user" = framer-motion follows the visitor's prefers-reduced-motion setting */}
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </MotionConfig>
  </React.StrictMode>,
)
