// Les gestes de la cuisine, enchaînés par les recettes (voir recettes.js).
// Un geste : (cuisine, etape, suite) ; il prépare `cuisine.contenu` puis appelle suite().
// cuisine : { svg, contenu, apres, poste(contenant), nouveauPlan(), retirerPlan(), regarder(), convive, teinte }
import { sons } from '../../core/audio.js';
import {
  auHasard, confettis, decouper, flamme, frotter, groupe, peindreAuDoigt, placer, proposerBols, remplirBac, suivreDoigts,
} from '../../core/cuisine/scene.js';
import { PLAN } from '../../core/cuisine/logique.js';
import { creer } from '../../core/dessin.js';
import {
  CENTRE, disque, ecarter, grillePoints, hauteurBoule, hauteurCouche, NB_COUPS, placeBougie, poserDans, poserDecor,
  poserGarniture, remuer, surBurger, surGlace, TOUR, tranche,
} from './logique.js';
import { BOUGIE, dessinBougie } from './sucre.js';
import { CONTENANTS, couteau, cuillereEnBois } from './vaisselle.js';
import { dessinerBonhomme } from './bonhommes.js';

const DOIGT = 48; // rayon étalé par le doigt
const MAX_GARNITURES = 40;
const MAX_PAR_BOULE = 8;
const PANNEAU = { x: 812, y: 340, echelle: 0.62 }; // récipient posé sur le plan de travail
const CUISSON = 3500;
const HAUTEUR_BOUGIE = 40; // du dessus de l'étage au centre de la bougie
const COULEURS_BOUGIES = ['#e23b2e', '#2f7de1', '#3fa653', '#8e62c9', '#ff8a2b'];

// Joyeux anniversaire (domaine public) : [fréquence, temps].
const [SOL, LA, SI, DO, RE, MI, FA, SOL2] = [392, 440, 494, 523, 587, 659, 698, 784];
const CHANSON = [
  [SOL, 0.75], [SOL, 0.25], [LA, 1], [SOL, 1], [DO, 1], [SI, 2],
  [SOL, 0.75], [SOL, 0.25], [LA, 1], [SOL, 1], [RE, 1], [DO, 2],
  [SOL, 0.75], [SOL, 0.25], [SOL2, 1], [MI, 1], [DO, 1], [SI, 1], [LA, 2],
  [FA, 0.75], [FA, 0.25], [MI, 1], [DO, 1], [RE, 1], [DO, 2],
];
const TEMPS = 420; // ms

const BRIQUES = [[-240, -60], [-190, -150], [-270, 60], [-262, 170], [190, -165], [225, -70], [235, 50], [228, 160], [-60, -215], [40, -200]]
  .map(([x, y]) => `<rect x="${x}" y="${y}" width="44" height="22" rx="5" fill="#c25f3d" stroke="none"/>`).join('');
/** Four à bois autour de l'origine, environ 600 x 560. */
const FOUR = `<path d="M-45-230v-80h90v80z" fill="#b9573a"/><path d="M-58-324h116v24H-58z" fill="#8f4230"/>
  <path d="M-300 240V-10C-300-170-150-245 0-245S300-170 300-10V240z" fill="#df8058"/>${BRIQUES}
  <path d="M-205 180V20C-205-90-110-135 0-135S205-90 205 20V180z" fill="#3b2733"/>
  <path d="M-196 180V120Q0 70 196 120V180z" fill="#7a3426" stroke="none"/>
  ${flamme(-145, 128, 1.15)}${flamme(145, 128, 1.15)}${flamme(-60, 100, 0.9)}${flamme(55, 100, 1)}
  <path d="M-250 180h500v34h-500z" fill="#c9ced6"/>`;

export const vapeur = () => groupe([-80, 0, 80].map((x) =>
  `<path class="vapeur" d="M${x} 0q-26-32 0-64t0-64" fill="none" stroke="#fff" stroke-width="14" stroke-opacity=".7"/>`).join(''), { 'pointer-events': 'none' });

/** Bouton de suite d'un bac : la tête du convive, à qui l'on porte le plat. */
const tete = ({ convive }) => `<g class="suite-tete" transform="translate(0 6) scale(.36)">${dessinerBonhomme(convive, 'ouverte').replace(/<g class="corps">[\s\S]*?(?=<g class="tete">)/, '')}</g>`;
const bouton = (cuisine, { suivante }) => {
  if (suivante === 'enfourner') return `<g transform="translate(0 6) scale(.2)">${FOUR}</g>`;
  if (suivante === 'souffler') return `<g transform="translate(0 16)">${dessinBougie('#e23b2e')}${flamme(0, -40, 0.4)}</g>`;
  if (suivante === 'remuer') return `<g transform="translate(-26 -28) scale(.36)">${cuillereEnBois}</g>`;
  return tete(cuisine);
};

