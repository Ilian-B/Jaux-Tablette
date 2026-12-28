// Couleurs et outils de dessin communs aux illustrations.
export const ROUGE = '#e23b2e', BLEU = '#2f7de1', JAUNE = '#ffc82e', ORANGE = '#ff8a2b';
export const NOIR = '#2d3440', BLANC = '#ffffff', VERT = '#3fa653', VERT_CLAIR = '#7ccf6b', VERT_FONCE = '#2f8442';
export const ROSE = '#f7aac2', ROSE_VIF = '#ec7fa2', BRUN = '#9a6238', BRUN_CLAIR = '#bd8452', BRUN_FONCE = '#6b4226';
export const VIOLET = '#8e62c9', VIOLET_CLAIR = '#b594e0', TURQUOISE = '#2fb5a5';
export const GRIS = '#b8c2cd', GRIS_FONCE = '#6f7a88', VITRE = '#bfe3f5', CREME = '#fdebc0';
export const ROUTE = '#7d8794', EAU = '#3f9fd8', HERBE = '#79bf5a';
export const TERRE = '#d3a468', SAVANE = '#dcc065', FOND_MARIN = '#f0d9a0';

/** Pièce du jeu de formes : une roue. */
export const roue = (x, y) => ({ forme: 'rond', couleur: NOIR, x, y, l: 120, h: 120 });

// --- Illustration : le contour est posé par dessinerSujet().
/** Zone que l'enfant peut colorier : assez grande pour son doigt. */
export const zone = (d, couleur) => `<path class="zone" d="${d}" fill="${couleur}" fill-rule="evenodd"/>`;
export const zoneOvale = (x, y, rx, ry, couleur) =>
  `<ellipse class="zone" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${couleur}"/>`;
/** Détail à couleur fixe, avec contour. */
export const detail = (d, couleur) => `<path d="${d}" fill="${couleur}"/>`;
export const ovale = (x, y, rx, ry, couleur) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${couleur}" stroke="none"/>`;
/** Ombre et reflet transparents : ils restent justes quelle que soit la couleur choisie. */
export const ombre = (d) => `<path d="${d}" fill="#1b1430" fill-opacity=".14" stroke="none"/>`;
export const reflet = (d) => `<path d="${d}" fill="#fff" fill-opacity=".4" stroke="none"/>`;
export const trait = (d, couleur = '#3a3346', epaisseur = 5) =>
  `<path d="${d}" fill="none" stroke="${couleur}" stroke-width="${epaisseur}"/>`;
/** Trait épais avec contour : queue, patte fine, tuyau. */
export const tube = (d, couleur, epaisseur = 10) => trait(d, '#3a3346', epaisseur + 8) + trait(d, couleur, epaisseur);

export const vitre = (d) => detail(d, VITRE);
export const oeil = (x, y, t = 1) => ovale(x, y, 15 * t, 18 * t, '#fff')
  + `<ellipse cx="${x}" cy="${y}" rx="${15 * t}" ry="${18 * t}" fill="none" stroke-width="3"/>`
  + ovale(x + 3 * t, y + 1, 9 * t, 12 * t, NOIR) + ovale(x + 6 * t, y - 5 * t, 4 * t, 4 * t, '#fff');
export const joue = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="#ff6f91" fill-opacity=".7" stroke="none"/>`;
export const tache = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".32" stroke="none"/>`;

/** Patte posée au sol (y = 428), avec sabot facultatif. */
export const patte = (x, y, couleur, l = 46, sabot = null) =>
  zone(`M${x} ${y}V418q0 10 10 10h${l - 20}q10 0 10-10V${y}z`, couleur)
  + (sabot ? detail(`M${x} 408h${l}v10q0 10-10 10h${20 - l}q-10 0-10-10z`, sabot) : '');

/** Patte du premier plan : le haut arrondi se fond dans le corps. */
export const cuisse = (x, y, couleur, l = 56, sabot = null) =>
  zone(`M${x} ${y + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V418q0 10-10 10h${20 - l}q-10 0-10-10z`, couleur)
  + (sabot ? detail(`M${x} 408h${l}v10q0 10-10 10h${20 - l}q-10 0-10-10z`, sabot) : '');

export function roueDetaillee(x, y, r = 58) {
  const rayons = [0, 72, 144, 216, 288].map((a) =>
    `<circle cx="${x + Math.cos((a * Math.PI) / 180) * r * 0.33}" cy="${y + Math.sin((a * Math.PI) / 180) * r * 0.33}" r="${r * 0.07}" fill="${GRIS_FONCE}" stroke="none"/>`).join('');
  return zoneOvale(x, y, r, r, '#454d5c') + trait(`M${x - r * 0.8} ${y - 4}a${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.8}-${r * 0.76}`, '#7b8494', 4)
    + zoneOvale(x, y, r * 0.56, r * 0.56, '#dfe5ec') + rayons + ovale(x, y, r * 0.13, r * 0.13, GRIS_FONCE);
}
/** Creux sombre de la carrosserie autour d'une roue. */
export const passage = (x, y = 362, r = 68) => detail(`M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0z`, '#39404d');

/** Symétrique par rapport à l'axe x = 500. */
export const miroir = (svg) => `<g transform="translate(1000 0) scale(-1 1)">${svg}</g>`;

/** Contour en festons autour d'un cercle : crinière, laine… */
export function festons(x, y, r, n) {
  const point = (i) => `${(x + r * Math.cos((i * 2 * Math.PI) / n)).toFixed(1)} ${(y + r * Math.sin((i * 2 * Math.PI) / n)).toFixed(1)}`;
  const petit = (r * Math.PI * 1.15) / n;
  return `M${point(0)}${Array.from({ length: n }, (_, i) => `A${petit} ${petit} 0 0 1 ${point(i + 1)}`).join('')}z`;
}

/** Conducteur casqué, vu de profil. */
export const conducteur = (x, y, casque = '#ff8a2b') => detail(`M${x - 24} ${y + 46}q2-24 24-24t26 24z`, '#2f7de1')
  + ovale(x, y, 20, 22, '#f6c9a0') + detail(`M${x - 24} ${y - 6}q0-24 24-24t24 24h8v6h-56z`, casque)
  + ovale(x + 9, y + 6, 3, 3.5, '#2d3440') + trait(`M${x - 1} ${y + 15}q7 4 12-1`, '#3a3346', 3);

/** Chenilles d'un engin de chantier. */
export const chenille = (x, l) => zone(`M${x} 364h${l}a32 32 0 0 1 0 64h${-l}a32 32 0 0 1 0-64z`, '#454d5c')
  + Array.from({ length: 4 }, (_, i) => ovale(x + (i * l) / 3, 396, 19, 19, '#dfe5ec') + ovale(x + (i * l) / 3, 396, 7, 7, '#6f7a88')).join('');
