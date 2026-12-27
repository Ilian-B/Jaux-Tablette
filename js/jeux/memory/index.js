import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { creer, vignette, vignetteTheme } from '../../core/dessin.js';
import { themes } from '../../core/sujets/index.js';
import { dire } from '../../core/voix.js';
import { cacher, creerPartie, retourner } from './logique.js';

// Assez long pour que l'enfant regarde et mémorise les deux images.
const DUREE_REGARD = 1800;

const FLAMME = 'M50 12C58 32 78 40 78 62a28 28 0 0 1-56 0c0-12 7-19 12-27 3 7 7 9 10 10 0-13 1-22 6-33z';
const dos = '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#e23b2e"/>'
  + `<path d="${FLAMME}" fill="#ffc82e"/><circle cx="50" cy="66" r="13" fill="#ff8a2b"/></svg>`;

const niveaux = [
  { nom: 'trois paires', paires: 3, colonnes: 3, rangees: 2 },
  { nom: 'quatre paires', paires: 4, colonnes: 4, rangees: 2 },
  { nom: 'six paires', paires: 6, colonnes: 4, rangees: 3 },
];

/** Aperçu du niveau : autant de petites cartes que dans la partie. */
function apercu({ colonnes, rangees }) {
  const svg = creer('svg', { viewBox: '0 0 200 200' });
  svg.append(creer('rect', { width: 200, height: 200, fill: '#fff3d6' }));
  const pas = 44;
  for (let r = 0; r < rangees; r++) {
    for (let c = 0; c < colonnes; c++) {
      svg.append(creer('rect', {
        x: 100 + (c - colonnes / 2) * pas + 3, y: 100 + (r - rangees / 2) * pas + 3,
        width: pas - 6, height: pas - 6, rx: 8, fill: '#e23b2e',
      }));
    }
  }
  return svg;
}

function jouer(zone, { theme, paires, colonnes, rangees }, { apres, finir }) {
  const partie = creerPartie(theme.sujets, paires);
  const tapis = document.createElement('div');
  tapis.className = 'memory';
  tapis.style.setProperty('--grand', colonnes);
  tapis.style.setProperty('--petit', rangees);

  const cartes = partie.cartes.map((sujet, i) => {
    const carte = document.createElement('button');
    carte.className = 'carte';
    carte.setAttribute('aria-label', 'Carte');
    carte.innerHTML = `<div class="dos">${dos}</div><div class="face"></div>`;
    carte.lastChild.append(vignette(sujet));
    // pointerdown : réagit même si le doigt glisse un peu.
    carte.addEventListener('pointerdown', () => toucher(i));
    tapis.append(carte);
    return carte;
  });
  zone.append(tapis);

  function toucher(i) {
    const resultat = retourner(partie, i);
    if (resultat === 'ignore') return;
    cartes[i].classList.add('visible');
    if (resultat === 'fini') {
      sons.feter();
      dire('Bravo ! Tu as tout trouvé !');
      apres(4500, finir);
      return;
    }
    if (resultat === 'paire') sons.reussir();
    else sons.prendre();
    dire(partie.cartes[i].nom);
    if (resultat === 'differentes') {
      apres(DUREE_REGARD, () => cacher(partie).forEach((c) => cartes[c].classList.remove('visible')));
    }
  }
}

const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/>
  <g transform="rotate(-10 70 100)"><rect x="22" y="50" width="92" height="104" rx="14" fill="#e23b2e"/>
  <path transform="translate(28 60) scale(.8)" d="${FLAMME}" fill="#ffc82e"/></g>
  <g transform="rotate(8 135 105)"><rect x="92" y="54" width="92" height="104" rx="14" fill="#2f7de1"/>
  <path transform="translate(98 64) scale(.8)" d="${FLAMME}" fill="#ffc82e"/></g></svg>`;

export const memory = {
  id: 'memory',
  nom: 'Le memory',
  icone,
  demarrer: jeuAvecChoix({
    consigne: 'Trouve les images pareilles !',
    options: themes.map((theme) => ({
      nom: theme.nom,
      image: () => vignetteTheme(theme),
      suite: {
        consigne: 'Combien de cartes ?',
        options: niveaux.map((niveau) => ({ ...niveau, theme, image: () => apercu(niveau) })),
      },
    })),
    jouer,
  }),
};
