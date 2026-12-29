// Règles pures des jeux de cuisine, sans DOM. Scène de 1000 x 700.
import { melanger } from '../melanger.js';

export const PLAN = { x: 625, l: 375 }; // plan de travail, à droite de la préparation
const COLONNES = 3;

/** Points encore nus après le passage du doigt de a à b. */
export function etaler(points, a, b, rayon) {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const carre = dx * dx + dy * dy;
  return points.filter((p) => {
    const t = carre ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / carre)) : 0;
    return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy) > rayon;
  });
}

/** Centres de n cases du plan de travail, sur trois colonnes, entre haut et 700. */
export function cases(n, haut = 0) {
  const rangees = Math.ceil(n / COLONNES);
  return Array.from({ length: n }, (_, i) => ({
    x: PLAN.x + ((i % COLONNES) + 0.5) * (PLAN.l / COLONNES),
    y: haut + (Math.floor(i / COLONNES) + 0.5) * ((700 - haut) / rangees),
  }));
}

/** Commande de n ingrédients différents : [{ ingredient, combien }], de 1 à 3 de chaque. */
export function commander(ingredients, n, hasard = Math.random) {
  return melanger(ingredients).slice(0, n)
    .map((ingredient) => ({ ingredient, combien: 1 + Math.floor(hasard() * 3) }));
}

/** Les ingrédients voulus, complétés au hasard jusqu'à n, dans le désordre. */
export function completer(voulus, tous, n) {
  const uniques = [...new Set(voulus)];
  const autres = melanger(tous.filter((i) => !uniques.includes(i)));
  return melanger([...uniques, ...autres.slice(0, Math.max(0, n - uniques.length))]);
}
