// Règles pures, sans DOM : testables avec `node --test`.
// Scène de 1000 x 700 ; les 100 premières unités sont laissées à la navigation.
const ZONE = { x: 100, y: 10, l: 890, h: 450 };
const SUJET = { l: 600, h: 440 };
const BAC = { y: 585, l: 1000, h: 190 };

/** Emplacements des ombres : { x, y } au centre, plus la taille commune { l, h, echelle }. */
export function placerOmbres(n) {
  const colonnes = n === 4 ? 2 : 3;
  const rangees = Math.ceil(n / colonnes);
  const [cl, ch] = [ZONE.l / colonnes, ZONE.h / rangees];
  const echelle = Math.min((cl * 0.94) / SUJET.l, (ch * 0.94) / SUJET.h);
  return {
    echelle,
    l: SUJET.l * echelle,
    h: SUJET.h * echelle,
    places: Array.from({ length: n }, (_, i) => ({
      x: ZONE.x + ((i % colonnes) + 0.5) * cl,
      y: ZONE.y + (Math.floor(i / colonnes) + 0.5) * ch,
    })),
  };
}

export function rangerBac(n, { l, h }) {
  const largeur = BAC.l / n;
  const echelle = Math.min(1, (largeur * 0.94) / l, BAC.h / h);
  return Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * largeur, y: BAC.y, echelle }));
}

/** Tolérance d'une demi-image. */
export const surOmbre = (place, { l, h }, x, y) =>
  Math.abs(x - place.x) <= l / 2 && Math.abs(y - place.y) <= h / 2;
