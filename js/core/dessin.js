// Dessin SVG des formes et des véhicules, partagé par les jeux.
export function creer(nom, attributs = {}) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', nom);
  for (const [cle, valeur] of Object.entries(attributs)) e.setAttribute(cle, valeur);
  return e;
}

/** Dessine une forme centrée sur l'origine. */
export function dessiner({ forme, l, h }, style) {
  const [x, y] = [l / 2, h / 2];
  switch (forme) {
    case 'rond': return creer('circle', { r: x, ...style });
    case 'triangle': return creer('path', { d: `M0 ${-y}L${x} ${y}H${-x}Z`, 'stroke-linejoin': 'round', ...style });
    case 'demi-rond': return creer('path', { d: `M${-x} ${y}A${x} ${h} 0 0 1 ${x} ${y}Z`, ...style });
    default: return creer('rect', { x: -x, y: -y, width: l, height: h, rx: 10, ...style });
  }
}

/** Pièce en couleur ; le léger contour garde les pièces blanches visibles. */
export function peindre(piece, attributs = {}) {
  return dessiner(piece, {
    fill: piece.couleur, stroke: '#2d3440', 'stroke-opacity': 0.3, 'stroke-width': 4, ...attributs,
  });
}

export function dessinerDecor(vehicule) {
  const decor = creer('g');
  decor.innerHTML = vehicule.decor;
  return decor;
}

export function dessinerVehicule(vehicule) {
  const g = creer('g');
  g.append(
    ...vehicule.pieces.map((p) => peindre(p, { transform: `translate(${p.x} ${p.y})` })),
    dessinerDecor(vehicule),
  );
  return g;
}

/** Image carrée du véhicule terminé. */
export function vignette(vehicule) {
  const svg = creer('svg', { viewBox: '100 -140 800 800' });
  svg.append(
    creer('rect', { x: 100, y: -140, width: 800, height: 800, fill: '#bfe6f7' }),
    creer('rect', { x: 100, y: 425, width: 800, height: 235, fill: vehicule.sol }),
    dessinerVehicule(vehicule),
  );
  return svg;
}
