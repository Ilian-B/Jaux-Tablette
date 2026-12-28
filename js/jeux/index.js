// Registre des jeux. Contrat d'un jeu :
//   { id, nom, icone, demarrer(zone, { fleche }) -> quitter() }
// `quitter` arrête minuteries et cris ; le DOM est retiré par main.js.
// `fleche(action)` montre la flèche de retour ; `fleche(null)` la cache.
import { dessin } from './dessin/index.js';
import { formes } from './formes/index.js';
import { memory } from './memory/index.js';
import { puzzle } from './puzzle/index.js';

export const jeux = [formes, memory, puzzle, dessin];
