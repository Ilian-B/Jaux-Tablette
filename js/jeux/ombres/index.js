import { crier, sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { creer, dessinerSujet, silhouette, vignetteTheme } from '../../core/dessin.js';
import { ajouterPiece } from '../../core/glisser.js';
import { melanger } from '../../core/melanger.js';
import { themes } from '../../core/sujets/index.js';
import { placerOmbres, rangerBac, surOmbre } from './logique.js';

const niveaux = [3, 4, 6];

/** Dessin d'un sujet centré sur l'origine. */
function centrer(dessin, echelle) {
  const g = creer('g', { transform: `scale(${echelle}) translate(-500 -220)` });
  g.append(dessin);
  return g;
}

function apercu(theme, n) {
  const svg = creer('svg', { viewBox: '95 -215 900 900' });
  svg.append(creer('rect', { x: 95, y: -215, width: 900, height: 900, fill: '#fff3d6' }));
  const { places, echelle } = placerOmbres(n);
  places.forEach(({ x, y }, i) => {
    const g = creer('g', { transform: `translate(${x} ${y})` });
    g.append(centrer(silhouette(theme.sujets[i]), echelle));
    svg.append(g);
  });
  return svg;
}

function jouer(zone, { theme, n }, { apres, finir }) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  svg.append(
    // Le bac déborde du viewBox pour couvrir tous les formats d'écran.
    creer('rect', { x: -1000, y: 470, width: 3000, height: 1200, fill: '#fff3d6' }),
  );
  zone.append(svg);

  const sujets = melanger(theme.sujets).slice(0, n);
  const { places, ...taille } = placerOmbres(n);
  const bac = melanger(rangerBac(n, taille));
  let restantes = n;

  const ombres = sujets.map((sujet, i) => {
    const g = creer('g', { transform: `translate(${places[i].x} ${places[i].y})` });
    g.append(centrer(silhouette(sujet), taille.echelle));
    svg.append(g);
    return g;
  });

  sujets.forEach((sujet, i) => ajouterPiece(svg, {
    contenu: centrer(dessinerSujet(sujet), taille.echelle),
    l: taille.l, h: taille.h, place: bac[i],
    lacher(x, y) {
      if (!surOmbre(places[i], taille, x, y)) return false;
      ombres[i].replaceChildren(centrer(dessinerSujet(sujet), taille.echelle));
      restantes--;
      if (restantes > 0) {
        sons.reussir();
        crier(sujet);
      } else {
        sons.feter();
        apres(700, () => crier(sujet));
        apres(4000, finir);
      }
      return true;
    },
  }));
}

const ETOILE = 'M0-50l15 32 35 4-26 24 7 35-31-17-31 17 7-35-26-24 35-4z';
const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/>
  <g stroke-width="10" stroke-linejoin="round"><path transform="translate(124 122) scale(1.15)" d="${ETOILE}" fill="#54607a" stroke="#54607a"/>
  <path transform="translate(76 76) scale(1.15)" d="${ETOILE}" fill="#ffc82e" stroke="#ffc82e"/></g></svg>`;

export const ombres = {
  id: 'ombres',
  nom: 'Les ombres',
  icone,
  demarrer: jeuAvecChoix({
    options: themes.map((theme) => ({
      nom: theme.nom,
      image: () => vignetteTheme(theme),
      suite: { options: niveaux.map((n) => ({ nom: `${n} images`, theme, n, image: () => apercu(theme, n) })) },
    })),
    jouer,
  }),
};
