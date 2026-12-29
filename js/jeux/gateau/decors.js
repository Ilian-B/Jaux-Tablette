// Décors du gâteau, autour de l'origine, dans un carré d'environ 90 de côté.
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