/** Le doigt est-il sur la préparation ? Toute la partie gauche de l'écran convient. */
const surPreparation = (p) => Math.abs(p.x) <= PLAN.x - CENTRE.x && Math.abs(p.y) <= 340;

// --- Couper : chaque toucher donne un coup de couteau, puis les morceaux sautent dans le récipient.
function couper(cuisine, { aliments, vers }, suite) {
  const { svg, contenu, apres, poste, nouveauPlan } = cuisine;
  poste('planche');
  const plan = nouveauPlan();
  plan.append(groupe(CONTENANTS[vers].dessin, placer(PANNEAU.x, PANNEAU.y, PANNEAU.echelle)), contenu);
  contenu.setAttribute('transform', placer(PANNEAU.x, PANNEAU.y, PANNEAU.echelle).transform);
  let tombes = 0;

  function presenter(rang) {
    if (rang === aliments.length) {
      apres(500, suite);
      return;
    }
    const { nom, dessin, morceau, l } = aliments[rang];
    const entier = groupe(dessin);
    const scene = groupe('', { 'aria-label': nom, ...placer(CENTRE.x, CENTRE.y) });
    const tranches = Array.from({ length: NB_COUPS + 1 }, (_, i) => {
      const [a, b] = tranche(i, l);
      const g = creer('g', { class: 'tranche' });
      g.append(decouper(entier, `M${a}-260H${b}V260H${a}z`));
      return g;
    });
    const aliment = creer('g', { class: 'apparait' });
    aliment.append(...tranches);
    const lame = groupe('', { 'pointer-events': 'none' });
    const cible = creer('rect', { x: -262, y: -300, width: 524, height: 600, fill: 'transparent', stroke: 'none' });
    scene.append(aliment, lame, groupe('<circle class="halo" r="70" stroke="none"/>', { 'pointer-events': 'none' }), cible);
    svg.append(scene);

    let coups = 0;
    cible.addEventListener('pointerdown', () => {
      if (coups === NB_COUPS) return;
      scene.querySelector('.halo')?.parentNode.remove();
      coups++;
      sons.couper();
      tranches.forEach((g, i) => { g.style.transform = `translateX(${ecarter(i, coups)}px)`; });
      const x = tranche(coups, l)[0] + (ecarter(coups, coups) + ecarter(coups - 1, coups)) / 2;
      lame.innerHTML = `<g transform="translate(${x} -140)"><g class="hache">${couteau}</g></g>`;
      if (coups === NB_COUPS) apres(550, () => verser(scene, tranches, morceau, l, rang));
    });
  }

  function verser(scene, tranches, morceau, l, rang) {
    scene.remove();
    tranches.forEach((_, i) => {
      const depart = { x: CENTRE.x + ((i + 0.5) / tranches.length) * 2 * l - l + ecarter(i, NB_COUPS), y: CENTRE.y };
      const [a, r] = [tombes * 2.4, 138 * Math.sqrt((tombes + 0.5) / (aliments.length * tranches.length))];
      tombes++;
      const but = { x: Math.cos(a) * r, y: Math.sin(a) * r, angle: tombes * 70 };
      const g = groupe(morceau, { class: 'vole', 'pointer-events': 'none' });
      g.style.transform = `translate(${depart.x}px, ${depart.y}px) scale(1.5)`;
      svg.append(g);
      apres(60 + i * 110, () => {
        g.style.transform = `translate(${PANNEAU.x + but.x * PANNEAU.echelle}px, ${PANNEAU.y + but.y * PANNEAU.echelle}px) scale(${1.3 * PANNEAU.echelle}) rotate(${but.angle}deg)`;
      });
      apres(580 + i * 110, () => {
        g.remove();
        contenu.append(groupe(morceau, placer(but.x, but.y, 1.3, but.angle)));
        sons.prendre();
      });
    });
    apres(1100, () => presenter(rang + 1));
  }

  presenter(0);
}

