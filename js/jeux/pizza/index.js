import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { commander, completer, PLAN } from '../../core/cuisine/logique.js';
import {
  animalAuHasard, apercuCommande, bol, decouper, demandeListe, flamme, frotter, groupe, icone, image,
  installerCuisine, peindreAuDoigt, placer, proposerBols, remplirBac, servir,
} from '../../core/cuisine/scene.js';
import { creer } from '../../core/dessin.js';
import { ingredients } from './ingredients.js';
import { PIZZA, pointsAEtaler, poserSur } from './logique.js';

const SAUCES = [['tomate', '#dd4630'], ['crème', '#fff4dc'], ['pesto', '#7fae3f']];
const DOIGT = 48; // rayon étalé par le doigt
const MAX_INGREDIENTS = 40;
const PARTS = 6;
const CUISSON = 3500;

const BRIQUES = [[-240, -60], [-190, -150], [-270, 60], [-262, 170], [190, -165], [225, -70], [235, 50], [228, 160], [-60, -215], [40, -200]]
  .map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="22" rx="5" fill="#c25f3d" stroke="none"/>`).join('');
/** Four à bois autour de l'origine, environ 600 x 560. */
const FOUR = `<path d="M-45-230v-80h90v80z" fill="#b9573a"/><path d="M-58-324h116v24H-58z" fill="#8f4230"/>
  <path d="M-300 240V-10C-300-170-150-245 0-245S300-170 300-10V240z" fill="#df8058"/>${BRIQUES}
  <path d="M-205 180V20C-205-90-110-135 0-135S205-90 205 20V180z" fill="#3b2733"/>
  <path d="M-196 180V120Q0 70 196 120V180z" fill="#7a3426" stroke="none"/>
  ${flamme(-145, 128, 1.15)}${flamme(145, 128, 1.15)}${flamme(-60, 100, 0.9)}${flamme(55, 100, 1)}
  <path d="M-250 180h500v34h-500z" fill="#c9ced6"/>`;

const PATE = `<circle r="${PIZZA.r}" fill="#f5dcab" class="croute"/><circle r="${PIZZA.garni + 8}" fill="#fbeccb" stroke="none"/>`;
const FONDU = `<circle r="${PIZZA.garni}" fill="#ffd267" fill-opacity=".6" stroke="none"/>
  <g fill="#c9792c" fill-opacity=".55" stroke="none">${[[-120, -60, 15], [-40, -140, 11], [90, -110, 16], [150, 20, 12], [60, 60, 14], [-60, 40, 11], [-130, 90, 15], [0, 150, 13], [110, 130, 11]]
    .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`).join('')}</g>`;
const DORURES = `<g fill="#a8622a" fill-opacity=".5" stroke="none">${[10, 62, 118, 171, 225, 290, 334]
  .map((a) => `<ellipse transform="rotate(${a}) translate(${PIZZA.r - 21} 0)" rx="8" ry="19"/>`).join('')}</g>`;

/** Brins de fromage autour d'un point, en tracé SVG. */
function brins({ x, y }, nombre, rayon) {
  let d = '';
  for (let i = 0; i < nombre; i++) {
    const [a, r, sens] = [Math.random() * 6.3, Math.sqrt(Math.random()) * rayon, Math.random() * 6.3];
    const [bx, by] = [x + Math.cos(a) * r, y + Math.sin(a) * r];
    if (Math.hypot(bx, by) > PIZZA.garni - 14) continue;
    d += `M${bx.toFixed(0)} ${by.toFixed(0)}l${(Math.cos(sens) * 24).toFixed(0)} ${(Math.sin(sens) * 24).toFixed(0)}`;
  }
  return d;
}

function jouer(zone, { n }, { apres, finir }) {
  const { svg, nouveauPlan, retirerPlan } = installerCuisine(zone);
  const client = animalAuHasard();

  const pizza = groupe(`<clipPath id="garni"><circle r="${PIZZA.garni}"/></clipPath>${PATE}
    <g clip-path="url(#garni)" fill="none" stroke-width="${DOIGT * 2}"></g><g class="fromage"></g><g></g>`, placer(PIZZA.x, PIZZA.y));
  const [, , , sauce, fromage, garniture] = pizza.children;
  const planche = groupe(`<circle r="${PIZZA.r + 10}" fill="#c08a55"/>`, placer(PIZZA.x, PIZZA.y));
  svg.append(planche, pizza);

  const etalage = { points: pointsAEtaler(), rayon: DOIGT, dessus: (p) => Math.hypot(p.x, p.y) <= PIZZA.r + 60 };

  function etapeSauce() {
    let couleur = SAUCES[0][1];
    proposerBols(nouveauPlan(), SAUCES, (c) => { couleur = c; });
    frotter(svg, pizza, {
      ...etalage,
      commencer: peindreAuDoigt(sauce, () => couleur),
      terminer() {
        sauce.prepend(creer('circle', { r: PIZZA.garni, fill: couleur, stroke: 'none', class: 'apparait' }));
        apres(700, etapeFromage);
      },
    });
  }

  function etapeFromage() {
    const tas = brins({ x: 0, y: 0 }, 70, 62);
    nouveauPlan(`<g transform="translate(${PLAN.x + PLAN.l / 2} 350) scale(1.5)">${bol(`<path d="M-88-14Q-50-62 0-66Q50-62 88-14Q0 14-88-14z" fill="#ffe9a3"/>
      <path transform="translate(0 -34) scale(1 .4)" d="${tas}" stroke="#f3c64f" stroke-width="7"/>`)}</g>`);
    fromage.innerHTML = '<path fill="none" stroke="#f0c050" stroke-width="10"/><path fill="none" stroke="#fff0b8" stroke-width="6"/>';
    const semer = (d) => {
      for (const trace of fromage.children) trace.setAttribute('d', (trace.getAttribute('d') ?? '') + d);
    };
    frotter(svg, pizza, {
      ...etalage,
      commencer(p) {
        semer(brins(p, 5, DOIGT));
        let reste = 0;
        return (q, avant) => {
          const longueur = Math.hypot(q.x - avant.x, q.y - avant.y);
          for (let l = 18 - reste; l <= longueur; l += 18) {
            const t = l / longueur;
            semer(brins({ x: avant.x + (q.x - avant.x) * t, y: avant.y + (q.y - avant.y) * t }, 2, DOIGT));
          }
          reste = (reste + longueur) % 18;
        };
      },
      terminer(nus) {
        nus.forEach((p) => semer(brins(p, 2, 26)));
        apres(700, etapeGarniture);
      },
    });
  }

  // Glisser autant d'ingrédients qu'on veut, ou ceux de la commande.
  function etapeGarniture() {
    const plan = nouveauPlan();
    const commande = n ? commander(ingredients, n) : null;
    remplirBac(plan, {
      ingredients: commande ? completer(commande.map((c) => c.ingredient), ingredients, 8) : ingredients,
      demande: commande && demandeListe(plan, client, commande),
      poser({ dessin }, x, y) {
        const ou = poserSur(x - PIZZA.x, y - PIZZA.y);
        if (!ou || garniture.children.length >= MAX_INGREDIENTS) return false;
        garniture.append(groupe(dessin, placer(ou.x, ou.y, 1, Math.random() * 60 - 30)));
        return true;
      },
      bouton: `<g transform="translate(0 6) scale(.2)">${FOUR}</g>`,
      suite: etapeCuisson,
    });
  }

  function etapeCuisson() {
    retirerPlan();
    planche.remove();
    sons.prendre();
    const four = groupe(FOUR, placer(550, 375));
    pizza.setAttribute('transform', 'translate(0 142) scale(.68 .2)');
    four.append(pizza);
    svg.append(four);
    apres(CUISSON, () => {
      four.remove();
      const croute = pizza.querySelector('.croute');
      croute.setAttribute('fill', '#dd9a4a');
      croute.insertAdjacentHTML('afterend', DORURES);
      fromage.insertAdjacentHTML('beforeend', FONDU);
      sons.feter();
      etapeRepas();
    });
  }

  function etapeRepas() {
    svg.append(groupe('<circle r="262" fill="#fff"/><circle r="236" fill="#eef3f8" stroke="#cfd9e4"/>', placer(PIZZA.x, PIZZA.y)));
    servir(svg, {
      client, apres, finir,
      morceaux: Array.from({ length: PARTS }, (_, i) => {
        const angle = (k) => ((k * 360) / PARTS - 90) * (Math.PI / 180);
        const point = (k, r) => ({ x: Math.cos(angle(k)) * r, y: Math.sin(angle(k)) * r });
        const [a, b, ecart] = [point(i, 300), point(i + 1, 300), point(i + 0.5, 10)];
        return {
          contenu: decouper(pizza, `M0 0L${a.x} ${a.y}A300 300 0 0 1 ${b.x} ${b.y}z`),
          x: PIZZA.x + ecart.x, y: PIZZA.y + ecart.y, echelle: 0.88, centre: point(i + 0.5, 160),
        };
      }),
    });
    svg.append(groupe([-90, 0, 90].map((x) =>
      `<path class="vapeur" d="M${x} 0q-26-32 0-64t0-64" fill="none" stroke="#fff" stroke-width="14" stroke-opacity=".7"/>`).join(''),
    { ...placer(PIZZA.x, PIZZA.y - 30), 'pointer-events': 'none' }));
  }

  etapeSauce();
}

// --- Images des menus.
const GARNIE = `${PATE}<circle r="${PIZZA.garni}" fill="#dd4630" stroke="none"/>${FONDU}`;
const garnir = (liste, taille) => liste.map(([nom, x, y]) =>
  `<g transform="translate(${x} ${y}) scale(${taille})">${ingredients.find((i) => i.nom === nom).dessin}</g>`).join('');

const apercuLibre = () => image(GARNIE + garnir([
  ['tomate', -90, -100], ['champignon', 40, -125], ['poivron', 130, -30], ['olive', -5, -15], ['fraise', -130, 20],
  ['ananas', 95, 90], ['basilic', -60, 90], ['crevette', 20, 145]], 1.15));

const demande = (n) => garnir(ingredients.slice(0, n)
  .map(({ nom }, i) => [nom, (i - (n - 1) / 2) * (n > 3 ? 132 : 165), 175]), n > 3 ? 1.3 : 1.6);

export const pizza = {
  id: 'pizza',
  nom: 'Pizza',
  icone: icone(GARNIE + garnir([
    ['saucisson', -85, -85], ['saucisson', 95, 75], ['champignon', 80, -80], ['olive', -100, 70], ['basilic', 0, 5]], 1.7)),
  demarrer: jeuAvecChoix({
    options: [
      { nom: 'Pizza libre', n: 0, image: apercuLibre },
      ...[['vache', 2], ['tyrannosaure', 3], ['lion', 4]].map(([cri, n]) => ({
        nom: `Commande de ${n} ingrédients`, n, image: () => apercuCommande(cri, demande(n)),
      })),
    ],
    jouer,
  }),
};
