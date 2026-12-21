# SWEYL Site Vitrine

## Le produit

SWEYL est une plateforme de suivi de statistiques pour le sport amateur (basket en premier, multi-sport ensuite). Objectif assumé : **devenir LA référence du sport amateur** pas un outil parmi d'autres, le nouveau standard.

Un seul outil partagé entre coachs, joueurs et dirigeants. Chacun y trouve ce qui lui importe. Le tout permet à chacun de progresser et de s'améliorer.

## Cibles (dans l'ordre de priorité)

1. **Coachs** cible principale. Ils n'ont aujourd'hui aucun outil fait pour eux et leurs joueurs dans le milieu amateur. Aucune référence n'existe : SWEYL impose le standard.
2. **Joueurs** veulent suivre leur progression, partager leurs perfs.
3. **Dirigeants / présidents de club** veulent la vie du club centralisée, l'engagement des membres.

## Douleur principale

Les coachs amateurs ont plein de douleurs, mais la plus profonde : **aucun outil n'a jamais été pensé pour eux**. Pas une version dégradée d'un logiciel pro, pas un tableau Excel partagé rien. SWEYL est le premier à prendre cette cible au sérieux.

## Différenciateurs

- **Pensé pour l'amateur** dès le départ pas un outil pro mal adapté
- **Toute la vie du club** sur une saison entière, pas juste les stats d'un match
- **Temps réel** pendant le match
- **Outil partagé** coach, joueur, dirigeant sur la même plateforme, chacun avec sa vision

## Ton de voix Exigeant & Inspirant

Modèle de référence : Nike. On parle à des compétiteurs. On élève le niveau.

**Ce qu'on fait :**
- Phrases courtes. Percutantes. Chaque mot compte.
- On affirme, on ne propose pas ("SWEYL change le jeu" pas "SWEYL pourrait vous aider")
- On parle au coach, pas au marché ("Ton équipe mérite mieux" pas "Les coachs ont besoin de…")
- On challenge : on suppose que le lecteur est ambitieux, exigeant, pas satisfait du statu quo
- Vocabulaire du terrain, pas du SaaS "saison", "terrain", "équipe", pas "solution", "plateforme", "onboarding"

**Ce qu'on évite :**
- Paragraphes de 4 lignes ou plus → maximum 2 lignes par paragraphe sur le site
- Listes à puces dans le copy marketing
- Jargon tech
- Tournures molles : "permet de", "aide à", "facilite" → bannir
- Répéter ce qui est évident depuis le visuel

## Stratégie CTA

Depuis le 24/10/2026 (*Ismail*), le site **envoie le club s'inscrire seul dans l'application**,
au lieu de déguiser une prise de contact en création de compte. C'est le critère du chemin
critique, « est-ce que ça me retire de la boucle ? » (`CHEMIN-CRITIQUE.md`, cold start).

- Bouton principal **unique et répété partout** : **« Créer mon club »**, vers le funnel public
  `app.sweyl.com/inscription-club` (`clubSignupUrl`, `src/lib/siteUrls.js`), jamais « Contacter ».
- **Sous chaque bouton principal**, sa réassurance : « Gratuit pour coachs & présidents · Sans
  engagement · Prêt en 2 minutes » (`cta.micro`, posée par `src/home/components/JoinButton.jsx`).
  Plus de « Réponse sous 24h » sous ce bouton : personne n'attend de réponse pour s'inscrire.
- **« Accéder à l'app »** (`appUrl`) sert qui a déjà un compte : lien discret du header (icône
  seule sur mobile), et bouton des rôles joueur et parent, que leur club invite (ils ne créent
  pas de club).
- **Le formulaire reste, en secours** : « Tu préfères une démo ? On t'appelle. » Son bouton est
  secondaire (cadré, jamais orange) pour ne pas disputer la place de « Créer mon club » ; il
  déclenche une prise de contact manuelle, réponse sous 24h.