// --- Remuer : le contenu tourne avec le doigt, et change peu à peu.
function melanger(cuisine, { dans, fond, dessous = '', dessus = '', donne }, suite) {
  const { svg, contenu, apres, poste, nouveauPlan, regarder } = cuisine;
  poste(dans);
  nouveauPlan();
  regarder();
  if (fond) contenu.innerHTML = fond;
  const tourne = creer('g');
  tourne.append(...contenu.childNodes);
  const final = creer('g', { opacity: 0 });
  final.innerHTML = dessus;
  tourne.append(final);
  const liquide = creer('g');
  liquide.innerHTML = dessous;
  contenu.append(liquide, tourne);
  const cuillere = groupe(cuillereEnBois, { 'pointer-events': 'none', ...placer(CENTRE.x + 60, CENTRE.y + 40) });
  svg.append(cuillere);

  let [chemin, angle] = [0, 0];
  const arreter = suivreDoigts(svg, contenu, {
    dessus: surPreparation,
    commencer: () => (p, avant) => {
      const pas = remuer(avant, p);
      chemin += pas.longueur;
      angle += pas.angle;
      const bout = poserDans(p.x, p.y, 150) ?? p;
      if (Math.hypot(bout.x, bout.y) <= 150.5) cuillere.setAttribute('transform', placer(CENTRE.x + bout.x, CENTRE.y + bout.y).transform);
      tourne.setAttribute('transform', `rotate(${angle.toFixed(1)})`);
      final.setAttribute('opacity', Math.min(1, chemin / TOUR));
      if (chemin < TOUR) return;
      arreter();
      sons.reussir();
      apres(500, () => {
        cuillere.remove();
        if (donne) contenu.innerHTML = donne;
        suite();
      });
    },
  });
}

// --- Étaler une sauce, une crème ou de la pâte sur une forme.
let etalages = 0;
function etaler(cuisine, { dans, fond, trace, sur, couleurs, centre, ajoute }, suite) {
  const { svg, contenu, apres, poste, nouveauPlan, regarder } = cuisine;
  poste(dans);
  const plan = nouveauPlan();
  let couleur = couleurs[0][1];
  if (couleurs.length > 1) proposerBols(plan, couleurs, (c) => { couleur = c; });
  else regarder();
  if (fond) contenu.innerHTML = fond;
  const id = `etalage-${etalages++}`;
  contenu.append(groupe(`<clipPath id="${id}"><path d="${trace}"/></clipPath><g clip-path="url(#${id})" fill="none" stroke-width="${DOIGT * 2}"></g>`));
  const calque = contenu.lastChild.lastChild;
  if (!fond) calque.before(groupe(`<path d="${trace}" fill="#fff" fill-opacity=".35" stroke-dasharray="4 16" stroke="#fff" stroke-width="7"/>`, { class: 'guide' }));
  frotter(svg, contenu, {
    points: grillePoints(sur), rayon: DOIGT, centre,
    dessus: surPreparation,
    commencer: (p) => peindreAuDoigt(calque, () => couleur)(p),
    terminer() {
      calque.prepend(creer('path', { d: trace, fill: couleur, stroke: 'none', class: 'apparait' }));
      contenu.querySelector('.guide')?.remove();
      if (ajoute) contenu.append(groupe(ajoute, { class: 'apparait' }));
      cuisine.teinte = couleur;
      apres(800, suite);
    },
  });
}

/** Brins de fromage autour d'un point, en tracé SVG. */
function brins({ x, y }, nombre, rayon, limite) {
  let d = '';
  for (let i = 0; i < nombre; i++) {
    const [a, r, sens] = [Math.random() * 6.3, Math.sqrt(Math.random()) * rayon, Math.random() * 6.3];
    const [bx, by] = [x + Math.cos(a) * r, y + Math.sin(a) * r];
    if (Math.hypot(bx, by) > limite) continue;
    d += `M${bx.toFixed(0)} ${by.toFixed(0)}l${(Math.cos(sens) * 24).toFixed(0)} ${(Math.sin(sens) * 24).toFixed(0)}`;
  }
  return d;
}

// --- Semer du fromage râpé en frottant.
function semer(cuisine, { dans, rayon }, suite) {
  const { svg, contenu, apres, poste, nouveauPlan, regarder } = cuisine;
  poste(dans);
  nouveauPlan();
  regarder();
  contenu.append(groupe('<path fill="none" stroke="#f0c050" stroke-width="10"/><path fill="none" stroke="#fff0b8" stroke-width="6"/>', { class: 'fromage' }));
  const fromage = contenu.lastChild;
  const ajouter = (d) => {
    for (const trace of fromage.children) trace.setAttribute('d', (trace.getAttribute('d') ?? '') + d);
  };
  const limite = rayon - 14;
  frotter(svg, contenu, {
    points: grillePoints(disque(rayon - 10)), rayon: DOIGT,
    dessus: surPreparation,
    commencer(depart) {
      ajouter(brins(depart, 5, DOIGT, limite));
      let reste = 0;
      return (q, avant) => {
        const longueur = Math.hypot(q.x - avant.x, q.y - avant.y);
        for (let l = 18 - reste; l <= longueur; l += 18) {
          const t = l / longueur;
          ajouter(brins({ x: avant.x + (q.x - avant.x) * t, y: avant.y + (q.y - avant.y) * t }, 2, DOIGT, limite));
        }
        reste = (reste + longueur) % 18;
      };
    },
    terminer(nus) {
      nus.forEach((p) => ajouter(brins(p, 2, 26, limite)));
      apres(700, suite);
    },
  });
}

