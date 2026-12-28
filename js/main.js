import { jeux } from './jeux/index.js';
import { reveillerAudio } from './core/audio.js';
import { grille } from './core/choix.js';

const ecran = document.getElementById('ecran');
let quitterJeu = null;

function iconeDe(jeu) {
  const modele = document.createElement('template');
  modele.innerHTML = jeu.icone;
  return modele.content.firstElementChild;
}

function afficherAccueil() {
  quitterJeu?.();
  quitterJeu = null;

  ecran.replaceChildren(grille(
    jeux.map((jeu) => ({ nom: jeu.nom, image: () => iconeDe(jeu), jeu })),
    ({ jeu }) => lancer(jeu),
  ));
}

const ICONES = {
  maison: '<path d="M24 6 4 24h6v18h11V30h6v12h11V24h6z"/>',
  fleche: '<path d="M22 6 4 24l18 18V31h22V17H22z"/>',
};

function bouton(nom, etiquette) {
  const b = document.createElement('button');
  b.className = `bouton ${nom}`;
  b.setAttribute('aria-label', etiquette);
  b.innerHTML = `<svg viewBox="0 0 48 48" fill="#2f7de1" stroke="#2f7de1" stroke-width="3" stroke-linejoin="round">${ICONES[nom]}</svg>`;
  return b;
}

// La maison ramène toujours à l'accueil ; la flèche, à l'écran précédent.
function lancer(jeu) {
  const zone = document.createElement('div');
  zone.className = 'jeu';
  const navigation = document.createElement('nav');
  navigation.className = 'navigation';
  const maison = bouton('maison', 'Accueil');
  const retour = bouton('fleche', 'Retour');
  navigation.append(maison, retour);

  let remonter = null;
  maison.addEventListener('click', afficherAccueil);
  retour.addEventListener('click', () => remonter?.());

  ecran.replaceChildren(zone, navigation);
  quitterJeu = jeu.demarrer(zone, {
    fleche(action) {
      remonter = action;
      retour.hidden = !action;
    },
  });
}

// iOS n'autorise le son qu'après un premier geste.
document.addEventListener('pointerup', reveillerAudio);
// Safari ignore user-scalable=no : on bloque le pincement ici.
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Hors ligne une fois en ligne (HTTPS). En local, pas de cache : on voit toujours la dernière
// version ; ajouter ?sw à l'adresse pour essayer le mode hors ligne sur localhost.
if ('serviceWorker' in navigator) {
  if (location.protocol === 'https:' || location.search === '?sw') {
    navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Hors ligne indisponible', e));
  } else {
    navigator.serviceWorker.getRegistrations().then((liste) => liste.forEach((r) => r.unregister()));
  }
}

afficherAccueil();