- Les liens vers l'application s'ouvrent dans le même onglet et visent toujours la production :
  l'application n'est servie ni par le site local ni par une prévisualisation Vercel.

## Règles de rédaction pour le site

1. **Chaque section = une idée.** Pas deux.
2. **Eyebrow** (le petit texte en orange) : ancre factuelle ou de contexte pas un slogan
3. **Titre** : l'idée forte, mémorable, jamais plus d'une ligne sur desktop
4. **Sous-titre** : max 2 lignes, précise le titre, ne le répète pas
5. **Corps** : jamais plus de 2 paragraphes courts par section
6. **Si tu te demandes si c'est trop long : c'est trop long.**

## Vision long terme

Multi-sport. Handball, volleyball, football, rugby… Le basket est le sport d'entrée. Le copy doit rester suffisamment ouvert pour ne pas enfermer SWEYL dans "la plateforme basket".

## ⛔ Ne jamais avoir l'air « fait par une IA »

Règle absolue (*Ismail, 04/10/2026 puis 24/10/2026*) : un visiteur qui se dit « encore un site
fait avec de l'IA » ne signe pas. Elle vaut pour `sweyl.com` comme pour `pro.sweyl.com`, et
**prime sur tout brief** qui demanderait l'un des tics ci-dessous. Elle vivait jusqu'ici dans le
lot 12 de `TODO.md`, d'où la refonte du 23/10/2026 l'a ignorée : elle fait désormais partie de la
Doctrine.

**Bannis à l'écran :**
- les cartes « petite icône dans un carré arrondi + titre + texte » en grille de 3 ou 4, la forme
  la plus reconnaissable des pages générées (constat d'Ismail sur la refonte, 24/10/2026) ;
- la numérotation décorative (01 / 02 / 03, UN / DEUX), y compris en chiffres détourés ;
- le grain, le texte lumineux, les lueurs derrière un téléphone ou un bloc ; **seule exception**, le
  halo orange de fond de section (*Ismail, 21/12/2026*, « les écrans sont trop ternes tout noirs ou
  tout blancs ») : une grande tache diffuse qui dérive lentement sous le contenu, comme sur Hudl,
  définie une fois dans `src/styles/shared.css`, jamais accrochée à un élément ;
- les compteurs qui montent, les points qui clignotent hors du vrai direct, les pastilles
  « badge » à point pulsé ;
- le guillemet géant décoratif et les avatars à initiales inventés ;
- les emoji dans l'interface, le préfixe « —— » sur les eyebrows ;
- les coches dans des ronds et les listes de « bénéfices » à puces décoratives.

**Bannis à l'écrit :** la formule « Pas X. Y. », « Plus qu'un outil », les triplets de
fragments (« Prépare. Décide. Analyse. »), les tournures molles.

**À la place :** la typographie et l'espace font la hiérarchie, pas les boîtes (filets fins,
grands titres, texte aligné à gauche) ; de **vraies** captures de l'application et de vraies
photos ; le vocabulaire visuel du basket (tableau d'affichage, feuille de match, box score).
Avant de livrer une section, se demander : *un designer l'aurait-il dessinée pour Sweyl, ou
est-ce la section par défaut de n'importe quelle page de lancement ?*

## L'accueil sweyl.com

Refondu le 17/12/2026 sur la demande d'Ismail (« ça fait trop site généré par IA, sans images, pas
humain ») et sur le modèle des grands sites du sport (Hudl) : **des photos de salle pour que chacun se
reconnaisse**, de vraies captures, des titres en capitales, de l'espace, des sections qui alternent sombre et clair.
Il vit dans `src/home/` : **textes** dans `src/i18n/locales/<langue>/home.json`, **structure**
(sections, listes, chiffres, photos, captures, ancres) dans `src/home/copy.js`, styles dans
`src/home/home.css` (préfixe `.h-`, mobile d'abord, jamais chargé par le Pro).

- **L'ordre suit le parcours** : hero, manifeste et chiffres, problème, cinq temps forts (direct,
  coachs, joueurs, familles, clubs), 3 gestes, preuve, l'app sur les stores, récit, passage vers le
  Pro, FAQ, appel final et formulaire. Accrocher, faire dire « c'est mon problème », montrer chaque
  public, rassurer, convertir.