// --- Garnir : glisser autant d'ingrédients qu'on veut.
/** Bac dont chaque ingrédient est posé par deposer(ingredient, x, y), relatif au centre de la préparation. */
const bac = (cuisine, etape, deposer, suite) => remplirBac(cuisine.nouveauPlan(), {
  ingredients: etape.ingredients ?? etape.couches,
  poser: (ingredient, x, y) => deposer(ingredient, x - CENTRE.x, y - CENTRE.y),
  bouton: etape.chapeau ? `<g transform="translate(0 20) scale(.32)">${etape.chapeau}</g>` : bouton(cuisine, etape),
  suite,
});

function garnir(cuisine, etape, suite) {
  const { contenu, poste } = cuisine;
  poste(etape.dans);
  if (etape.fond) contenu.innerHTML = etape.fond;
  let poses = 0;
  bac(cuisine, etape, ({ dessin }, x, y) => {
    const ou = poserDans(x, y, etape.rayon);
    if (!ou || poses >= MAX_GARNITURES) return false;
    poses++;
    contenu.append(groupe(dessin, placer(ou.x, ou.y, etape.taille ?? 1, Math.random() * 50 - 25)));
    return true;
  }, suite);
}

// --- Retourner à la poêle : deux touchers, un par face.
function retourner(cuisine, { cru, cuit, donne }, suite) {
  const { svg, contenu, apres, poste, nouveauPlan, regarder } = cuisine;
  poste('poele');
  nouveauPlan();
  regarder();
  contenu.innerHTML = `<g class="aliment">${cru}</g>`;
  const aliment = contenu.firstChild;
  const invitation = () => {
    const g = groupe('<circle class="halo" r="70" stroke="none"/>', { 'pointer-events': 'none' });
    contenu.append(g);
    return g;
  };
  let halo = invitation();
  const fumee = vapeur();
  fumee.setAttribute('transform', placer(CENTRE.x, CENTRE.y - 40).transform);
  svg.append(fumee);
  sons.gresiller();
  let [faces, occupe] = [0, false];
  const cible = creer('rect', { x: CENTRE.x - 255, y: CENTRE.y - 300, width: 510, height: 600, fill: 'transparent' });
  svg.append(cible);
  cible.addEventListener('pointerdown', () => {
    if (occupe) return;
    occupe = true;
    faces++;
    halo.remove();
    sons.souffler();
    aliment.classList.add('retourne');
    apres(300, () => { aliment.innerHTML = cuit; });
    apres(620, () => {
      aliment.classList.remove('retourne');
      sons.gresiller();
      if (faces < 2) {
        halo = invitation();
        occupe = false;
        return;
      }
      sons.reussir();
      apres(700, () => {
        cible.remove();
        fumee.remove();
        contenu.innerHTML = donne;
        suite();
      });
    });
  });
}

// --- Cuire la pizza au four : on regarde.
function enfourner(cuisine, { croute, dorures, fondu }, suite) {
  const { svg, contenu, apres, poste, retirerPlan } = cuisine;
  poste(null);
  retirerPlan();
  sons.gresiller();
  const four = groupe(FOUR, placer(550, 375));
  contenu.setAttribute('transform', 'translate(0 142) scale(.68 .2)');
  four.append(contenu);
  svg.append(four);
  apres(CUISSON, () => {
    svg.append(contenu);
    four.remove();
    const bord = contenu.querySelector('.croute');
    bord.setAttribute('fill', croute);
    bord.insertAdjacentHTML('afterend', dorures);
    contenu.querySelector('.fromage').insertAdjacentHTML('beforeend', fondu);
    suite();
  });
}

