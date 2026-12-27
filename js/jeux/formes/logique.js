// Règles pures, sans DOM : testables avec `node --test`.

// Généreux exprès : à 3 ans, viser « à peu près » doit suffire.
export const TOLERANCE = 110;

const identiques = (a, b) =>
  a.forme === b.forme && a.couleur === b.couleur && a.l === b.l && a.h === b.h;

/** Indice de l'emplacement libre compatible le plus proche, ou -1. */
export function trouverEmplacement(piece, x, y, emplacements, occupes) {
  let meilleur = -1;
  let distanceMin = TOLERANCE;
  emplacements.forEach((cible, i) => {
    if (occupes.has(i) || !identiques(piece, cible)) return;
    const distance = Math.hypot(cible.x - x, cible.y - y);
    if (distance <= distanceMin) {
      meilleur = i;
      distanceMin = distance;
    }
  });
  return meilleur;
}

/** Positions et échelles des pièces dans le bac, en bas de la scène. */
export function rangerBac(pieces, largeur, y, hauteurMax) {
  const case_ = largeur / pieces.length;
  return pieces.map((p, i) => ({
    x: case_ * (i + 0.5),
    y,
    echelle: Math.min(1, (case_ * 0.85) / p.l, hauteurMax / p.h),
  }));
}
