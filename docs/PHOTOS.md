# Photos du site

> `src/lib/photos.js` fait foi (dimensions, source, consigne, et la méthode de conversion en WebP en tête de fichier). Mis à jour le 19/12/2026 : 14 photos posées sur 16, à partir des photos d'Ismail (`temp/Photos/`).

## Comment poser une photo

1. Exporter la photo en **WebP**, à la largeur indiquée (ou plus), qualité 80 environ.
2. La nommer `<identifiant>.webp` et la déposer dans `public/assets/photos/`.
3. Dans `src/lib/photos.js`, passer `ready: false` à `ready: true` sur sa ligne.
4. Vérifier le texte alternatif dans `photos.<identifiant>` des fichiers de langue (`home.json` ou `pro.json`, trois langues) : il doit décrire la photo réelle.

Tant qu’une photo manque, son emplacement n’affiche rien (la bande de la salle vidéo du Pro disparaît entière) : le site se publie propre. Poser le fichier et passer `ready: true` suffit à la faire apparaître.

## Règles

- Vraies photos de basket amateur ou de nationale, lumière de salle réelle : pas de studio, pas de banque d’images trop lisse.
- **Mineurs reconnaissables : accord écrit des parents.** Pas de maillot ni de nom d’un vrai club sans son accord.
- Jamais de visage généré par IA à côté d’une vraie citation (`marketing/regles/verite-produit.md`). Une image générée ailleurs sur le site porte la mention « Photo d’illustration ».
- Les photos de fond (hero, appel final, Pro) reçoivent un dégradé sombre : choisir une image où le sujet est à droite et où la gauche respire.

## Les emplacements

### `home-hero` (posée)

- **Fichier** : 2400 × 1350 (16:9). Source : « Photo festive victoire avec tout le club en folie », recadrée.
- **Ce qu’elle doit montrer** : Action ou émotion de match en salle, plein cadre. Vraie lumière de salle. Le texte se pose à gauche : la gauche doit pouvoir s'assombrir.

### `home-collage-1` (posée)

- **Fichier** : 800 × 1067 (3:4). Source : « jeune joueur qui monte au layup vertical ».
- **Ce qu’elle doit montrer** : Action de match en portrait, joueur en l’air ou au contact.

### `home-collage-2` (posée)

- **Fichier** : 800 × 1067 (3:4). Source : « Joueur qui monte au dunk à l'échauffement ».
- **Ce qu’elle doit montrer** : Action spectaculaire en portrait (dunk, contre, tir).

### `home-collage-3` (posée)

- **Fichier** : 800 × 1067 (3:4). Source : « Coach qui parle à 2 filles sur le banc ».
- **Ce qu’elle doit montrer** : Coach qui parle à ses joueurs ou joueuses, en portrait.

### `home-collage-4` (posée)

- **Fichier** : 800 × 1067 (3:4). Source : « dribble entre les jambes en match d'une joueuse ».
- **Ce qu’elle doit montrer** : Action de match en portrait, de préférence une joueuse.

### `home-problem` (posée)

- **Fichier** : 1200 × 1501 (4:5). Source : « coach qui montre la plaquette au banc vertical ».
- **Ce qu’elle doit montrer** : Coach amateur au bord du terrain, feuille, carnet ou plaquette à la main, concentré. Gymnase de club.

### `home-live` (posée)

- **Fichier** : 1600 × 1067 (3:2). Source : « Moi fondateur… pendant le cri à la mi-temps », recadrée (le téléphone de la capture se pose à droite).
- **Ce qu’elle doit montrer** : Quelqu’un du club, téléphone en main, qui suit ou saisit le match. Le terrain ou l’équipe derrière.

### `home-coach` (posée)

- **Fichier** : 1600 × 1067 (3:2). Source : « Coachs qui parlent au banc horizontal ».
- **Ce qu’elle doit montrer** : Temps mort ou causerie : le coach face à son banc.

### `home-player` (posée)

- **Fichier** : 1600 × 1067 (3:2). Source : « 3J0A8008 », recadrée sur l'action (joueur en dribble face au n°13).
- **Ce qu’elle doit montrer** : Un joueur ou une joueuse en action, ballon en main, en paysage.

### `home-family` (posée)

- **Fichier** : 1600 × 1067 (3:2). Source : « Photo festive pompom girls » (un supporter filme au téléphone).
- **Ce qu’elle doit montrer** : Supporters, familles ou animations du club, idéalement un téléphone qui filme ou suit le match.

### `home-club` (posée)

- **Fichier** : 1600 × 1067 (3:2). Source : « coach qui parle au banc horizontal » (staff et jeunes joueurs).
- **Ce qu’elle doit montrer** : Vie de club : bénévoles, staff, jeunes équipes.

### `home-story` (posée)

- **Fichier** : 1200 × 1501 (4:5). Source : « Cohésion entre deux joueurs vue de dos ».
- **Ce qu’elle doit montrer** : Une image du club qui dit « ensemble » : cohésion, accolade, vestiaire. Vraie photo, non posée.

### `home-final` (posée)

- **Fichier** : 2400 × 1350 (16:9). Source : « Photo festive victoire avec tout le club en folie prise large », recadrée.
- **Ce qu’elle doit montrer** : Tout le club ou toute l’équipe réunie. Le texte et le formulaire se posent par-dessus : l’image est fortement assombrie.

### `pro-hero` (posée)

- **Fichier** : 2400 × 1350 (16:9). Source : « Moi fondateur… pendant le cri à la mi-temps », recadrée (équipe seniors).
- **Ce qu’elle doit montrer** : Banc d’une équipe de N2 ou N3 pendant un match : coach debout, assistant avec une tablette, public dans une grande salle. Sujet à droite, image plutôt sombre.

### `pro-video` (à trouver)

- **Fichier** : Attendue : 1600 × 1067 au moins (3:2), affichée plein cadre en bande.
- **Ce qu’elle doit montrer** : Séance vidéo : staff ou joueurs devant un écran ou un ordinateur, image du match à l’écran, vestiaire ou salle de réunion.

### `pro-lead` (à trouver)

- **Fichier** : Attendue : 2400 × 1350 (16:9).
- **Ce qu’elle doit montrer** : Entre-deux d’un match de N1 ou N2 vu depuis la ligne de touche, ballon en l’air. Image sombre : le formulaire se pose par-dessus.
