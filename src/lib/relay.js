/**
 * Ce qui fait passer la mesure d'audience à travers les bloqueurs de contenu, repris de
 * gts-ui-react (`src/lib/usage/proxyPath.ts` et `bundle.ts`, constats du 15/12/2026). Fichier
 * sans import pour que `vite.config.js` et `middleware.js` puissent le lire.
 *
 * ⛔ **Les bloqueurs refusent un domaine (`eu.i.posthog.com`) et un nom de fichier, jamais un
 * chemin neutre du site lui-même.** PostHog est donc joint par un relais sur notre domaine,
 * réécrit par `vercel.json` en production et par le proxy de `vite.config.js` en local.
 * Jamais `ingest`, `analytics`, `events`, `track`, `stats` ni `posthog` dans ce chemin.
 */
export const RELAY_PATH = '/relais'

/** Les deux cibles du relais : les fichiers statiques de PostHog, puis tout le reste. */
export const RELAY_TARGETS = {
  assets: 'https://eu-assets.i.posthog.com',
  api: 'https://eu.i.posthog.com',
}

/**
 * Le nom des fichiers découpés par Vite. Un fichier dont le nom contient un mot visé par les
 * listes est refusé quel que soit son domaine : il prend un nom neutre, et reste chargé à la
 * demande.
 */
export const NEUTRAL_CHUNK_NAME = 'part'

const BLOCKED_NAME = /posthog|recorder|vitals|dead-clicks|analytics|track|pixel/i

export function chunkFileNameFor(chunkName) {
  return BLOCKED_NAME.test(chunkName) ? `assets/${NEUTRAL_CHUNK_NAME}-[hash].js` : 'assets/[name]-[hash].js'
}
