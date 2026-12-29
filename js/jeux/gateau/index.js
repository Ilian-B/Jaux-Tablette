import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { completer, commander } from '../../core/cuisine/logique.js';
import {
  animalAuHasard, apercuCommande, auHasard, confettis, decouper, demandeListe, flamme, frotter, groupe, icone, image,
  installerCuisine, invite, peindreAuDoigt, placer, proposerBols, remplirBac, servir,
} from '../../core/cuisine/scene.js';
import { creer } from '../../core/dessin.js';
import { BOUGIE, decors, dessinBougie } from './decors.js';
import { ETAGES, GATEAU, placeBougie, pointsGateau, poserDecor, surGateau } from './logique.js';

const GLACAGES = [['chocolat', '#7a4a30'], ['fraise', '#ffa3c0'], ['vanille', '#fff0c9']];
const COULEURS_BOUGIES = ['#e23b2e', '#2f7de1', '#3fa653', '#8e62c9', '#ff8a2b'];
const DOIGT = 46;
const MAX_DECORS = 40;
const PARTS = 5;
const HAUTEUR_BOUGIE = 40; // du dessus de l'étage au centre de la bougie

// Joyeux anniversaire (domaine public) : [fréquence, temps].
const [SOL, LA, SI, DO, RE, MI, FA, SOL2] = [392, 440, 494, 523, 587, 659, 698, 784];
const CHANSON = [
  [SOL, 0.75], [SOL, 0.25], [LA, 1], [SOL, 1], [DO, 1], [SI, 2],
  [SOL, 0.75], [SOL, 0.25], [LA, 1], [SOL, 1], [RE, 1], [DO, 2],
  [SOL, 0.75], [SOL, 0.25], [SOL2, 1], [MI, 1], [DO, 1], [SI, 1], [LA, 2],
  [FA, 0.75], [FA, 0.25], [MI, 1], [DO, 1], [RE, 1], [DO, 2],
];
const TEMPS = 420; // ms

const contour = ({ l, h, haut }) => `M${-l / 2 + 14} ${haut}h${l - 28}q14 0 14 14v${h - 14}h${-l}v${14 - h}q0-14 14-14z`;
const FORME = ETAGES.map(contour).join('');
const BISCUIT = ETAGES.map((e) => `<path d="${contour(e)}" fill="#e0aa66"/>
  <path d="M${-e.l / 2 + 4} ${e.haut + e.h * 0.5}h${e.l - 8}" stroke="#fff4dc" stroke-width="14" stroke-linecap="butt"/>`).join('');
const BORDS = `<path d="${FORME}" fill="none"/>`;
/** Coulures de crème en haut de chaque étage. */
const COULURES = ETAGES.map(({ l, haut }) => {
  const n = l / 40;
  const gouttes = Array.from({ length: n }, (_, i) => `v${[14, 30, 20][i % 3]}a20 20 0 0 1-40 0v${-[14, 30, 20][i % 3]}`).join('');
  return `<path d="M${-l / 2} ${haut + 14}q0-20 20-20h${l - 40}q20 0 20 20${gouttes}z" fill="#fffaf0"/>`;
}).join('');
const PLAT = `<ellipse cy="14" rx="256" ry="26" fill="#fff"/><ellipse cy="8" rx="232" ry="16" fill="#e6edf4" stroke="none"/>`;

