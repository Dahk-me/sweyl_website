/**
 * La structure de sweyl.com : sections, listes, chiffres, photos et captures. Les textes vivent
 * dans les fichiers de langue (`src/i18n/locales/<langue>/home.json`), traduits en anglais et en
 * espagnol. Tutoiement, phrases courtes, un seul appel à l'action répété partout (`cta.label`),
 * qui mène toujours à l'inscription du club. Dans les titres, « *mot* » passe en orange et « \n »
 * revient à la ligne.
 */
/**
 * Les ancres de la page. `vision`, `season` et `join` existaient avant la refonte du 23/10/2026 :
 * des liens déjà envoyés aux clubs y pointent, elles ne se renomment pas.
 */
export const ANCHORS = {
  top: 'top',
  heroJoin: 'hero-join',
  problem: 'problem',
  vision: 'vision',
  app: 'app',
  pro: 'pro',
  story: 'story',
  season: 'season',
  forWho: 'for-who',
  proof: 'proof',
  faq: 'faq',
  join: 'join',
  footer: 'footer',
}

/** Les deux destinations des boutons : l'inscription d'un club, ou l'application pour qui y a déjà un compte. */
export const CTA = { signup: 'signup', app: 'app' }

/**
 * Le menu du header, vers les sections de la page ; libellés dans header.nav.<id>. Chaque profil a
 * sa section : le visiteur clique sur ce qu'il est (refonte du 17/12/2026, sur le modèle des
 * grands sites du sport, qui rangent leur offre par public).
 */
export const NAV = [
  { id: 'coach', anchor: 'coach' },
  { id: 'player', anchor: 'player' },
  { id: 'family', anchor: 'family' },
  { id: 'club', anchor: 'club' },
  { id: 'app', anchor: 'app' },
]

/** Les trois douleurs, dans problem.cards.<id>. */
export const PROBLEMS = ['instinct', 'blind', 'fog']

/**
 * Les cinq temps forts, un par section, dans pillars.<id>. `photo` est l'emplacement de photo
 * (`lib/photos.js`), `shot` la capture de l'application posée dessus (`/assets/app/<shot>_<thème>.webp`),
 * `cta` la destination du lien : le coach et le président créent leur club, le joueur et la
 * famille ne créent rien, leur club les invite.
 */
/** Côté de l'iPhone sur téléphone, choisi photo par photo pour ne pas couvrir la scène. */
export const PHONE_SIDE = { left: 'left', right: 'right' }

export const PILLARS = [
  { id: 'live', photo: 'home-live', shot: 'live', cta: CTA.signup, phoneSide: PHONE_SIDE.left },
  { id: 'coach', photo: 'home-coach', shot: 'coach', cta: CTA.signup, phoneSide: PHONE_SIDE.left },
  { id: 'player', photo: 'home-player', shot: 'joueur2', cta: CTA.app, phoneSide: PHONE_SIDE.right },
  { id: 'family', photo: 'home-family', shot: 'familles2', cta: CTA.app, phoneSide: PHONE_SIDE.right },
  { id: 'club', photo: 'home-club', shot: 'club2', cta: CTA.signup, phoneSide: PHONE_SIDE.left },
]

/**
 * Les deux colonnes qui défilent dans le hero : des photos de salle et de vraies captures,
 * mêlées, pour que le visiteur voie à la fois le terrain et l'application.
 */
export const COLLAGE = [
  [{ photo: 'home-collage-1' }, { shot: 'live' }, { photo: 'home-collage-2' }, { shot: 'joueur2' }],
  [{ shot: 'familles2' }, { photo: 'home-collage-3' }, { shot: 'club2' }, { photo: 'home-collage-4' }],
]

/** Les trois gestes de la mise en route, dans steps.items.<id>. */
export const STEPS = ['activate', 'bench', 'everyone']

/**
 * Chiffres réels des clubs, donnés par Ismail le 29/08/2026 et repris par le brief du 23/10/2026.
 * « Matchs par semaine » restait à confirmer. Libellés dans proof.stats.<id>.
 */
export const STATS = [
  { id: 'players', value: 1500, plus: true },
  { id: 'coaches', value: 90, plus: true },
  { id: 'clubs', value: 4 },
  { id: 'games', value: 100, plus: true },
]

export const statById = id => STATS.find(s => s.id === id)

/** « 1 500+ » en français, « 1,500+ » en anglais : le séparateur suit la langue de la page. */
export const formatStat = (stat, language, value = stat.value) =>
  `${new Intl.NumberFormat(language).format(value)}${stat.plus ? '+' : ''}`

/** Le nom reste celui de la personne ; son rôle et sa citation vivent dans proof.quotes.<id>. */
export const TESTIMONIALS = [
  { id: 'amaury', name: 'Amaury' },
  { id: 'luc', name: 'Luc' },
  { id: 'aniss', name: 'Aniss' },
  { id: 'will', name: 'Big Will' },
]

/** Les objections, dans l'ordre d'affichage ; question et réponse dans faq.items.<id>. */
export const FAQS = ['free', 'tech', 'ffbb', 'mistakes', 'transfer', 'onboarding', 'devices']

/**
 * Avancement de la saison sportive, du 1er août au 31 juillet comme dans l'application
 * (`ISeasonService` côté API, `getSeasonYear` côté front). Le site ne dépend d'aucun des deux,
 * d'où cette seule copie, à ne pas dupliquer ailleurs dans le site.
 */
export function seasonProgress(now = new Date()) {
  const startYear = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1
  const start = new Date(startYear, 7, 1)
  const end = new Date(startYear + 1, 7, 1)
  return {
    season: `${startYear}/${String(startYear + 1).slice(2)}`,
    ratio: Math.min(1, Math.max(0.01, (now - start) / (end - start))),
  }
}
