// Aliments salés. Les ingrédients sont dessinés autour de l'origine, dans un carré d'environ 90 de côté.
import { rond } from '../../core/cuisine/aliments.js';
import { detail, festons, ovale, reflet, trait, tube } from '../../core/sujets/outils.js';

const tourner = (angles, svg) => angles.map((a) => `<g transform="rotate(${a})">${svg}</g>`).join('');
const anneau = (r, trou, couleur) =>
  `<path d="M${-r} 0a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0zM${-trou} 0a${trou} ${trou} 0 1 0 ${2 * trou} 0a${trou} ${trou} 0 1 0 ${-2 * trou} 0z" fill="${couleur}" fill-rule="evenodd"/>`;

const feuille = detail('M0 6C-26-6-22-36 0-46C22-36 26-6 0 6z', '#4fae4a') + trait('M0 0V-32M0-12l-9-8M0-12l9-8', '#2f8442', 3);

export const ingredients = [
  { nom: 'tomate', dessin: rond(0, 0, 43, '#e23b2e') + ovale(0, 0, 35, 35, '#f4705c')
    + tourner([0, 72, 144, 216, 288], ovale(0, -20, 10, 12, '#c92c22') + ovale(-3, -20, 2.5, 4, '#ffd98a') + ovale(4, -17, 2.5, 4, '#ffd98a')) },
  { nom: 'champignon', dessin: detail('M-44 4C-46-52 46-52 44 4C42 18 20 16 14 12L17 34Q0 46-17 34L-14 12C-20 16-42 18-44 4z', '#f5e6d0')
    + trait('M-30 0Q0-22 30 0', '#b58a62', 5) + trait('M0-8V26', '#dcc3a2', 4) + reflet('M-30-16Q-18-34 0-34Q-16-26-24-12z') },
  { nom: 'olive', dessin: anneau(34, 13, '#4b4560') + trait('M-24-6A25 25 0 0 1-4-24', '#8d86a8', 5) },
  { nom: 'poivron', dessin: `<path d="${festons(0, 0, 32, 4)}${festons(0, 0, 19, 4)}" fill="#46b04a" fill-rule="evenodd"/>`
    + trait('M-31-15Q-34-32-15-32', '#a5e09a', 4) },
  { nom: 'saucisson', dessin: rond(0, 0, 43, '#a93527') + ovale(0, 0, 36, 36, '#d9573f')
    + [[-16, -14, 6], [10, -20, 5], [20, 4, 6], [-4, 4, 5], [-20, 12, 5], [6, 22, 6]].map(([x, y, r]) => ovale(x, y, r, r * 0.8, '#ffd9c4')).join('') },
  { nom: 'jambon', dessin: detail('M-44-12C-44-36-18-34-4-38C16-44 42-34 42-10C42 6 48 22 28 32C10 40-4 30-18 34C-42 40-44 8-44-12z', '#f58fb0')
    + trait('M-32-10C-30-26-12-24 0-27C14-30 30-22 30-8', '#ffd3df', 6) + trait('M-24 14Q-4 4 22 14', '#ffd3df', 5) },
  { nom: 'maïs', dessin: [[-22, -14, -20], [8, -24, 15], [28, 2, 60], [-6, 6, 0], [-26, 20, 30], [12, 28, -25]].map(([x, y, a]) =>
    `<g transform="translate(${x} ${y}) rotate(${a})">${detail('M0-15C16-15 15 13 0 14C-15 13-16-15 0-15z', '#ffcf33')}${ovale(-3, -5, 4, 5, '#fff3b8')}</g>`).join('') },
  { nom: 'oignon', dessin: anneau(42, 32, '#b46fc4') + anneau(25, 16, '#d6a6e0') + trait('M-33-12A35 35 0 0 1-12-33', '#f1dcf6', 4) },
  { nom: 'basilic', dessin: `<g transform="translate(0 20)">${tourner([-62, 62, 0], feuille)}</g>` },
  { nom: 'œuf', dessin: detail('M-42 4C-48-22-24-24-14-38C2-50 18-32 30-26C52-16 44 10 32 20C20 32 10 44-10 36C-24 32-38 24-42 4z', '#ffffff')
    + rond(0, 0, 19, '#ffb52e') + reflet('M-11-4Q-8-14 3-13Q-5-8-6-1z') },
  { nom: 'crevette', dessin: detail('M22 24L44 20L38 34L46 44L20 38z', '#ff8a5c') + tube('M24-26A29 29 0 1 0 22 30', '#ffa47e', 20)
    + trait('M-6-40l3 18M-34-18l16 9M-36 14l17-5M-10 38l5-17', '#e8653f', 4) + ovale(22, -29, 4, 4, '#2d3440') + trait('M32-32Q44-38 46-22M32-26Q40-26 40-14', '#e8653f', 3) },
  { nom: 'ananas', dessin: anneau(42, 13, '#ffd84d') + trait('M-34 0h14M34 0h-14M0-34v14M0 34v-14M-24-24l10 10M24 24l-10-10M24-24l-10 10M-24 24l10-10', '#e0a321', 4) },
];

