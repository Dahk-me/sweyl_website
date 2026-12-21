import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PHOTOS, PHOTO_RATIO, photoSrc } from '../lib/photos'

/**
 * Une photo du site (`lib/photos.js`). Tant que le fichier n'est pas posé (`ready: false`), rien ne
 * s'affiche (*Ismail, 21/12/2026* : le site se déploie sans emplacement vide).
 *
 * `fill` : la photo remplit son parent (fond de section) au lieu d'imposer son format.
 * `parallax` : l'image glisse légèrement au défilement (CSS seul, `animation-timeline: view()`),
 * ignoré par les navigateurs qui ne le savent pas et en mouvement réduit.
 */
export default function Photo({ id, ns = 'home', fill = false, parallax = false, priority = false, className = '' }) {
  const { t } = useTranslation(ns)
  const photo = PHOTOS[id]
  const classes = ['photo', fill && 'photo--fill', parallax && 'photo--parallax', className].filter(Boolean).join(' ')
  const style = fill ? undefined : { aspectRatio: PHOTO_RATIO[photo.ratio] }

  // Un emplacement sans photo posée ne rend rien : le site se publie propre, la consigne de la
  // photo attendue vit dans lib/photos.js et docs/PHOTOS.md.
  // Fondu à la fin du chargement ; une image déjà en cache est complète dès son montage.
  const [loaded, setLoaded] = useState(false)
  const watch = img => { if (img?.complete && img.naturalWidth) setLoaded(true) }

  if (!photo.ready) return null

  return (
    <div className={classes} style={style}>
      <img
        ref={watch}
        className={loaded ? 'is-loaded' : undefined}
        onLoad={() => setLoaded(true)}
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
