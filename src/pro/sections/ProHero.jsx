import React from 'react'
import { useTranslation } from 'react-i18next'
import { IconArrow } from '../../components/Icons'
import Photo from '../../components/Photo'
import RevealTitle from '../../components/RevealTitle'
import { DEMO_ANCHOR } from '../copy'
import TacticBoard from './TacticBoard'
import { ANALYTICS_ATTR } from '../../lib/analytics'

/**
 * Un seul écran à l'arrivée : la photo d'un banc en plein match, la marque animée, l'accroche, la
 * démo. Le système joué (`TacticBoard`) se trace à droite, comme sur le tableau du coach. Toujours
 * sombre : le texte se pose sur la photo (refonte du 17/12/2026).
 */
export default function ProHero() {
  const { t } = useTranslation('pro')
  return (
    <section className="pro-hero pro-force-dark" id="top">
      <Photo id="pro-hero" ns="pro" fill priority className="pro-hero-photo" />
      <div className="pro-hero-shade" aria-hidden="true" />
      <TacticBoard />
      <div className="pro-hero-content">
        <div className="pro-hero-brand">
          <div className="hero-logo pro-hero-logo" aria-hidden="true" />
          <div className="hero-wordmark pro-hero-wordmark">SWEYL <span className="pro-accent">PRO</span></div>
        </div>
        <div className="eyebrow hero-rise" style={{ animationDelay: '0.45s' }}>{t('hero.eyebrow')}</div>
        <RevealTitle as="h1" immediate delay={0.55} className="display" text={t('hero.title')} accentClass="pro-accent" />
        <p className="pro-hero-sub hero-rise" style={{ animationDelay: '0.9s' }}>{t('hero.sub')}</p>
        <div className="pro-hero-ctas hero-rise" style={{ animationDelay: '1.05s' }}>
          <a className="btn-primary" href={`#${DEMO_ANCHOR}`} data-attr={ANALYTICS_ATTR.demoHero}>{t('hero.cta')}<IconArrow size={14} /></a>
          <span className="pro-devices">{t('hero.devices')}</span>
        </div>
      </div>
    </section>
  )
}