// --- Salade, tartine, plats.
const tranches = (n, r, svg) => tourner(Array.from({ length: n }, (_, i) => (i * 360) / n), `<g transform="translate(0 ${-r})">${svg}</g>`);
const feuilleDeSalade = (c, clair) => detail('M0 46C-22 44-20 30-34 28C-50 20-34 6-42-4C-50-22-30-24-28-34C-20-50-8-40 0-48C8-40 20-50 28-34C30-24 50-22 42-4C34 6 50 20 34 28C20 30 22 44 0 46z', c)
  + trait('M0 42V-30M0 18L-24 4M0 18L24 4M0-4L-18-18M0-4L18-18', clair, 5);

export const autres = [
  { nom: 'salade', dessin: feuilleDeSalade('#63b84e', '#c4ea9f') },
  { nom: 'salade rouge', dessin: feuilleDeSalade('#a8456b', '#f0b7c6') },
  { nom: 'concombre', dessin: rond(0, 0, 42, '#3f9a4b') + ovale(0, 0, 34, 34, '#d5f0b4') + tranches(6, 17, ovale(0, 0, 4, 8, '#f6ffe0') + ovale(0, 0, 2, 5, '#b2d489')) },
  { nom: 'radis', dessin: detail('M-2-16C-22-34-20-46-10-44C-4-44-2-34 0-28C2-40 10-50 18-44C26-36 12-22 6-16z', '#5fb84e')
    + detail('M0 44Q-4 32-10 28C-46 14-34-22 0-20C34-22 46 14 10 28Q4 32 0 44z', '#ec4470') + detail('M0 44Q-4 32-10 28Q0 32 10 28Q4 32 0 44z', '#fff') + reflet('M-24 2Q-22-12-8-13Q-16-6-16 6z') },
  { nom: 'rondelle de carotte', dessin: rond(0, 0, 36, '#ff8f2e') + ovale(0, 0, 25, 25, '#ffb057') + tranches(8, 14, ovale(0, 0, 2.5, 7, '#f08020')) },
  { nom: 'croûtons', dessin: [[-20, -14, -12], [20, -4, 20], [-8, 22, 8]].map(([x, y, a]) =>
    `<g transform="translate(${x} ${y}) rotate(${a})">${detail('M-17-12h26l8-7v26l-8 8h-26z', '#d08c40')}${detail('M-17-12h26v27h-26z', '#f0bd70')}${ovale(-9, -3, 3, 2, '#c98a3d')}${ovale(0, 6, 3, 2, '#c98a3d')}</g>`).join('') },
  { nom: 'crème', dessin: trait('M-32 8C-30-34 34-34 30 6C26 34-16 30-14 4C-12-14 14-12 10 4', '#e6d8c2', 21) + trait('M-32 8C-30-34 34-34 30 6C26 34-16 30-14 4C-12-14 14-12 10 4', '#fffaf0', 15) },
  { nom: 'fromage râpé', dessin: [[-28, -10, 20], [-6, -24, -40], [20, -14, 60], [30, 10, -15], [6, 4, 10], [-18, 14, -60], [8, 26, 35], [-34, 28, 0]].map(([x, y, a]) =>
    `<g transform="translate(${x} ${y}) rotate(${a})">${tube('M-14 0Q0-7 14 0', '#ffdb62', 8)}</g>`).join('') },
  { nom: 'boulette', dessin: rond(0, 0, 38, '#8c4f31') + [[-14, -12], [12, -18], [18, 8], [-6, 14], [-22, 8], [4, -2]].map(([x, y]) => ovale(x, y, 6, 4, '#6d3a22')).join('') + reflet('M-28-10Q-22-30-2-30Q-16-20-20-6z') },
  { nom: 'frites', dessin: [[-26, 4, -24], [-10, -6, 12], [8, 2, -8], [26, 0, 22], [0, 18, 78]].map(([x, y, a]) =>
    `<g transform="translate(${x} ${y}) rotate(${a})">${detail('M-8-34H8V34H-8z', '#ffd24a')}${trait('M-2-26V24', '#fff0a8', 4)}</g>`).join('') },
  { nom: 'petits pois', dessin: [[-26, -8], [-4, -24], [20, -14], [0, 2], [26, 10], [-20, 20], [8, 26]].map(([x, y]) => rond(x, y, 14, '#6cc24a') + ovale(x - 4, y - 5, 4, 3, '#d3f3b4')).join('') },
  { nom: 'brocoli', dessin: detail('M-12 4L-16 42Q0 50 16 42L12 4z', '#a9d977') + trait('M-12 14L-26 2M12 14L26 2', '#a9d977', 8)
    + `<path d="${festons(0, -14, 31, 9)}" fill="#3c9a48"/>` + [[-16, -20], [2, -30], [16, -14], [-4, -8]].map(([x, y]) => trait(`M${x - 7} ${y}q7-10 14 0`, '#73c96b', 4)).join('') },
  { nom: 'citron', dessin: rond(0, 0, 42, '#ffd92e') + ovale(0, 0, 35, 35, '#fffbe0') + tranches(8, 18, '<path d="M0 14L-9-11Q0-17 9-11z" fill="#ffe96b" stroke="none"/>') },
];

