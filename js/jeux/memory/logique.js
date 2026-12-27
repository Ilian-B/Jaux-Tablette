// Règles pures, sans DOM : testables avec `node --test`.
import { melanger } from '../../core/melanger.js';

export function creerPartie(images, nbPaires, hasard = Math.random) {
  const choisies = melanger(images, hasard).slice(0, nbPaires);
  return { cartes: melanger([...choisies, ...choisies], hasard), visibles: [], trouvees: new Set() };
}

/** Retourne la carte i : 'ignore' | 'premiere' | 'differentes' | 'paire' | 'fini'. */
export function retourner(partie, i) {
  const { cartes, visibles, trouvees } = partie;
  if (visibles.length === 2 || visibles.includes(i) || trouvees.has(i)) return 'ignore';
  visibles.push(i);
  if (visibles.length === 1) return 'premiere';
  if (cartes[visibles[0]] !== cartes[i]) return 'differentes';
  visibles.forEach((v) => trouvees.add(v));
  partie.visibles = [];
  return trouvees.size === cartes.length ? 'fini' : 'paire';
}

/** Recache les deux cartes différentes et renvoie leurs indices. */
export function cacher(partie) {
  const indices = partie.visibles;
  partie.visibles = [];
  return indices;
}
