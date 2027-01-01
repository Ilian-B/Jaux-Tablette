// La carte. Une recette :
//   { nom, service, etapes, apercu, teinte, bouchees, echelle? }
// - service : contenant (voir vaisselle.js) dans lequel elle passe à table ; echelle : taille du plat dedans.
// - etapes : gestes de gestes.js, dans l'ordre ; `dans` est le récipient, sinon celui du service.
// - teinte : couleur des taches laissées dans l'assiette et autour de la bouche (sinon, la couleur étalée).
// - bouchees : 'quartiers', 'niveau' (le contenu baisse), 'empile' (une couche à la fois, par le haut)
//   ou la largeur du plat quand on le mange par tranches.
import { rond } from '../../core/cuisine/aliments.js';
import { detail, festons, ovale, trait } from '../../core/sujets/outils.js';
import { BORD_COUPE, disque, ETAGES, hauteurBoule, hauteurCouche, surGateau } from './logique.js';
import { garnitures, parfums } from './glaces.js';
import { autres, couches, ingredients, legumes, PAIN_BAS, PAIN_HAUT, PATES_CRUES, POISSON, sale, spaghetti, STEAK, STEAK_PROFIL } from './sale.js';
import { CREPE, decors, dessinBougie, fruits, PATE_A_CREPE, sucre } from './sucre.js';
import { CONTENANTS } from './vaisselle.js';

const cercle = (r) => `M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0z`;
const sauces = [['tomate', '#dd4630'], ['crème', '#fff4dc'], ['pesto', '#7fae3f']];
const poses = (liste, source) => liste.map(([nom, x, y, t = 1, a = 0]) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${t})">${source.find((i) => i.nom === nom).dessin}</g>`).join('');
const TOUS = [...ingredients, ...autres, ...decors, ...garnitures];

// --- Soupe
const eau = `<circle r="200" fill="#a9ddf3" fill-opacity=".75" stroke="none"/>${trait('M-120-60q24-16 48 0t48 0M10 70q24-16 48 0t48 0M-90 110q20-14 40 0', '#e3f6fd', 7)}`;
const SOUPE = '#f39a3d';
const soupe = `<circle r="200" fill="${SOUPE}" stroke="none"/><path d="M-130-40C-90-130 90-140 130-40C160 50 70 130-10 110C-90 90-90-10-10-20C50-20 60 50 10 50" fill="none" stroke="#ffbe74" stroke-width="13"/>`
  + [[-130, 60], [90, 120], [150, 20], [-60, -150], [60, -90], [-40, 150]].map(([x, y], i) => ovale(x, y, 9, 6, i % 2 ? '#6cb04a' : '#d9761e')).join('');

// --- Tartine
const pain = 'M-176 168Q-206 168-202 132L-196-30C-250-80-216-176-110-176H110C216-176 250-80 196-30L202 132Q206 168 176 168z';
const mie = 'M-158 146Q-178 146-176 122L-170-40C-212-84-184-152-104-152H104C184-152 212-84 170-40L176 122Q178 146 158 146z';
const PAIN = detail(pain, '#b8722e') + `<path d="${mie}" fill="#f5d9a4" stroke="#dba964"/>` + [[-110, -90, 9], [-30, -110, 7], [70, -80, 10], [120, 10, 7], [-90, 30, 8], [10, 90, 9], [90, 100, 6], [-130, 110, 6], [0, -20, 7]].map(([x, y, r]) => ovale(x, y, r, r * 0.7, '#e3b878')).join('');
const surPain = (x, y) => y <= 146 && y >= -150 && Math.abs(x) <= (y < -40 ? 176 : 166);

