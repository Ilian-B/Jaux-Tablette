// Règles pures du repas complet, sans DOM. Scène de 1000 x 700.
// Les coordonnées des préparations sont relatives au centre du récipient.
import { melanger } from '../../core/melanger.js';

export const CENTRE = { x: 362, y: 350 }; // récipient en cours de préparation
export const NB_BOUCHEES = 4;
const TOLERANCE = 290; // un aliment lâché juste à côté est ramené dans le récipient

const borner = (v, min, max) => Math.max(min, Math.min(max, v));

/** Où se pose l'aliment lâché en (x, y), dans un disque de ce rayon ; null s'il est loin du récipient. */
export function poserDans(x, y, rayon) {
  const distance = Math.hypot(x, y);
  if (distance > TOLERANCE) return null;
  const k = Math.min(1, rayon / (distance || 1));
  return { x: x * k, y: y * k };
}

/** Points d'une grille qui vérifient `dedans`. */
export function grillePoints(dedans, pas = 38, etendue = 266) {
  const points = [];
  for (let x = -etendue; x <= etendue; x += pas) {
    for (let y = -etendue; y <= etendue; y += pas) if (dedans(x, y)) points.push({ x, y });
  }
  return points;
}
export const disque = (rayon) => (x, y) => Math.hypot(x, y) <= rayon;

// --- Couper : n coups de couteau donnent n + 1 tranches.
export const NB_COUPS = 3;
/** Bornes de la tranche i d'un aliment qui va de -l à l ; les bouts débordent pour garder le contour. */
export function tranche(i, l, n = NB_COUPS + 1) {
  const pas = (2 * l) / n;
  return [i ? -l + i * pas : -l - 80, i < n - 1 ? -l + (i + 1) * pas : l + 80];
}
/** Décalage de la tranche i après `coups` coups, donnés de gauche à droite. */
export const ecarter = (i, coups, ecart = 30) => (Math.min(i, coups) - coups / 2) * ecart;

// --- Remuer.
export const TOUR = 2000; // chemin du doigt pour avoir bien mélangé
/** Ce qu'apporte le passage du doigt de a à b : chemin parcouru, et angle (degrés) autour du centre. */
export function remuer(a, b) {
  const longueur = Math.hypot(b.x - a.x, b.y - a.y);
  // Trop près du centre, l'angle s'affole.
  if (Math.min(Math.hypot(a.x, a.y), Math.hypot(b.x, b.y)) < 40) return { longueur, angle: 0 };
  const angle = Math.atan2(a.x * b.y - a.y * b.x, a.x * b.x + a.y * b.y) * (180 / Math.PI);
  return { longueur, angle };
}

// --- Burger : des couches empilées sur le steak.
export const MAX_COUCHES = 7;
export const hauteurCouche = (i) => 62 - i * 30;
export const surBurger = (x, y, n) => n < MAX_COUCHES && Math.abs(x) <= 260 && y <= 260 && y >= hauteurCouche(n) - 220;

// --- Gâteau à étages.
export const ETAGES = [
  { l: 440, h: 150, haut: 110 },
  { l: 320, h: 130, haut: -20 },
  { l: 200, h: 110, haut: -130 },
];
const MARGE = 28; // les décors restent dans le gâteau
// Emplacements des bougies : sur le dessus, puis sur les rebords des étages.
const BOUGIES = [
  ...[0, -40, 40, -80, 80].map((x) => ({ x, y: ETAGES[2].haut })),
  ...[-130, 130].map((x) => ({ x, y: ETAGES[1].haut })),
  ...[-190, 190].map((x) => ({ x, y: ETAGES[0].haut })),
];
/** Le point est-il sur le gâteau, ou à moins de `marge` ? */
export const surGateau = (x, y, marge = 0) => ETAGES.some(({ l, h, haut }) =>
  Math.abs(x) <= l / 2 + marge && y >= haut - marge && y <= haut + h + marge);

/** Place du décor lâché en (x, y), ramené dans l'étage le plus proche ; null s'il est loin du gâteau. */
export function poserDecor(x, y) {
  const places = ETAGES.map(({ l, h, haut }) => {
    const place = { x: borner(x, MARGE - l / 2, l / 2 - MARGE), y: borner(y, haut + MARGE, haut + h - MARGE) };
    return { place, distance: Math.hypot(place.x - x, place.y - y) };
  });
  const { place, distance } = places.reduce((a, b) => (b.distance < a.distance ? b : a));
  return distance <= 80 ? place : null;
}

/** Emplacement libre le plus proche pour une bougie ; null loin du gâteau ou s'il est plein. */
export function placeBougie(x, y, prises) {
  if (!surGateau(x, y, 130)) return null;
  const libres = BOUGIES.filter((b) => !prises.includes(b));
  if (!libres.length) return null;
  const distance = (b) => Math.hypot(b.x - x, b.y - y);
  return libres.reduce((a, b) => (distance(b) < distance(a) ? b : a));
}

// --- Glace : des boules empilées sur la coupe, dont le bord est à y = BORD_COUPE.
export const BORD_COUPE = 100;
export const BOULE = { r: 78, pas: 72 };
export const MAX_BOULES = 4;
/** Hauteur du centre de la i-ème boule, en partant du bas. */
export const hauteurBoule = (i) => BORD_COUPE - 35 - i * BOULE.pas;
/** La boule lâchée en (x, y) tombe-t-elle sur une glace de n boules ? */
export const surGlace = (x, y, n) => n < MAX_BOULES && Math.abs(x) <= 200 && y <= 330 && y >= hauteurBoule(n) - 170;

/**
 * Place d'une garniture : { boule, x, y } relatif à cette boule, ou null.
 * Une garniture de `sommet` se plante toujours en haut de la dernière boule.
 */
export function poserGarniture({ sommet }, x, y, n) {
  if (!n || Math.abs(x) > 180 || y > 260 || y < hauteurBoule(n - 1) - 190) return null;
  if (sommet) return { boule: n - 1, x: borner(x, -42, 42), y: -BOULE.r - 12 };
  const boule = borner(Math.round((hauteurBoule(0) - y) / BOULE.pas), 0, n - 1);
  const [dx, dy] = [x, y - hauteurBoule(boule)];
  const k = Math.min(1, 36 / (Math.hypot(dx, dy) || 1));
  return { boule, x: dx * k, y: dy * k };
}

// --- Repas.
/** Taille de ce qui reste dans un bol après n bouchées : le niveau descend, puis plus rien. */
export const niveau = (n) => [1, 0.88, 0.73, 0.52, 0][Math.min(n, NB_BOUCHEES)];

// --- Vaisselle.
export const EVIER = { x: 350, y: 425, echelle: 0.78 };
/** Places dans l'égouttoir, sur le plan de travail de droite. */
export const EGOUTTOIR = [130, 350, 570].map((y) => ({ x: 812, y, echelle: 0.37 }));
/** L'assiette lâchée en (x, y) est-elle rangée ? Il suffit de viser le côté droit. */
export const surEgouttoir = (x) => x >= 560;

/** Trois services, chacun avec ses plats dans un ordre différent à chaque repas. */
export const preparerCarte = (services) => services.map((s) => melanger(s));

/** Couleur des taches : trop pâle, elle ne se verrait pas sur une assiette blanche. */
export function teinteVisible(couleur) {
  const [r, v, b] = [1, 3, 5].map((i) => parseInt(couleur.slice(i, i + 2), 16));
  return (r * 3 + v * 6 + b) / 10 > 225 ? '#e9c98f' : couleur;
}
