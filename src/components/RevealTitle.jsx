import React from 'react'

/**
 * Un grand titre des fichiers de langue qui monte ligne par ligne à son apparition, chaque ligne
 * sortant de derrière un masque, comme un générique de match. Même convention qu'`Accent.jsx` :
 * « *mot* » passe en orange (y compris d'une ligne à l'autre), « \n » revient à la ligne.
 *
 * L'animation part quand le titre entre à l'écran (`useReveal` lui pose la classe `in`), ou dès
 * l'arrivée avec `immediate` (hero). En mouvement réduit, le titre est simplement là.
 */
function toLines(text) {
  let accent = false
  return text.split('\n').map(line =>
    line.split('*').map((segment, i) => {
      if (i > 0) accent = !accent
      return { text: segment, accent }
    }).filter(s => s.text),
  )
}

export default function RevealTitle({ as: Tag = 'h2', text, className = '', immediate = false, delay = 0, accentClass = 'accent' }) {
  const lines = toLines(text)
  return (
    <Tag className={`reveal-title${immediate ? ' reveal-title--now' : ''} ${className}`} data-reveal={immediate ? undefined : 'title'}>
      {lines.map((segments, i) => (
        <span key={i} className="reveal-line">
          <span className="reveal-line-in" style={{ transitionDelay: `${delay + i * 0.09}s`, animationDelay: `${delay + i * 0.09}s` }}>
            {segments.map((s, j) => s.accent
              ? <span key={j} className={accentClass}>{s.text}</span>
              : <React.Fragment key={j}>{s.text}</React.Fragment>)}
          </span>
        </span>
      ))}
    </Tag>
  )
}
