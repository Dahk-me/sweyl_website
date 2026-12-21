/**
 * Mesure d'audience du site, dans un projet PostHog (UE) **distinct de celui de l'application** :
 * le site et l'app ne mélangent ni leurs visiteurs ni leurs tableaux de bord (*Ismail, 17/12/2026*).
 *
 * - Rien ne se charge sans `VITE_POSTHOG_SITE_KEY` (variable du projet Vercel du site) : en local et
 *   tant que la clé n'est pas posée, le site ne mesure rien et ne télécharge pas la bibliothèque.
 * - **Sans cookie ni stockage** (`persistence: 'memory'`) et sans enregistrement de session : chaque
 *   visite est anonyme, aucun bandeau de consentement n'est nécessaire. On compte les pages vues,
 *   les clics (autocapture, repérés par leur `data-attr`, voir `ANALYTICS_ATTR`) et les demandes de
 *   démo envoyées, jamais le contenu des champs.
 * - Les envois passent par le relais `/relais` du site (`relay.js`), jamais par le domaine de
 *   PostHog, que les bloqueurs de contenu refusent.
 * - Chaque événement porte `site` (`home` ou `pro`) : un seul projet pour sweyl.com et pro.sweyl.com.
 */
export const ANALYTICS_SITE = { home: 'home', pro: 'pro' }

/** Les repères posés sur les boutons qui comptent (`data-attr`), lus par l'autocapture. */
export const ANALYTICS_ATTR = {
  signupHeader: 'signup-header',
  signup: 'signup',
  app: 'open-app',
  pro: 'go-pro',
  store: 'store-badge',
  demoHeader: 'demo-header',
  demoHero: 'demo-hero',
}

/** Les événements envoyés à la main. */
export const ANALYTICS_EVENT = { leadSubmitted: 'lead_submitted' }

import { RELAY_PATH } from './relay.js'

const KEY = import.meta.env.VITE_POSTHOG_SITE_KEY

let client = null
const pending = []

export function initAnalytics(site) {
  if (!KEY || typeof window === 'undefined') return
  import('posthog-js').then(({ default: posthog }) => {
    posthog.init(KEY, {
      // Par le relais de notre domaine (relay.js) : le domaine de PostHog est bloqué.
      api_host: RELAY_PATH,
      ui_host: 'https://eu.posthog.com',
      persistence: 'memory',
      person_profiles: 'identified_only',
      disable_session_recording: true,
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
    })
    posthog.register({ site })
    client = posthog
    pending.splice(0).forEach(([event, props]) => client.capture(event, props))
  }).catch(() => {})
}

export function track(event, props) {
  if (!KEY) return
  if (client) client.capture(event, props)
  else pending.push([event, props])
}
