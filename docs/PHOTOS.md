# Photos du site

> Généré depuis `src/lib/photos.js` le 17/12/2026, qui fait foi. Une ligne par emplacement.

## Comment poser une photo

1. Exporter la photo en **WebP**, à la largeur indiquée (ou plus), qualité 80 environ.
2. La nommer `<identifiant>.webp` et la déposer dans `public/assets/photos/`.
3. Dans `src/lib/photos.js`, passer `ready: false` à `ready: true` sur sa ligne.
4. Vérifier le texte alternatif dans `photos.<identifiant>` des fichiers de langue (`home.json` ou `pro.json`, trois langues) : il doit décrire la photo réelle.

Tant qu’une photo manque, son emplacement affiche l’identifiant et la consigne ci-dessous : rien ne casse, mais **aucune mise en production avant que les seize soient posées**, ou que l’emplacement soit retiré.

## Règles

- Vraies photos de basket amateur ou de nationale, lumière de salle réelle : pas de studio, pas de banque d’images trop lisse.
- **Mineurs reconnaissables : accord écrit des parents.** Pas de maillot ni de nom d’un vrai club sans son accord.
- Jamais de visage généré par IA à côté d’une vraie citation (`marketing/regles/verite-produit.md`). Une image générée ailleurs sur le site porte la mention « Photo d’illustration ».
- Les photos de fond (hero, appel final, Pro) reçoivent un dégradé sombre : choisir une image où le sujet est à droite et où la gauche respire.

## Les emplacements

### `home-hero`

- **Où** : Accueil, hero plein cadre (texte à gauche, collage à droite)
- **Format** : 16:9 paysage, 2400 px de large au minimum
- **Ce qu’elle montre** : Action de match en salle, basket amateur : un joueur qui attaque le cercle, défenseur au contact, tribunes de gymnase floues derrière. Vraie lumière de salle. Sujet à droite, le texte se pose à gauche.

### `home-collage-1`

- **Où** : Accueil, collage qui défile dans le hero
- **Format** : 3:4 portrait, 800 px de large au minimum
- **Ce qu’elle montre** : Gros plan : mains sur le ballon à la ligne des lancers francs, maillot de club amateur.

### `home-collage-2`

- **Où** : Accueil, collage du hero
- **Format** : 3:4 portrait, 800 px de large au minimum
- **Ce qu’elle montre** : Le banc debout qui explose de joie sur un panier, serviettes et gourdes, ambiance de gymnase.

### `home-collage-3`

- **Où** : Accueil, collage du hero
- **Format** : 3:4 portrait, 800 px de large au minimum
- **Ce qu’elle montre** : Coach accroupi en bord de terrain qui parle à un joueur, main sur l’épaule.

### `home-collage-4`

- **Où** : Accueil, collage du hero
- **Format** : 3:4 portrait, 800 px de large au minimum
- **Ce qu’elle montre** : Parents en tribune, un téléphone à la main, qui réagissent à une action.

### `home-problem`

- **Où** : Accueil, section « Le vrai problème », à gauche, reste à l’écran pendant la lecture
- **Format** : 4:5 portrait, 1200 px de large au minimum
- **Ce qu’elle montre** : Coach amateur au bord du terrain, feuille de papier ou carnet à la main, concentré. Gymnase de club, pas une salle professionnelle.

### `home-live`

- **Où** : Accueil, temps fort « Le direct », la capture du match en direct posée dessus
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Un jeune joueur assis sur le banc ou à la table de marque, téléphone en main, qui saisit le match. Le terrain flou derrière.

### `home-coach`

- **Où** : Accueil, temps fort « Coachs », la capture de l’analyse vidéo posée dessus
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Temps mort : le coach au centre, les joueurs penchés autour de lui, tablette ou tableau à la main.

### `home-player`

- **Où** : Accueil, temps fort « Joueurs », la fiche de saison posée dessus
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Un joueur ou une joueuse en tir en suspension, ou assis après le match, serviette sur les épaules, qui regarde son téléphone.

### `home-family`

- **Où** : Accueil, temps fort « Familles », l’accueil famille posé dessus
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Famille ou supporters en tribune de gymnase, téléphone à la main, joie sur une action.

### `home-club`

- **Où** : Accueil, temps fort « Présidents & dirigeants », la vue du club posée dessus
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Vie de club : président ou bénévoles à la table de marque ou à la buvette, des équipes de jeunes en arrière-plan.

### `home-story`

- **Où** : Accueil, section « Fait par les clubs, pour les clubs »
- **Format** : 4:5 portrait, 1200 px de large au minimum
- **Ce qu’elle montre** : Le fondateur au bord d’un terrain à Reims, ou les coachs des clubs partenaires ensemble. Vraie photo, non posée.

### `home-final`

- **Où** : Accueil, fond de l’appel final et du formulaire
- **Format** : 16:9 paysage, 2400 px de large au minimum
- **Ce qu’elle montre** : Équipe en cercle, mains au centre avant le match, vue de face ou de dessus. Ambiance dense, lumière de salle. Le texte se pose par-dessus : image plutôt sombre.

### `pro-hero`

- **Où** : Pro, hero plein cadre, le système joué se trace par-dessus à droite
- **Format** : 16:9 paysage, 2400 px de large au minimum
- **Ce qu’elle montre** : Banc d’une équipe de N2 ou N3 pendant un match : coach debout, assistant avec une tablette, public dans une grande salle. Sujet à droite, image plutôt sombre.

### `pro-video`

- **Où** : Pro, bande plein cadre avant la vidéo
- **Format** : 3:2 paysage, 1600 px de large au minimum
- **Ce qu’elle montre** : Séance vidéo : staff ou joueurs devant un écran ou un ordinateur, image du match à l’écran, vestiaire ou salle de réunion.

### `pro-lead`

- **Où** : Pro, fond de la demande de démo
- **Format** : 16:9 paysage, 2400 px de large au minimum
- **Ce qu’elle montre** : Entre-deux d’un match de N1 ou N2 vu depuis la ligne de touche, ballon en l’air. Image sombre : le formulaire se pose par-dessus.
