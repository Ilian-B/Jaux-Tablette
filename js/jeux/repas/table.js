// À table : le convive mange les trois plats, puis l'enfant lui essuie la bouche et fait la vaisselle.
import { sons } from '../../core/audio.js';
import { confettis, decouper, frotter, groupe, installerCuisine, placer } from '../../core/cuisine/scene.js';
import { creer } from '../../core/dessin.js';
import { ajouterPiece } from '../../core/glisser.js';
import { BARBOUILLAGE, BOUCHE, dessinerBonhomme, dessinerBras, visage } from './bonhommes.js';
import { EGOUTTOIR, EVIER, grillePoints, NB_BOUCHEES, niveau, surEgouttoir, teinteVisible, tranche } from './logique.js';
import { bulleDeMousse, CONTENANTS, cuillere, eponge, salir, serviette } from './vaisselle.js';

const PLACES = [178, 500, 822];
const ASSISE = { x: 500, y: 222 };

/** Le bonhomme à l'écran ; il rit quand on le touche. */
export function inviter(b, x, y, echelle = 1, bras = false) {
  const g = groupe(dessinerBonhomme(b, 'sourire', bras), { 'aria-label': b.nom });
  const placerEn = (px, py, e) => { g.style.transform = `translate(${px}px, ${py}px) scale(${e})`; };
  placerEn(x, y, echelle);
  const perso = {
    g,
    placer: placerEn,
    expression(nom) { g.querySelector('.visage').innerHTML = visage(nom); },
    leverBras(leves) { g.querySelector('.bras').innerHTML = dessinerBras(b, leves); },
    sauter() {
      const tete = g.querySelector('.tete');
      tete.classList.remove('saute');
      tete.getBoundingClientRect(); // relance l'animation
      tete.classList.add('saute');
    },
  };
  g.addEventListener('pointerdown', () => { perso.sauter(); sons.prendre(); });
  return perso;
}

const CARREAUX = Array.from({ length: 27 }, (_, i) => `M${-1000 + i * 116}-1000V1700`).join('') + Array.from({ length: 23 }, (_, i) => `M-1000 ${1630 - i * 116}H2000`).join('');
const MUR = `<rect x="-1000" y="-1000" width="3000" height="2700" fill="#d5eee6" stroke="none"/><path d="${CARREAUX}" stroke="#bcdfd4"/>
  <g transform="translate(168 262)"><rect x="-118" y="-128" width="236" height="246" rx="14" fill="#fff"/><rect x="-98" y="-108" width="196" height="206" fill="#a9ddf5"/>
    <path d="M-98 98V50Q-40 10 10 46T98 34V98z" fill="#8fcb7f"/><circle cx="52" cy="-62" r="24" fill="#ffd44d"/><path d="M-76-30a16 16 0 0 1 6-30a24 24 0 0 1 44 0a16 16 0 0 1 4 30z" fill="#fff" stroke="none"/>
    <path d="M0-108V98M-98-6H98" stroke="#fff" stroke-width="14"/><path d="M-98-108H98V98H-98z" fill="none"/><path d="M-130-132H130Q128-60 92-96Q62-60 30-96Q0-60-30-96Q-62-60-92-96Q-128-60-130-132z" fill="#ff8f8f"/><path d="M-136 118H136V138H-136z" fill="#fff"/></g>
  <g transform="translate(834 226)"><path d="M-130 20H130V40H-130z" fill="#c58a50"/><path d="M-104 20V-34Q-104-44-94-44H-44Q-34-44-34-34V20z" fill="#ff9d6c"/><path d="M-110-54H-28V-38H-110z" fill="#e5794a"/>
    <path d="M14 20L2-30H74L62 20z" fill="#fff"/><path d="M38-30Q30-90-4-96Q0-46 38-30Q44-104 86-108Q84-50 38-30Q38-120 30-130Q62-100 38-30" fill="#5fb84e"/><circle cx="106" cy="0" r="19" fill="#e23b2e"/><path d="M106-18q2-12 12-16" fill="none"/></g>`;
