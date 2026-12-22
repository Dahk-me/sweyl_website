/**
 * Les photos du site : de vraies images de salle, pour que le visiteur se reconnaisse (refonte du
 * 17/12/2026, *Ismail* : « humaniser le site pour que les gens puissent se projeter »).
 *
 * Chaque emplacement a un identifiant, un format, une taille de fichier et une consigne. Tant que
 * `ready` vaut `false`, `Photo.jsx` n'affiche rien (et la bande de la salle vidéo du Pro disparaît
 * entière) : le site se publie sans emplacement vide. Le texte alternatif vit dans les fichiers de langue (`photos.<id>` de l'espace
 * `home` ou `pro`, trois langues) : il décrit la photo posée, il change avec elle.
 * La liste lisible : `docs/PHOTOS.md`.
 *
 * ── Changer une photo ──
 *   1. Recadrer et convertir l'original (JPEG, PNG, HEIC) aux dimensions indiquées sur sa ligne
 *      (`size`, largeur × hauteur en pixels), en WebP.
 *   2. Remplacer `public/assets/photos/<id>.webp` (même nom), mettre à jour `source` et le texte
 *      alternatif, puis `ready: true`.
 *
 * ── Convertir en WebP (Mac, Homebrew) ──
 *   Installation, une fois :  brew install webp
 *   Sans recadrage (l'original a déjà le bon format), en fixant la largeur :
 *     cwebp -q 78 -m 6 -metadata none -resize 1600 0 "original.jpg" -o public/assets/photos/home-coach.webp
 *   Avec recadrage : `-crop x y largeur hauteur` se mesure en pixels sur l'original, depuis le coin
 *   en haut à gauche, et s'applique avant `-resize`. Exemple, un 16:9 tiré d'un 2560 × 1707 :
 *     cwebp -q 78 -m 6 -metadata none -crop 0 230 2560 1440 -resize 2400 0 "original.jpg" -o public/assets/photos/home-hero.webp
 *   Hauteur d'un recadrage = largeur ÷ format (16:9 → × 0,5625 ; 3:2 → × 0,667 ; 4:5 → × 1,25 ;
 *   3:4 → × 1,333). Vérifier le résultat : `sips -g pixelWidth -g pixelHeight fichier.webp`.
 *   Sans terminal : https://squoosh.app (glisser l'image, « Resize », format WebP, qualité 78).
 *   Viser moins de 250 Ko par photo plein cadre, moins de 120 Ko pour les autres.
 *
 * ⛔ Règles de `marketing/regles/verite-produit.md` : jamais de visage généré par IA à côté d'une
 * vraie citation, accord écrit des parents pour tout mineur reconnaissable, maillot ou nom d'un
 * vrai club seulement avec son accord.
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
    // 2400 × 1350 (16:9). Source : « Photo festive victoire avec tout le club en folie », recadrée.
    ready: true, ratio: 'wide', minWidth: 2400,
    brief: "Action ou émotion de match en salle, plein cadre. Vraie lumière de salle. Le texte se pose à gauche : la gauche doit pouvoir s'assombrir.",
  },
  'home-collage-1': {
    // 800 × 1067 (3:4). Source : « jeune joueur qui monte au layup vertical ».
    ready: true, ratio: 'tall', minWidth: 800,
    brief: 'Action de match en portrait, joueur en l’air ou au contact.',
  },
  'home-collage-2': {
    // 800 × 1067 (3:4). Source : « Joueur qui monte au dunk à l'échauffement ».
    ready: true, ratio: 'tall', minWidth: 800,
    brief: 'Action spectaculaire en portrait (dunk, contre, tir).',
  },
  'home-collage-3': {
    // 800 × 1067 (3:4). Source : « Coach qui parle à 2 filles sur le banc ».
    ready: true, ratio: 'tall', minWidth: 800,
    brief: 'Coach qui parle à ses joueurs ou joueuses, en portrait.',
  },
  'home-collage-4': {
    // 800 × 1067 (3:4). Source : « dribble entre les jambes en match d'une joueuse ».
    ready: true, ratio: 'tall', minWidth: 800,
    brief: 'Action de match en portrait, de préférence une joueuse.',
  },
  'home-problem': {
    // 1200 × 1501 (4:5). Source : « coach qui montre la plaquette au banc vertical ».
    ready: true, ratio: 'portrait', minWidth: 1200,
    brief: 'Coach amateur au bord du terrain, feuille, carnet ou plaquette à la main, concentré. Gymnase de club.',
  },
  'home-live': {
    // 1600 × 1067 (3:2). Source : « Moi fondateur… pendant le cri à la mi-temps », recadrée (le téléphone de la capture se pose à droite).
    ready: true, ratio: 'landscape', minWidth: 1600,
    brief: 'Quelqu’un du club, téléphone en main, qui suit ou saisit le match. Le terrain ou l’équipe derrière.',
  },
  'home-coach': {
    // 1600 × 1067 (3:2). Source : « Coachs qui parlent au banc horizontal ».
    ready: true, ratio: 'landscape', minWidth: 1600,
    brief: 'Temps mort ou causerie : le coach face à son banc.',
  },
  'home-player': {
    // 1600 × 1067 (3:2). Source : « 3J0A8008 », recadrée sur l'action (joueur en dribble face au n°13).
    ready: true, ratio: 'landscape', minWidth: 1600,
    brief: 'Un joueur ou une joueuse en action, ballon en main, en paysage.',
  },
  'home-family': {
    // 1600 × 1067 (3:2). Source : « Photo festive pompom girls » (un supporter filme au téléphone).
    ready: true, ratio: 'landscape', minWidth: 1600,
    brief: 'Supporters, familles ou animations du club, idéalement un téléphone qui filme ou suit le match.',
  },
  'home-club': {
    // 1600 × 1067 (3:2). Source : « coach qui parle au banc horizontal » (staff et jeunes joueurs).
    ready: true, ratio: 'landscape', minWidth: 1600,
    brief: 'Vie de club : bénévoles, staff, jeunes équipes.',
  },
  'home-story': {
    // 1200 × 1501 (4:5). Source : « Cohésion entre deux joueurs vue de dos ».
    ready: true, ratio: 'portrait', minWidth: 1200,
    brief: 'Une image du club qui dit « ensemble » : cohésion, accolade, vestiaire. Vraie photo, non posée.',
  },
  'home-final': {
    // 2400 × 1350 (16:9). Source : « Photo festive victoire avec tout le club en folie prise large », recadrée.
    ready: true, ratio: 'wide', minWidth: 2400,
    brief: 'Tout le club ou toute l’équipe réunie. Le texte et le formulaire se posent par-dessus : l’image est fortement assombrie.',
  },
  // ── pro.sweyl.com ──
  'pro-hero': {
    // 2400 × 1350 (16:9). Source : « Moi fondateur… pendant le cri à la mi-temps », recadrée (équipe seniors).
    // Même photo que home-live, sur l'autre site : à remplacer par un banc de N2 ou N3 quand il y en aura une.
    ready: true, ratio: 'wide', minWidth: 2400,
    brief: 'Banc d’une équipe de N2 ou N3 pendant un match : coach debout, assistant avec une tablette, public dans une grande salle. Sujet à droite, image plutôt sombre.',
  },
  'pro-video': {
    // Attendue : 1600 × 1067 au moins (3:2), affichée plein cadre en bande.
    ready: false, ratio: 'landscape', minWidth: 1600,
    brief: 'Séance vidéo : staff ou joueurs devant un écran ou un ordinateur, image du match à l’écran, vestiaire ou salle de réunion.',
  },
  'pro-lead': {
    // Attendue : 2400 × 1350 (16:9).
    ready: false, ratio: 'wide', minWidth: 2400,
    brief: 'Entre-deux d’un match de N1 ou N2 vu depuis la ligne de touche, ballon en l’air. Image sombre : le formulaire se pose par-dessus.',
  },
}

export const photoSrc = id => `/assets/photos/${id}.webp`
