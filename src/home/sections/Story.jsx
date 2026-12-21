import React from 'react'
import { useTranslation } from 'react-i18next'
import Photo from '../../components/Photo'
import RevealTitle from '../../components/RevealTitle'
import { ANCHORS } from '../copy'

/**
 * D'où vient Sweyl : des salles de Reims et des clubs qui le testent chaque week-end. Les gens
 * achètent à des gens : une vraie photo et deux phrases vraies, rien d'autre.
 */
export default function Story() {
  const { t } = useTranslation()
  return (
    <section id={ANCHORS.story} className="h-section h-story">
      <div className="h-wrap h-story-grid">
        <div data-reveal="clip" className="h-story-media">
          <Photo id="home-story" parallax />
        </div>
        <div className="h-story-copy">
          <p className="eyebrow" data-reveal>{t('story.eyebrow')}</p>
          <RevealTitle className="display h-title" text={t('story.title')} />
          <p className="h-story-text" data-reveal data-delay="1">{t('story.p1')}</p>
          <p className="h-story-text" data-reveal data-delay="2">{t('story.p2')}</p>
          <p className="h-story-sign mono" data-reveal data-delay="3">{t('footer.signature')}</p>
        </div>
      </div>
    </section>
  )
}