- **Les ancres `#vision`, `#season` et `#join` ne se renomment pas** : des liens déjà envoyés aux
  clubs y pointent (`ANCHORS` dans `copy.js`). `#vision` est le manifeste, `#season` les 3 gestes.
  Chaque temps fort porte l'ancre de son public (`#coach`, `#player`, `#family`, `#club`), cible du
  menu du header, et `#app` le bandeau des stores.
- **Le hero** : une photo plein cadre (toujours sombre, quel que soit le thème), le titre qui monte
  ligne à ligne, « Créer mon club », les badges des stores, et à droite deux colonnes qui défilent
  en sens contraire, photos de terrain et **vraies captures** mêlées (`COLLAGE`). Sur téléphone, une
  seule bande qui défile au-dessus du titre. L'ancien tableau de match dessiné en CSS (`LiveBoard`)
  est supprimé.
- **Un temps fort = une photo, la vraie capture posée dessus, un titre, deux phrases, un lien**
  (`PILLARS`). Le côté de la photo alterne. Coach et président mènent à « Créer mon club », joueur
  et famille à « Accéder à l'app » (leur club les invite). Ils remplacent le sélecteur « Pour qui »
  et l'avant / après, supprimés.
- **Les chiffres vivent une fois**, dans `STATS` de `copy.js`, posés tels quels sous le manifeste
  (jamais de compteur qui monte), et se formatent selon la langue (`formatStat`).
- **La preuve est sur fond clair quel que soit le thème** (`.h-force-light`) : la première citation
  en très grand, les autres en ligne, puis les logos qui défilent (`Marquee`).
- **Les 3 gestes gardent leur fil** : trois points reliés par une ligne qui se remplit,
  horizontal sur ordinateur, vertical sur mobile (*Ismail, 24/10/2026*).
- ⚠️ **Le mot « pro » n'est jamais un niveau sur `sweyl.com`** (« ton club passe pro », « goes
  pro ») : le visiteur le confond avec l'offre **SWEYL PRO** (*Ismail, 24/10/2026*). « Comme chez
  les pros », qui parle des équipes professionnelles, et les citations des clubs restent permis.
