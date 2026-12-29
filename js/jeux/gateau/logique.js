// Règles pures, sans DOM. Coordonnées relatives au milieu du bas du gâteau.
export const GATEAU = { x: 362, y: 612 };
export const ETAGES = [
  { l: 440, h: 150, haut: -150 },
  { l: 320, h: 130, haut: -280 },
  { l: 200, h: 110, haut: -390 },
];
const MARGE = 28; // les décors restent dans le gâteau
const TOLERANCE = 70;

// Emplacements des bougies : sur le dessus, puis sur les rebords des étages.
const BOUGIES = [
  ...[0, -40, 40, -80, 80].map((x) => ({ x, y: ETAGES[2].haut })),
  ...[-130, 130].map((x) => ({ x, y: ETAGES[1].haut })),
  ...[-190, 190].map((x) => ({ x, y: ETAGES[0].haut })),
];

export function pointsGateau(pas = 36) {
  return ETAGES.flatMap(({ l, h, haut }) => {
    const points = [];
    for (let x = -l / 2 + 15; x <= l / 2 - 15; x += pas) {
      for (let y = haut + 15; y < haut + h; y += pas) points.push({ x, y });
    }
    return points;
  });
}

/** Le doigt est-il sur le gâteau, ou juste à côté ? */
export const surGateau = (x, y, marge = TOLERANCE) => ETAGES.some(({ l, h, haut }) =>
  Math.abs(x) <= l / 2 + marge && y >= haut - marge && y <= haut + h + marge);

/** Place du décor lâché en (x, y), ramené dans l'étage le plus proche ; null s'il est loin du gâteau. */
export function poserDecor(x, y) {
  const places = ETAGES.map(({ l, h, haut }) => {
    const place = {
      x: Math.max(-l / 2 + MARGE, Math.min(l / 2 - MARGE, x)),
      y: Math.max(haut + MARGE, Math.min(haut + h - MARGE, y)),
    };
    return { place, distance: Math.hypot(place.x - x, place.y - y) };
  });
  const { place, distance } = places.reduce((a, b) => (b.distance < a.distance ? b : a));
  return distance <= TOLERANCE ? place : null;
}

/** Emplacement libre le plus proche pour une bougie ; null loin du gâteau ou s'il est plein. */
export function placeBougie(x, y, prises) {
  if (!surGateau(x, y, 130)) return null;
  const libres = BOUGIES.filter((b) => !prises.includes(b));
  if (!libres.length) return null;
  const distance = (b) => Math.hypot(b.x - x, b.y - y);
  return libres.reduce((a, b) => (distance(b) < distance(a) ? b : a));
}
