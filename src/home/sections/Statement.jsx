import React from 'react'
import { useTranslation } from 'react-i18next'
import { ANCHORS, STATS, formatStat } from '../copy'

/**
 * La phrase qui dit ce qu'est Sweyl, en très grand, qui s'allume mot à mot au défilement, puis
 * les chiffres des clubs, posés tels quels (jamais de compteur qui monte). Mouvement réduit : la
 * phrase est allumée d'emblée.
 */
function useScrollProgress(ref) {
  const [progress, setProgress] = React.useState(0)
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setProgress(1); return undefined }
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 quand le haut du texte entre par le bas de l'écran, 1 quand son bas passe le milieu.
      const p = (vh * 0.9 - r.top) / (r.height + vh * 0.4)
      setProgress(Math.min(1, Math.max(0, p)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref])
  return progress
}

export default function Statement() {
  const { t, i18n } = useTranslation()
  const ref = React.useRef(null)
  const progress = useScrollProgress(ref)
  const words = t('statement.text').split(' ')
  const lit = Math.round(progress * words.length)

  return (
    <section id={ANCHORS.vision} className="h-statement">
      <div className="h-wrap">
        <p ref={ref} className="h-statement-text">
          {words.map((word, i) => (
            <span key={i} className={i < lit ? 'is-lit' : undefined}>{word} </span>
          ))}
        </p>

        <dl className="h-stats">
          {STATS.map((stat, i) => (
            <div key={stat.id} className="h-stat" data-reveal data-delay={i}>
              <dt className="mono">{t(`statement.stats.${stat.id}`)}</dt>
              <dd className="display">{formatStat(stat, i18n.language)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
