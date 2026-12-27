import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { creer, dessinerVehicule, vignette } from '../../core/dessin.js';
import { ajouterPiece } from '../../core/glisser.js';
import { melanger } from '../../core/melanger.js';
import { vehicules } from '../../core/vehicules.js';
import { dire } from '../../core/voix.js';
import { bienPlacee, contour, decouper, rangerBac } from './logique.js';

const COTE = 560;
const PLATEAU = { x: 100, y: 70 };
const BAC = { x: 700, y: 0, l: 300, h: 700 };

const niveaux = [
  { nom: 'quatre morceaux', colonnes: 2, rangees: 2 },
  { nom: 'six morceaux', colonnes: 3, rangees: 2 },
  { nom: 'neuf morceaux', colonnes: 3, rangees: 3 },
];

/**
 * Image du puzzle, de (0,0) à (COTE,COTE). Soleil, oiseaux et nuage évitent
 * d'avoir plusieurs pièces de ciel vide impossibles à distinguer.
 */
function image(vehicule) {
  const g = creer('g', { transform: `scale(${COTE / 600}) translate(-200 60)` });
  g.innerHTML = `<rect x="200" y="-60" width="600" height="600" fill="#bfe6f7"/>
    <rect x="200" y="425" width="600" height="115" fill="${vehicule.sol}"/>
    <circle cx="275" cy="20" r="42" fill="#ffc82e"/>
    <path d="M440 0q20-24 40 0q20-24 40 0M520 45q16-20 32 0q16-20 32 0" fill="none" stroke="#54708a" stroke-width="7" stroke-linecap="round"/>
    <path d="M670 40a26 26 0 0 1 6-51a36 36 0 0 1 68 4a24 24 0 0 1 4 47z" fill="#fff"/>`;
  g.append(dessinerVehicule(vehicule));
  return g;
}

/** Aperçu : l'image du véhicule avec le quadrillage de la découpe. */
function apercu(vehicule, { colonnes, rangees }) {
  const svg = creer('svg', { viewBox: `0 0 ${COTE} ${COTE}` });
  let traits = '';
  for (let c = 1; c < colonnes; c++) traits += `M${(COTE * c) / colonnes} 0V${COTE}`;
  for (let r = 1; r < rangees; r++) traits += `M0 ${(COTE * r) / rangees}H${COTE}`;
  svg.append(image(vehicule), creer('path', { d: traits, stroke: '#2d3440', 'stroke-width': 10 }));
  return svg;
}

function jouer(zone, { vehicule, colonnes, rangees }, { apres, finir }) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  zone.append(svg);

  const plateau = creer('g', { transform: `translate(${PLATEAU.x} ${PLATEAU.y})` });
  const modele = creer('g', { opacity: 0.3 });
  modele.append(image(vehicule));
  plateau.append(
    creer('rect', { x: -12, y: -12, width: COTE + 24, height: COTE + 24, rx: 20, fill: '#fff' }),
    modele,
  );
  svg.append(
    // Le bac déborde du viewBox pour couvrir tous les formats d'écran.
    creer('rect', { x: BAC.x, y: -1500, width: 2000, height: 4000, fill: '#fff3d6' }),
    plateau,
  );

  const pieces = decouper(colonnes, rangees, COTE);
  const places = melanger(rangerBac(pieces.length, pieces[0], BAC));
  let restantes = pieces.length;

  const dessinerPiece = (piece, i) => {
    const d = contour(piece);
    const decoupe = creer('clipPath', { id: `piece-${i}` });
    decoupe.append(creer('path', { d }));
    const morceau = creer('g', { 'clip-path': `url(#piece-${i})` });
    const fond = creer('g', { transform: `translate(${-piece.x} ${-piece.y})` });
    fond.append(image(vehicule));
    morceau.append(fond);
    const g = creer('g');
    g.append(decoupe, morceau, creer('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 5 }));
    return g;
  };

  pieces.forEach((piece, i) => {
    const contenu = dessinerPiece(piece, i);
    const pose = () => {
      const g = creer('g', { transform: `translate(${piece.x} ${piece.y})` });
      g.append(contenu);
      plateau.append(g);
      restantes--;
      sons.reussir();
      if (restantes === 0) terminer();
    };
    ajouterPiece(svg, {
      contenu, l: piece.l, h: piece.h, place: places[i],
      lacher(x, y) {
        if (!bienPlacee(piece, x - PLATEAU.x, y - PLATEAU.y)) return false;
        pose();
        return true;
      },
    });
  });

  function terminer() {
    plateau.append(image(vehicule)); // image entière, sans les traits de découpe
    sons.feter();
    dire(`Bravo ! C'est ${vehicule.nom} !`);
    apres(4500, finir);
  }
}

const morceauIcone = contour({ l: 110, h: 110, bords: [1, 1, 0, 0] });
const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/>
  <path transform="translate(92 110) scale(1.15)" d="${morceauIcone}" fill="#3fa653"/></svg>`;

export const puzzle = {
  id: 'puzzle',
  nom: 'Le puzzle',
  icone,
  demarrer: jeuAvecChoix({
    consigne: 'Choisis un véhicule !',
    options: vehicules.map((vehicule) => ({
      nom: vehicule.nom,
      image: () => vignette(vehicule),
      suite: {
        consigne: 'Combien de morceaux ?',
        options: niveaux.map((niveau) => ({ ...niveau, vehicule, image: () => apercu(vehicule, niveau) })),
      },
    })),
    jouer,
  }),
};
