import { crier, sons } from '../../core/audio.js';
import { jeuAvecChoix, parTheme } from '../../core/choix.js';
import { creer, dessinerSujet, paysage, vignette } from '../../core/dessin.js';
import { ajouterPiece } from '../../core/glisser.js';
import { melanger } from '../../core/melanger.js';
import { FOND_MARIN } from '../../core/sujets/outils.js';
import { bienPlacee, contour, decouper, rangerBac } from './logique.js';

const COTE = 560;
const PLATEAU = { x: 100, y: 70 };
const BAC = { x: 700, y: 0, l: 300, h: 700 };

const niveaux = [
  { nom: 'quatre morceaux', colonnes: 2, rangees: 2 },
  { nom: 'six morceaux', colonnes: 3, rangees: 2 },
  { nom: 'neuf morceaux', colonnes: 3, rangees: 3 },
];

const CIEL = `<circle cx="262" cy="0" r="38" fill="#ffc82e"/><path d="M262-56v-6M262 54v-10M318 0h-10M302-40l-7 7M302 40l-7-7M222 40l7-7" stroke="#ffc82e" stroke-width="8" stroke-linecap="round"/>
    <path d="M440-20q20-24 40 0q20-24 40 0M530 20q16-20 32 0q16-20 32 0" fill="none" stroke="#54708a" stroke-width="7" stroke-linecap="round"/>`;
const petitPoisson = (x, y, couleur) => `<g transform="translate(${x} ${y})"><path d="M-20 0l-20-15v30z" fill="${couleur}"/><ellipse rx="26" ry="16" fill="${couleur}"/><circle cx="12" cy="-4" r="4" fill="#2d3440"/></g>`;
const PETITS_POISSONS = petitPoisson(290, -10, '#ffc82e') + petitPoisson(500, 5, '#ec7fa2') + petitPoisson(700, -15, '#ff8a2b');

/**
 * Image du puzzle, de (0,0) à (COTE,COTE). Soleil, oiseaux et nuages évitent
 * d'avoir plusieurs pièces de ciel vide impossibles à distinguer.
 */
function image(sujet) {
  // Un <svg> imbriqué, pour que le paysage soit coupé au bord du cadre.
  const cadre = creer('svg', { viewBox: '200 -60 600 600', width: COTE, height: COTE });
  const ciel = creer('g');
  ciel.innerHTML = sujet.sol === FOND_MARIN ? PETITS_POISSONS : CIEL;
  cadre.append(paysage(sujet.sol), ciel, dessinerSujet(sujet));
  return cadre;
}

/** Aperçu : l'image du sujet avec le quadrillage de la découpe. */
function apercu(sujet, { colonnes, rangees }) {
  const svg = creer('svg', { viewBox: `0 0 ${COTE} ${COTE}` });
  let traits = '';
  for (let c = 1; c < colonnes; c++) traits += `M${(COTE * c) / colonnes} 0V${COTE}`;
  for (let r = 1; r < rangees; r++) traits += `M0 ${(COTE * r) / rangees}H${COTE}`;
  svg.append(image(sujet), creer('path', { d: traits, stroke: '#2d3440', 'stroke-width': 10 }));
  return svg;
}

function jouer(zone, { sujet, colonnes, rangees }, { apres, finir }) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  zone.append(svg);

  const plateau = creer('g', { transform: `translate(${PLATEAU.x} ${PLATEAU.y})` });
  const modele = creer('g', { opacity: 0.3 });
  modele.append(image(sujet));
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
    fond.append(image(sujet));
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
    plateau.append(image(sujet)); // image entière, sans les traits de découpe
    sons.feter();
    apres(700, () => crier(sujet));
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
    options: parTheme((sujet) => ({
      nom: sujet.nom,
      sujet,
      image: () => vignette(sujet),
      suite: {
        reglage: true,
        options: niveaux.map((niveau) => ({ ...niveau, sujet, image: () => apercu(sujet, niveau) })),
      },
    })),
    jouer,
  }),
};
