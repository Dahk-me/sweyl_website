/**
 * L'application sur les stores. Tant qu'un lien vaut `null`, son badge s'affiche avec la mention
 * « Bientôt disponible » et n'est pas cliquable. Le jour de la sortie, coller le lien ici : tous
 * les badges du site (hero, bandeau de l'app, pied de page) le prennent d'un coup.
 *
 * `qr` : chemin d'une image de QR code (SVG ou PNG dans `public/assets/stores/`). Tant qu'il vaut
 * `null`, aucun QR code n'est affiché. Un seul QR code suffit s'il pointe vers une page qui
 * redirige selon le téléphone ; sinon, renseigner celui de chaque store.
 */
export const STORE = { appStore: 'appStore', googlePlay: 'googlePlay' }

export const STORES = {
  [STORE.appStore]: { url: null, qr: null },
  [STORE.googlePlay]: { url: null, qr: null },
}

export const storeIsLive = store => Boolean(STORES[store].url)
export const anyStoreLive = () => Object.keys(STORES).some(storeIsLive)
