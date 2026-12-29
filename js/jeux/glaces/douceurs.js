// Parfums, garnitures et contenants des glaces.
import { BONBONS, CERISE, CHANTILLY } from '../../core/cuisine/aliments.js';
import { detail, ovale, reflet, trait } from '../../core/sujets/outils.js';

const parfum = (nom, couleur, details = '') => ({
  nom,
  parfum: true,
  taille: 156,
  dansBac: 0.7,
  dessin: detail('M-78 10A78 78 0 1 1 78 10q4 26-20 24q-10 22-30 8q-14 18-30 4q-16 14-30-4q-20 12-28-8q-22 0-18-24z', couleur)
    + details + reflet('M-56-22Q-46-56-14-62Q-40-40-44-12z'),
});
const semis = (couleur, rx, ry) => [[-30, 8], [2, -14], [34, -26], [22, 14], [-12, 24], [48, 4], [6, -50]]
  .map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 50})">${ovale(0, 0, rx, ry, couleur)}</g>`).join('');

export const parfums = [
  parfum('fraise', '#ff8fae', semis('#d93a60', 3, 5)),
  parfum('chocolat', '#80502f', trait('M-34 14Q0-6 36 12M-10-30Q16-42 42-24', '#623a20', 6)),
  parfum('vanille', '#fff0bd', semis('#b9995a', 2, 3)),
  parfum('menthe', '#9fe3c4', semis('#5b3826', 7, 5)),
  parfum('myrtille', '#9a7fd6', semis('#5d44a0', 6, 6)),
  parfum('citron', '#ffe14a', trait('M-34 14Q0-6 36 12M-10-30Q16-42 42-24', '#f3c21f', 6)),
  parfum('orange', '#ffab52', trait('M-34 14Q0-6 36 12M-10-30Q16-42 42-24', '#ef8a24', 6)),
  parfum('barbe à papa', '#7cc8f2', trait('M-46 14Q-10-12 20 8T58-6M-20-36Q10-52 40-30', '#ffb3d1', 12)),
];

const sommet = (aliment) => ({ ...aliment, sommet: true });
const VERMICELLES = [[-28, -20, '#e23b2e'], [0, -30, '#ffc82e'], [26, -18, '#2f7de1'], [-34, 8, '#3fa653'], [-6, 0, '#8e62c9'], [22, 8, '#ff8a2b'], [36, 30, '#e23b2e'], [-18, 28, '#2f7de1'], [8, 30, '#3fa653']]
  .map(([x, y, c], i) => `<g transform="translate(${x} ${y}) rotate(${i * 67})">${trait('M-8 0h16', '#3a3346', 13)}${trait('M-8 0h16', c, 7)}</g>`).join('');

export const garnitures = [
  sommet(CERISE),
  sommet(CHANTILLY),
  sommet({ nom: 'parasol', dessin: trait('M0-30L10 44', '#3a3346', 9) + trait('M0-30L10 44', '#f0d29a', 4)
    + detail('M-46-6C-42-40-16-46-2-46C20-46 42-34 42-14Q30-22 20-12Q8-20-2-9Q-14-18-24-6Q-36-14-46-6z', '#ff5d73')
    + detail('M-2-46C-18-40-24-22-24-6Q-14-18-2-9Q8-20 20-12C20-28 12-42-2-46z', '#fff') }),
  sommet({ nom: 'gaufrette', dessin: `<g transform="rotate(14)">${detail('M-15-46h30v90h-30z', '#e6a95b')}${trait('M-15-24h30M-15 0h30M-15 24h30M0-46v90', '#b9772f', 4)}</g>` }),
  { nom: 'vermicelles', dessin: VERMICELLES },
  BONBONS,
];

const losanges = '<path d="M-62 40L-20 0M-48 78L30 0M-33 116L74 6M-18 154L47 87M62 40L20 0M48 78L-30 0M33 116L-74 6M18 154L-47 87" stroke="#bd7d35" stroke-width="5" fill="none"/>';
/** Dessinés sous leur bord supérieur (y = 0), sur moins de 200 de haut. */
export const contenants = [
  { nom: 'cornet', dessin: `${detail('M-82 0H82L10 186Q0 200-10 186z', '#ebb064')}${losanges}${detail('M-90-12H90q8 0 8 12t-8 14H-90q-8 0-8-14t8-12z', '#dc9a4c')}` },
  { nom: 'pot', dessin: detail('M-98 0H98L74 136Q72 148 60 148H-60Q-72 148-74 136z', '#ffffff')
    + `<g fill="#ff7f9f" stroke="none"><path d="M-70 4h28l10 140h-26zM-14 4h28l-3 140h-22zM42 4h28l-16 140H31z"/></g>${detail('M-104-12H104q6 0 6 12t-6 12H-104q-6 0-6-12t6-12z', '#ffd3df')}` },
  { nom: 'coupe', dessin: detail('M-14 96h28v56q0 10 46 16q8 14-4 16H-56q-12-2-4-16q46-6 46-16z', '#bfe3f5')
    + detail('M-108 0H108Q100 108 0 108Q-100 108-108 0z', '#d5eefa') + reflet('M-86 14Q-78 66-34 88Q-62 50-62 14z') },
];
