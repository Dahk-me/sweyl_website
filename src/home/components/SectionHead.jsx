import React from 'react'
import RevealTitle from '../../components/RevealTitle'

/**
 * L'en-tête d'une section, aligné à gauche : l'ancre factuelle en orange, l'idée forte qui monte
 * ligne à ligne, une précision.
 */
export default function SectionHead({ eyebrow, title, sub, className = '' }) {
  return (
    <header className={`h-head ${className}`}>
      {eyebrow && <p className="eyebrow h-eyebrow" data-reveal>{eyebrow}</p>}
      <RevealTitle className="display h-title" text={title} />
      {sub && <p className="h-sub" data-reveal data-delay="1">{sub}</p>}
    </header>
  )
}
