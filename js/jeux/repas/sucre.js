// Décors et fruits, autour de l'origine ; les décors tiennent dans un carré d'environ 90 de côté.
import { BONBONS, CERISE, CHANTILLY, FRAISE, rond } from '../../core/cuisine/aliments.js';
import { detail, ovale, reflet, trait } from '../../core/sujets/outils.js';

const autour = (n, svg) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n})">${svg}</g>`).join('');

/** Bougie rayée ; la mèche est en haut, à y = -42. */
export const dessinBougie = (couleur) => trait('M0-28V-42', '#3a3346', 5) + detail('M-11-28h22v70h-22z', couleur)
  + `<path d="M-11-8l22-12M-11 14l22-12M-11 36l22-12" stroke="#fff" stroke-width="6" stroke-linecap="butt"/><path d="M-11-28h22v70h-22z" fill="none"/>`;

export const BOUGIE = { nom: 'bougie', dessin: dessinBougie('#2f7de1') };

export const decors = [
  BOUGIE,
  FRAISE,
  CERISE,
  CHANTILLY,
  BONBONS,
  { nom: 'cœur', dessin: detail('M0 38C-62-2-44-40-20-38C-8-37-2-28 0-20C2-28 8-37 20-38C44-40 62-2 0 38z', '#f0567f') + reflet('M-32-12Q-30-28-18-28Q-26-20-26-8z') },
  { nom: 'étoile', dessin: detail('M0-44L13-15L44-12L20 9L28 40L0 23L-28 40L-20 9L-44-12L-13-15z', '#ffc82e') + reflet('M-6-20L0-34L4-20z') },
  { nom: 'bonbon', dessin: detail('M-22 0L-46-20Q-40 0-46 20zM22 0L46-20Q40 0 46 20z', '#b594e0') + rond(0, 0, 25, '#8e62c9') + trait('M-10-20Q8 0-10 20M10-20Q28 0 10 20', '#e4d5f7', 6) },
  { nom: 'sucette', dessin: trait('M0 10V44', '#3a3346', 11) + trait('M0 10V44', '#fff', 5) + rond(0, -14, 29, '#ff7fa8') + trait('M0-14q8-8 10 2t-16 8t-10-20t26-6', '#fff', 5) },
  { nom: 'fleur', dessin: autour(5, '<ellipse cy="-24" rx="15" ry="19" fill="#ff9ec2"/>') + rond(0, 0, 13, '#ffc82e') },
  { nom: 'kiwi', dessin: rond(0, 0, 42, '#9a6f3f') + ovale(0, 0, 36, 36, '#8fcf4f') + ovale(0, 0, 12, 12, '#f1f7d8') + autour(10, ovale(0, -21, 2.6, 5, '#2d3440')) },
  { nom: 'macaron', dessin: detail('M-40-4C-40-42 40-42 40-4z', '#7fd0c4') + detail('M-40 8C-40 40 40 40 40 8z', '#7fd0c4') + detail('M-42-5h84q6 7 0 14h-84q-6-7 0-14z', '#fff1d8') + reflet('M-28-12Q-20-28 0-28Q-16-20-18-12z') },
  { nom: 'biscuit', dessin: rond(0, 0, 41, '#d99a55') + [[-18, -16], [12, -22], [22, 8], [-6, 6], [-22, 18], [6, 26]].map(([x, y]) => ovale(x, y, 7, 6, '#6b3f26')).join('') },
  { nom: 'myrtilles', dessin: [[-18, 12], [18, 12], [0, -16]].map(([x, y]) => rond(x, y, 20, '#4a62b8') + trait(`M${x - 6} ${y - 6}l12 8M${x + 6} ${y - 6}l-12 8`, '#2c3c80', 4)).join('') },
];