// --- Pizza
const PATE = '<circle r="250" fill="#f5dcab" class="croute"/><circle r="208" fill="#fbeccb" stroke="none"/>';
const FONDU = `<circle r="200" fill="#ffd267" fill-opacity=".6" stroke="none"/><g fill="#c9792c" fill-opacity=".55" stroke="none">${[[-120, -60, 15], [-40, -140, 11], [90, -110, 16], [150, 20, 12], [60, 60, 14], [-60, 40, 11], [-130, 90, 15], [0, 150, 13], [110, 130, 11]]
  .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`).join('')}</g>`;
const DORURES = `<g fill="#a8622a" fill-opacity=".5" stroke="none">${[10, 62, 118, 171, 225, 290, 334].map((a) => `<ellipse transform="rotate(${a}) translate(229 0)" rx="8" ry="19"/>`).join('')}</g>`;

// --- Gâteau
const contour = ({ l, h, haut }) => `M${-l / 2 + 14} ${haut}h${l - 28}q14 0 14 14v${h - 14}h${-l}v${14 - h}q0-14 14-14z`;
const GATEAU = ETAGES.map(contour).join('');
const BISCUIT = ETAGES.map((e) => `<path d="${contour(e)}" fill="#e0aa66"/><path d="M${-e.l / 2 + 4} ${e.haut + e.h * 0.5}h${e.l - 8}" stroke="#fff4dc" stroke-width="14" stroke-linecap="butt"/>`).join('');
/** Coulures de crème en haut de chaque étage. */
const COULURES = ETAGES.map(({ l, haut }) => {
  const gouttes = Array.from({ length: l / 40 }, (_, i) => `v${[14, 30, 20][i % 3]}a20 20 0 0 1-40 0v${-[14, 30, 20][i % 3]}`).join('');
  return `<path d="M${-l / 2} ${haut + 14}q0-20 20-20h${l - 40}q20 0 20 20${gouttes}z" fill="#fffaf0"/>`;
}).join('');
const glacages = [['chocolat', '#7a4a30'], ['fraise', '#ffa3c0'], ['vanille', '#fff0c9']];

/** Plat dressé dans son contenant, pour les images du menu. */
const dresser = (service, contenu, echelle = 1) => `${CONTENANTS[service].dessin}<g transform="scale(${echelle})">${contenu}</g>`;

const entrees = [
  {
    nom: 'Soupe', service: 'bol', teinte: SOUPE, bouchees: 'niveau', echelle: 0.98,
    etapes: [
      { geste: 'couper', aliments: legumes, vers: 'casserole' },
      { geste: 'remuer', dans: 'casserole', dessous: eau, dessus: soupe, donne: soupe },
      { geste: 'garnir', rayon: 130, ingredients: sale('croûtons', 'crème', 'fromage râpé', 'basilic', 'rondelle de carotte', 'petits pois', 'maïs', 'champignon') },
    ],
    apercu: dresser('bol', soupe + poses([['croûtons', -70, -60, 1.5], ['crème', 60, 30, 1.7], ['basilic', -60, 90, 1.4]], TOUS), 0.98),
  },
  {
    nom: 'Salade composée', service: 'saladier', teinte: '#7fae3f', bouchees: 'quartiers',
    etapes: [
      { geste: 'garnir', rayon: 145, taille: 1.25, fond: poses([['salade', -90, -70, 2], ['salade', 90, -60, 2, 70], ['salade', 0, 90, 2, 160], ['salade', 0, -10, 1.7, 30]], TOUS),
        ingredients: sale('salade', 'salade rouge', 'tomate', 'concombre', 'œuf', 'maïs', 'radis', 'rondelle de carotte', 'olive', 'crevette', 'croûtons') },
      { geste: 'remuer' },
    ],
    apercu: dresser('saladier', poses([['salade', -90, -70, 2.3], ['salade rouge', 90, -70, 2.2, 70], ['salade', 0, 90, 2.3, 160], ['tomate', -90, 40, 1.5], ['œuf', 20, -60, 1.5], ['concombre', 90, 60, 1.5], ['radis', -20, 110, 1.3], ['olive', -60, -100, 1.1]], TOUS)),
  },
  {
    nom: 'Tartine', service: 'assiette', bouchees: 'quartiers', echelle: 0.86,
    etapes: [
      { geste: 'etaler', dans: 'planche', fond: PAIN, trace: mie, sur: surPain, couleurs: [['fromage frais', '#fffdf4'], ['guacamole', '#a5cf5c'], ['betterave', '#e2639a']] },
      { geste: 'garnir', dans: 'planche', rayon: 130, ingredients: sale('tomate', 'concombre', 'radis', 'œuf', 'olive', 'crevette', 'jambon', 'rondelle de carotte', 'maïs', 'basilic', 'poivron') },
    ],
    apercu: dresser('assiette', `${PAIN}<path d="${mie}" fill="#a5cf5c"/>${poses([['œuf', -75, -65, 1.5], ['œuf', 75, -65, 1.5], ['radis', 0, 5, 1.1], ['poivron', 0, 88, 1.3]], TOUS)}`, 0.86),
  },
];

const plats = [
  {
    nom: 'Pizza', service: 'assiette', bouchees: 'quartiers', echelle: 0.88,
    etapes: [
      { geste: 'etaler', dans: 'plancheRonde', fond: PATE, trace: cercle(200), sur: disque(190), couleurs: sauces },
      { geste: 'semer', dans: 'plancheRonde', rayon: 200 },
      { geste: 'garnir', dans: 'plancheRonde', rayon: 170, ingredients: ingredients.filter((i) => i.nom !== 'basilic') },
      { geste: 'enfourner', croute: '#dd9a4a', dorures: DORURES, fondu: FONDU },
    ],
    apercu: dresser('assiette', `${PATE}<circle r="200" fill="#dd4630" stroke="none"/>${FONDU}${poses([['saucisson', -85, -85, 1.5], ['saucisson', 95, 75, 1.5], ['champignon', 80, -85, 1.5], ['olive', -100, 65, 1.3], ['basilic', 0, 5, 1.5], ['tomate', -10, 125, 1.3]], TOUS)}`, 0.88),
  },
  {
    nom: 'Spaghetti', service: 'assiette', bouchees: 'quartiers',
    etapes: [
      { geste: 'remuer', dans: 'casserole', dessous: eau, fond: PATES_CRUES, dessus: spaghetti(190), donne: spaghetti(180) },
      { geste: 'etaler', trace: festons(0, 0, 118, 9), sur: disque(118), couleurs: sauces },
      { geste: 'garnir', rayon: 110, ingredients: sale('boulette', 'fromage râpé', 'basilic', 'tomate', 'champignon', 'olive', 'crevette', 'jambon') },
    ],
    apercu: dresser('assiette', `${spaghetti(190)}<path d="${festons(0, 0, 118, 9)}" fill="#dd4630" stroke="none"/>${poses([['boulette', -55, -35, 1.3], ['boulette', 50, -50, 1.3], ['boulette', 10, 55, 1.3], ['basilic', 0, 0, 1.2]], TOUS)}`),
  },
  {
    nom: 'Hamburger', service: 'assietteBurger', teinte: '#d92c22', bouchees: 340,
    etapes: [
      { geste: 'retourner', ...STEAK, donne: PAIN_BAS + STEAK_PROFIL },
      { geste: 'empiler', couches, chapeau: PAIN_HAUT },
    ],
    apercu: CONTENANTS.assietteBurger.dessin + PAIN_BAS + STEAK_PROFIL + poses([['fromage', 0, hauteurCouche(0)], ['tomate', 0, hauteurCouche(1)], ['salade', 0, hauteurCouche(2)]], couches.map((c) => ({ ...c, dessin: c.profil }))) + `<g transform="translate(0 ${hauteurCouche(3)})">${PAIN_HAUT}</g>`,
  },
  {
    nom: 'Poisson grillé', service: 'assiette', teinte: '#c98a3d', bouchees: 'quartiers',
    etapes: [
      { geste: 'retourner', ...POISSON, donne: `<g transform="translate(0 -40) scale(.95)">${POISSON.cuit}</g>` },
      { geste: 'garnir', rayon: 160, ingredients: sale('frites', 'petits pois', 'brocoli', 'rondelle de carotte', 'citron', 'tomate', 'champignon', 'maïs') },
    ],
    apercu: dresser('assiette', `<g transform="translate(0 -50) scale(.95)">${POISSON.cuit}</g>${poses([['frites', -95, 95, 1.5], ['citron', 0, 120, 1.1], ['brocoli', 95, 95, 1.5]], TOUS)}`),
  },
];

const boule = (nom, i) => poses([[nom, 0, hauteurBoule(i)]], parfums);
const bougie = (x, couleur) => `<g transform="translate(${x} ${ETAGES[2].haut - 40})">${dessinBougie(couleur)}<path d="M-10-42C-16-62 2-66 0-84C18-64 16-50 10-42z" fill="#ff9a2b"/></g>`;
const desserts = [
  {
    nom: 'Gâteau', service: 'platGateau', bouchees: 440,
    etapes: [
      { geste: 'etaler', fond: BISCUIT, trace: GATEAU, sur: surGateau, couleurs: glacages, centre: { x: 0, y: 50 }, ajoute: `<path d="${GATEAU}" fill="none"/>${COULURES}` },
      { geste: 'decorer', ingredients: decors.slice(0, 11) },
      { geste: 'souffler' },
    ],
    apercu: `<g transform="translate(0 -8) scale(.94)">${CONTENANTS.platGateau.dessin}<path d="${GATEAU}" fill="#ffa3c0"/>${COULURES}${poses([['fraise', -150, 200], ['étoile', -50, 205], ['kiwi', 50, 205], ['cœur', 150, 200], ['cerise', -90, 65], ['fleur', 0, 65], ['bonbon', 90, 65]], TOUS)}${bougie(-50, '#e23b2e')}${bougie(0, '#2f7de1')}${bougie(50, '#3fa653')}</g>`,
  },
  {
    nom: 'Glace', service: 'coupe', teinte: '#80502f', bouchees: 'empile',
    etapes: [{ geste: 'glacer', ingredients: [...parfums, ...garnitures] }],
    apercu: `<g transform="translate(0 20)">${CONTENANTS.coupe.dessin}${boule('chocolat', 0)}${boule('fraise', 1)}${boule('menthe', 2)}${poses([['cerise', 0, hauteurBoule(2) - 90]], TOUS)}</g>`,
  },
  {
    nom: 'Crêpe', service: 'assiette', bouchees: 'quartiers',
    etapes: [
      { geste: 'etaler', dans: 'poele', trace: cercle(186), sur: disque(180), couleurs: [['pâte', PATE_A_CREPE]] },
      { geste: 'retourner', ...CREPE, donne: CREPE.cuit },
      { geste: 'etaler', trace: festons(0, 0, 138, 11), sur: disque(138), couleurs: [['chocolat', '#6b3f26'], ['confiture', '#d9304f'], ['miel', '#f2a62a']] },
      { geste: 'garnir', rayon: 130, ingredients: sucre('fraise', 'rondelle de banane', 'kiwi', 'framboise', 'myrtilles', 'chantilly', 'bonbons colorés', 'cerise') },
    ],
    apercu: dresser('assiette', `${CREPE.cuit}<path d="${festons(0, 0, 138, 11)}" fill="#6b3f26"/>${poses([['rondelle de banane', -75, -55, 1.3], ['fraise', 70, -60, 1.3], ['chantilly', 0, 35, 1.5], ['framboise', -95, 50], ['kiwi', 95, 55]], TOUS)}`),
  },
  {
    nom: 'Salade de fruits', service: 'bol', teinte: '#f58a3c', bouchees: 'quartiers',
    etapes: [
      { geste: 'couper', aliments: fruits, vers: 'bol' },
      { geste: 'garnir', rayon: 140, ingredients: sucre('fraise', 'framboise', 'myrtilles', 'kiwi', 'cerise', 'chantilly', 'menthe', 'bonbons colorés') },
    ],
    apercu: dresser('bol', poses([['rondelle de banane', -100, -70, 1.6], ["quartier d'orange", 20, -115, 1.6, 30], ['kiwi', 110, -40, 1.5], ['quartier de pomme', -110, 50, 1.6, -40], ['fraise', 0, 0, 1.6], ['framboise', 90, 75, 1.5], ['myrtilles', -20, 115, 1.4], ['menthe', 50, 35, 0.9]], TOUS)),
  },
];

export const SERVICES = [entrees, plats, desserts];
