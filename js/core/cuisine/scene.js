// Briques d'affichage des jeux de cuisine (pizza, gâteau, glaces) :
// une préparation à gauche, un plan de travail à droite, puis un animal qui mange.
import { crier, sons } from '../audio.js';
import { creer, dessinerSujet } from '../dessin.js';
import { ajouterPiece } from '../glisser.js';
import { themes } from '../sujets/index.js';
import { cases, etaler, PLAN } from './logique.js';

const COUVERT = 0.8; // au-delà, la préparation finit de se couvrir toute seule
const HAUT_COMMANDE = 262; // le bac descend sous la commande
const INVITE = { x: 815, y: 400, echelle: 0.6 };
const CONTOUR = { stroke: '#3a3346', 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };

const animaux = themes.flatMap((t) => t.sujets).filter((s) => s.cri);
export const auHasard = (liste) => liste[Math.floor(Math.random() * liste.length)];
export const animalAuHasard = () => auHasard(animaux);
export const placer = (x, y, echelle = 1, angle = 0) => ({ transform: `translate(${x} ${y}) rotate(${angle}) scale(${echelle})` });

export function groupe(svg = '', attributs = {}) {
  const g = creer('g', { ...CONTOUR, ...attributs });
  g.innerHTML = svg;
  return g;
}

/** L'animal, centré en (x, y). */
export function invite(sujet, x = INVITE.x, y = INVITE.y, echelle = INVITE.echelle) {
  const g = creer('g', placer(x, y, echelle));
  const centre = creer('g', { transform: 'translate(-500 -220)' });
  centre.append(dessinerSujet(sujet));
  g.append(centre);
  return g;
}

export const flamme = (x, y, t) => `<g transform="translate(${x} ${y}) scale(${t})"><g class="flamme" stroke="none">
  <path d="M-34 0C-52-40-14-54-18-98C14-80 8-56 20-46C26-54 24-62 24-68C48-40 46-12 32 0z" fill="#ff8a2b"/>
  <path d="M-16 0C-24-24-2-32-2-54C18-36 22-14 14 0z" fill="#ffd44d"/></g></g>`;

/** Table de cuisine. nouveauPlan(contenu) remplace le plan de travail et le renvoie. */
export function installerCuisine(zone) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  // La table et le plan de travail débordent du viewBox pour couvrir tous les écrans.
  svg.append(groupe(`<rect x="-1000" y="-1000" width="3000" height="2700" fill="#e8bd88" stroke="none"/>
    <path d="M-1000-250h3000M-1000-80h3000M-1000 90h3000M-1000 260h3000M-1000 430h3000M-1000 600h3000M-1000 770h3000M-1000 940h3000" stroke="#d6a56c" stroke-width="5"/>`));
  zone.append(svg);
  let plan = null;
  const retirerPlan = () => plan?.remove();
  function nouveauPlan(contenu = '') {
    retirerPlan();
    plan = groupe(`<rect x="${PLAN.x}" y="-1000" width="2000" height="2700" fill="#fff3d6" stroke="none"/>${contenu}`);
    svg.append(plan);
    return plan;
  }
  return { svg, nouveauPlan, retirerPlan };
}

export const bol = (contenu) => `<ellipse cy="62" rx="70" ry="14" fill="#1b1430" fill-opacity=".15" stroke="none"/>
  <path d="M-92-14Q-84 64-34 66H34Q84 64 92-14z" fill="#5aa9e6"/><path d="M-78 20Q0 40 78 20" fill="none" stroke="#fff" stroke-width="7"/>${contenu}`;

/** Trois choix l'un sous l'autre : [{ nom, dessin }] ; `choisi` est l'indice mis en valeur. */
export function proposer(plan, choix, toucher, choisi = -1) {
  const images = choix.map(({ nom, dessin }, i) => {
    const g = groupe(`<circle class="choix" r="108" stroke="none"/>${dessin}`,
      { class: 'bol', 'aria-label': nom, ...placer(PLAN.x + PLAN.l / 2, 122 + i * 228) });
    g.classList.toggle('choisi', i === choisi);
    g.addEventListener('pointerdown', () => {
      images.forEach((b) => b.classList.toggle('choisi', b === g));
      sons.prendre();
      toucher(choix[i]);
    });
    return g;
  });
  plan.append(...images);
}

/** Trois bols de couleur ; toucher(couleur). Le premier est déjà choisi. */
export const proposerBols = (plan, couleurs, toucher) => proposer(plan, couleurs.map(([nom, couleur]) => ({
  nom, couleur, dessin: bol(`<ellipse cy="-14" rx="92" ry="27" fill="${couleur}"/>`),
})), (c) => toucher(c.couleur), 0);