- **Le header est collé en haut**, transparent sur la photo du hero, avec un fond dès qu'on défile.
  Sur ordinateur : le menu par public (à partir de 1100 px), « Accéder à l'app », la langue, le
  thème, « SWEYL PRO » et **« Créer mon club »**. ⚠️ Ce bouton dans le header **renverse la règle du
  24/10/2026** (« le header n'a pas de bouton d'appel à l'action ») : la refonte du 17/12/2026 suit
  les sites du sport, où le bouton reste à portée de main ; *à confirmer par Ismail*. Sur téléphone
  et tablette étroite, le logo, « SWEYL PRO » et un menu déroulant
  (sa hauteur, 75 % de l'écran au plus, fermé par un toucher en dehors, *Ismail, 21/12/2026*) ; « Créer mon club » vit alors
  dans la barre du bas (`StickyCta`), qui ne s'affiche plus que sous 769 px.
- **Invitation de sortie sur ordinateur** (`ExitIntent`), une fois par session, jamais avant huit
  secondes de lecture ni quand le formulaire est à l'écran ; elle mène à l'inscription.
- `src/index.css` reste partagé avec le Pro : ses classes `hero-logo`, `hero-rise`,
  `hero-wordmark` servent aux deux sites, la mise en page de chaque hero vit dans sa feuille.

## Photos, stores et mouvement (les deux sites)

- **Photos** : chaque emplacement est déclaré dans `src/lib/photos.js` (format, largeur, consigne)
  et rendu par `src/components/Photo.jsx`. Tant que le fichier n'est pas posé (`ready: false`),
  **rien ne s'affiche**, et la bande de la salle vidéo du Pro (`FilmBand`) disparaît entière
  (*Ismail, 21/12/2026* : le site se déploie propre, sans emplacement vide ; la consigne de la
  photo attendue vit dans `photos.js` et `docs/PHOTOS.md`). Chaque
  ligne porte en commentaire les dimensions du fichier et sa source, et la tête du fichier la
  méthode de conversion en WebP (`cwebp`). La liste lisible : `docs/PHOTOS.md`. Vraies photos de salle ;
  mineurs reconnaissables avec l'accord écrit des parents ; jamais de visage généré par IA à côté
  d'une vraie citation (`marketing/regles/verite-produit.md`). Texte alternatif dans
  `photos.<id>` des fichiers de langue.
- **Arrondis et captures** (*Ismail, 19/12/2026*) : toute photo encadrée prend l'arrondi
  `--photo-radius` (`--photo-radius-sm` pour les petites tuiles du collage), défini une fois dans
  `src/styles/shared.css` ; les photos plein cadre n'en ont pas. Une capture iPhone se pose
  **détourée**, jamais dans un rectangle de fond. Sur téléphone, la photo d'un temps fort prend les
  quatre cinquièmes de la largeur et l'iPhone le cinquième restant, à quelques pixels du bord de
  l'écran (jamais collé ni coupé, *Ismail, 21/12/2026*) ;
  son côté se choisit photo par photo (`phoneSide` de `PILLARS`, `src/home/copy.js`) pour ne pas
  couvrir la scène, et **vaut aussi sur ordinateur** : seul le côté de la photo y alterne. Sur
  téléphone, la photo se place **entre le titre et le texte** (*Ismail, 21/12/2026*).
- **Tailles et rythme** (*Ismail, 21/12/2026*, « les polices sont bien trop grosses, chaque section
  n'est pas vraiment séparée de l'autre », sur le modèle de Hudl) : des titres de section autour de
  36 px sur téléphone et 48 à 58 px sur ordinateur, le hero et les grands appels jusqu'à 88 px, un
  texte courant de 15 à 18 px. Un filet fin en tête de chaque section et un espace modéré : c'est
  l'espace qui sépare et hiérarchise, pas la taille des lettres. **Pas de hauteur d'écran imposée**
  aux sections (essayée et retirée le 21/12/2026 : elle creusait des vides). Vaut pour les deux sites.
- **Stores** : les badges App Store et Google Play (`src/components/StoreBadges.jsx`) lisent leurs
  liens dans `src/lib/stores.js`. Lien `null` = badge atténué et « Bientôt disponible » ; le jour de
  la sortie, coller les deux liens suffit. Un QR code (`qr`) ne s'affiche que s'il est renseigné, et
  jamais sur téléphone. Les noms des stores ne se traduisent pas.
- **Mouvement** : `useReveal` pose la classe `in` à l'entrée à l'écran. `data-reveal` seul monte en
  fondu, `data-reveal="clip"` découvre une image en fondu pendant qu'elle se resserre (**jamais par
  `clip-path`** : Chrome le compte dans l'IntersectionObserver, qui ne voit alors jamais l'élément
  entrer ; **jamais par un cache peint** non plus, qui montrait un cadre noir sur le halo, *Ismail,
  21/12/2026*). Une photo n'a pas de fond d'attente : elle apparaît en fondu une fois chargée.
  `RevealTitle` fait monter un grand titre ligne à ligne (son masque déborde vers le haut
  pour ne pas couper les accents des capitales). Les photos marquées `parallax` glissent au
  défilement en CSS seul (`animation-timeline: view()`). Tout se fige en mouvement réduit.
- **Mesure d'audience** : PostHog (UE), dans un **projet distinct de celui de l'application**,
  chargé seulement si `VITE_POSTHOG_SITE_KEY` existe (`src/lib/usage.js`). Sans cookie ni
  stockage, sans enregistrement de session. Un bouton qui compte porte un `data-attr` tiré de
  `ANALYTICS_ATTR` ; jamais un champ du formulaire n'est envoyé. Mise en place : `docs/POSTHOG-SITE.md`.
  ⚠️ **Aucun fichier source ne s'appelle `analytics`, `tracking`, `posthog` ni `pixel`** (21/12/2026).
  En développement, Vite sert chaque module à son propre chemin, et un bloqueur de contenu refuse
  `/src/lib/analytics.js` : l'import échoue et toute la page reste blanche, sans erreur dans le code.
  Le module s'appelle donc `usage.js`, comme `lib/usage/` dans gts-ui-react.
  ⛔ **PostHog se joint par le relais `/relais` du site, jamais par son domaine** (`src/lib/relay.js`,
  repris de gts-ui-react le 21/12/2026) : les bloqueurs refusent `eu.i.posthog.com` et un fichier
  nommé `posthog-recorder`, jamais un chemin neutre de notre domaine. `vercel.json` réécrit le
  relais en production (avant le repli sur `index.html`), le proxy de `vite.config.js` en local, et
  `middleware.js` l'exclut pour que `pro.sweyl.com` ne le réécrive pas en `pro.html`. Les fichiers
  découpés au nom visé prennent le nom neutre `part-` (`chunkFileNameFor`). `tests/relay.test.js`
  tient les trois endroits alignés et refuse un fichier de `src/` au nom bloqué.
- **Toujours sombre, toujours clair** : `.h-force-dark` / `.pro-force-dark` (texte posé sur une
  photo) et `.h-force-light` (la preuve) redéclarent les jetons de couleur, quel que soit le thème.

## pro.sweyl.com, l'offre Pro

Page de teasing de l'offre Pro (une équipe : scouting, stats des deux camps, analyse du match,
vidéo calée sur les statistiques). Elle ne se lit pas avec les règles de ton ci-dessus : elle parle
au **staff d'une équipe de prénationale à N1**, pas aux clubs amateurs.

