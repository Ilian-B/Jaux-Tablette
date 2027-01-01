// Vaisselle et ustensiles, centrés sur l'origine. Vus de dessus, sauf ceux qui ont une `base` :
// eux sont vus de côté, posés à y = base.
import { rond } from '../../core/cuisine/aliments.js';
import { detail, ovale, reflet, trait } from '../../core/sujets/outils.js';
import { BORD_COUPE, disque } from './logique.js';

const autour = (n, r, svg) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n}) translate(0 ${-r})">${svg}</g>`).join('');
const rondelle = (r, couleur) => `<circle r="${r}" fill="${couleur}" stroke="none"/>`;
const brillance = (r) => trait(`M${-r} 0A${r} ${r} 0 0 1 ${-r * 0.34} ${-r * 0.94}`, '#ffffffcc', 9);

const assietteProfil = (y) => `<ellipse cy="${y + 6}" rx="262" ry="30" fill="#1b1430" fill-opacity=".14" stroke="none"/><ellipse cy="${y}" rx="256" ry="27" fill="#fff"/><ellipse cy="${y - 5}" rx="226" ry="17" fill="#e6edf4" stroke="none"/>`;
const manche = (c) => detail('M-26 226H26L20 470H-20z', c) + trait('M-8 250V440', '#ffffff66', 7);
const FLEUR = autour(5, 9, '<circle r="7" fill="#5aa9e6" stroke="none"/>') + rondelle(5, '#ffc82e');

const TACHES_RONDES = [[-90, -60, 44], [40, -110, 34], [100, 30, 46], [-20, 40, 52], [-120, 70, 30], [50, 120, 36], [10, -30, 26]];

export const CONTENANTS = {
  assiette: { dessin: `<circle r="250" fill="#fff"/>${autour(10, 218, FLEUR)}<circle r="184" fill="#f4f8fc" stroke="#cfdbe8"/>${brillance(164)}`, dedans: disque(250), taches: TACHES_RONDES },
  bol: { dessin: `<circle r="242" fill="#ff9d6c"/>${autour(16, 226, rondelle(8, '#fff'))}<circle r="208" fill="#fff3e4"/><circle r="184" fill="#f6ddc4" stroke="none"/>${brillance(196)}`, dedans: disque(242), taches: TACHES_RONDES },
  saladier: { dessin: `<circle r="246" fill="#4fb5a8"/><circle r="230" fill="none" stroke="#a9e3da" stroke-width="8"/><circle r="212" fill="#dff6f1"/><circle r="186" fill="#c2e9e1" stroke="none"/>${brillance(198)}`, dedans: disque(246), taches: TACHES_RONDES },
  coupe: {
    dessin: detail(`M-15 ${BORD_COUPE + 100}h30v44q0 10 48 17q8 14-4 16H-59q-12-2-4-16q48-7 48-17z`, '#bfe3f5')
      + detail(`M-120 ${BORD_COUPE}H120Q112 ${BORD_COUPE + 112} 0 ${BORD_COUPE + 112}Q-112 ${BORD_COUPE + 112}-120 ${BORD_COUPE}z`, '#d5eefa') + trait(`M-92 ${BORD_COUPE + 40}Q0 ${BORD_COUPE + 74} 92 ${BORD_COUPE + 40}`, '#8ccbe9', 6) + reflet(`M-98 ${BORD_COUPE + 14}Q-88 ${BORD_COUPE + 70}-38 ${BORD_COUPE + 92}Q-70 ${BORD_COUPE + 54}-72 ${BORD_COUPE + 14}z`),
    base: 277,
    dedans: (x, y) => Math.abs(x) <= 120 && y >= BORD_COUPE && y <= 277,
    taches: [[-70, 124, 24], [-10, 150, 30], [62, 128, 26], [30, 186, 18], [-44, 178, 18], [0, 262, 14]],
  },
  assietteBurger: { dessin: assietteProfil(172), base: 196, lavage: 'assiette' },
  platGateau: { dessin: assietteProfil(268), base: 292, lavage: 'assiette' },

  // Ustensiles de préparation : ils ne passent pas à table.
  planche: { dessin: detail('M-236-190H236Q254-190 254-172V172Q254 190 236 190H-236Q-254 190-254 172V-172Q-254-190-236-190z', '#c58a50') + trait('M-230-120Q-60-136 120-118T236-124M-236-40Q0-60 236-34M-236 44Q-80 30 60 48T236 40M-230 126Q20 108 236 130', '#a8703a', 5) + rond(222, -158, 14, '#8a5a2c') },
  plancheRonde: { dessin: '<circle r="262" fill="#c58a50"/>' + trait('M-170-190Q0-214 170-190M-250 0H-246M246 0H250M-170 196Q0 214 170 196', '#a8703a', 5) },
  casserole: { dessin: manche('#3f4654') + `<circle r="244" fill="#c3ccd6"/><circle r="212" fill="#8f9bab"/>${brillance(228)}` },
  poele: { dessin: manche('#c0503f') + `<circle r="244" fill="#454d5c"/><circle r="214" fill="#5b6475"/>${brillance(228)}` },
};

