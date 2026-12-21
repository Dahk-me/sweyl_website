import React from 'react'
import { useTranslation } from 'react-i18next'
import { IconArrow } from '../../components/Icons'
import Photo from '../../components/Photo'
import RevealTitle from '../../components/RevealTitle'
import { appUrl, clubSignupUrl } from '../../lib/siteUrls'
import SectionHead from '../components/SectionHead'
import Phone from '../components/Phone'
import { ANCHORS, CTA, PILLARS } from '../copy'

/**
 * Les cinq temps forts de Sweyl, un par public, sur le modèle des grands sites du sport : une
 * photo de salle, la vraie capture de l'application posée dessus, et en face le titre, deux
 * phrases et un lien. Le côté de la photo alterne. Chaque section porte l'ancre de son public,
 * cible du menu du header.
 */
const HREF = { [CTA.signup]: clubSignupUrl, [CTA.app]: appUrl }

function Pillar({ pillar, index }) {
  const { t } = useTranslation()
  const text = key => t(`pillars.${pillar.id}.${key}`)
  const flip = index % 2 === 1

  return (
    <article id={pillar.id} className={`h-pillar h-pillar--phone-${pillar.phoneSide}${flip ? ' h-pillar--flip' : ''}`}>
      <div className="h-pillar-media">
        <div data-reveal="clip" className="h-pillar-photo-wrap">
          <Photo id={pillar.photo} parallax className="h-pillar-photo" />
        </div>
        <div className="h-pillar-phone" data-reveal data-delay="2">
          <Phone shot={pillar.shot} />
        </div>
      </div>

      <div className="h-pillar-copy">
        <p className="eyebrow" data-reveal>{text('eyebrow')}</p>
        <RevealTitle as="h3" className="display h-pillar-title" text={text('title')} />
        <p className="h-pillar-sub" data-reveal data-delay="1">{text('sub')}</p>
        <p className="h-pillar-detail" data-reveal data-delay="2">{text('detail')}</p>
        <a className="h-link" href={HREF[pillar.cta]()} data-reveal data-delay="3">
          {text('link')}
          <IconArrow size={15} stroke={2} />
        </a>
      </div>
    </article>
  )
}

export default function Pillars() {
  const { t } = useTranslation()
  return (
    <section id={ANCHORS.forWho} className="h-section h-pillars">
      <div className="h-wrap">
        <SectionHead className="h-head--wide" eyebrow={t('pillars.eyebrow')} title={t('pillars.title')} sub={t('pillars.sub')} />
        <div className="h-pillar-list">
          {PILLARS.map((pillar, i) => <Pillar key={pillar.id} pillar={pillar} index={i} />)}
        </div>
      </div>
    </section>
  )
}
