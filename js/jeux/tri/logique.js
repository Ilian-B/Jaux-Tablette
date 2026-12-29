// Règles pures, sans DOM. Scène de 1000 x 700 ; les 100 premières unités sont laissées à la navigation.
import { melanger } from '../../core/melanger.js';

const ZONE = { x: 100, l: 890 };
const TAPIS = { y: 12, h: 412 };
const SEUIL = 400; // plus bas, l'objet est lâché dans un bac
export const BAC = { l: 270, h: 210, bas: 694 };

/** Bacs alignés en bas : [{ x, y, echelle }], au centre d'un bac de 270 x 210. */
export function placerBacs(n) {
  const largeur = ZONE.l / n;
  const echelle = Math.min(1.15, (largeur * 0.95) / BAC.l);
  return Array.from({ length: n }, (_, i) => ({
    x: ZONE.x + (i + 0.5) * largeur, y: BAC.bas - (BAC.h / 2) * echelle, echelle,
  }));
}

/** Cases des objets à trier, sur deux rangées centrées. */
export function placerObjets(n) {
  const colonnes = Math.ceil(n / 2);
  const [l, h] = [ZONE.l / colonnes, TAPIS.h / 2];
  return Array.from({ length: n }, (_, i) => {
    const rangee = Math.floor(i / colonnes);
    const decalage = rangee ? (2 * colonnes - n) / 2 : 0;
    return { x: ZONE.x + ((i % colonnes) + 0.5 + decalage) * l, y: TAPIS.y + (rangee + 0.5) * h, l, h };
  });
}

/** Indice du bac visé, ou -1. Toute la bande du bas compte, entre deux bacs aussi. */
export function bacVise(n, x, y) {
  if (y < SEUIL) return -1;
  return Math.max(0, Math.min(n - 1, Math.floor((x - ZONE.x) / (ZONE.l / n))));
}

/**
 * Tire n bacs et leurs objets. tri : { bacs: [{ objets }], ordonne?, parBac? }.
 * `ordonne` : les bacs gardent leur ordre, et à deux on prend les extrêmes (petit et grand).
 * -> { bacs, objets: [{ objet, bac (indice) }] mélangés }
 */
export function preparerTri({ bacs: tous, ordonne, parBac }, n) {
  let bacs = melanger(tous).slice(0, n);
  if (ordonne) bacs = n < tous.length ? [tous[0], ...tous.slice(tous.length - n + 1)] : tous;
  const combien = parBac?.[n] ?? (n > 3 ? 2 : 3);
  return {
    bacs,
    combien,
    objets: melanger(bacs.flatMap(({ objets }, bac) =>
      melanger(objets).slice(0, combien).map((objet) => ({ objet, bac })))),
  };
}
