// Aliments communs à plusieurs jeux, autour de l'origine, dans un carré d'environ 90 de côté.
import { detail, ovale, reflet, trait } from '../sujets/outils.js';

export const rond = (x, y, r, couleur) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${couleur}"/>`;

export const FRAISE = { nom: 'fraise', dessin: detail('M0 44C-22 34-42 8-38-12C-34-30-12-30 0-24C12-30 34-30 38-12C42 8 22 34 0 44z', '#ee3f4d')
  + [[-20, -6], [0, -4], [20, -6], [-10, 12], [10, 12], [0, 28]].map(([x, y]) => ovale(x, y, 2.6, 4, '#ffe08a')).join('')
  + detail('M0-22L-24-30L-12-36L-8-46L0-36L8-46L12-36L24-30z', '#4fae4a') };

export const CERISE = { nom: 'cerise', dessin: trait('M2-6Q4-34 24-44', '#5c8a3a', 6) + detail('M22-44Q40-50 44-34Q30-30 22-44z', '#4fae4a')
  + rond(0, 16, 27, '#d9203a') + reflet('M-16 10Q-14-4 0-5Q-10 2-10 14z') };

export const CHANTILLY = { nom: 'chantilly', dessin: detail('M-40 34C-52 18-38 8-30 8C-38-8-22-16-14-14C-16-30-4-36 6-44C6-32 20-28 16-14C28-14 38-4 30 8C42 8 52 20 40 34C24 44-24 44-40 34z', '#fffaf0')
  + trait('M-28 10Q0 24 28 8M-14-12Q2 0 15-13', '#e3d6c4', 4) };

export const BONBONS = { nom: 'bonbons colorés', dessin: [[-24, -20, '#e23b2e'], [10, -28, '#2f7de1'], [30, 0, '#ffc82e'], [-4, 2, '#3fa653'], [-32, 14, '#8e62c9'], [10, 28, '#ff8a2b']]
  .map(([x, y, c]) => rond(x, y, 13, c) + ovale(x - 4, y - 5, 4, 3, '#ffffffaa')).join('') };
