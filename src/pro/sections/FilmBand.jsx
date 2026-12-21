import React from 'react'
import { useTranslation } from 'react-i18next'
import Photo from '../../components/Photo'
import RevealTitle from '../../components/RevealTitle'
import { PHOTOS } from '../../lib/photos'

const PHOTO_ID = 'pro-video'

/**
 * Une respiration plein cadre avant la vidéo : une vraie séance de staff devant le film, et une
 * phrase. La page montre des gens au travail, pas seulement des écrans. Sans photo posée, la bande
 * entière disparaît : une phrase seule sur un fond vide ne respire pas, elle troue la page.
 */
export default function FilmBand() {
  const { t } = useTranslation('pro')
  if (!PHOTOS[PHOTO_ID].ready) return null
  return (
    <section className="pro-band pro-force-dark">
      <Photo id={PHOTO_ID} ns="pro" fill parallax className="pro-band-photo" />
      <div className="pro-band-shade" aria-hidden="true" />
      <div className="pro-in pro-band-in">
        <div className="eyebrow" data-reveal>{t('band.eyebrow')}</div>
        <RevealTitle className="display pro-band-title" text={t('band.title')} accentClass="pro-accent" />
      </div>
    </section>
  )
}
