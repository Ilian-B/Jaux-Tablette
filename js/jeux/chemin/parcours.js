// Parcours, du plus droit au plus sinueux. Scène 1000 x 700.
// sujet : nom d'un sujet ; trace : chemin SVG, du départ à l'arrivée ; laisser au moins 170 entre
// deux passages ; but : dessin centré sur l'arrivée, `fini` le remplace une fois arrivé.
import { detail, ovale, trait } from '../../core/sujets/outils.js';

const maison = (murs, toit) => detail('M-56-20h112v80h-112z', murs) + detail('M-72-16l72-62l72 62z', toit)
  + detail('M-16 60v-46h32v46z', '#9a6238') + detail('M-44 0h20v22h-20zM24 0h20v22h-20z', '#bfe3f5');
const flammes = detail('M-50-20q-26-50 6-88q4 26 20 34q-4-50 32-78q-2 40 26 58q8-12 6-28q34 50 8 102z', '#ff8a2b')
  + detail('M-22-20q-14-34 10-56q6 18 16 22q4-16 12-22q22 30 6 56z', '#ffc82e');
const banane = 'M-8-40q-6 60 50 74q10 8-6 14q-74-4-72-86z';

export const parcours = [
  {
    sujet: 'la vache',
    fond: 'herbe',
    trace: 'M150 420L840 420',
    but: detail('M-64-30v90h128v-90l-28-44h-72z', '#e23b2e') + detail('M-78-26l34-54h88l34 54l-14 6l-28-42h-72l-28 42z', '#fff')
      + detail('M-26 60v-58h52v58z', '#fff') + trait('M-26 2l52 58M26 2l-52 58', '#e23b2e', 7) + detail('M-13-50h26v24h-26z', '#6b4226'),
  },
  {
    sujet: 'le camion de pompiers',
    fond: 'herbe',
    trace: 'M150 500Q330 500 480 390T840 300',
    but: maison('#fdebc0', '#8e62c9') + flammes,
    fini: maison('#fdebc0', '#8e62c9') + ovale(-20, -92, 18, 14, '#fff') + ovale(10, -112, 22, 17, '#fff'),
  },
  {
    sujet: 'la voiture',
    fond: 'herbe',
    trace: 'M150 380C250 180 380 180 480 380S720 580 840 380',
    but: maison('#fff', '#e23b2e'),
  },
  {
    sujet: 'le bateau',
    fond: 'mer',
    trace: 'M150 260C330 160 560 180 540 320S230 420 290 540S660 640 840 440',
    but: ovale(0, 44, 92, 30, '#f0d9a0') + detail('M-8 44q-14-60 6-110l14 4q-16 50-4 106z', '#9a6238')
      + detail('M4-64q-60-34-76 14q40-14 76-14zM4-64q-20-54-60-46q44 14 60 46zM4-64q60-34 76 14q-40-14-76-14zM4-64q20-54 60-46q-44 14-60 46z', '#3fa653') + detail('M40 40l10-22l10 22z', '#e23b2e'),
  },
  {
    sujet: 'le singe',
    fond: 'herbe',
    trace: 'M150 570V310Q150 230 230 230H330Q410 230 410 310V490Q410 570 490 570H590Q670 570 670 490V310Q670 230 750 230H850',
    but: `<g transform="rotate(28)">${detail(banane, '#ffc82e')}</g>${detail(banane, '#ffc82e')}<g transform="rotate(-28)">${detail(banane, '#ffc82e')}</g>${detail('M-20-56h20v22h-20z', '#6b4226')}`,
  },
  {
    sujet: 'la pelleteuse',
    fond: 'terre',
    trace: 'M190 220H750Q850 220 850 310T750 400H270Q170 400 170 500T270 600H840',
    but: detail('M-90 50q20-70 56-74q34-60 72 4q34 6 52 70z', '#9a6238') + ovale(-30, 14, 9, 6, '#bd8452') + ovale(22, -6, 8, 6, '#bd8452') + ovale(40, 30, 10, 7, '#bd8452'),
  },
  {
    sujet: 'le poisson',
    fond: 'mer',
    trace: 'M140 400C170 180 310 180 340 400S480 620 520 400S660 180 700 400S800 560 860 400',
    but: detail('M-20 60q-50-30-40-100q14-14 22 4q-2 30 14 44q-8-60 8-90q16-10 22 6q-8 40 4 74q14-20 12-54q12-14 22 2q8 80-34 114z', '#ec7fa2') + ovale(-40, 58, 26, 14, '#f0d9a0') + ovale(20, 60, 34, 14, '#f0d9a0'),
  },
  {
    sujet: 'la fusée',
    fond: 'espace',
    trace: 'M150 600C400 680 860 660 860 420S700 170 470 180S180 420 380 440S600 420 610 350',
    but: '<circle r="58" fill="#ff8a2b"/>' + ovale(-20, -20, 14, 10, '#e0701a') + ovale(22, 14, 18, 12, '#e0701a') + ovale(-12, 30, 9, 7, '#e0701a')
      + trait('M-54 24q-60 34-34 38q50 0 130-46q56-38 34-46q-10-2-26 4', '#ffc82e', 11),
  },
];
