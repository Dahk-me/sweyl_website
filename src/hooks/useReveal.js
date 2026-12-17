import { useEffect } from 'react'

/**
 * Fait apparaître au défilement chaque élément `[data-reveal]` (classe `in`), une seule fois.
 * Variantes, en CSS (`index.css`) : `data-reveal` seul monte en fondu, `="clip"` se découvre de
 * bas en haut (photos, captures), `="title"` fait monter les lignes d'un `RevealTitle`.
 * Les éléments ajoutés plus tard (changement de langue, onglet) sont suivis eux aussi.
 */
export const useReveal = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    const watch = root => root.querySelectorAll?.('[data-reveal]:not(.in)').forEach(el => obs.observe(el))
    watch(document)
    const mutations = new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return
      if (n.matches('[data-reveal]:not(.in)')) obs.observe(n)
      watch(n)
    })))
    mutations.observe(document.body, { childList: true, subtree: true })
    return () => { obs.disconnect(); mutations.disconnect() }
  }, [])
}
