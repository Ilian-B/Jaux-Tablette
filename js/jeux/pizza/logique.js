// Règles pures, sans DOM : testables avec `node --test`.
// Coordonnées de la pizza relatives à son centre.

export const PIZZA = { x: 362, y: 350, r: 250, garni: 200 };
const TOLERANCE = 30; // un ingrédient lâché juste à côté est ramené sur le bord
const BORD = 175;

/** Points à recouvrir pour que la pizza soit entièrement garnie de sauce ou de fromage. */
export function pointsAEtaler(pas = 40) {
  const points = [];
  for (let x = -PIZZA.garni; x <= PIZZA.garni; x += pas) {
    for (let y = -PIZZA.garni; y <= PIZZA.garni; y += pas) {
      if (Math.hypot(x, y) <= PIZZA.garni - 10) points.push({ x, y });
    }
  }
  return points;
}

/** Où se pose l'ingrédient lâché en (x, y) ; null s'il est à côté de la pizza. */
export function poserSur(x, y) {
  const distance = Math.hypot(x, y);
  if (distance > PIZZA.r + TOLERANCE) return null;
  const k = Math.min(1, BORD / (distance || 1));
  return { x: x * k, y: y * k };
}