decors.push(
  { nom: 'framboise', dessin: [[-18, -12], [0, -16], [18, -12], [-22, 6], [-7, 4], [9, 4], [23, 6], [-13, 22], [3, 21], [16, 21], [1, 36]].map(([x, y]) => rond(x, y, 11, '#e0346a') + ovale(x - 3, y - 4, 3, 2.5, '#ff9dbb')).join('')
    + detail('M0-20L-22-30L-8-32L0-46L8-32L22-30z', '#4fae4a') },
  { nom: 'menthe', dessin: [-38, 38].map((a) => `<g transform="translate(0 28) rotate(${a})">${detail('M0 4C-28-10-24-52 0-66C24-52 28-10 0 4z', '#3fb27f')}${trait('M0-4V-54M0-18l-11-9M0-18l11-9M0-34l-9-8M0-34l9-8', '#1f7d55', 3)}</g>`).join('') },
  { nom: 'rondelle de banane', dessin: rond(0, 0, 37, '#ffe07a') + ovale(0, 0, 30, 30, '#fff6d2') + autour(3, ovale(0, -10, 3, 7, '#8a6a3a')) },
  { nom: 'quartier de pomme', dessin: detail('M-42-14Q0 64 42-14Q0 6-42-14z', '#e23b2e') + detail('M-36-14Q0 42 36-14Q0 4-36-14z', '#fff6d8') + ovale(-7, 7, 3, 6, '#6b4226') + ovale(9, 7, 3, 6, '#6b4226') },
  { nom: "quartier d'orange", dessin: detail('M-44-16Q0 66 44-16z', '#ff9a2b') + detail('M-35-11Q0 50 35-11z', '#ffc46b') + trait('M0-11V26M-18-11L-9 17M18-11L9 17', '#fff1d0', 4) },
);

/** Décors sucrés, retrouvés par leur nom. */
export const sucre = (...noms) => noms.map((nom) => decors.find((d) => d.nom === nom));
const morceau = (nom) => sucre(nom)[0].dessin;

/** Fruits entiers, à couper : ils vont de -l à l. */
export const fruits = [
  { nom: 'banane', l: 200, morceau: morceau('rondelle de banane'),
    dessin: detail('M-206-74Q-196-94-176-84C-150 20 40 60 176-40Q204-56 210-30C150 120-160 120-206-74z', '#ffd93b') + detail('M-206-74Q-196-94-176-84L-170-62Q-186-50-200-52z', '#7a5230')
      + detail('M176-40Q204-56 210-30L196-8Q180-14 170-34z', '#9a7a30') + trait('M-178-40C-130 60 50 90 180-10', '#e0ac1c', 6) + reflet('M-140-10Q-60 50 50 34Q-60 74-140-10z') },
  { nom: 'pomme', l: 130, morceau: morceau('quartier de pomme'),
    dessin: trait('M0-96Q4-140 30-158', '#3a3346', 18) + trait('M0-96Q4-140 30-158', '#8a5a34', 10) + detail('M14-120Q50-170 110-140Q76-96 14-120z', '#5fb84e')
      + detail('M0-96C50-130 140-106 136-4C132 84 70 142 0 118C-70 142-132 84-136-4C-140-106-50-130 0-96z', '#e23b2e') + trait('M-34-92Q0-74 34-92', '#a82318', 6) + reflet('M-108-10Q-112-80-56-86Q-84-50-82 0z') },
  { nom: 'orange', l: 130, morceau: morceau("quartier d'orange"),
    dessin: rond(0, 0, 130, '#ff9a2b') + [[-60, -40], [-20, 30], [40, -60], [70, 20], [10, 80], [-76, 40], [0, -10], [50, 70]].map(([x, y]) => ovale(x, y, 4, 4, '#e67a10')).join('')
      + detail('M0-118L-16-134L-6-122L4-142L8-122L22-130z', '#4fae4a') + reflet('M-104-20Q-96-88-36-100Q-70-64-78-14z') },
];

// --- Crêpe, vue de dessus.
export const PATE_A_CREPE = '#fbe3ae';
const TACHES_CREPE = [[-120, -60, 20], [-50, -130, 15], [60, -110, 24], [130, -30, 16], [90, 80, 22], [-20, 130, 18], [-110, 70, 22], [0, 0, 16], [-60, 10, 10], [40, 40, 11], [150, 50, 9], [-150, 10, 10]];
export const CREPE = {
  cru: `<circle r="186" fill="${PATE_A_CREPE}"/><circle r="168" fill="#fff0c8" stroke="none"/>`,
  cuit: '<circle r="190" fill="#eeb35c"/><circle r="172" fill="#f9d592" stroke="none"/>' + TACHES_CREPE.map(([x, y, r]) => ovale(x, y, r, r * 0.8, '#d98f3c') + ovale(x, y, r * 0.55, r * 0.4, '#f3c47c')).join(''),
};