const NAPPE = `<clipPath id="nappe"><path d="M-1000 468H2000V1700H-1000z"/></clipPath><path d="M-1000 468H2000V1700H-1000z" fill="#fff" stroke="none"/><path d="M-1000 496H2000M-1000 552H2000M-1000 616H2000M-1000 690H2000M-1000 774H2000M-1000 868H2000M-1000 970H2000" stroke="#ff8f8f" stroke-opacity=".45" stroke-width="26"/>
  <path d="${Array.from({ length: 31 }, (_, i) => `M${500 + (i - 15) * 84} 468L${500 + (i - 15) * 190} 1700`).join('')}" stroke="#ff8f8f" stroke-opacity=".45" stroke-width="30" clip-path="url(#nappe)"/><path d="M-1000 468H2000" stroke-width="5"/>`;

function dresserTable(zone, convive, bras) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  const perso = inviter(convive, ASSISE.x, ASSISE.y, 1.02, bras);
  const nappe = groupe(NAPPE);
  svg.append(groupe(MUR), perso.g, nappe);
  zone.append(svg);
  return { svg, perso, nappe };
}

/** Place d'un contenant sur la table : vu de dessus, il est aplati par la perspective. */
function couvert({ service }, rang) {
  const { base } = CONTENANTS[service];
  return base ? { x: PLACES[rang], y: 648 - base * 0.5, sx: 0.5, sy: 0.5 } : { x: PLACES[rang], y: 590, sx: 0.56, sy: 0.36 };
}
const transformer = ({ x, y, sx, sy }, k = 1) => `translate(${x}px, ${y}px) scale(${sx * k}, ${sy * k})`;

/** Découpe ce que l'enfant a cuisiné en bouchées, de la première à la dernière mangée. */
function decouperEnBouchees({ recette: { bouchees, echelle = 1 }, contenu }) {
  const source = (enfants) => {
    const g = groupe('', { transform: `scale(${echelle})` });
    g.append(...enfants.map((e) => e.cloneNode(true)));
    const entier = creer('g');
    entier.append(g);
    return entier;
  };
  const enfants = [...contenu.childNodes];
  if (bouchees === 'niveau') return [source(enfants)];
  if (bouchees === 'empile') return enfants.map((e) => source([e])).reverse();
  return Array.from({ length: NB_BOUCHEES }, (_, i) => {
    if (bouchees !== 'quartiers') {
      const [a, b] = tranche(i, bouchees / 2, NB_BOUCHEES);
      return decouper(source(enfants), `M${a}-700H${b}V500H${a}z`);
    }
    const point = (k) => [Math.cos((k * Math.PI) / 2) * 400, Math.sin((k * Math.PI) / 2) * 400].join(' ');
    return decouper(source(enfants), `M0 0L${point(i)}A400 400 0 0 1 ${point(i + 1)}z`);
  });
}

/** Passe un objet (serviette, éponge) sous le doigt, sans s'éloigner du centre de plus de `portee` ; les .tache de `cible` s'effacent à son passage. */
function nettoyer(svg, cible, { objet, repos, rayon, points, centre, portee, dessus, passage, terminer }) {
  const outil = groupe(objet, { 'pointer-events': 'none', ...placer(repos.x, repos.y) });
  cible.append(outil);
  const taches = [...cible.querySelectorAll('.tache')];
  const bouger = (doigt) => {
    const k = Math.min(1, portee / (Math.hypot(doigt.x - centre.x, doigt.y - centre.y) || 1));
    const p = { x: centre.x + (doigt.x - centre.x) * k, y: centre.y + (doigt.y - centre.y) * k };
    outil.setAttribute('transform', placer(p.x, p.y).transform);
    passage?.(p, outil);
    for (const t of taches) if (Math.hypot(t.dataset.x - p.x, t.dataset.y - p.y) < rayon) t.classList.add('efface');
  };
  frotter(svg, cible, {
    points, rayon, centre, dessus,
    commencer: () => bouger,
    terminer() {
      taches.forEach((t) => t.classList.add('efface'));
      outil.remove();
      terminer();
    },
  });
}

