// Registre des jeux. Contrat d'un jeu :
//   { id, nom, icone, demarrer(zone, { fleche }) -> quitter() }
// `quitter` arrête minuteries et cris ; le DOM est retiré par main.js.
// `fleche(action)` montre la flèche de retour ; `fleche(null)` la cache.
import { bruits } from './bruits/index.js';
import { chemin } from './chemin/index.js';
import { dessin } from './dessin/index.js';
import { formes } from './formes/index.js';
import { gateau } from './gateau/index.js';
import { glaces } from './glaces/index.js';
import { memory } from './memory/index.js';
import { ombres } from './ombres/index.js';
import { pizza } from './pizza/index.js';
import { puzzle } from './puzzle/index.js';
import { tri } from './tri/index.js';

export const jeux = [formes, memory, puzzle, ombres, tri, bruits, chemin, pizza, gateau, glaces, dessin];
