// Les cinq façons de trier. Un bac : { nom, fond, devant?, y, objets } dans 270 x 210 autour de l'origine ;
// les objets rangés se posent à la hauteur `y`, tous les `ecart`, entre `fond` et `devant`.
// Un objet : { nom, dessin } ou { sujet, taille? }.
import { themes } from '../../core/sujets/index.js';
import { detail, ovale, reflet, trait } from '../../core/sujets/outils.js';
import { aRanger, deForme, enCouleur, TRACES } from './objets.js';
import { FERME, MER, SAVANE } from './paysages.js';

/** Caisse ouverte : les objets dépassent derrière le devant. */
const caisse = (couleur, etiquette = '') => ({
  y: -70,
  fond: detail('M-122-46L-104-74H104L122-46z', couleur) + '<path d="M-122-46L-104-74H104L122-46z" fill="#1b1430" fill-opacity=".35" stroke="none"/>',
  devant: detail('M-126-34H126L112 96Q111 103 104 103H-104Q-111 103-112 96z', couleur) + detail('M-132-46H132v22H-132z', couleur)
    + reflet('M-124-41H124v6H-124z') + `<g transform="translate(0 40)">${etiquette}</g>`,
});

const couleurs = [['rouge', '#e8402f'], ['bleu', '#2f7de1'], ['jaune', '#ffc82e'], ['vert', '#43ad50']];

// Maisons de trois tailles ; le sujet du jour change à chaque partie.
const maison = (t, mur, toit) => ({
  y: 105 - 36 * t - 6,
  ecart: 44 * t, // devant la porte
  fond: `<g transform="translate(0 105) scale(${t})">${detail('M62-196V-168L88-146V-196z', '#d9573f')}${detail('M-104 0V-112L0-196L104-112V0z', mur)}
    ${detail('M-128-104L0-208L128-104L112-88L0-178L-112-88z', toit)}${detail('M-66 0V-62A66 58 0 0 1 66-62V0z', '#5b4636')}${ovale(0, -142, 13, 13, '#bfe3f5')}</g>`,
});
const TAILLES = [
  { nom: 'petite maison', taille: 0.38, ...maison(0.5, '#ffe9b8', '#e8402f') },
  { nom: 'maison moyenne', taille: 0.64, ...maison(0.74, '#d9f0c9', '#2f7de1') },
  { nom: 'grande maison', taille: 1, ...maison(1, '#ffd3df', '#8e62c9') },
];
const animaux = themes.flatMap((t) => t.sujets).filter((s) => s.cri);

const theme = (nom) => themes.find((t) => t.nom === nom).sujets.map((sujet) => ({ sujet }));
const lieu = (nom, vue, objets) => ({ nom, vue, y: 22, ecart: 84, fond: '', objets });

const picto = (dessin, echelle = 0.95) => `${ovale(0, 0, 54, 54, '#fff')}<g transform="scale(${echelle})">${dessin}</g>`;
const COMMODE = {
  y: -72,
  fond: detail('M-126-40L-108-70H108L126-40z', '#5b4636'),
  devant: detail('M-110 92h26v12h-26zM84 92h26v12H84z', '#8a5a35') + detail('M-126-40H126V94H-126z', '#e6b072')
    + detail('M-114-28H114V82H-114z', '#f3cb94') + ovale(-84, 27, 9, 9, '#8a5a35') + ovale(84, 27, 9, 9, '#8a5a35'),
};
const CORBEILLE = {
  y: -70,
  fond: detail('M-120-40Q0-84 120-40z', '#8a5a35'),
  devant: detail('M-124-36H124Q112 100 66 103H-66Q-112 100-124-36z', '#dba765')
    + trait('M-112-4H112M-104 30H104M-92 64H92M-80-30L-54 98M-40-30L-28 98M0-30V98M40-30L28 98M80-30L54 98', '#b9803f', 5)
    + detail('M-132-46H132q4 11 0 22H-132q-4-11 0-22z', '#c98f4c'),
};
const etiqueter = (meuble, dessin) => ({ ...meuble, devant: `${meuble.devant}<g transform="translate(0 32)">${picto(dessin)}</g>` });

export const tris = [
  {
    nom: 'Les couleurs', niveaux: [2, 3, 4],
    preparer: () => ({
      bacs: couleurs.map(([nom, c]) => ({ nom: `caisse ${nom}`, ...caisse(c), objets: enCouleur.map((objet) => objet(c)) })),
    }),
  },
  {
    nom: 'Petit, moyen, grand', niveaux: [2, 3],
    preparer: (hasard = Math.random) => {
      const sujet = animaux[Math.floor(hasard() * animaux.length)];
      return {
        ordonne: true, parBac: { 3: 2 },
        bacs: TAILLES.map((bac) => ({ ...bac, objets: Array(3).fill({ sujet, taille: bac.taille }) })),
      };
    },
  },
  {
    nom: 'Les formes', niveaux: [2, 3, 4],
    preparer: () => ({
      bacs: Object.entries(deForme).map(([forme, objets]) => ({
        nom: `caisse ${forme}`, ...caisse('#5cb8c4', TRACES[forme]), objets,
      })),
    }),
  },
  {
    nom: 'Où il habite', niveaux: [2, 3],
    preparer: () => ({
      bacs: [
        lieu('la ferme', FERME, theme('Les animaux de la ferme')),
        lieu('la mer', MER, theme('La mer')),
        lieu('la savane', SAVANE, theme('Les animaux sauvages')),
      ],
    }),
  },
  {
    nom: 'On range', niveaux: [2, 3],
    preparer: () => ({
      bacs: [
        { nom: 'les vêtements', ...etiqueter(COMMODE, aRanger.vetements[0].dessin), objets: aRanger.vetements },
        { nom: 'les jouets', ...etiqueter(caisse('#ff8a2b'), aRanger.jouets[1].dessin), objets: aRanger.jouets },
        { nom: 'les fruits', ...etiqueter(CORBEILLE, aRanger.fruits[2].dessin), objets: aRanger.fruits },
      ],
    }),
  },
];
