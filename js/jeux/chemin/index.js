import { crier, sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { creer, dessinerSujet } from '../../core/dessin.js';
import { themes } from '../../core/sujets/index.js';
import { TOLERANCE, avancer } from './logique.js';
import { parcours } from './parcours.js';

const PAS = 6;
const ECHELLE = 0.3;
const tousSujets = themes.flatMap((t) => t.sujets);

const arbre = '<ellipse cy="24" rx="30" ry="8" fill="#000" fill-opacity=".12"/><path d="M-6 24v-26h12v26z" fill="#9a6238"/><circle cy="-20" r="28" fill="#4f9e4a"/><circle cx="-9" cy="-28" r="10" fill="#6db863"/>';
const fleur = '<circle cx="-7" r="7" fill="#fff"/><circle cx="7" r="7" fill="#fff"/><circle cy="-7" r="7" fill="#fff"/><circle cy="7" r="7" fill="#fff"/><circle r="5" fill="#ffc82e"/>';
const caillou = '<ellipse rx="22" ry="14" fill="#b08248"/><ellipse cx="-5" cy="-4" rx="9" ry="4" fill="#c79a60"/>';
const vague = '<path d="M-26 0q13-14 26 0t26 0" fill="none" stroke="#d8f1ff" stroke-width="7" stroke-linecap="round"/>';
const etoile = '<path d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ffe9a8"/>';
const FONDS = {
  herbe: { sol: '#a5d99b', route: '#7d8794', trace: '#ffc82e', decors: [arbre, fleur, arbre, fleur, fleur] },
  terre: { sol: '#e3bd88', route: '#a87b45', trace: '#ffc82e', decors: [caillou, fleur, caillou] },
  mer: { sol: '#7fcbe6', route: '#b9e6f5', trace: '#2f7de1', decors: [vague] },
  espace: { sol: '#2b2f55', route: '#4b5187', trace: '#ffc82e', decors: [etoile] },
};

function dessinerDecors(points, decors) {
  const g = creer('g');
  let n = 0;
  for (let y = 60; y < 700; y += 95) {
    for (let x = 40; x < 1000; x += 105) {
      // Décalage régulier pour casser la grille, sans jamais mordre sur la route.
      const [px, py] = [x + ((n * 37) % 50) - 25, y + ((n * 53) % 40) - 20];
      n++;
      if (px < 100 && py < 190) continue; // boutons de navigation
      if (points.some((p) => Math.hypot(p.x - px, p.y - py) < 92)) continue;
      const decor = creer('g', { transform: `translate(${px} ${py})` });
      decor.innerHTML = decors[n % decors.length];
      g.append(decor);
    }
  }
  return g;
}

/** Scène complète ; `placer(i)` déplace le sujet au point i du chemin. */
function dessinerScene(svg, { sujet: nom, fond, trace, but }) {
  const sujet = tousSujets.find((s) => s.nom === nom);
  const couleurs = FONDS[fond];
  const route = creer('path', { d: trace });
  const longueur = route.getTotalLength();
  const points = Array.from({ length: Math.floor(longueur / PAS) + 1 }, (_, i) => route.getPointAtLength(i * PAS));
  const arrivee = points.at(-1);

  const ligne = (attributs) => creer('path', { d: trace, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...attributs });
  const parcouru = ligne({ stroke: couleurs.trace, 'stroke-width': 22, 'stroke-dasharray': `${longueur} ${longueur}` });
  const objectif = creer('g', { transform: `translate(${arrivee.x} ${arrivee.y - 20}) scale(1.05)`, stroke: '#3a3346', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  objectif.innerHTML = but;
  const mobile = creer('g');
  mobile.append(dessinerSujet(sujet));

  svg.append(
    creer('rect', { x: -1000, y: -1500, width: 3000, height: 3700, fill: couleurs.sol }),
    dessinerDecors(points, couleurs.decors),
    ligne({ stroke: '#000', 'stroke-opacity': 0.12, 'stroke-width': 104 }),
    ligne({ stroke: couleurs.route, 'stroke-width': 92 }),
    ligne({ stroke: '#fff', 'stroke-opacity': 0.8, 'stroke-width': 7, 'stroke-dasharray': '26 24' }),
    parcouru, objectif, mobile,
  );

  // Les véhicules et animaux ont les pieds sur la route ; ceux qui nagent ou volent y sont centrés.
  const pied = ['mer', 'espace'].includes(fond) ? 250 : 400;
  let sens = 1;
  const placer = (i) => {
    const p = points[i];
    const suivant = points[Math.min(points.length - 1, i + 8)];
    if (Math.abs(suivant.x - p.x) > 12) sens = Math.sign(suivant.x - p.x);
    mobile.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${ECHELLE * sens} ${ECHELLE}) translate(-500 ${-pied})`);
    parcouru.setAttribute('stroke-dashoffset', i === 0 ? longueur + 30 : longueur - i * PAS);
  };
  placer(0);
  return { sujet, points, objectif, mobile, placer };
}

function apercu(etape) {
  const svg = creer('svg', { viewBox: '0 -150 1000 1000' });
  dessinerScene(svg, etape);
  return svg;
}

function jouer(zone, { etape }, { apres, finir }) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  zone.append(svg);
  const { sujet, points, objectif, mobile, placer } = dessinerScene(svg, etape);

  // Halo qui bat autour du sujet : « pose ton doigt ici ».
  const halo = creer('circle', { cx: points[0].x, cy: points[0].y - 30, r: 96, class: 'halo' });
  svg.insertBefore(halo, mobile);

  let indice = 0;
  let doigt = null;
  const position = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());

  function suivre(e) {
    for (const etapeDoigt of e.getCoalescedEvents?.().concat(e) ?? [e]) {
      const { x, y } = position(etapeDoigt);
      const suivant = avancer(points, indice, x, y, PAS);
      if (suivant === indice) continue;
      indice = suivant;
      halo.remove();
    }
    placer(indice);
    // Les derniers centimètres sont offerts.
    if (indice * PAS >= (points.length - 1) * PAS - 50) arriver();
  }

  function arriver() {
    doigt = null;
    indice = points.length - 1;
    svg.style.pointerEvents = 'none';
    // Le sujet s'arrête à côté du but, pas dessus.
    placer(Math.max(0, indice - Math.round(125 / PAS)));
    if (etape.fini) objectif.innerHTML = etape.fini;
    objectif.classList.add('arrive');
    sons.feter();
    apres(700, () => crier(sujet));
    apres(3800, finir);
  }

  svg.addEventListener('pointerdown', (e) => {
    if (doigt !== null) return;
    const { x, y } = position(e);
    // On attrape le sujet sur la route ou sur son dessin, juste au-dessus.
    if (Math.hypot(points[indice].x - x, points[indice].y - 40 - y) > TOLERANCE + 30) return;
    doigt = e.pointerId;
    svg.setPointerCapture(doigt);
    sons.prendre();
  });
  svg.addEventListener('pointermove', (e) => {
    if (e.pointerId === doigt) suivre(e);
  });
  for (const type of ['pointerup', 'pointercancel']) {
    svg.addEventListener(type, (e) => { if (e.pointerId === doigt) doigt = null; });
  }
}

const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#a5d99b"/>
  <path d="M34 164C60 60 90 60 104 110S150 150 166 44" fill="none" stroke="#7d8794" stroke-width="36" stroke-linecap="round"/>
  <path d="M34 164C60 60 90 60 104 110S150 150 166 44" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 12"/>
  <circle cx="34" cy="164" r="17" fill="#e23b2e" stroke="#fff" stroke-width="6"/><path d="M166 50V14l26 11-26 11" fill="#ffc82e" stroke="#3a3346" stroke-width="5" stroke-linejoin="round"/></svg>`;

export const chemin = {
  id: 'chemin',
  nom: 'Le chemin',
  icone,
  demarrer: jeuAvecChoix({
    options: parcours.map((etape) => ({ nom: etape.sujet, etape, image: () => apercu(etape) })),
    jouer,
  }),
};