/** Le repas, puis la bouche à essuyer. plats : [{ recette, contenu, teinte }] */
export function manger(zone, convive, plats, { apres, suite }) {
  const { svg, perso, nappe } = dresserTable(zone, convive);
  const couverts = [];
  let [reste, enBouche] = [plats.length, 0];

  function avaler(element, rang, dernier) {
    const { x, y } = ASSISE;
    element.style.pointerEvents = 'none';
    svg.append(element); // passe devant tout
    element.getBoundingClientRect(); // l'animation doit partir de la position actuelle
    element.style.transform = `translate(${x + BOUCHE.x}px, ${y + BOUCHE.y + 14}px) scale(.1)`;
    perso.expression('ouverte');
    enBouche++;
    apres(470, () => {
      element.remove();
      if (plats[rang].recette.bouchees === 'niveau') sons.lecher();
      else sons.croquer();
      perso.expression('mache');
      if (dernier) {
        const [bx, by, r] = BARBOUILLAGE[rang];
        perso.g.querySelector('.barbouille').insertAdjacentHTML('beforeend',
          `<g class="tache" data-x="${bx}" data-y="${by}" fill="${teinteVisible(plats[rang].teinte)}"><ellipse cx="${bx}" cy="${by}" rx="${r}" ry="${r * 0.72}"/><circle cx="${bx + r}" cy="${by - r * 0.6}" r="${r * 0.3}"/></g>`);
        reste--;
      }
      apres(900, () => {
        enBouche--;
        if (enBouche) return;
        if (reste) {
          perso.expression('sourire');
          return;
        }
        perso.expression('ravi');
        perso.sauter();
        sons.feter();
        apres(1700, essuyer);
      });
    });
  }

  plats.forEach((plat, rang) => {
    const { recette, teinte } = plat;
    const place = couvert(recette, rang);
    const contenant = groupe(CONTENANTS[recette.service].dessin);
    contenant.style.transform = transformer(place);
    const bouchees = decouperEnBouchees(plat).map((contenu) => {
      const g = creer('g', { class: 'part' });
      g.append(contenu);
      g.style.transform = transformer(place);
      return g;
    });
    let prises = 0;
    const croquer = () => {
      if (!bouchees.length) return;
      if (recette.bouchees === 'niveau') {
        prises++;
        bouchees[0].style.transform = transformer(place, niveau(prises));
        const cuilleree = groupe(cuillere(teinte), { class: 'part' });
        cuilleree.style.transform = `translate(${place.x}px, ${place.y - 20}px) scale(.8)`;
        if (prises === NB_BOUCHEES) bouchees.pop().remove();
        avaler(cuilleree, rang, prises === NB_BOUCHEES);
      } else {
        avaler(bouchees.shift(), rang, !bouchees.length);
      }
      if (!bouchees.length) {
        const { lavage, base } = CONTENANTS[recette.service];
        const taches = salir(lavage ?? recette.service, teinteVisible(teinte));
        // Vue de côté, l'assiette est presque plate.
        contenant.insertAdjacentHTML('beforeend', lavage ? `<g transform="translate(0 ${base - 29}) scale(1.1 .1)">${taches}</g>` : taches);
      }
    };
    // Une seule grande cible par plat : viser la bouchée est inutile.
    const cible = creer('rect', { x: place.x - 155, y: 340, width: 310, height: 420, fill: 'transparent' });
    cible.addEventListener('pointerdown', croquer);
    const halo = rang ? [] : [groupe('<circle class="halo" r="60" stroke="none"/>', { 'pointer-events': 'none', ...placer(place.x, 590) })];
    cible.addEventListener('pointerdown', () => halo[0]?.remove(), { once: true });
    svg.append(contenant, ...[...bouchees].reverse(), ...halo); // la première mangée passe devant
    couverts.push(contenant, cible, ...halo);
  });
  svg.append(...couverts.filter((e) => e.localName === 'rect'));

  function essuyer() {
    couverts.forEach((e) => e.remove());
    nappe.remove();
    perso.expression('sourire');
    perso.g.classList.add('vole');
    perso.g.getBoundingClientRect();
    perso.placer(500, 330, 1.75);
    apres(600, () => nettoyer(svg, perso.g, {
      objet: serviette, repos: { x: 178, y: 110 }, rayon: 46, centre: { x: 0, y: 84 }, portee: 190,
      points: grillePoints((x, y) => Math.abs(x) <= 88 && y >= 40 && y <= 130, 30),
      dessus: (p) => Math.hypot(p.x, p.y - 60) <= 240,
      terminer() {
        perso.expression('ravi');
        perso.leverBras(true);
        perso.sauter();
        sons.feter();
        apres(1700, suite);
      },
    }));
  }
}

