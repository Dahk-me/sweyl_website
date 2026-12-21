import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { RELAY_PATH, RELAY_TARGETS, chunkFileNameFor } from './src/lib/relay.js'

// Deux entrées : le site (index.html) et l'offre Pro (pro.html, servie sur pro.sweyl.com
// par middleware.js). Chacune porte ses propres balises d'aperçu de lien.
export default defineConfig({
  plugins: [react()],
  // En local, la page /cgu lit l'API qui tourne sur le poste (TERMS_API_PATH, src/legal/documents.js) ;
  // en production, c'est la réécriture de vercel.json.
  server: {
    // Fixed port, away from gts-ui-react (5173) and its service worker; fail rather than drift.
    port: 5180,
    strictPort: true,
    proxy: {
      // Le relais de la mesure d'audience, comme vercel.json en production (src/lib/relay.js).
      [`${RELAY_PATH}/static`]: {
        target: RELAY_TARGETS.assets,
        changeOrigin: true,
        rewrite: path => path.slice(RELAY_PATH.length),
      },
      [RELAY_PATH]: {
        target: RELAY_TARGETS.api,
        changeOrigin: true,
        rewrite: path => path.slice(RELAY_PATH.length),
      },
      '/legal-api/terms/current': {
        target: 'https://localhost:7125',
        changeOrigin: true,
        secure: false,
        // Garde la langue demandée (?lang=…), seule la route change.
        rewrite: path => path.replace('/legal-api/terms/current', '/api/v2/terms/current'),
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        pro: resolve(import.meta.dirname, 'pro.html'),
      },
      // Aucun fichier sous un nom que les bloqueurs refusent (src/lib/relay.js).
      output: { chunkFileNames: chunk => chunkFileNameFor(chunk.name) },
    },
  },
})
