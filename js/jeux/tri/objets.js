// Objets à trier, dessinés autour de l'origine dans un carré d'environ 100 de côté.
import { CERISE, FRAISE, rond } from '../../core/cuisine/aliments.js';
import { detail, joue, ombre, ovale, reflet, trait, tube } from '../../core/sujets/outils.js';

const objet = (nom, dessin) => ({ nom, dessin });
const ETOILE = 'M0-48L14-17L48-13L23 10L30 44L0 27L-30 44L-23 10L-48-13L-14-17z';
const sourire = (y) => ovale(-10, y, 4, 5, '#2d3440') + ovale(10, y, 4, 5, '#2d3440') + trait(`M-8 ${y + 10}Q0 ${y + 18} 8 ${y + 10}`, '#3a3346', 3);

// --- De n'importe quelle couleur.
const roue = (x) => rond(x, 24, 14, '#454d5c') + ovale(x, 24, 6, 6, '#dfe5ec');
const voiture = (c) => objet('voiture', detail('M-48 22V2Q-48-6-36-8L-26-28Q-23-34-14-34H12Q20-34 25-28L36-8Q48-6 48 6V22z', c)
  + detail('M-22-9L-15-24H-3V-9zM5-9V-24H13L22-9z', '#bfe3f5') + reflet('M-42 0H40v5H-42z') + rond(43, 4, 4, '#fff6b8') + roue(-25) + roue(26));
const baudruche = (c) => objet('ballon', trait('M0 22Q-10 32 0 38T2 50', '#3a3346', 3) + detail('M-6 24L0 16L6 24z', c)
  + detail('M0 18C-24 10-34-8-32-22C-28-54 28-54 32-22C34-8 24 10 0 18z', c) + reflet('M-22-20Q-20-38-6-41Q-15-30-14-14z'));
const teeshirt = (c) => objet('tee-shirt', detail('M-18-38Q0-22 18-38L46-20L34 2L25-4V42H-25V-4L-34 2L-46-20z', c)
  + trait('M-18-38Q0-22 18-38', '#fff', 6) + trait('M-18-38Q0-22 18-38', '#3a3346', 2) + ombre('M12-10L25-4V42H10z')
  + `<g transform="translate(-3 12) scale(.32)">${detail(ETOILE, '#fff')}</g>`);
const botte = (c) => objet('botte', detail('M-26-44H12V4Q18 10 32 12Q46 16 45 34H-26z', c) + detail('M-30 32H48v8q0 4-4 4H-26q-4 0-4-4z', '#fff')
  + detail('M-30-46H16v13H-30z', '#fff') + reflet('M-18-26h8V22h-8z') + ombre('M12 4Q18 10 32 12Q46 16 45 32H20Q26 16 6 6z'));
const crayon = (c) => objet('crayon', `<g transform="rotate(40)">${detail('M-13-34H13V24L0 50L-13 24z', '#f3d3a4')}${detail('M-13-38H13V24L4 18L-4 24L-13 18z', c)}
  ${detail('M-5 40L0 50L5 40z', c)}${detail('M-13-50q0-4 4-4H9q4 0 4 4v14h-26z', '#f7aac2')}${detail('M-14-40h28v9h-28z', '#dfe5ec')}${reflet('M-8-28h6V16h-6z')}</g>`);
const seau = (c) => objet('seau', trait('M-34-16C-34-58 34-58 34-16', '#3a3346', 9) + trait('M-34-16C-34-58 34-58 34-16', '#fff', 4)
  + detail('M-38-14H38L27 40Q26 46 20 46H-20Q-26 46-27 40z', c) + detail('M-43-22H43v13H-43z', c) + reflet('M-28-4h10l5 42h-10z')
  + `<g transform="translate(6 18) scale(.34)">${rond(0, 0, 40, '#fff')}</g>`);
export const enCouleur = [voiture, baudruche, teeshirt, botte, crayon, seau];