/** Ingrédients salés, retrouvés par leur nom. */
export const sale = (...noms) => noms.map((nom) => [...ingredients, ...autres].find((i) => i.nom === nom));

// --- Aliments entiers, à couper : ils vont de -l à l. `morceau` est ce qui tombe dans la casserole.
const pomme2terre = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${detail('M-15-13h30v28h-30z', '#f7dd8e')}${trait('M-8-5h12', '#fff3c4', 4)}</g>`;
export const legumes = [
  { nom: 'carotte', l: 200, morceau: autres.find((a) => a.nom === 'rondelle de carotte').dessin,
    dessin: trait('M168 0Q230-50 250-70M170 0H262M168 0Q230 44 250 66', '#3a3346', 20) + trait('M168 0Q230-50 250-70M170 0H262M168 0Q230 44 250 66', '#5fb84e', 12)
      + detail('M-200 6C-196-16 50-82 140-70C184-60 184 60 140 70C50 82-196 26-200 6z', '#ff8f2e')
      + trait('M-120-14q10 14 4 28M-50-32q12 14 6 30M30-46q14 18 6 36M100-52q12 18 4 36M-10 30q8 10 4 22M78 32q8 12 4 24', '#e06f14', 5) + reflet('M-130-14Q40-64 130-56Q40-44-130-6z') },
  { nom: 'poireau', l: 200, morceau: rond(0, 0, 34, '#8fcf62') + rond(0, 0, 24, '#d9f0b0') + rond(0, 0, 13, '#fbffe8'),
    dessin: detail('M70-38L230-96Q244-60 176-24L262-10Q262 22 180 18L234 84Q190 104 70 40z', '#4e9f4a')
      + detail('M-170-36H60Q130-44 170-14Q186 6 168 20Q130 46 60 38H-170Q-196 0-170-36z', '#e9f6c8') + detail('M30-37H60Q130-44 170-14Q186 6 168 20Q130 46 60 38H30Q60 0 30-37z', '#9ed36a')
      + trait('M-172-22q-22-6-30-18M-178 0q-20 0-32 2M-172 20q-18 8-28 20', '#cdb98a', 5) + trait('M-150-12H40M-150 12H46M70-14H150M76 12H150', '#bfe08c', 4) },
  { nom: 'pomme de terre', l: 170, morceau: pomme2terre(-16, -6, -10) + pomme2terre(18, 8, 24),
    dessin: detail('M-170 10C-176-60-110-100-40-88C10-104 110-110 156-52C190 0 168 70 100 84C40 104-20 88-70 92C-130 94-166 62-170 10z', '#d9a860')
      + [[-110, -20], [-50, 40], [10, -50], [70, 30], [120, -24], [-20, -10]].map(([x, y]) => trait(`M${x - 9} ${y}q9 8 18 0`, '#a87a3c', 5)).join('') + reflet('M-140-14Q-120-70-50-70Q-100-50-114-8z') },
];

// --- Cuits à la poêle, vus de dessus.
const grille = trait('M-70-58L-20 54M-20-66L36 60M32-60L80 46', '#5d3018', 11);
const poisson = (corps, ventre, marques = '') => detail('M120 0L206-74Q190 0 206 74z', corps) + detail('M-20-84Q30-138 84-62zM0 82Q34 122 70 62z', corps)
  + detail('M-204 4C-170-84 40-130 140-6Q142 0 140 6C40 126-170 88-204 4z', corps) + `<path d="M-190 18C-120 60 40 74 120 20C30 110-150 86-190 18z" fill="${ventre}" stroke="none"/>`
  + trait('M-104-56Q-70 0-104 60', '#3a3346', 5) + trait('M-40-40q16 14 0 28M10-46q16 14 0 28M60-34q14 12 0 24M-30 10q16 14 0 28M24 8q16 14 0 28', ventre, 5)
  + marques + ovale(-144, -14, 15, 15, '#fff') + ovale(-144, -14, 8, 9, '#2d3440') + trait('M-196 18q16 10 30 2', '#3a3346', 4);
const steak = (c, bord, marques = '') => detail('M-124 10C-136-70-70-128 0-122C80-130 134-66 126 4C132 76 66 128-4 122C-76 130-124 76-124 10z', bord)
  + detail('M-106 8C-114-58-58-106 0-102C68-108 112-54 106 4C110 62 54 106-4 102C-64 106-106 62-106 8z', c) + [[-50, -50], [30, -66], [64, 20], [-20, 60], [-70, 20], [10, 0]].map(([x, y]) => ovale(x, y, 9, 6, bord)).join('') + marques;
export const POISSON = { cru: poisson('#7fb2d6', '#d9ecf7'), cuit: poisson('#d9913f', '#f6cd8a', grille) };
export const STEAK = { cru: steak('#e56f77', '#c9505c'), cuit: steak('#8f5333', '#6b3a22', grille) };

// --- Burger, vu de côté.
const graines = [[-90, -36], [-50, -62], [-6, -44], [30, -72], [64, -44], [104, -32], [-20, -84]];
export const PAIN_BAS = detail('M-165 112H165Q172 166 130 168H-130Q-172 166-165 112z', '#e5a04c') + `<path d="M-160 112H160V126H-160z" fill="#ffe2ad" stroke="none"/>` + detail('M-165 112H165', 'none');
export const PAIN_HAUT = detail('M-168 6C-172-70-90-110 0-110S172-70 168 6Q166 18 152 18H-152Q-166 18-168 6z', '#e5a04c')
  + graines.map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 50})"><ellipse rx="9" ry="6" fill="#fff1c9" stroke="#b97a2e" stroke-width="2"/></g>`).join('') + reflet('M-140-20Q-120-80-50-90Q-106-60-116-16z');