- **Vouvoiement**, « nous » pour Sweyl. Lexique du terrain : entre-deux, buzzer, duel, système,
  pick and roll, transition, rebond offensif, box score, Éval, +/-. Jamais « solution »,
  « plateforme », « fonctionnalité », « digitaliser ». **Pas de « quatre facteurs »** ni de détail
  des indicateurs d'analyse (*arbitrage d'Ismail du 19/10/2026*) : la page montre le fil du match,
  l'adresse et la carte des tirs, elle n'explique pas la méthode.
- **Aucun prix**, ni chiffre ni fourchette. La seule phrase tarifaire permise est « Le tarif,
  communiqué à la démo ». Un seul appel à l'action : « Réserver une démo » (hero, barre du bas,
  formulaire). La réassurance de la barre reprend les atouts du formulaire (`LEAD_PERKS`), sans
  en écrire de nouveaux.
- **Rien n'y est promis qui ne soit dans les specs** (`OpposingTeams.md` §3, `OpponentStats.md` §3,
  `VideoAnalysis.md`, `LectureDesChiffres.md` §3.1), et **aucun mot d'exclusivité** (« réservé »,
  « exclusif », « uniquement ») : la carte des tirs existe aussi hors du Pro.
- **Captures** : une seule scène montre la même capture sur ordinateur, tablette et téléphone ;
  toutes les autres sont en tablette paysage. La vidéo se dit « tablette et ordinateur », jamais
  téléphone. Jamais le nom d'un vrai club adverse, jamais de vrai nom de personne (le compte de
  démo en porte : on les renomme en base locale avant de capturer). Une photo de joueur est un
  visage **généré** (aucune personne réelle), les vidéos des fiches des liens YouTube publics.