/**
 * Étaler en frottant du doigt. points : à recouvrir, dans le repère de `cible`.
 * dessus(p) : le doigt est-il sur la préparation ? centre : où battre l'invitation à toucher.
 * commencer(p) -> continuer(p, avant) ; terminer(points restés nus) quand presque tout est couvert.
 */
export function frotter(svg, cible, { points, rayon, centre = { x: 0, y: 0 }, dessus, commencer, terminer }) {
  let nus = points;
  const doigts = new Map();
  const halo = groupe('<circle class="halo" r="70" stroke="none"/>', { 'pointer-events': 'none', ...placer(centre.x, centre.y) });
  cible.append(halo);
  const position = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(cible.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  };
  const ecoute = new AbortController();
  const option = { signal: ecoute.signal };
  const passer = (doigt, p) => {
    nus = etaler(nus, doigt.dernier, p, rayon);
    doigt.continuer(p, doigt.dernier);
    doigt.dernier = p;
    if (nus.length > points.length * (1 - COUVERT)) return;
    ecoute.abort();
    halo.remove();
    terminer(nus);
    sons.reussir();
  };
  svg.addEventListener('pointerdown', (e) => {
    const p = position(e);
    if (!dessus(p)) return;
    svg.setPointerCapture(e.pointerId);
    halo.remove();
    sons.prendre();
    const doigt = { dernier: p, continuer: commencer(p) };
    doigts.set(e.pointerId, doigt);
    passer(doigt, p);
  }, option);
  svg.addEventListener('pointermove', (e) => {
    const doigt = doigts.get(e.pointerId);
    if (doigt) passer(doigt, position(e));
  }, option);
  for (const type of ['pointerup', 'pointercancel']) {
    svg.addEventListener(type, (e) => doigts.delete(e.pointerId), option);
  }
}

/** Trace la couleur sous le doigt : le `commencer` d'un étalage de sauce ou de glaçage. */
export const peindreAuDoigt = (calque, couleur) => (p) => {
  const trace = creer('path', { d: `M${p.x} ${p.y}h.1`, stroke: couleur() });
  calque.append(trace);
  return (q) => trace.setAttribute('d', `${trace.getAttribute('d')}L${q.x.toFixed(0)} ${q.y.toFixed(0)}`);
};

export const coche = (x, y, t = 1) => `<g transform="translate(${x} ${y}) scale(${t})"><g class="coche">
  <circle r="27" fill="#3fa653" stroke="#fff" stroke-width="5"/><path d="M-12 1L-3 10L13-9" fill="none" stroke="#fff" stroke-width="8"/></g></g>`;

/** L'animal et sa bulle, en haut du plan de travail ; le contenu se dessine autour de (880, 134). */
export function bulle(plan, client) {
  plan.append(
    groupe('<path d="M790 18h180q18 0 18 18v196q0 18-18 18H790q-18 0-18-18V160l-22-14 22-14V36q0-18 18-18z" fill="#fff"/>'),
    invite(client, 696, 134, 0.225),
  );
}

/** Demande « tant de chaque » : [{ ingredient, combien }], cochée au fur et à mesure. */
export function demandeListe(plan, client, commande) {
  bulle(plan, client);
  const enPlace = [];
  const pas = Math.min(74, 220 / commande.length);
  commande.forEach(({ ingredient, combien }, rang) => {
    const y = 134 + (rang - (commande.length - 1) / 2) * pas;
    const ecart = Math.min(66, 190 / combien);
    for (let i = 0; i < combien; i++) {
      const g = groupe(ingredient.dessin, placer(880 + (i - (combien - 1) / 2) * ecart, y, pas / 112));
      plan.append(g);
      enPlace.push({ ingredient, g });
    }
  });
  const attendu = (ingredient) => enPlace.find((e) => e.ingredient === ingredient && !e.fait);
  return {
    accepte: (ingredient) => !!attendu(ingredient),
    noter(ingredient) {
      const e = attendu(ingredient);
      e.fait = true;
      e.g.insertAdjacentHTML('beforeend', coche(26, 24));
      return enPlace.every((x) => x.fait);
    },
  };
}

/**
 * Bac d'ingrédients à glisser, inépuisables. Un ingrédient : { nom, dessin, taille?, dansBac? }.
 * poser(ingredient, x, y) -> true si posé. demande : { accepte(ingredient), noter(ingredient) -> complète ? }.
 * Le bouton de suite apparaît au premier ingrédient posé, ou quand la demande est complète.
 */
