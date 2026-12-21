import React from 'react'
import { useTranslation } from 'react-i18next'
import { DEVICE } from '../proShots'
import DeviceShot from './DeviceShot'
import RevealTitle from '../../components/RevealTitle'

/** Un temps du match, en tablette paysage : le texte et sa fiche technique d'un côté, la capture de l'autre. */
export default function Pillar({ section }) {
  const { t } = useTranslation('pro')
  const text = key => t(`sections.${section.key}.${key}`)
  return (
    <section className={'pro-sec pro-pillar' + (section.flip ? ' pro-pillar--flip' : '')} id={section.id}>
      <div className="pro-in">
        <div className="pro-pillar-grid">
          <div className="pro-pillar-text pro-sh">
            <div className="eyebrow" data-reveal>{text('eyebrow')}</div>
            <RevealTitle className="display" text={text('title')} accentClass="pro-accent" />
            <p data-reveal data-delay="1">{text('sub')}</p>
            <dl className="pro-spec" data-reveal data-delay="2">
              {section.spec.map(id => <div key={id}><dt>{text(`spec.${id}.label`)}</dt><dd>{text(`spec.${id}.value`)}</dd></div>)}
            </dl>
          </div>
          <div className="pro-pillar-visual" data-reveal="clip">
            <DeviceShot shot={section.shot} device={DEVICE.tablet} />
          </div>
        </div>
      </div>
    </section>
  )
}
