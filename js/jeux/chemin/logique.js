// Règles pures, sans DOM : testables avec `node --test`.

// Généreux : la route est large et le doigt peut en déborder un peu.
export const TOLERANCE = 95;
// Longueur de chemin examinée devant le sujet : empêche de couper d'une boucle à l'autre.
const FENETRE = 120;

/**
 * Nouvel indice du sujet sur le chemin quand le doigt est en (x, y).
 * points : le chemin, un point tous les `pas`. Le sujet avance, ne recule jamais.
 */
export function avancer(points, indice, x, y, pas) {
  const fin = Math.min(points.length - 1, indice + Math.round(FENETRE / pas));
  let meilleur = indice;
  let distanceMin = Math.hypot(points[indice].x - x, points[indice].y - y);
  for (let i = indice + 1; i <= fin; i++) {
    const distance = Math.hypot(points[i].x - x, points[i].y - y);
    if (distance < distanceMin) {
      distanceMin = distance;
      meilleur = i;
    }
  }
  return distanceMin <= TOLERANCE ? meilleur : indice;
}