export function remplirBac(plan, { ingredients, demande, poser, bouton, suite }) {
  const places = cases(ingredients.length + 1, demande ? HAUT_COMMANDE : 0);
  const fin = places.at(-1);
  const valider = groupe(`<circle r="62" fill="transparent" stroke="none"/><circle class="halo" r="60" stroke="none"/>${bouton}`,
    { class: 'suite', 'aria-label': 'Continuer', ...placer(fin.x, fin.y) });
  valider.style.display = 'none';
  valider.addEventListener('click', suite, { once: true });
  plan.append(valider);

  const remplir = (ingredient, i) => ajouterPiece(plan, {
    contenu: groupe(ingredient.dessin),
    l: ingredient.taille ?? 90, h: ingredient.taille ?? 90,
    place: { ...places[i], echelle: ingredient.dansBac ?? 1 },
    lacher(x, y) {
      if (demande && !demande.accepte(ingredient)) return false;
      if (!poser(ingredient, x, y)) return false;
      const pret = !demande || demande.noter(ingredient);
      if (pret) valider.style.display = '';
      if (demande && pret) sons.feter();
      else sons.reussir();
      remplir(ingredient, i);
      return true;
    },
  });
  ingredients.forEach(remplir);
}

/**
 * L'animal mange les morceaux que l'enfant touche.
 * morceaux : [{ contenu, x, y, echelle?, centre? }] ; centre : milieu du morceau dans son repère.
 * dansLOrdre : quel que soit l'endroit touché, c'est le dernier de la liste qui part.
 */
export function servir(svg, { client, morceaux, dansLOrdre = false, bruit = sons.croquer, apres, finir }) {
  const mangeur = invite(client);
  svg.append(mangeur);
  const restants = [];

  function manger(part, { centre = { x: 0, y: 0 } }) {
    part.style.pointerEvents = 'none';
    svg.append(part); // passe devant l'animal
    part.getBoundingClientRect(); // l'animation doit partir de la position actuelle
    part.style.transform = `translate(${INVITE.x - centre.x * 0.12}px, ${INVITE.y - 50 - centre.y * 0.12}px) scale(.12)`;
    apres(480, () => {
      part.remove();
      bruit();
      mangeur.classList.remove('miam');
      mangeur.getBoundingClientRect(); // relance l'animation à chaque bouchée
      mangeur.classList.add('miam');
      if (svg.querySelector('.part')) return;
      apres(500, () => { sons.feter(); crier(client); });
      apres(4000, finir);
    });
  }

  for (const morceau of morceaux) {
    const part = creer('g', { class: 'part' });
    part.append(morceau.contenu);
    part.style.transform = `translate(${morceau.x}px, ${morceau.y}px) scale(${morceau.echelle ?? 1})`;
    const entree = [part, morceau];
    restants.push(entree);
    part.addEventListener('pointerdown', () => manger(...(dansLOrdre ? restants.pop() : entree)));
    svg.append(part);
  }
}

let decoupes = 0;
/** Copie de `source` limitée au tracé d : une part. */
export function decouper(source, d) {
  const id = `decoupe-${decoupes++}`;
  const g = creer('g');
  g.innerHTML = `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"></g>`;
  const copie = source.cloneNode(true);
  copie.removeAttribute('transform');
  g.lastChild.append(copie);
  return g;
}

export function confettis(svg, apres) {
  const couleurs = ['#e23b2e', '#ffc82e', '#3fa653', '#2f7de1', '#8e62c9', '#f58fb0'];
  const pluie = creer('g', { 'pointer-events': 'none' });
  pluie.innerHTML = Array.from({ length: 50 }, (_, i) =>
    `<g transform="translate(${Math.random() * 1000} ${-40 - Math.random() * 200}) rotate(${Math.random() * 90})"><rect class="confetti" style="animation-delay:${(Math.random() * 0.8).toFixed(2)}s" width="20" height="12" rx="3" fill="${couleurs[i % 6]}"/></g>`).join('');
  svg.append(pluie);
  apres(3500, () => pluie.remove());
}

// --- Images des menus.
export const FOND = '<rect x="-300" y="-300" width="600" height="600" fill="#fff3d6" stroke="none"/>';
export function image(contenu) {
  const svg = creer('svg', { viewBox: '-300 -300 600 600' });
  svg.append(groupe(FOND + contenu));
  return svg;
}
export const icone = (contenu) => `<svg viewBox="-300 -300 600 600"><g stroke="#3a3346" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${FOND}${contenu}</g></svg>`;

/** Un animal (désigné par son cri) au-dessus de ce qu'il demande. */
export function apercuCommande(cri, contenu, x = 0, y = -80, echelle = 0.72) {
  const svg = image(contenu);
  svg.append(invite(animaux.find((a) => a.cri === cri), x, y, echelle));
  return svg;
}