// --- Empiler les couches du burger, puis le pain.
function empiler(cuisine, etape, suite) {
  const { contenu, apres, poste } = cuisine;
  poste(etape.dans);
  let n = 0;
  bac(cuisine, etape, ({ profil }, x, y) => {
    if (!surBurger(x, y, n)) return false;
    contenu.append(groupe(profil, placer(0, hauteurCouche(n))));
    n++;
    return true;
  }, () => {
    const chapeau = groupe('', placer(0, hauteurCouche(n)));
    chapeau.append(groupe(etape.chapeau, { class: 'apparait' }));
    contenu.append(chapeau);
    sons.reussir();
    apres(700, suite);
  });
}

// --- Empiler les boules de glace dans la coupe.
function glacer(cuisine, etape, suite) {
  const { contenu, poste } = cuisine;
  poste(etape.dans);
  const boules = [];
  bac(cuisine, etape, (element, x, y) => {
    if (element.parfum) {
      if (!surGlace(x, y, boules.length)) return false;
      boules.push(groupe(element.dessin, placer(0, hauteurBoule(boules.length))));
      contenu.append(boules.at(-1));
      return true;
    }
    const place = poserGarniture(element, x, y, boules.length);
    if (!place) return false;
    const boule = boules[place.boule];
    if (boule.querySelectorAll('.garniture').length >= MAX_PAR_BOULE) return false;
    const g = groupe(element.dessin, { class: 'garniture', ...placer(place.x, place.y) });
    // Ce qui se plante au sommet passe derrière la boule : il a l'air enfoncé dedans.
    if (element.sommet && element.nom !== 'chantilly') boule.prepend(g);
    else boule.append(g);
    return true;
  }, suite);
}

// --- Gâteau : décors et bougies, puis souffler.
function poserBougie(cuisine, x, y) {
  const place = placeBougie(x, y, cuisine.bougies);
  if (!place) return false;
  cuisine.bougies.push(place);
  cuisine.contenu.append(groupe(dessinBougie(auHasard(COULEURS_BOUGIES)), { class: 'bougie', ...placer(place.x, place.y - HAUTEUR_BOUGIE) }));
  return true;
}

function decorer(cuisine, etape, suite) {
  const { contenu, poste } = cuisine;
  poste(etape.dans);
  cuisine.bougies = [];
  let poses = 0;
  bac(cuisine, etape, (decor, x, y) => {
    if (decor === BOUGIE) return poserBougie(cuisine, x, y);
    const place = poserDecor(x, y);
    if (!place || poses >= MAX_GARNITURES) return false;
    poses++;
    contenu.append(groupe(decor.dessin, placer(place.x, place.y, 0.8, Math.random() * 30 - 15)));
    return true;
  }, suite);
}

function souffler(cuisine, etape, suite) {
  const { svg, contenu, apres, poste, retirerPlan, regarder } = cuisine;
  retirerPlan();
  if (!cuisine.bougies.length) poserBougie(cuisine, 0, -130); // pas de fête sans bougie
  svg.append(creer('rect', { x: -1000, y: -1000, width: 3000, height: 2700, fill: '#1b1b4a', 'fill-opacity': 0.62, class: 'nuit' }));
  poste(etape.dans); // repasse devant la nuit
  const perso = regarder();
  perso.expression('ravi');

  let reste = cuisine.bougies.length;
  let debut = 0;
  for (const [frequence, temps] of CHANSON) {
    apres(300 + debut * TEMPS, () => { if (reste) sons.chanter(frequence, (temps * TEMPS * 0.95) / 1000); });
    debut += temps;
  }
  cuisine.bougies.forEach(({ x, y }) => {
    const feu = groupe(`<circle r="58" cy="-20" fill="#ffd44d" fill-opacity=".28" stroke="none"/>${flamme(0, 4, 0.5)}
      <circle r="46" cy="-15" fill="transparent" stroke="none"/>`, { class: 'feu', ...placer(x, y - HAUTEUR_BOUGIE - 42) });
    feu.addEventListener('pointerdown', () => {
      feu.style.pointerEvents = 'none';
      feu.innerHTML = '<path class="vapeur" d="M0 0q-12-16 0-32t0-32" fill="none" stroke="#fff" stroke-width="8" stroke-opacity=".8"/>';
      sons.souffler();
      reste--;
      if (reste) return;
      apres(700, () => {
        svg.querySelector('.nuit').remove();
        sons.feter();
        confettis(svg, apres);
      });
      apres(2600, () => {
        contenu.querySelectorAll('.feu, .bougie').forEach((e) => e.remove());
        suite();
      });
    });
    contenu.append(feu);
  });
}

export const GESTES = { couper, remuer: melanger, etaler, semer, garnir, retourner, enfourner, empiler, glacer, decorer, souffler };
