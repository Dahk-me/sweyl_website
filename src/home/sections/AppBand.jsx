import React from 'react'
import { useTranslation } from 'react-i18next'
import { IconArrow } from '../../components/Icons'
import RevealTitle from '../../components/RevealTitle'
import StoreBadges, { StoreQrCodes } from '../../components/StoreBadges'
import { appUrl } from '../../lib/siteUrls'
import Phone from '../components/Phone'
import { ANCHORS } from '../copy'

/**
 * L'application à installer : les badges des stores (« Bientôt disponible » tant que leurs liens
 * manquent, `lib/stores.js`), les QR codes dès qu'ils existent, et deux vraies captures qui se
 * croisent. Fond orange plein : c'est la seule section de la page qui le porte.
 */
export default function AppBand() {
  const { t } = useTranslation()
  return (
    <section id={ANCHORS.app} className="h-app">
      <div className="h-wrap h-app-grid">
        <div className="h-app-copy">
          <p className="eyebrow h-app-eyebrow" data-reveal>{t('app.eyebrow')}</p>
          <RevealTitle className="display h-app-title" text={t('app.title')} accentClass="h-app-accent" />
          <p className="h-app-sub" data-reveal data-delay="1">{t('app.sub')}</p>
          <div data-reveal data-delay="2">
            <StoreBadges className="h-app-badges" />
            <StoreQrCodes />
            <a className="h-link h-app-open" href={appUrl()}>
              {t('app.open')}
              <IconArrow size={15} stroke={2} />
            </a>
          </div>
        </div>
        <div className="h-app-phones" aria-hidden="true">
          <div className="h-app-phone h-app-phone--back" data-reveal data-delay="1"><Phone shot="familles2" theme="dark" /></div>
          <div className="h-app-phone h-app-phone--front" data-reveal data-delay="2"><Phone shot="live" theme="dark" /></div>
        </div>
      </div>
    </section>
  )
}
