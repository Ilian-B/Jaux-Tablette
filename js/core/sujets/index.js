// Dessins utilisés par tous les jeux, rangés par thème.
// Sujet : { nom, sol, pieces, illustration, depart? }, du plus simple au plus riche dans chaque thème.
// - Scène : 1000 x 440, sol à y = 430 ; garder x entre 200 et 800 (cadre du puzzle).
// - pieces : version en formes simples, pour le jeu de formes : { forme, couleur, x, y, l, h },
//   x et y au centre, dans l'ordre d'empilement.
// - illustration : la vraie image, en morceaux de SVG (voir outils.js), à peu près au même
//   endroit que les pièces. Les `zone` sont coloriables ; le reste garde sa couleur.
// - depart 'haut' : le sujet s'envole au lieu de partir sur le côté.
import { dinosaures } from './dinosaures.js';
import { ferme } from './ferme.js';
import { vehicules } from './vehicules.js';
import { voitures } from './voitures.js';

export const themes = [
  { nom: 'Les véhicules', sujets: vehicules },
  { nom: 'Les animaux de la ferme', sujets: ferme },
  { nom: 'Les dinosaures', sujets: dinosaures },
  { nom: 'Les voitures', sujets: voitures },
];
