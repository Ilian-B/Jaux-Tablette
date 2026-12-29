// Ingrédients dessinés autour de l'origine, dans un carré d'environ 90 de côté.
import { FRAISE, rond } from '../../core/cuisine/aliments.js';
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
  FRAISE,
  { nom: 'banane', dessin: detail('M-40-26C-34-34-28-32-26-24C-16 4 10 14 34 4C44 2 48 12 40 18C6 42-38 20-40-26z', '#ffd93b')
    + detail('M-40-26C-34-34-28-32-26-24L-38-16z', '#7a5230') + trait('M-28 0C-14 20 10 24 30 16', '#e0ac1c', 4) },
];
