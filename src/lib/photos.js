/**
 * Les photos du site : de vraies images de salle, pour que le visiteur se reconnaisse (refonte du
 * 17/12/2026, *Ismail* : « humaniser le site pour que les gens puissent se projeter »).
 *
 * Chaque emplacement a un identifiant, un format et une consigne. Tant que `ready` vaut `false`,
 * `Photo.jsx` affiche un emplacement réservé qui porte la consigne, pour qu'on voie où la photo
 * ira et ce qu'elle doit montrer. Pour poser une photo :
 *   1. déposer `public/assets/photos/<id>.webp` (largeur conseillée dans `minWidth`) ;
 *   2. passer `ready` à `true` sur sa ligne.
 * Le texte alternatif vit dans les fichiers de langue (`photos.<id>` de l'espace `home` ou `pro`).
 * La liste lisible des consignes : `docs/PHOTOS.md`.
 *
 * ⛔ Règles de `marketing/regles/verite-produit.md` : jamais de visage généré par IA à côté d'une
 * vraie citation, accord écrit des parents pour tout mineur reconnaissable, jamais le maillot ou le
 * nom d'un vrai club sans son accord.
 */

/** Les formats, en largeur / hauteur ; ils réservent la place avant le chargement. */
export const PHOTO_RATIO = {
  wide: '16 / 9',
  landscape: '3 / 2',
  portrait: '4 / 5',
  tall: '3 / 4',
  square: '1 / 1',
}

export const PHOTOS = {
  // ── sweyl.com ──
  'home-hero': {
    ready: false, ratio: 'wide', minWidth: 2400,
    brief: "Action de match en salle, basket amateur : un joueur qui attaque le cercle, défenseur au contact, tribunes de gymnase floues derrière. Vraie lumière de salle. Sujet à droite, le texte se pose à gauche.",
  },
  'home-collage-1': {
    ready: false, ratio: 'tall', minWidth: 800,
    brief: 'Gros plan : mains sur le ballon à la ligne des lancers francs, maillot de club amateur.',
  },
  'home-collage-2': {
    ready: false, ratio: 'tall', minWidth: 800,
    brief: 'Le banc debout qui explose de joie sur un panier, serviettes et gourdes, ambiance de gymnase.',
  },
  'home-collage-3': {
    ready: false, ratio: 'tall', minWidth: 800,
    brief: 'Coach accroupi en bord de terrain qui parle à un joueur, main sur l’épaule.',
  },
  'home-collage-4': {
    ready: false, ratio: 'tall', minWidth: 800,
    brief: 'Parents en tribune, un téléphone à la main, qui réagissent à une action.',
  },
  'home-problem': {
    ready: false, ratio: 'portrait', minWidth: 1200,
    brief: 'Coach amateur au bord du terrain, feuille de papier ou carnet à la main, concentré. Gymnase de club, pas une salle professionnelle.',
  },
  'home-live': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Un jeune joueur assis sur le banc ou à la table de marque, téléphone en main, qui saisit le match. Le terrain flou derrière.',
  },
  'home-coach': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Temps mort : le coach au centre, les joueurs penchés autour de lui, tablette ou tableau à la main.',
  },
  'home-player': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Un joueur ou une joueuse en tir en suspension, ou assis après le match, serviette sur les épaules, qui regarde son téléphone.',
  },
  'home-family': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Famille ou supporters en tribune de gymnase, téléphone à la main, joie sur une action.',
  },
  'home-club': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Vie de club : président ou bénévoles à la table de marque ou à la buvette, des équipes de jeunes en arrière-plan.',
  },
  'home-story': {
    ready: false, ratio: 'portrait', minWidth: 1200,
    brief: 'Le fondateur au bord d’un terrain à Reims, ou les coachs des clubs partenaires ensemble. Vraie photo, non posée.',
  },
  'home-final': {
    ready: false, ratio: 'wide', minWidth: 2400,
    brief: 'Équipe en cercle, mains au centre avant le match, vue de face ou de dessus. Ambiance dense, lumière de salle. Le texte se pose par-dessus : image plutôt sombre.',
  },
  // ── pro.sweyl.com ──
  'pro-hero': {
    ready: false, ratio: 'wide', minWidth: 2400,
    brief: 'Banc d’une équipe de N2 ou N3 pendant un match : coach debout, assistant avec une tablette, public dans une grande salle. Sujet à droite, image plutôt sombre.',
  },
  'pro-video': {
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Séance vidéo : staff ou joueurs devant un écran ou un ordinateur, image du match à l’écran, vestiaire ou salle de réunion.',
  },
  'pro-lead': {
    ready: false, ratio: 'wide', minWidth: 2400,
    brief: 'Entre-deux d’un match de N1 ou N2 vu depuis la ligne de touche, ballon en l’air. Image sombre : le formulaire se pose par-dessus.',
  },
}

export const photoSrc = id => `/assets/photos/${id}.webp`
