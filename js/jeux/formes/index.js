import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { creer, dessiner, dessinerDecor, peindre, vignette } from '../../core/dessin.js';
import { rendreGlissable } from '../../core/glisser.js';
import { melanger } from '../../core/melanger.js';
import { vehicules } from '../../core/vehicules.js';
import { dire } from '../../core/voix.js';
import { rangerBac, trouverEmplacement } from './logique.js';

const LARGEUR = 1000;
const HAUTEUR = 700;
const TAILLE_TACTILE_MIN = 130;

const NOMS = {
  rond: 'le rond', 'carré': 'le carré', rectangle: 'le rectangle',
  triangle: 'le triangle', 'demi-rond': 'le demi-rond',
};

function jouer(zone, { vehicule }, { apres, finir }) {
  const svg = creer('svg', { viewBox: `0 0 ${LARGEUR} ${HAUTEUR}` });
  zone.append(svg);
  const occupes = new Set();

  // Route et bac débordent du viewBox pour couvrir tous les formats d'écran.
  svg.replaceChildren(
    creer('rect', { x: -1000, y: 425, width: 3000, height: 45, fill: vehicule.sol }),
    creer('rect', { x: -1000, y: 470, width: 3000, height: 1200, fill: '#fff3d6' }),
  );
  const dessin = creer('g', { class: 'vehicule' });
  svg.append(dessin);

  const trous = vehicule.pieces.map((p) => {
    const trou = creer('g', { transform: `translate(${p.x} ${p.y})` });
    trou.append(dessiner(p, {
      fill: '#fff', 'fill-opacity': 0.55, stroke: '#54708a', 'stroke-width': 5, 'stroke-dasharray': '14 10',
    }));
    dessin.append(trou);
    return trou;
  });

  const pieces = melanger(vehicule.pieces);
  const places = rangerBac(pieces, LARGEUR, 585, 180);
  pieces.forEach((p, i) => ajouterPiece(p, places[i]));

  function ajouterPiece(p, place) {
    const element = creer('g', { class: 'piece' });
    // Zone tactile invisible, élargie pour les petites pièces.
    const tl = Math.max(p.l, TAILLE_TACTILE_MIN / place.echelle);
    const th = Math.max(p.h, TAILLE_TACTILE_MIN / place.echelle);
    element.append(
      creer('rect', { x: -tl / 2, y: -th / 2, width: tl, height: th, fill: 'transparent' }),
      peindre(p),
    );
    svg.append(element);

    let { x, y } = place;
    let decalage = { x: 0, y: 0 };
    const poser = (echelle) => {
      element.style.transform = `translate(${x}px, ${y}px) scale(${echelle})`;
    };
    poser(place.echelle);

    rendreGlissable(element, svg, {
      debut(doigt) {
        element.classList.remove('revient');
        svg.append(element); // au premier plan
        decalage = { x: x - doigt.x, y: y - doigt.y };
        poser(1);
        sons.prendre();
      },
      bouge(doigt) {
        x = doigt.x + decalage.x;
        y = doigt.y + decalage.y;
        poser(1);
      },
      fin() {
        const i = trouverEmplacement(p, x, y, vehicule.pieces, occupes);
        if (i >= 0) {
          occupes.add(i);
          element.remove();
          trous[i].replaceChildren(peindre(p));
          sons.reussir();
          if (occupes.size === vehicule.pieces.length) terminer();
          else dire(NOMS[p.forme]);
        } else {
          // Pas de son d'échec : la pièce rentre simplement dans le bac.
          ({ x, y } = place);
          element.classList.add('revient');
          poser(place.echelle);
        }
      },
    });
  }

  function terminer() {
    dessin.append(dessinerDecor(vehicule));
    sons.feter();
    dire(`Bravo ! C'est ${vehicule.nom} !`);
    apres(2500, () => dessin.classList.add(vehicule.depart === 'haut' ? 'decolle' : 'part'));
    apres(4900, finir);
  }
}

const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/>
  <circle cx="58" cy="138" r="38" fill="#2f7de1"/><rect x="108" y="100" width="74" height="74" rx="6" fill="#e23b2e"/>
  <path d="M100 18 144 88H56Z" fill="#ffc82e"/></svg>`;

export const formes = {
  id: 'formes',
  nom: 'Les formes',
  icone,
  demarrer: jeuAvecChoix({
    consigne: 'Choisis un véhicule !',
    options: vehicules.map((vehicule) => ({ nom: vehicule.nom, image: () => vignette(vehicule), vehicule })),
    jouer,
  }),
};
