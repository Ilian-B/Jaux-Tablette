// Règles pures de la cuisine, sans DOM. Scène de 1000 x 700.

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

/** Centres de n cases du plan de travail, sur trois colonnes. */
export function cases(n) {
  const rangees = Math.ceil(n / COLONNES);
  return Array.from({ length: n }, (_, i) => ({
    x: PLAN.x + ((i % COLONNES) + 0.5) * (PLAN.l / COLONNES),
    y: (Math.floor(i / COLONNES) + 0.5) * (700 / rangees),
  }));
}