// --- La vaisselle.
const ROBINET = `<path d="M452 214V128Q452 62 398 62T346 118" fill="none" stroke="#3a3346" stroke-width="44"/><path d="M452 214V128Q452 62 398 62T346 118" fill="none" stroke="#c9d3dd" stroke-width="35"/><path d="M462 200V128Q460 74 404 72" fill="none" stroke="#fff" stroke-width="7"/>
  <path d="M320 112H372V138H320z" fill="#aab6c3"/><path d="M414 196H490V222H414z" fill="#aab6c3"/>
  <g transform="translate(534 180)"><path d="M-44 12H0V28H-44z" fill="#aab6c3"/><circle r="36" fill="#4aa3ea"/><path d="M0-22C14-4 16 2 14 9A14 14 0 0 1-14 9C-16 2-14-4 0-22z" fill="#fff" stroke="none"/></g>`;
const BAC_EVIER = `<path d="M-1000-1000H2000V1700H-1000z" fill="#cfe3ee" stroke="none"/><path d="${CARREAUX}" stroke="#b9d3e1"/><path d="M-1000 150H2000V1700H-1000z" fill="#f0e3cf"/><path d="M-1000 172H2000" stroke="#d9c6a6" stroke-width="6"/>
  <rect x="96" y="192" width="508" height="486" rx="64" fill="#dfe6ed"/><rect x="118" y="214" width="464" height="442" rx="48" fill="#8ccdec"/><path d="M118 300Q180 284 240 300T360 300T480 300T582 300V608Q582 656 534 656H166Q118 656 118 608z" fill="#a9ddf5" stroke="none"/>
  <path d="M150 340q22-14 44 0t44 0M460 620q22-14 44 0t44 0M150 600q18-12 36 0t36 0" fill="none" stroke="#e3f6fd" stroke-width="7"/>`;
const PANIER = `<rect x="652" y="20" width="320" height="660" rx="34" fill="#9fd8cf"/><rect x="672" y="40" width="280" height="620" rx="22" fill="#d9f2ed"/><path d="M712 40V660M762 40V660M812 40V660M862 40V660M912 40V660" stroke="#9fd8cf" stroke-width="10"/><path d="M672 240H952M672 460H952" stroke="#9fd8cf" stroke-width="14"/>`;
const ECLATS = [[-140, -130, 1], [150, -60, 0.8], [30, 150, 1.1], [-60, 20, 0.6]].map(([x, y, t], i) =>
  `<g transform="translate(${x} ${y}) scale(${t})"><path class="eclat" style="animation-delay:${i * 0.2}s" d="M0-46Q6-6 46 0Q6 6 0 46Q-6 6-46 0Q-6-6 0-46z" fill="#fffbe0" stroke="#ffc82e" stroke-width="5"/></g>`).join('');

/** La coupe, vue de côté et plus petite, est agrandie et recentrée. */
const cadrer = (nom) => (nom === 'coupe' ? 'translate(0 -260) scale(1.4)' : 'scale(1)');
const propre = (nom) => `<g transform="${cadrer(nom)}">${CONTENANTS[nom].dessin}</g>${ECLATS}`;
const aLaver = ({ recette: { service } }) => CONTENANTS[service].lavage ?? service;