- **Le hero tient en un seul écran** à l'arrivée, comme l'accueil de sweyl.com : logo animé et
  « SWEYL PRO », accroche, démo. Rien d'autre (l'index des piliers en est sorti pour aérer).
- **Chaque titre porte son mot en orange**, écrit `*mot*` dans les fichiers de langue (rendu par
  `src/components/Accent.jsx` ou `RevealTitle.jsx`). Les eyebrows des piliers n'ont plus de numéro
  (« Le scouting · Avant le match ») : la numérotation décorative est bannie.
- **Trois photos** depuis le 17/12/2026 : le banc en plein match sous le hero (le système joué se
  trace par-dessus), la salle vidéo en bande plein cadre avant le pilier vidéo (`FilmBand`), un
  entre-deux sous la demande de démo.
- ⛔ **Jamais l'écran de saisie** dans une capture du site, aujourd'hui comme demain : on montre ce
  que la saisie produit (box score, analyse), pas le geste. Le texte peut dire qu'elle se fait
  « sur le même écran que les vôtres ».
- Les captures sont celles de **l'application réelle**, prises sur une instance locale puis posées
  dans leur cadre par le mode composition de `brand-assets/screenshots` (`compose.mjs`).
- Le hero joue un vrai système, nommé (Spain pick and roll) ; ses données vivent dans
  `src/pro/play.js`, un autre système se joue en changeant ce fichier seul.
- **Textes** dans `src/i18n/locales/<langue>/pro.json`, **structure** (sections, captures, ordre)
  dans `src/pro/copy.js`. **Routage** : `pro.html` est une seconde entrée Vite, servie
  sur l'hôte `pro.sweyl.com` par `middleware.js` (une réécriture de `vercel.json` passerait après
  le système de fichiers et servirait `index.html` sur « / »). `sweyl.com/pro` redirige.
  Les liens entre les deux sites passent par `src/lib/siteUrls.js` : domaines de production sur
  `sweyl.com` et `pro.sweyl.com`, même serveur partout ailleurs (local, prévisualisation).

**La marque « SWEYL PRO »** (`src/components/SweylProMark.jsx`) : « SWEYL » dans la couleur du
texte, « PRO » en orange, cadre orange. Elle remplace le bandeau du handoff, qui disparaissait au
premier défilement (*arbitrage d'Ismail du 19/10/2026*).

⚠️ **Les deux headers sont symétriques** (*Ismail, 24/10/2026*, revu le 17/12/2026). Collés en haut,
transparents sur la photo du hero, un fond dès qu'on défile. Un **vrai bouton de passage vers
l'autre site** (`src/components/SiteSwitch.jsx` : pastille cadrée d'orange, flèche, survol plein) :
« SWEYL PRO » sur `sweyl.com`, « SWEYL CLUB » sur `pro.sweyl.com`. Tout à droite sur ordinateur,
le bouton d'appel de chaque site (« Créer mon club », « Réserver une démo ») ; sur téléphone, il
vit dans la barre du bas (`StickyCta`), affichée dès qu'on défile et masquée au-delà de 768 px.
Toucher à l'un, c'est toucher à l'autre. Sur la page Pro, la marque suit le logo, à la place du
mot SWEYL.

**Captures recomposées** : une capture peut réagencer les vrais composants de l'application (la
capture d'analyse place le fil du match et l'adresse à gauche, la carte des tirs à droite), jamais
inventer un écran ni une donnée.

## Formulaire de démo

Les deux formulaires (`src/home/sections/Join.jsx`, `src/pro/sections/ProLead.jsx`) partagent `src/components/lead/`
et postent sur `api/submit-lead.js`, une fonction Vercel déployée avec le site. Elle envoie un mail
par Mailjet (clés `MAILJET_API_KEY` et `MAILJET_SECRET_KEY` dans les variables du projet Vercel) et
**ne stocke rien** : le suivi des réponses se fait dans la boîte mail.

