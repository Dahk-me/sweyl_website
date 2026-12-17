import React from 'react'
import ReactDOM from 'react-dom/client'
import ProApp from './ProApp'
import { initI18n } from '../i18n'
import '../index.css'
import './pro.css'
import { ANALYTICS_SITE, initAnalytics } from '../lib/analytics'

// La langue se charge avant le premier rendu : sans ça, la page clignoterait en clés brutes.
initAnalytics(ANALYTICS_SITE.pro)

initI18n('pro').then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <ProApp />
    </React.StrictMode>
  )
})
