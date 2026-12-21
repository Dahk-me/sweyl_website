import React from 'react'
import { useTranslation } from 'react-i18next'
import { IconArrow } from '../../components/Icons'
import RevealTitle from '../../components/RevealTitle'
import SweylProMark from '../../components/SweylProMark'
import { proUrl } from '../../lib/siteUrls'
import { ANCHORS } from '../copy'
import { ANALYTICS_ATTR } from '../../lib/analytics'

/**
 * Le passage vers l'offre Pro, pour les équipes de PN à N1 : la marque, une accroche, et la vraie
 * préparation de match sur tablette. Le mot « pro » n'y est jamais un niveau (CLAUDE.md du site).
 */
export default function ProTeaser() {
  const { t } = useTranslation()
  return (
    <section id={ANCHORS.pro} className="h-section h-pro h-force-dark">
      <div className="h-wrap h-pro-grid">
        <div className="h-pro-copy">
          <div data-reveal><SweylProMark /></div>
          <p className="eyebrow" data-reveal>{t('pro.eyebrow')}</p>
          <RevealTitle className="display h-title" text={t('pro.title')} />
          <p className="h-sub" data-reveal data-delay="1">{t('pro.sub')}</p>
          <a className="btn-ghost h-pro-link" href={proUrl()} data-reveal data-delay="2" data-attr={ANALYTICS_ATTR.pro}>
            {t('pro.link')}
            <IconArrow size={15} stroke={2} />
          </a>
        </div>
        <div className="h-pro-visual" data-reveal="clip">
          <img src="/assets/pro/preparation_tablet_dark.webp" alt={t('pro.alt')} width="1400" height="998" loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
    </section>
  )
}
