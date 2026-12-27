import { jeux } from './jeux/index.js';
import { reveillerAudio } from './core/audio.js';
import { grille } from './core/choix.js';
import { seTaire } from './core/voix.js';

const ecran = document.getElementById('ecran');
let jeuEnCours = null;

function iconeDe(jeu) {
  const modele = document.createElement('template');
  modele.innerHTML = jeu.icone;
  return modele.content.firstElementChild;
}

function afficherAccueil() {
  jeuEnCours?.quitter();
  jeuEnCours = null;
  seTaire();

  ecran.replaceChildren(grille(
    jeux.map((jeu) => ({ nom: jeu.nom, image: () => iconeDe(jeu), jeu })),
    ({ jeu }) => lancer(jeu),
  ));
}

function lancer(jeu) {
  const zone = document.createElement('div');
  zone.className = 'jeu';

  const retour = document.createElement('button');
  retour.className = 'retour';
  retour.setAttribute('aria-label', 'Accueil');
  retour.innerHTML = '<svg viewBox="0 0 48 48"><path d="M24 6 4 24h6v18h11V30h6v12h11V24h6z" fill="#2f7de1"/></svg>';
  retour.addEventListener('click', () => {
    if (!jeuEnCours?.retour?.()) afficherAccueil();
  });

  ecran.replaceChildren(zone, retour);
  jeuEnCours = jeu.demarrer(zone);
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
