# Brancher la mesure d'audience du site (PostHog)

> Écrit le 17/12/2026. Le code est prêt sur `feat/refonte-site` (`src/lib/usage.js`) : il ne
> mesure rien tant que la clé n'est pas posée. Le site a son **propre projet**, distinct de celui de
> l'application (« Sweyl », id 399028), pour ne mélanger ni les visiteurs ni les tableaux de bord.
> Claude n'a pas pu créer le projet : le jeton connecté à son outil PostHog n'a accès qu'au projet de
> l'application, pas à l'organisation.

## Ce que le site mesure

- Les pages vues et les sorties de page, sur `sweyl.com` et `pro.sweyl.com` (propriété `site` : `home` ou `pro`).
- Les clics, par autocapture. Les boutons qui comptent portent un repère `data-attr` :
  `signup-header`, `signup`, `open-app`, `go-pro`, `switch-pro`, `switch-club`, `store-badge-appStore`,
  `store-badge-googlePlay`, `demo-header`, `demo-hero`.
- L'événement `lead_submitted` quand une demande de démo part (offre, rôle, niveau ; jamais le nom,
  l'e-mail ni le club).
- **Sans cookie ni stockage** (`persistence: 'memory'`) et **sans enregistrement de session** : pas de
  bandeau de consentement à prévoir.

- Les envois passent par le **relais `/relais` du site** (`src/lib/relay.js`, réécrit par `vercel.json`),
  jamais par `eu.i.posthog.com` que les bloqueurs de contenu refusent. Rien à configurer côté PostHog.

## Les gestes, dans l'ordre

1. Dans PostHog (région UE), menu de l'organisation en haut à gauche : **New project**, nom `Sweyl site`.
2. Dans ce nouveau projet, **Settings → Project → General** : copier le **Project API key** (commence par `phc_`).
3. Toujours dans les réglages du projet : activer **Discard client IP data** (anonymisation des IP), fuseau `Europe/Paris`.
4. Dans Vercel, projet du site `sweyl_website`, **Settings → Environment Variables** : ajouter
   `VITE_POSTHOG_SITE_KEY` avec la clé de l'étape 2, pour **Production** et **Preview**.
   ⚠️ La variable est lue **au build** (préfixe `VITE_`) : elle ne vaut qu'à partir du déploiement suivant.
5. Redéployer (un nouveau commit ou **Redeploy** sur le dernier déploiement).
6. Ouvrir le site déployé, cliquer « Créer mon club », puis dans PostHog **Activity** : vérifier qu'un
   `$pageview` et un `$autocapture` avec `data-attr = signup` arrivent, avec `site = home`.
7. Faire ajouter à `confidentialite.md` (trois langues) une ligne sur la mesure d'audience du site
   (PostHog UE, sans cookie, sans enregistrement de session). Le texte actuel ne parle que de l'application.