/** Ce qui reste collé sur la vaisselle : taches de la couleur du plat. */
export const salir = (nom, couleur) => CONTENANTS[nom].taches.map(([x, y, r], i) => {
  const [a, b] = [r, r * 0.72];
  return `<g class="tache" data-x="${x}" data-y="${y}" transform="translate(${x} ${y}) rotate(${i * 47})" stroke="none"><path d="M${-a} 0C${-a} ${-b}-${(a * 0.3).toFixed(0)} ${-b * 0.7} 0 ${-b}S${a * 0.8} ${-b} ${a} ${-b * 0.1}S${a * 0.4} ${b * 0.7} ${a * 0.1} ${b}S${-a} ${b} ${-a} 0z" fill="${couleur}"/><ellipse cx="${-a * 0.25}" cy="${-b * 0.3}" rx="${a * 0.3}" ry="${b * 0.16}" fill="#fff" fill-opacity=".45"/><circle cx="${a * 1.15}" cy="${b * 0.5}" r="${a * 0.14}" fill="${couleur}"/></g>`;
}).join('');

export const couteau = detail('M-13 20L-17-170Q-16-188 0-188T17-170L13 20z', '#7a4a30') + ovale(0, -150, 5, 5, '#e3c79f') + ovale(0, -50, 5, 5, '#e3c79f')
  + detail('M-20 20H20V250Q-22 200-20 20z', '#dfe7ee') + trait('M9 34V218', '#fff', 6);
/** Cuillère en bois vue de dessus : le bout qui remue est à l'origine, le manche part en bas à droite. */
export const cuillereEnBois = detail('M18 30L40 18L170 232Q176 250 160 256T138 250z', '#d9a05c') + detail('M-34-36C-4-58 40-20 44 16C46 40 18 48-4 36C-40 16-58-16-34-36z', '#e6b272') + ovale(-4, -4, 20, 26, '#cf9650');
export const cuillere = (couleur) => detail('M30-9Q150-16 190-12Q204 0 190 12Q150 16 30 9z', '#cfd8e1') + detail('M-46 0C-46-36 30-36 38-8V8C30 36-46 36-46 0z', '#dfe7ee') + ovale(-8, 0, 30, 18, couleur);

export const eponge = detail('M-74-40Q-78-52-62-52H62Q78-52 74-40L78 18H-78z', '#ffd84d') + [[-44, -26, 8], [-10, -34, 6], [26, -24, 9], [54, -38, 5], [-58, -2, 6], [-22, -4, 7], [10, -2, 5], [48, 0, 7]].map(([x, y, r]) => ovale(x, y, r, r * 0.8, '#e0ac1c')).join('')
  + detail('M-78 14H78V38Q78 50 64 50H-64Q-78 50-78 38z', '#3fa653') + trait('M-60 32H60', '#8ddb94', 5);
export const bulleDeMousse = (r) => `<circle r="${r}" fill="#fff" fill-opacity=".92" stroke="#b9dcef" stroke-width="3"/><path d="M${-r * 0.5} ${-r * 0.1}A${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.05} ${-r * 0.52}" fill="none" stroke="#9ad0ec" stroke-width="3"/>`;
export const serviette = detail('M-78-60Q-30-76 10-60T80-62Q92 0 76 62Q30 78-8 62T-78 64Q-92 0-78-60z', '#fff') + trait('M-80-28Q0-44 82-28M-82 30Q0 16 82 30M-40-66Q-50 0-40 66M38-62Q48 0 36 66', '#ff8f8f', 6);
