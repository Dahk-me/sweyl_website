import React from 'react'
import { useTranslation } from 'react-i18next'
import Photo from '../../components/Photo'
import RevealTitle from '../../components/RevealTitle'
import StoreBadges from '../../components/StoreBadges'
import JoinButton from '../components/JoinButton'
import Phone from '../components/Phone'
import { ANCHORS, COLLAGE, formatStat, statById } from '../copy'

/**
 * L'arrivée, sur le modèle des grands sites du sport (refonte du 17/12/2026) : une photo de salle
 * plein cadre, le titre qui monte ligne à ligne, le bouton, les stores. À droite, deux colonnes
 * qui défilent en sens contraire mêlent photos de terrain et vraies captures : le visiteur voit
 * en même temps le jeu et l'application. Toujours sombre, quel que soit le thème : le texte se
 * pose sur la photo.
 */
const Tile = ({ tile }) => (
  tile.photo
    ? <Photo id={tile.photo} className="h-collage-tile" showBrief={false} />
    : <div className="h-collage-tile h-collage-tile--shot"><Phone shot={tile.shot} theme="dark" /></div>
)

export default function Hero() {
  const { t, i18n } = useTranslation()
  const players = formatStat(statById('players'), i18n.language)
  const coaches = formatStat(statById('coaches'), i18n.language)

  return (
    <section id={ANCHORS.top} className="h-hero h-force-dark">
      <Photo id="home-hero" fill priority className="h-hero-photo" />
      <div className="h-hero-shade" aria-hidden="true" />

      <div className="h-wrap h-hero-grid">
        <div className="h-hero-copy">
          <p className="eyebrow hero-rise" style={{ animationDelay: '0.1s' }}>{t('hero.eyebrow')}</p>
          <RevealTitle as="h1" immediate delay={0.2} className="display h-hero-title" text={t('hero.title')} />
          <p className="h-hero-sub hero-rise" style={{ animationDelay: '0.55s' }}>{t('hero.sub')}</p>
          <div className="h-hero-actions hero-rise" style={{ animationDelay: '0.7s' }}>
            <JoinButton id={ANCHORS.heroJoin} />
          </div>
          <div className="h-hero-foot hero-rise" style={{ animationDelay: '0.85s' }}>
            <StoreBadges size="sm" />
            <p className="h-hero-proof mono">{t('hero.proof', { players, coaches })}</p>
          </div>
        </div>

        <div className="h-collage" aria-hidden="true">
          {COLLAGE.map((column, i) => (
            <div key={i} className={`h-collage-col${i % 2 ? ' h-collage-col--down' : ''}`}>
              <div className="h-collage-track">
                {[...column, ...column].map((tile, j) => <Tile key={j} tile={tile} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
