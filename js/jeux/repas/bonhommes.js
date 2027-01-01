// Les convives, vus de face : tête centrée sur l'origine (environ 230 x 240), buste prolongé loin
// vers le bas, pour les écrans en hauteur.
import { rond } from '../../core/cuisine/aliments.js';
import { detail, festons, joue, oeil, ovale, trait, tube } from '../../core/sujets/outils.js';

export const BOUCHE = { x: 0, y: 64 };

const FRANGE = 'M-114 6C-126-92-72-132 0-132S126-92 114 6C102-36 78-58 46-66C12-50-44-46-80-58C-98-42-106-24-114 6z';
const boucles = (liste, c) => liste.map(([x, y, r]) => `<path d="${festons(x, y, r, 7)}" fill="${c}"/>`).join('');
const lunettes = '<g fill="none" stroke="#8e3b62" stroke-width="7"><circle cx="-44" cy="-8" r="33"/><circle cx="44" cy="-8" r="33"/></g>' + trait('M-11-10Q0-18 11-10M-77-12L-108-20M77-12L108-20', '#8e3b62', 7);

export const bonhommes = [
  {
    nom: 'La fille aux couettes', peau: '#f8cfa8', habit: '#ff7f9f', rayures: '#ffc2d1',
    derriere: [-1, 1].map((s) => `<g transform="scale(${s} 1)">${detail('M104-58C150-110 214-70 200 6C196 50 168 74 150 62C160 20 130-10 104-20z', '#9a5a2e')}${trait('M134-58C172-60 184-20 172 30', '#c07c44', 6)}${rond(112, -42, 17, '#ffc82e')}</g>`).join(''),
    devant: detail(FRANGE, '#9a5a2e') + trait('M-70-92Q-40-112 0-112M20-110Q56-106 78-82', '#c07c44', 6),
  },
  {
    nom: 'Le garçon aux boucles', peau: '#9a643f', habit: '#3fa653', rayures: '#a4e0a0',
    derriere: `<path d="${festons(0, -34, 122, 15)}" fill="#3b2a2a"/>`,
    devant: boucles([[-82, -74, 30], [-46, -100, 34], [0, -110, 36], [46, -100, 34], [82, -74, 30]], '#3b2a2a') + trait('M-60-108q12-14 24-4M-12-124q14-12 26 0M38-108q14-10 24 4', '#6d5350', 5),
  },
  {
    nom: 'La mamie au chignon', peau: '#fbdcc0', habit: '#8e62c9', rayures: '#cdb5ec',
    derriere: rond(0, -150, 52, '#dfe3ea') + trait('M-26-160Q0-190 28-160M-20-140Q2-164 26-136', '#b4bcc8', 6) + `<path d="${festons(0, -24, 118, 13)}" fill="#dfe3ea"/>`,
    devant: detail('M-114 6C-126-92-72-132 0-132S126-92 114 6C106-40 70-84 0-92C-70-84-106-40-114 6z', '#dfe3ea') + trait('M-92-62Q-60-108-10-112M92-62Q60-108 10-112', '#b4bcc8', 6)
      + lunettes + rond(-112, 42, 10, '#ffc82e') + rond(112, 42, 10, '#ffc82e'),
  },
  {
    nom: 'Le papi à moustache', peau: '#f2bd94', habit: '#2f7de1', rayures: '#9cc8f6',
    derriere: [-1, 1].map((s) => `<g transform="scale(${s} 1)"><path d="${festons(104, -12, 30, 7)}" fill="#fff"/></g>`).join(''),
    devant: detail('M-122-44C-130-120-70-146 0-146S130-120 122-44Q0-84-122-44z', '#c9503f') + detail('M-124-38Q0-96 124-38Q150-34 140-22Q0-68-132-20Q-140-30-124-38z', '#a83c30') + rond(0, -146, 11, '#a83c30')
      + detail('M0 24C-18 8-60 12-84 42C-58 52-20 50 0 38C20 50 58 52 84 42C60 12 18 8 0 24z', '#fff') + trait('M-60 36Q-36 24-14 32M60 36Q36 24 14 32', '#cfd5de', 4),
  },
];