- Sujet : `Nouvelle demande de démo {club}` pour le site, `PRO · Démo {niveau} · {club}` pour le
  Pro (niveau obligatoire, pas de rôle joueur). Valeurs échappées dans le HTML du mail.
- **Filtre anti-robots** (`api/_lib/leadFilter.js`, testé par `npm test`) : champ piège et temps de
  remplissage minimal rejettent sans bruit ; le charabia (au moins deux champs parmi nom, club et
  message faits d'un bloc de 12 caractères ou plus avec 3 passages minuscule-majuscule) part avec
  le préfixe `[Spam probable]`, sans être supprimé. Calibré le 19/10/2026 sur 29 demandes réelles :
  13 robots sur 13, 0 vrai contact sur 15.

## Traduction

Le site et `pro.sweyl.com` existent en **français (référence), anglais et espagnol** depuis le
20/10/2026. Règles du domaine dans `specs/Internationalisation.md` §9 (dépôt racine).

- **Aucun texte affiché en dur.** Il vit dans `src/i18n/locales/<langue>/<espace>.json` :
  `common` (ce que partagent les deux sites), `home` (`sweyl.com`), `pro` (`pro.sweyl.com`). Une
  clé naît en français, se nomme en anglais par ce qu'elle est à l'écran, et arrive avec son
  anglais et son espagnol dans le même commit : `npm test` refuse une clé absente ou vide, un
  paramètre `{{x}}` qui diffère, un nombre de `*mot*` qui change, et une clé appelée dans le code
  qui n'existe pas en français.
- **Jamais de tableau dans un fichier de langue** : l'outil Excel ne sait pas les réécrire. L'ordre
  d'une liste vit dans le code (`faqs`, `PRO_SECTIONS`), ses textes dans un objet à clés nommées.
- **Aucun `t()` au chargement d'un module** : une constante traduite figerait la langue. Les
  composants appellent `useTranslation` et lisent leurs textes au rendu.
- **Ismail corrige les textes sans Claude** par le classeur du front : `npm run i18n:export` dans
  `gts-ui-react` (onglet « Site »), puis `npm run i18n:import -- <classeur>`, sur une branche du
  site.
- **Le ton suit le français** : tutoiement sur `sweyl.com` (*you*, *tú*), vouvoiement sur le Pro
  (*you*, *usted*). Les marques ne se traduisent pas (Sweyl, Pro), les divisions françaises non
  plus (PN, N3…), ni le nom du système du hero (Spain pick and roll).
- **Langue d'arrivée** : `?lang=fr|en|es` dans l'adresse, puis le choix mémorisé, puis le navigateur.
  Le lien envoyé après une démo en espagnol est `https://pro.sweyl.com/?lang=es`. Le choix vit dans
  un **cookie `sweyl-language` posé sur `sweyl.com`**, jamais dans `localStorage` : celui-ci est
  propre à chaque sous-domaine, et l'anglais choisi sur `sweyl.com` retombait en français sur
  `pro.sweyl.com`. Le thème suit la même règle (`sweyl-theme`) : **toute préférence du visiteur
  passe par `src/lib/sharedCookie.js`**.
- **Textes longs** (mentions légales, futurs articles) : un fichier par langue
  (`mentions-legales.en.md`), jamais dans le classeur. Une nouvelle langue de ce fichier s'ajoute
  aussi à l'exclusion de réécriture de `vercel.json`.
- **Les balises d'aperçu de lien (`index.html`, `pro.html`) restent en français** : elles sont lues
  sans JavaScript. Les captures d'écran restent en français dans les trois langues (*arbitrage
  d'Ismail, 20/10/2026*) : elles ne se refont pas par langue.
- **Le mail de demande de démo reste en français** ; il porte une ligne « Langue » quand la page
  n'était pas en français.