function jouer(zone, { n }, { apres, finir }) {
  const { svg, nouveauPlan, retirerPlan } = installerCuisine(zone);
  const client = animalAuHasard();

  const plat = groupe(PLAT, placer(GATEAU.x, GATEAU.y));
  const gateau = groupe(`<clipPath id="glacage"><path d="${FORME}"/></clipPath>${BISCUIT}
    <g clip-path="url(#glacage)" fill="none" stroke-width="${DOIGT * 2}"></g>${BORDS}<g></g><g></g>`, placer(GATEAU.x, GATEAU.y));
  const [bougies, decoration] = [gateau.lastChild, gateau.lastChild.previousSibling];
  const glacage = gateau.querySelector('g');
  const allumees = [];
  svg.append(plat, gateau);

  function etapeGlacage() {
    let couleur = GLACAGES[0][1];
    proposerBols(nouveauPlan(), GLACAGES, (c) => { couleur = c; });
    frotter(svg, gateau, {
      points: pointsGateau(), rayon: DOIGT, centre: { x: 0, y: -190 },
      dessus: (p) => surGateau(p.x, p.y),
      commencer: peindreAuDoigt(glacage, () => couleur),
      terminer() {
        glacage.prepend(creer('path', { d: FORME, fill: couleur, stroke: 'none', class: 'apparait' }));
        decoration.before(groupe(COULURES, { class: 'apparait' }));
        apres(900, etapeDecoration);
      },
    });
  }

  function poserBougie(x, y) {
    const place = placeBougie(x, y, allumees);
    if (!place) return false;
    allumees.push(place);
    bougies.append(groupe(dessinBougie(auHasard(COULEURS_BOUGIES)), placer(place.x, place.y - HAUTEUR_BOUGIE)));
    return true;
  }

  // n bougies à poser pour une commande, et deux sortes de décors.
  function etapeDecoration() {
    const plan = nouveauPlan();
    const commande = n
      ? [{ ingredient: BOUGIE, combien: n }, ...commander(decors.filter((d) => d !== BOUGIE), 2)] : null;
    remplirBac(plan, {
      ingredients: commande ? completer(commande.map((c) => c.ingredient), decors, 8) : decors,
      demande: commande && demandeListe(plan, client, commande),
      poser(decor, x, y) {
        const [gx, gy] = [x - GATEAU.x, y - GATEAU.y];
        if (decor === BOUGIE) return poserBougie(gx, gy);
        const place = poserDecor(gx, gy);
        if (!place || decoration.children.length >= MAX_DECORS) return false;
        decoration.append(groupe(decor.dessin, placer(place.x, place.y, 0.8, Math.random() * 30 - 15)));
        return true;
      },
      bouton: `<g transform="translate(0 16)">${dessinBougie('#e23b2e')}${flamme(0, -40, 0.4)}</g>`,
      suite: etapeBougies,
    });
  }

  function etapeBougies() {
    retirerPlan();
    if (!allumees.length) poserBougie(0, -390); // pas d'anniversaire sans bougie
    const nuit = creer('rect', { x: -1000, y: -1000, width: 3000, height: 2700, fill: '#1b1b4a', 'fill-opacity': 0.62, class: 'apparait' });
    const fete = invite(client);
    svg.append(nuit, plat, gateau, fete);

    let reste = allumees.length;
    let debut = 0;
    for (const [frequence, temps] of CHANSON) {
      apres(300 + debut * TEMPS, () => { if (reste) sons.chanter(frequence, (temps * TEMPS * 0.95) / 1000); });
      debut += temps;
    }

    allumees.forEach(({ x, y }) => {
      const feu = groupe(`<circle r="58" cy="-20" fill="#ffd44d" fill-opacity=".28" stroke="none"/>${flamme(0, 4, 0.5)}
        <circle r="46" cy="-15" fill="transparent" stroke="none"/>`, { class: 'feu', ...placer(x, y - HAUTEUR_BOUGIE - 42) });
      feu.addEventListener('pointerdown', () => {
        feu.style.pointerEvents = 'none';
        feu.innerHTML = '<path class="vapeur" d="M0 0q-12-16 0-32t0-32" fill="none" stroke="#fff" stroke-width="8" stroke-opacity=".8"/>';
        sons.souffler();
        reste--;
        if (reste) return;
        apres(700, () => {
          nuit.remove();
          sons.feter();
          confettis(svg, apres);
        });
        apres(2400, () => {
          fete.remove();
          gateau.querySelectorAll('.feu').forEach((f) => f.remove());
          bougies.remove();
          etapeRepas();
        });
      });
      gateau.append(feu);
    });
  }

  function etapeRepas() {
    gateau.remove();
    const large = ETAGES[0].l / PARTS;
    servir(svg, {
      client, apres, finir,
      morceaux: Array.from({ length: PARTS }, (_, i) => {
        const x = -ETAGES[0].l / 2 + i * large;
        // Les parts du bord débordent, pour ne pas rogner le contour.
        const [a, b] = [i ? x : x - 20, i < PARTS - 1 ? x + large : x + large + 20];
        return {
          contenu: decouper(gateau, `M${a}-460H${b}V10H${a}z`),
          x: GATEAU.x + (i - (PARTS - 1) / 2) * 8, y: GATEAU.y, centre: { x: x + large / 2, y: -170 },
        };
      }),
    });
  }

  etapeGlacage();
}

// --- Images des menus.
const dessinDe = (nom) => decors.find((d) => d.nom === nom).dessin;
const poses = (liste) => liste.map(([nom, x, y, t = 0.9]) => `<g transform="translate(${x} ${y}) scale(${t})">${dessinDe(nom)}</g>`).join('');
const bougie = (x, y, couleur, t = 1) => `<g transform="translate(${x} ${y}) scale(${t})">${dessinBougie(couleur)}${flamme(0, -40, 0.42)}</g>`;
const FINI = `<g transform="translate(0 262)">${PLAT}<path d="${FORME}" fill="#ffa3c0"/>${COULURES}
  ${poses([['fraise', -150, -60], ['étoile', -50, -55], ['kiwi', 50, -55], ['cœur', 150, -60], ['cerise', -90, -195], ['fleur', 0, -195], ['bonbon', 90, -195]])}
  ${[-50, 0, 50].map((x, i) => bougie(x, -430, COULEURS_BOUGIES[i])).join('')}</g>`;
const demande = (n) => Array.from({ length: n }, (_, i) => bougie((i - (n - 1) / 2) * 90, 205, COULEURS_BOUGIES[i], 1.5)).join('');

export const gateau = {
  id: 'gateau',
  nom: "Gâteau d'anniversaire",
  icone: icone(`<g transform="translate(0 20) scale(.95)">${FINI}</g>`),
  demarrer: jeuAvecChoix({
    options: [
      { nom: 'Gâteau libre', n: 0, image: () => image(`<g transform="translate(0 20) scale(.95)">${FINI}</g>`) },
      ...[['cochon', 3], ['mouton', 4], ['triceratops', 5]].map(([cri, n]) => ({
        nom: `Anniversaire de ${n} ans`, n, image: () => apercuCommande(cri, demande(n), 0, -110),
      })),
    ],
    jouer,
  }),
};
