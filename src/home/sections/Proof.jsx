import React from 'react'
import { useTranslation } from 'react-i18next'
import { useMobile } from '../../hooks/useMobile'
import { CLUB_LOGOS, PARTNER_LOGOS } from '../../lib/logos'
import SectionHead from '../components/SectionHead'
import Marquee from '../components/Marquee'
import { ANCHORS, TESTIMONIALS } from '../copy'

/**
 * La preuve, sur un fond clair quel que soit le thème, pour casser le rythme de la page : les mots
 * du terrain, la première citation en très grand, les autres en ligne, puis les clubs qui ont
 * signé. Des citations réelles, mot pour mot, sans guillemet géant ni avatar inventé.
 */
export default function Proof() {
  const { t } = useTranslation()
  const mobile = useMobile()
  const [lead, ...others] = TESTIMONIALS

  const Caption = ({ q }) => (
    <figcaption>
      <span className="h-quote-name">{q.name}</span>
      <span className="h-quote-role mono">{t(`proof.quotes.${q.id}.role`)}</span>
    </figcaption>
  )

  return (
    <section id={ANCHORS.proof} className="h-section h-proof h-force-light">
      <div className="h-wrap">
        <SectionHead eyebrow={t('proof.eyebrow')} title={t('proof.title')} />

        <figure className="h-quote h-quote--lead" data-reveal>
          <blockquote className="display">{t(`proof.quotes.${lead.id}.quote`)}</blockquote>
          <Caption q={lead} />
        </figure>

        <div className="h-quotes">
          {others.map((q, i) => (
            <figure key={q.id} className="h-quote" data-reveal data-delay={i + 1}>
              <blockquote>{t(`proof.quotes.${q.id}.quote`)}</blockquote>
              <Caption q={q} />
            </figure>
          ))}
        </div>
      </div>

      <div className="h-signed" data-reveal>
        <p className="mono h-signed-label h-wrap">{t('proof.signed')}</p>
        <Marquee
          items={CLUB_LOGOS}
          speed={mobile ? 18 : 22}
          renderItem={(c, i) => <img key={i} className="h-marquee-club" src={c.src} alt={c.alt} draggable={false} />}
        />
        <p className="mono h-signed-label h-wrap">{t('proof.partners')}</p>
        <Marquee
          items={PARTNER_LOGOS}
          speed={mobile ? 18 : 22}
          reverse
          renderItem={(p, i) => <img key={i} className="h-marquee-partner" src={p.srcLight ?? p.src} alt={p.alt} draggable={false} />}
        />
      </div>
    </section>
  )
}
