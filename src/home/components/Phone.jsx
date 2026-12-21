import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../contexts/theme'
import { SHOT_SIZE } from '../../lib/appShots'

/**
 * Une vraie capture de l'application dans son cadre iPhone (`/assets/app/<shot>_<thème>.webp`,
 * produites par `brand-assets/screenshots`). Elle suit le thème du site, sauf `theme` imposé :
 * une capture posée sur une photo sombre reste en sombre. Texte alternatif dans shots.<shot>.
 */
export default function Phone({ shot, theme: forced, className = '', priority = false }) {
  const { theme } = useTheme()
  const { t } = useTranslation('home')
  return (
    <img
      className={`h-phone ${className}`}
      src={`/assets/app/${shot}_${forced ?? theme}.webp`}
      alt={t(`shots.${shot}`)}
      width={SHOT_SIZE.w}
      height={SHOT_SIZE.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  )
}