export function laver(zone, plats, { apres, suite }) {
  const { svg, nouveauPlan } = installerCuisine(zone);
  svg.append(groupe(BAC_EVIER));
  const plan = nouveauPlan(PANIER);
  plan.append(...plats.map((p, i) => groupe(`<g opacity=".3">${CONTENANTS[aLaver(p)].dessin}</g>`, {
    class: 'place', transform: `${placer(EGOUTTOIR[i].x, EGOUTTOIR[i].y, EGOUTTOIR[i].echelle).transform} ${cadrer(aLaver(p))}` })));
  const jet = groupe('<path d="M346 138V470" stroke="#5db9ea" stroke-width="40"/><path class="jet" d="M346 138V470" stroke="#dff4fd" stroke-width="18"/>', { 'pointer-events': 'none' });
  const robinet = groupe(`<rect x="290" y="20" width="310" height="230" fill="transparent" stroke="none"/>${ROBINET}`, { 'aria-label': 'Robinet' });
  svg.append(robinet);

  function savonner(rang) {
    const nom = aLaver(plats[rang]);
    const objet = groupe(`<g transform="${cadrer(nom)}">${CONTENANTS[nom].dessin}${salir(nom, teinteVisible(plats[rang].teinte))}</g>`, placer(EVIER.x, EVIER.y, EVIER.echelle));
    const cible = objet.firstChild;
    robinet.before(objet);
    const coupe = nom === 'coupe';
    const milieu = { x: 0, y: coupe ? 180 : 0 };
    let dernier = { x: 999, y: 999 };
    nettoyer(svg, cible, {
      objet: eponge, repos: { x: coupe ? 120 : 190, y: milieu.y + 130 }, rayon: coupe ? 50 : 72, centre: milieu, portee: coupe ? 170 : 270,
      points: grillePoints(CONTENANTS[nom].dedans, coupe ? 24 : 40, 280),
      dessus: (p) => Math.abs(p.x) <= 340 && Math.abs(p.y - milieu.y) <= 340, // tout l'évier
      passage(p, outil) {
        if (Math.hypot(p.x - dernier.x, p.y - dernier.y) < 34) return;
        dernier = p;
        sons.mousser();
        for (let i = 0; i < 3; i++) {
          const g = groupe('', placer(p.x + (Math.random() - 0.5) * 90, p.y + (Math.random() - 0.5) * 80));
          g.innerHTML = `<g class="mousse">${bulleDeMousse(10 + Math.random() * 17)}</g>`;
          outil.before(g);
        }
      },
      terminer: () => rincer(rang, objet),
    });
  }

  function rincer(rang, objet) {
    const halo = groupe('<circle class="halo" r="56" stroke="none"/>', { 'pointer-events': 'none', ...placer(534, 180) });
    svg.append(halo);
    robinet.addEventListener('pointerdown', () => {
      halo.remove();
      sons.couler();
      robinet.before(jet);
      objet.querySelectorAll('.mousse').forEach((m) => m.classList.add('rincee'));
      apres(1500, () => {
        jet.remove();
        objet.remove();
        sons.reussir();
        ranger(rang);
      });
    }, { once: true });
  }

  function ranger(rang) {
    const nom = aLaver(plats[rang]);
    const but = EGOUTTOIR[rang];
    const halo = groupe('<circle class="halo" r="80" stroke="none"/>', { 'pointer-events': 'none', ...placer(but.x, but.y) });
    plan.append(halo);
    ajouterPiece(svg, {
      contenu: groupe(propre(nom), { transform: `scale(${EVIER.echelle})` }),
      l: 400, h: 400,
      place: { x: EVIER.x, y: EVIER.y, echelle: 1 },
      lacher(x) {
        if (!surEgouttoir(x)) return false;
        halo.remove();
        plan.append(groupe(propre(nom), placer(but.x, but.y, but.echelle)));
        sons.reussir();
        if (rang + 1 < plats.length) apres(500, () => savonner(rang + 1));
        else apres(1300, suite);
        return true;
      },
    });
  }

  savonner(0);
}

/** Tout est propre : le convive applaudit. */
export function saluer(zone, convive, plats, { apres, suite }) {
  const { svg, perso } = dresserTable(zone, convive, true);
  perso.expression('ravi');
  perso.sauter();
  plats.forEach((p, rang) => {
    const nom = aLaver(p);
    const g = groupe(CONTENANTS[nom].dessin + (nom === 'coupe' ? `<g transform="translate(0 190) scale(.8)">${ECLATS}</g>` : ECLATS));
    g.style.transform = transformer(couvert({ service: nom }, rang));
    svg.append(g);
  });
  sons.feter();
  confettis(svg, apres);
  apres(4500, suite);
}
