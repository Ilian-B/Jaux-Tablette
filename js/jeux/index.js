// Registre des jeux. Contrat d'un jeu :
//   { id, nom, icone, demarrer(zone) -> { quitter(), retour?() } }
// `quitter` arrête les minuteries ; le DOM est retiré par main.js.
// `retour` (facultatif) remonte d'un écran dans le jeu ; false = aller à l'accueil.
import { dessin } from './dessin/index.js';
import { formes } from './formes/index.js';
import { memory } from './memory/index.js';
import { puzzle } from './puzzle/index.js';

export const jeux = [formes, memory, puzzle, dessin];
