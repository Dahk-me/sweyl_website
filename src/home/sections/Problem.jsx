import React from 'react'
import { useTranslation } from 'react-i18next'
import Accent from '../../components/Accent'
import Photo from '../../components/Photo'
import SectionHead from '../components/SectionHead'
import { ANCHORS, PROBLEMS, seasonProgress } from '../copy'

/**
 * Faire ressentir la douleur : coacher et diriger sans données. À gauche, une photo de coach au
 * bord du terrain, qui reste à l'écran pendant qu'on lit ; à droite, chaque douleur en une phrase,
 * un filet entre elles. Ni icône ni numéro (CLAUDE.md, « Ne jamais avoir l'air fait par une IA »).
 */
export default function Problem() {
  const { t, i18n } = useTranslation()
  const { season, ratio } = seasonProgress()
  const percent = new Intl.NumberFormat(i18n.language, { style: 'percent', maximumFractionDigits: 0 }).format(ratio)

  return (
    <section id={ANCHORS.problem} className="h-section h-problem">
      <div className="h-wrap h-problem-grid">
        <div className="h-problem-media">
          <Photo id="home-problem" parallax className="h-problem-photo" />
        </div>

        <div className="h-problem-copy">
          <SectionHead eyebrow={t('problem.eyebrow')} title={t('problem.title')} sub={t('problem.intro')} />

          <div className="h-pains">
            {PROBLEMS.map(id => (
              <article key={id} className="h-pain" data-reveal>
                <h3 className="h-pain-title">{t(`problem.cards.${id}.title`)}</h3>
                <p className="h-pain-text">{t(`problem.cards.${id}.text`)}</p>
              </article>
            ))}
          </div>

          <div className="h-problem-end" data-reveal>
            <p className="display h-problem-transition"><Accent text={t('problem.transition')} /></p>
            <div className="h-season" style={{ '--progress': ratio }}>
              <div className="h-season-track"><span className="h-season-fill" /></div>
              <p className="h-season-legend mono">{t('problem.season', { season, percent })}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