export const STEAK_PROFIL = detail('M-160 84Q-170 78-162 92Q-172 112-150 118H150Q172 112 162 92Q168 74 150 78H-146z', '#85492c') + trait('M-130 94q14 8 28 0M-70 104q14 8 28 0M-10 92q14 8 28 0M50 104q14 8 28 0M104 94q14 8 28 0', '#5d3018', 5);
/** Une couche : `dessin` dans le bac, facile à reconnaître ; `profil` une fois dans le burger. */
const couche = (nom, profil, dessin = [...ingredients, ...autres].find((i) => i.nom === nom).dessin) => ({ nom, dessin, profil });
export const couches = [
  couche('salade', detail('M-178-6Q-150-20-130-12H130Q150-20 178-6Q172 20 150 8Q136 30 112 12Q92 32 70 12Q48 34 26 12Q4 32-18 12Q-42 34-62 12Q-86 30-106 12Q-130 30-146 8Q-170 20-178-6z', '#6cc24a') + trait('M-130 0H130', '#b9e88e', 5)),
  couche('tomate', detail('M-150-14H-8Q0 0-8 14H-150Q-164 0-150-14zM8-14H150Q164 0 150 14H8Q0 0 8-14z', '#e8392c') + trait('M-136-3H-26M26-3H136', '#ff8f7d', 6)),
  couche('fromage', detail('M-168-10H168V4L120 8L84 42L46 8H-50L-96 36L-130 8L-168 4z', '#ffc93a') + trait('M-150-2H150', '#ffe790', 5), detail('M-42-34L36-42L44 34L-34 42z', '#ffc93a') + [[-16, -14, 9], [18, -18, 6], [12, 16, 10], [-20, 20, 6]].map(([x, y, t]) => ovale(x, y, t, t * 0.85, '#e9a51c')).join('')),
  couche('oignon', detail('M-146-10H-60Q-52 0-60 12H-146Q-156 0-146-10zM-40-10H44Q52 0 44 12H-40Q-50 0-40-10zM62-10H146Q156 0 146 12H62Q52 0 62-10z', '#c58ad4') + trait('M-136 1H-70M-30 1H34M72 1H136', '#f3ddf8', 6)),
  couche('cornichon', [-110, -36, 38, 112].map((x) => detail(`M${x - 34}-10h68q8 11 0 22h-68q-8-11 0-22z`, '#5c9c3c') + trait(`M${x - 22} 1h44`, '#b6dc84', 6)).join(''), [[-20, -12], [20, -8], [0, 20]].map(([x, y]) => rond(x, y, 24, '#5c9c3c') + ovale(x, y, 17, 17, '#b6dc84') + [-6, 6].map((d) => ovale(x + d, y, 2.5, 5, '#f1f9d2')).join('')).join('')),
  couche('œuf', detail('M-172 2Q-150-16-60-12Q-40-44 0-44T62-12Q150-16 172 2Q150 22 90 12Q40 26-10 14Q-80 26-172 2z', '#fff') + detail('M-44-12Q-36-46 2-46T48-12Q0 2-44-12z', '#ffb52e') + reflet('M-28-20Q-18-38 2-38Q-10-28-14-18z')),
  couche('ketchup', detail('M-150-8H150Q166 0 150 10H128Q126 40 112 40T98 10H30Q28 32 16 32T2 10H-74Q-76 46-90 46T-104 10H-150Q-164 0-150-8z', '#d92c22') + reflet('M-130-4H120V2H-130z'), detail('M-8-46H8L13-24H-13z', '#fff') + detail('M-17-24H17Q28-10 27 6V38Q27 46 18 46H-18Q-27 46-27 38V6Q-28-10-17-24z', '#d92c22') + detail('M-27 4H27V30H-27z', '#fff') + rond(0, 17, 9, '#e8392c') + reflet('M-18-10Q-14-18-8-18V0H-19z')),
];

