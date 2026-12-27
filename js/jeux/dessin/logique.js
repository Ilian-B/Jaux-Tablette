// Règles pures, sans DOM : testables avec `node --test`.
export const FEUILLE = { l: 1600, h: 1200 };

/** Point de l'écran -> point de la feuille, affichée centrée dans `cadre` (object-fit: contain). */
export function versFeuille(cadre, x, y) {
  const echelle = Math.min(cadre.width / FEUILLE.l, cadre.height / FEUILLE.h);
  return {
    x: (x - cadre.left - (cadre.width - FEUILLE.l * echelle) / 2) / echelle,
    y: (y - cadre.top - (cadre.height - FEUILLE.h * echelle) / 2) / echelle,
  };
}
