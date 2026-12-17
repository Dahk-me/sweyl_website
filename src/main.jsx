import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { initI18n } from './i18n'
import './index.css'
import { ANALYTICS_SITE, initAnalytics } from './lib/analytics'

// La langue se charge avant le premier rendu : sans ça, la page clignoterait en clés brutes.
initAnalytics(ANALYTICS_SITE.home)

initI18n('home').then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
})