// --- Pâtes : raides, puis souples une fois cuites.
const alea = (i) => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };
export const PATES_CRUES = Array.from({ length: 17 }, (_, i) => `<g transform="rotate(${-34 + (alea(i) - 0.5) * 22})">${tube(`M${-185 + alea(i + 9) * 24} ${(i - 8) * 11}H${185 - alea(i + 5) * 24}`, i % 2 ? '#f7d774' : '#ffe699', 6)}</g>`).join('');
/** Tas de spaghetti dans un disque de ce rayon. */
export const spaghetti = (rayon) => `<circle r="${rayon * 0.9}" fill="#eec45a"/>` + Array.from({ length: 30 }, (_, i) => {
  const [a, d, r] = [i * 2.4, rayon * 0.62 * Math.sqrt(alea(i + 3)), rayon * (0.24 + alea(i) * 0.15)];
  const [x, y] = [Math.cos(a) * d, Math.sin(a) * d];
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(alea(i + 7) * 360).toFixed(0)})">${tube(`M${-r.toFixed(0)} 0A${r.toFixed(0)} ${(r * 0.8).toFixed(0)} 0 1 1 ${(r * 0.5).toFixed(0)} ${(r * 0.7).toFixed(0)}`, i % 3 ? '#ffe28a' : '#f8d264', 7)}</g>`;
}).join('');
