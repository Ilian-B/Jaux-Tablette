// Règles pures, sans DOM : testables avec `node --test`.
import { melanger } from '../../core/melanger.js';

/**
 * Prépare les questions : une bonne réponse différente à chaque fois,
 * parmi `nbChoix` animaux aux cris tous différents.
 */
export function preparerQuestions(animaux, nbQuestions, nbChoix, hasard = Math.random) {
  return melanger(animaux, hasard).slice(0, nbQuestions).map((reponse) => {
    const autres = melanger(animaux.filter((a) => a.cri !== reponse.cri), hasard).slice(0, nbChoix - 1);
    return { reponse, choix: melanger([reponse, ...autres], hasard) };
  });
}
