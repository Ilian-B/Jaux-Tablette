import { jeux } from './jeux/index.js';
import { reveillerAudio } from './core/audio.js';
import { seTaire } from './core/voix.js';

const ecran = document.getElementById('ecran');
let jeuEnCours = null;

function afficherAccueil() {
  jeuEnCours?.quitter();
  jeuEnCours = null;
  seTaire();

  const accueil = document.createElement('div');
  accueil.className = 'accueil';
  for (const jeu of jeux) {
    const tuile = document.createElement('button');
    tuile.className = 'tuile';
    tuile.setAttribute('aria-label', jeu.nom);
    tuile.innerHTML = jeu.icone;
    tuile.addEventListener('click', () => lancer(jeu));
    accueil.append(tuile);
  }
  ecran.replaceChildren(accueil);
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

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Hors ligne indisponible', e));
}

afficherAccueil();