const yeuxOuverts = oeil(-44, -8, 1.15) + oeil(44, -8, 1.15);
const yeuxRieurs = trait('M-64-4Q-44-32-24-4M24-4Q44-32 64-4', '#3a3346', 8);
const langue = (y) => ovale(0, y, 17, 10, '#ff8d9c');
const EXPRESSIONS = {
  sourire: yeuxOuverts + trait('M-36 56Q0 88 36 56', '#3a3346', 7) + trait('M-42 52l8 8M42 52l-8 8', '#3a3346', 6),
  ouverte: yeuxOuverts + detail('M-36 54Q0 44 36 54Q36 104 0 106Q-36 104-36 54z', '#8e2636') + `<path d="M-28 54Q0 47 28 54L26 64H-26z" fill="#fff" stroke="none"/>` + langue(92),
  mache: yeuxRieurs + `<g class="mache">${ovale(-66, 50, 28, 24, '#ff6f91')}${ovale(66, 50, 28, 24, '#ff6f91')}${trait('M-26 66q13-14 26 0t26 0', '#3a3346', 7)}</g>`,
  ravi: yeuxRieurs + detail('M-46 52H46Q42 102 0 102T-46 52z', '#8e2636') + `<path d="M-36 54H36L33 65H-33z" fill="#fff" stroke="none"/>` + langue(90),
};

const main = (x, y, peau) => rond(x, y, 27, peau) + trait(`M${x - 8} ${y + 10}v10M${x + 6} ${y + 11}v9`, '#3a3346', 3);
function bras({ peau, habit }, leves) {
  const manche = leves ? 'M112 196Q190 170 196 60' : 'M112 200Q176 250 150 330';
  const [x, y] = leves ? [196, 36] : [146, 348];
  return [-1, 1].map((s) => `<g transform="scale(${s} 1)">${tube(manche, habit, 44)}${main(x, y, peau)}</g>`).join('');
}

const RAYURES = Array.from({ length: 23 }, (_, i) => `M-126 ${250 + i * 60}H126`).join('');

/** Le bonhomme complet. expression : 'sourire', 'ouverte', 'mache' ou 'ravi'. */
export function dessinerBonhomme(b, expression = 'sourire', leves = false) {
  return `<g class="corps">${detail('M-128 1600V230Q-122 150-40 140H40Q122 150 128 230V1600z', b.habit)}
    <path d="${RAYURES}" stroke="${b.rayures}" stroke-width="20" stroke-linecap="butt"/>
    <path d="M-128 1600V230Q-122 150-40 140H40Q122 150 128 230V1600" fill="none"/>
    <g class="bras">${bras(b, leves)}</g>
    ${detail('M-34 90H34V146Q0 172-34 146z', b.peau)}<path d="M-34 104Q0 138 34 104V122Q0 150-34 122z" fill="#1b1430" fill-opacity=".14" stroke="none"/>
    ${detail('M-58 138Q0 176 58 138Q92 200 64 262Q0 284-64 262Q-92 200-58 138z', '#fff')}${trait('M-62 190Q0 214 62 190M-64 230Q0 254 64 230M-26 168V262M26 168V262', '#ff8f8f', 5)}</g>
    <g class="tete">${b.derriere}${rond(-112, 8, 23, b.peau)}${rond(112, 8, 23, b.peau)}${trait('M-118 2q-8 8 0 14M118 2q8 8 0 14', '#3a3346', 4)}
    <ellipse rx="112" ry="118" fill="${b.peau}"/>${joue(-76, 36)}${joue(76, 36)}
    <g class="visage">${EXPRESSIONS[expression]}</g>${trait('M-9 20Q0 30 9 20', '#3a3346', 5)}${b.devant}<g class="barbouille" stroke="none"></g></g>`;
}
export const visage = (expression) => EXPRESSIONS[expression];
export const dessinerBras = bras;

/** Taches autour de la bouche, une par plat mangé. */
export const BARBOUILLAGE = [[-62, 66, 20], [60, 80, 18], [6, 112, 21]];
