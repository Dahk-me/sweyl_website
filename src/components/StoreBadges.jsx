import React from 'react'
import { useTranslation } from 'react-i18next'
import { STORE, STORES, storeIsLive } from '../lib/stores'
import { ANALYTICS_ATTR } from '../lib/analytics'

/**
 * Les badges App Store et Google Play, partagés par sweyl.com et pro.sweyl.com. Un store sans lien
 * (`lib/stores.js`) garde son badge, atténué, avec « Bientôt disponible » : le visiteur sait que
 * l'app arrive, sans cliquer dans le vide. Les noms des stores ne se traduisent pas.
 */
const AppleGlyph = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
    <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.1 8.79.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5zM14.18 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.56-1.23z" />
  </svg>
)

const PlayGlyph = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M3.6 2.3 13.4 12l-9.8 9.7c-.3-.2-.5-.6-.5-1V3.3c0-.4.2-.8.5-1z" fill="#00d7fe" />
    <path d="m16.7 8.7-3.3 3.3-9.8-9.7c.4-.3 1-.3 1.5 0z" fill="#00f076" />
    <path d="m16.7 15.3-11.6 6.4c-.5.3-1.1.3-1.5 0l9.8-9.7z" fill="#ff3a44" />
    <path d="m20.4 10.6-3.7-1.9L13.4 12l3.3 3.3 3.7-1.9c1-.6 1-2.2 0-2.8z" fill="#ffd400" />
  </svg>
)

const BADGES = [
  { store: STORE.appStore, glyph: AppleGlyph, name: 'App Store', top: 'stores.appStoreTop' },
  { store: STORE.googlePlay, glyph: PlayGlyph, name: 'Google Play', top: 'stores.googlePlayTop' },
]

export default function StoreBadges({ className = '', showSoon = true, size = 'md' }) {
  const { t } = useTranslation('common')
  const anyPending = BADGES.some(b => !storeIsLive(b.store))

  return (
    <div className={`store-badges store-badges--${size} ${className}`}>
      <div className="store-badges-row">
        {BADGES.map(({ store, glyph: Glyph, name, top }) => {
          const live = storeIsLive(store)
          const content = (
            <>
              <Glyph />
              <span className="store-badge-text">
                <small>{t(top)}</small>
                <strong>{name}</strong>
              </span>
            </>
          )
          return live ? (
            <a key={store} className="store-badge" href={STORES[store].url} target="_blank" rel="noopener noreferrer" data-attr={`${ANALYTICS_ATTR.store}-${store}`}>{content}</a>
          ) : (
            <span key={store} className="store-badge is-soon" aria-disabled="true">{content}</span>
          )
        })}
      </div>
      {showSoon && anyPending && <p className="store-badges-soon mono">{t('stores.soon')}</p>}
    </div>
  )
}

/** Les QR codes renseignés dans `lib/stores.js` ; rien tant qu'aucun ne l'est. */
export function StoreQrCodes({ className = '' }) {
  const { t } = useTranslation('common')
  const codes = BADGES.filter(b => STORES[b.store].qr)
  if (!codes.length) return null
  return (
    <div className={`store-qr ${className}`}>
      {codes.map(b => (
        <figure key={b.store}>
          <img src={STORES[b.store].qr} alt={t('stores.qrAlt', { store: b.name })} width="120" height="120" />
          <figcaption className="mono">{b.name}</figcaption>
        </figure>
      ))}
      <p className="store-qr-hint">{t('stores.qrHint')}</p>
    </div>
  )
}
