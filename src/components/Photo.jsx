import React from 'react'
import { useTranslation } from 'react-i18next'
import { PHOTOS, PHOTO_RATIO, photoSrc } from '../lib/photos'
import { PRODUCTION_HOSTS } from '../lib/siteUrls'

// En production, un emplacement vide reste discret (le terrain seul) : sa consigne ne sert qu'à
// qui prépare le site, en local et en prévisualisation.
const showSlotLabel = () => typeof window !== 'undefined' && !PRODUCTION_HOSTS.includes(window.location.hostname)

/**
 * Une photo du site (`lib/photos.js`). Tant que le fichier n'est pas posé, un emplacement réservé
 * montre l'identifiant et la consigne de la photo attendue, pour qu'on la trouve sans chercher.
 *
 * `fill` : la photo remplit son parent (fond de section) au lieu d'imposer son format.
 * `parallax` : l'image glisse légèrement au défilement (CSS seul, `animation-timeline: view()`),
 * ignoré par les navigateurs qui ne le savent pas et en mouvement réduit.
 */
export default function Photo({ id, ns = 'home', fill = false, parallax = false, priority = false, className = '', showBrief = true }) {
  const { t } = useTranslation(ns)
  const photo = PHOTOS[id]
  const classes = ['photo', fill && 'photo--fill', parallax && 'photo--parallax', className].filter(Boolean).join(' ')
  const style = fill ? undefined : { aspectRatio: PHOTO_RATIO[photo.ratio] }

  if (!photo.ready) {
    return (
      <div className={`${classes} photo--slot`} style={style} role="img" aria-label={t(`photos.${id}`)}>
        <svg className="photo-slot-court" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="10" y="10" width="380" height="220" />
            <line x1="200" y1="10" x2="200" y2="230" />
            <circle cx="200" cy="120" r="30" />
            <rect x="10" y="85" width="80" height="70" />
            <rect x="310" y="85" width="80" height="70" />
            <path d="M10 30 H45 A92 92 0 0 1 45 210 H10" />
            <path d="M390 30 H355 A92 92 0 0 0 355 210 H390" />
          </g>
        </svg>
        {showSlotLabel() && <div className="photo-slot-label">
          <span className="mono">Photo · {id}</span>
          {showBrief && <p>{photo.brief}</p>}
        </div>}
      </div>
    )
  }

  return (
    <div className={classes} style={style}>
      <img
        src={photoSrc(id)}
        alt={t(`photos.${id}`)}
        loading={priority ? 'eager' : 'lazy'}
        fetchpriority={priority ? 'high' : undefined}
        decoding="async"
        draggable="false"
      />
    </div>
  )
}
