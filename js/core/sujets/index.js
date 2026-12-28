// Dessins utilisés par tous les jeux, rangés par thème.
// Sujet : { nom, sol, pieces, illustration, cri?, depart? }, du plus simple au plus riche dans chaque thème.
// - Scène : 1000 x 440, sol à y = 430 ; garder x entre 200 et 800 (cadre du puzzle).
// - pieces : version en formes simples, pour le jeu de formes : { forme, couleur, x, y, l, h },
//   x et y au centre, dans l'ordre d'empilement.
// - illustration : la vraie image, en morceaux de SVG (voir outils.js), à peu près au même
//   endroit que les pièces. Les `zone` sont coloriables ; le reste garde sa couleur.
// - cri : nom d'un cri de core/cris.js.
// - depart 'haut' : le sujet s'envole au lieu de partir sur le côté.
import { chantier } from './chantier.js';
import { dinosaures } from './dinosaures.js';
import { ferme } from './ferme.js';
import { mer } from './mer.js';
import { sauvages } from './sauvages.js';
import { vehicules } from './vehicules.js';
import { voitures } from './voitures.js';

export const themes = [
  { nom: 'Les véhicules', sujets: vehicules },
  { nom: 'Les animaux de la ferme', sujets: ferme },
  { nom: 'Les dinosaures', sujets: dinosaures },
  { nom: 'Les voitures', sujets: voitures },
  { nom: 'Les animaux sauvages', sujets: sauvages },
  { nom: 'La mer', sujets: mer },
  { nom: 'Le chantier', sujets: chantier },
];