// --- Par forme.
export const TRACES = {
  rond: rond(0, 0, 44, '#fff'),
  carre: detail('M-38-38H38V38H-38z', '#fff'),
  triangle: detail('M0-42L46 38H-46z', '#fff'),
  etoile: detail(ETOILE, '#fff'),
};
const point = (x, y) => ovale(x, y, 7, 7, '#2d3440');
const carre = (c, r = 6) => `<rect x="-42" y="-42" width="84" height="84" rx="${r}" fill="${c}"/>`;
const TRIANGLE = 'M-7-40Q0-50 7-40L48 32Q52 42 41 42H-41Q-52 42-48 32z';
export const deForme = {
  rond: [
    objet('horloge', rond(0, 0, 47, '#2f7de1') + rond(0, 0, 37, '#fff') + trait('M0-31v5M0 31v-5M-31 0h5M31 0h-5', '#6f7a88', 5) + trait('M0 0V-21M0 0L15 9', '#e23b2e', 6) + ovale(0, 0, 5, 5, '#2d3440')),
    objet('beignet', rond(0, 0, 47, '#d99a55') + detail('M-40 2C-46-26-22-42 0-41C26-42 46-22 40 4C36 20 26 14 20 26C12 36 2 26-8 34C-20 38-22 24-30 20C-36 16-39 12-40 2z', '#ff8fb8') + rond(0, -1, 13, '#fff3d6')
      + [[-24, -14, '#fff', 20], [-6, -28, '#ffc82e', 70], [18, -24, '#2f7de1', 10], [29, -2, '#fff', 80], [12, 21, '#ffc82e', 40], [-17, 16, '#3fa653', 0]].map(([x, y, c, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${trait('M-4 0h8', c, 5)}</g>`).join('')),
    objet('balle', rond(0, 0, 46, '#fff') + detail('M0-46A46 46 0 0 1 40-23L0 0zM40 23A46 46 0 0 1 0 46V0zM-40 23A46 46 0 0 1-40-23L0 0z', '#e23b2e') + detail('M40-23A46 46 0 0 1 40 23L0 0z', '#ffc82e') + rond(0, 0, 8, '#fff') + reflet('M-28-20Q-18-36 0-37Q-14-26-18-14z')),
  ],
  carre: [
    objet('cadeau', carre('#8e62c9') + detail('M-9-42H9V42H-9zM-42-9H42V9H-42z', '#ffc82e') + detail('M0-6C-10-30-32-24-24-8C-20 0-8 0 0-6C8 0 20 0 24-8C32-24 10-30 0-6z', '#ffde7a') + rond(0, -5, 6, '#ffc82e')),
    objet('fenêtre', carre('#bd8452') + detail('M-31-31H-4V-4H-31zM4-31H31V-4H4zM-31 4H-4V31H-31zM4 4H31V31H4z', '#bfe3f5') + rond(17, -18, 8, '#ffc82e') + detail('M-31 31V20Q-18 10-4 18V31zM4 31V18Q18 10 31 22V31z', '#7ccf6b') + reflet('M-28-10L-12-28h6L-26-6z')),
    objet('dé', carre('#fff', 14) + point(-22, -22) + point(22, 22) + ovale(0, 0, 9, 9, '#e23b2e') + point(22, -22) + point(-22, 22)),
  ],
  triangle: [
    objet('part de pizza', detail('M-46-30Q0-50 46-30L4 44Q0 50-4 44z', '#ffd35c') + detail('M-48-28Q0-50 48-28L45-38Q0-60-45-38z', '#d99a55') + rond(-14, -18, 10, '#d9573f') + rond(16, -14, 10, '#d9573f') + rond(1, 12, 9, '#d9573f') + ovale(0, -30, 5, 4, '#3fa653')),
    objet('tente', detail(TRIANGLE, '#ff8a2b') + detail('M0-44L18 42H-18z', '#6b4226') + detail('M0-44L-18 42H-30zM0-44L18 42H30z', '#ffc82e') + trait('M0-46V-50', '#3a3346', 5)),
    objet('fromage', detail(TRIANGLE, '#ffd84d') + [[-20, 24, 9], [16, 18, 11], [-2, -8, 7], [-4, 30, 5]].map(([x, y, r]) => rond(x, y, r, '#eeb52d')).join('') + reflet('M-6-24L-12-14L-30 18L-24 18z')),
  ],
  etoile: [
    objet('étoile de mer', detail(ETOILE, '#ff8a5c') + [[0, -30], [-29, -6], [29, -6], [-19, 27], [19, 27]].map(([x, y]) => ovale(x, y, 4, 4, '#ffd3bd')).join('') + sourire(-2)),
    objet('biscuit', detail(ETOILE, '#d99a55') + `<g transform="scale(.7)">${detail(ETOILE, '#fff')}</g>` + [[0, -16, '#e23b2e'], [-13, 0, '#2f7de1'], [13, 0, '#3fa653'], [0, 10, '#ffc82e']].map(([x, y, c]) => ovale(x, y, 4, 4, c)).join('')),
    objet('étoile dorée', detail(ETOILE, '#ffc82e') + reflet('M-10-14L0-38L3-14z') + sourire(-2)),
  ],
};

// --- À ranger dans la maison.
const oreille = (x) => rond(x, -36, 12, '#bd8452') + ovale(x, -36, 6, 6, '#f0c79a');
export const aRanger = {
  vetements: [
    teeshirt('#3fa653'), botte('#ffc82e'),
    objet('bonnet', rond(0, -36, 12, '#fff') + detail('M-36 18C-40-44 40-44 36 18z', '#e23b2e') + trait('M-30-4Q-15-14 0-4T30-4', '#fff', 6) + detail('M-42 14H42v20q0 4-4 4H-38q-4 0-4-4z', '#fff') + trait('M-26 17v18M-9 17v18M9 17v18M26 17v18', '#c9d2dc', 4)),
    objet('pantalon', detail('M-28-44H28L36 44H8L0-8L-8 44H-36z', '#3f78c9') + detail('M-29-46H29V-34H-29z', '#2c5796') + trait('M0-34V-12M-26-26Q-16-22-15-32M26-26Q16-22 15-32', '#bcd3f2', 3) + detail('M-35 34H-7L-8 44H-36zM7 34H35L36 44H8z', '#9cc0f0')),
    objet('chaussette', detail('M-16-46H18V6L-2 34Q-16 50-32 40Q-46 28-32 14L-16 0z', '#ff8fb8') + detail('M-19-48H21V-34H-19z', '#fff') + trait('M-14-22H16M-14-8H16', '#fff', 6) + detail('M-32 14Q-46 28-32 40Q-24 45-15 42Q-14 24-32 14z', '#fff')),
  ],
  jouets: [
    voiture('#e23b2e'),
    objet('nounours', oreille(-25) + oreille(25) + rond(-30, 14, 13, '#bd8452') + rond(30, 14, 13, '#bd8452') + rond(-19, 38, 13, '#bd8452') + rond(19, 38, 13, '#bd8452')
      + ovale(0, 20, 28, 28, '#bd8452') + ovale(0, 23, 17, 18, '#f0c79a') + rond(0, -16, 29, '#bd8452') + ovale(0, -6, 14, 11, '#f0c79a') + ovale(-11, -21, 4, 5, '#2d3440') + ovale(11, -21, 4, 5, '#2d3440') + ovale(0, -10, 5, 4, '#2d3440') + trait('M-6-3Q0 3 6-3', '#3a3346', 3)
      + `<g transform="scale(.6)">${joue(-32, -14)}${joue(32, -14)}</g>`),
    objet('cubes', detail('M-44 2H-2V44H-44z', '#2f7de1') + detail('M2 2H44V44H2z', '#3fa653') + detail('M-21-42H21V0H-21z', '#ffc82e') + `<g transform="translate(0 -21) scale(.28)">${detail(ETOILE, '#fff')}</g>` + ovale(-23, 23, 10, 10, '#fff') + detail('M23 12L33 32H13z', '#fff')),
    objet('canard de bain', detail('M-44 0Q-34 6-24 4Q-10-2-6-10C-22-44 34-54 32-18C32-10 28-4 24 0C46 8 40 40 10 40H-16C-40 40-46 18-44 0z', '#ffd93b') + detail('M28-24Q48-26 47-16Q38-8 28-12z', '#ff8a2b') + ovale(16, -24, 4.5, 6, '#2d3440') + trait('M-22 16Q-12 32 6 20', '#e0a321', 5)),
    objet('toupie', trait('M0-48V-28', '#3a3346', 12) + trait('M0-46V-28', '#e23b2e', 6) + detail('M-42-14Q0-46 42-14Q34 22 0 46Q-34 22-42-14z', '#2f7de1') + detail('M-42-14Q0 6 42-14L35 4Q0 24-35 4z', '#ffc82e') + reflet('M-28-16Q-14-26 0-27Q-10-20-16-13z')),
  ],
  fruits: [
    FRAISE, CERISE,
    objet('pomme', detail('M0-22C-16-36-46-26-43 6C-40 34-20 50 0 40C20 50 40 34 43 6C46-26 16-36 0-22z', '#7ac943') + trait('M0-22Q0-38 8-46', '#6b4226', 7) + detail('M6-34Q20-50 38-42Q26-26 6-34z', '#3fa653') + reflet('M-32 4Q-32-16-16-19Q-24-8-24 8z')),
    objet('banane', detail('M-40-32C-34-40-28-38-26-30C-16-2 10 12 36 0C46-2 50 10 42 16C6 46-42 20-40-32z', '#ffd93b') + detail('M-40-32C-34-40-28-38-26-30L-38-22z', '#7a5230') + trait('M-28-4C-14 18 10 24 32 14', '#e0ac1c', 4)),
    objet('poire', detail('M0-34C-18-34-14-10-26 2C-46 26-24 48 0 46C24 48 46 26 26 2C14-10 18-34 0-34z', '#d5d94a') + trait('M0-34Q0-44 8-50', '#6b4226', 7) + detail('M4-38Q20-52 34-42Q22-30 4-38z', '#3fa653') + reflet('M-26 20Q-26 8-16 0Q-18 12-16 26z')),
  ],
};
