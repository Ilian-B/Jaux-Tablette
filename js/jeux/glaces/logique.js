// Règles pures, sans DOM. Coordonnées relatives au milieu du bord du cornet.
export const GLACE = { x: 362, y: 495 };
export const BOULE = { r: 78, pas: 78, base: -35 };
export const MAX_BOULES = 5;

/** Hauteur du centre de la i-ème boule, en partant du bas. */
export const hauteur = (i) => BOULE.base - i * BOULE.pas;

/** La boule lâchée en (x, y) tombe-t-elle sur une glace de n boules ? */
export const surGlace = (x, y, n) => n < MAX_BOULES && Math.abs(x) <= 170 && y <= 220 && y >= hauteur(n) - 170;

/**
 * Place d'une garniture : { boule, x, y } relatif à cette boule, ou null.
 * Une garniture de `sommet` se plante toujours en haut de la dernière boule.
 */
export function poserGarniture({ sommet }, x, y, n) {
  if (!n || Math.abs(x) > 150 || y > 120 || y < hauteur(n - 1) - 190) return null;
  if (sommet) return { boule: n - 1, x: Math.max(-42, Math.min(42, x)), y: -BOULE.r - 12 };
  const boule = Math.max(0, Math.min(n - 1, Math.round((BOULE.base - y) / BOULE.pas)));
  const [dx, dy] = [x, y - hauteur(boule)];
  const k = Math.min(1, 36 / (Math.hypot(dx, dy) || 1));
  return { boule, x: dx * k, y: dy * k };
}

/** Modèle à reproduire : n parfums, jamais deux fois de suite le même, puis une garniture. */
export function composer(parfums, garnitures, n, hasard = Math.random) {
  const tirer = (liste) => liste[Math.floor(hasard() * liste.length)];
  const modele = [];
  while (modele.length < n) modele.push(tirer(parfums.filter((p) => p !== modele.at(-1))));
  return [...modele, tirer(garnitures)];
}
