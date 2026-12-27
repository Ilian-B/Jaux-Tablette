// Règles pures, sans DOM : testables avec `node --test`.

/**
 * Découpe un carré de côté `taille` en pièces de puzzle.
 * bords = [haut, droite, bas, gauche] : 1 = languette, -1 = encoche, 0 = bord droit.
 */
export function decouper(colonnes, rangees, taille, hasard = Math.random) {
  const l = taille / colonnes;
  const h = taille / rangees;
  const pieces = [];
  for (let r = 0; r < rangees; r++) {
    for (let c = 0; c < colonnes; c++) {
      const signe = () => (hasard() < 0.5 ? 1 : -1);
      pieces.push({
        x: (c + 0.5) * l, y: (r + 0.5) * h, l, h,
        bords: [
          r === 0 ? 0 : -pieces[(r - 1) * colonnes + c].bords[2],
          c === colonnes - 1 ? 0 : signe(),
          r === rangees - 1 ? 0 : signe(),
          c === 0 ? 0 : -pieces[r * colonnes + c - 1].bords[1],
        ],
      });
    }
  }
  return pieces;
}

/** Contour SVG d'une pièce, centré sur l'origine, dans le sens horaire. */
export function contour({ l, h, bords }) {
  const rayon = Math.min(l, h) * 0.11;
  const a = rayon * 0.6; // demi-ouverture du cou de la languette
  const [x, y] = [l / 2, h / 2];
  const cotes = [
    { de: [-x, -y], a: [x, -y] }, { de: [x, -y], a: [x, y] },
    { de: [x, y], a: [-x, y] }, { de: [-x, y], a: [-x, -y] },
  ];
  let d = `M${-x} ${-y}`;
  cotes.forEach(({ de, a: vers }, i) => {
    if (bords[i] !== 0) {
      const [dx, dy] = [Math.sign(vers[0] - de[0]), Math.sign(vers[1] - de[1])];
      const [mx, my] = [(de[0] + vers[0]) / 2, (de[1] + vers[1]) / 2];
      d += `L${mx - dx * a} ${my - dy * a}`
        + `A${rayon} ${rayon} 0 1 ${bords[i] === 1 ? 1 : 0} ${mx + dx * a} ${my + dy * a}`;
    }
    d += `L${vers[0]} ${vers[1]}`;
  });
  return `${d}Z`;
}

/** Places des n pièces dans le bac, languettes comprises. */
export function rangerBac(n, { l, h }, bac) {
  const colonnes = n > 4 ? 2 : 1;
  const rangees = Math.ceil(n / colonnes);
  const [cl, ch] = [bac.l / colonnes, bac.h / rangees];
  const languettes = Math.min(l, h) * 0.4;
  const echelle = Math.min(1, (cl * 0.95) / (l + languettes), (ch * 0.95) / (h + languettes));
  return Array.from({ length: n }, (_, i) => ({
    x: bac.x + ((i % colonnes) + 0.5) * cl,
    y: bac.y + (Math.floor(i / colonnes) + 0.5) * ch,
    echelle,
  }));
}

/** Tolérance d'une demi-pièce : lâcher « à peu près dessus » suffit. */
export function bienPlacee(piece, x, y) {
  return Math.abs(x - piece.x) <= piece.l / 2 && Math.abs(y - piece.y) <= piece.h / 2;
}
