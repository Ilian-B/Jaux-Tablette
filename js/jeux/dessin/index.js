import { sons } from '../../core/audio.js';
import { jeuAvecChoix, parTheme } from '../../core/choix.js';
import { creer, dessinerSujet, vignette } from '../../core/dessin.js';
import { dire } from '../../core/voix.js';
import { FEUILLE, versFeuille } from './logique.js';

const COULEURS = [
  ['rouge', '#e23b2e'], ['orange', '#ff8a2b'], ['jaune', '#ffc82e'], ['vert', '#3fa653'],
  ['bleu', '#2f7de1'], ['violet', '#8e62c9'], ['rose', '#f58fb0'], ['marron', '#9a6238'],
  ['noir', '#2d3440'], ['blanc', '#ffffff'],
];
const TRAIT = 34;

/** Installe la feuille et la palette. annuler() défait le dernier geste. */
function installerAtelier(zone, feuille, annuler) {
  const atelier = document.createElement('div');
  atelier.className = 'atelier';
  const palette = document.createElement('div');
  palette.className = 'palette';
  const choix = { couleur: COULEURS[0][1] };

  for (const [nom, couleur] of COULEURS) {
    const pot = document.createElement('button');
    pot.className = 'pot';
    pot.style.background = couleur;
    pot.setAttribute('aria-label', nom);
    pot.classList.toggle('choisi', couleur === choix.couleur);
    pot.addEventListener('pointerdown', () => {
      choix.couleur = couleur;
      palette.querySelector('.choisi').classList.remove('choisi');
      pot.classList.add('choisi');
      dire(nom);
    });
    palette.append(pot);
  }

  const defaire = document.createElement('button');
  defaire.className = 'defaire';
  defaire.setAttribute('aria-label', 'Annuler');
  defaire.innerHTML = '<svg viewBox="0 0 48 48"><path d="M18 8 6 20l12 12M7 20h20a11 11 0 0 1 0 22h-9" fill="none" stroke="#2f7de1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  defaire.addEventListener('click', annuler);
  palette.append(defaire);

  feuille.classList.add('feuille');
  atelier.append(feuille, palette);
  zone.append(atelier);
  return choix;
}

function dessinLibre(zone) {
  const toile = document.createElement('canvas');
  toile.width = FEUILLE.l;
  toile.height = FEUILLE.h;
  const ctx = toile.getContext('2d');
  ctx.lineWidth = TRAIT;
  ctx.lineCap = 'round';

  const traits = []; // conservés pour pouvoir annuler
  const enCours = new Map(); // un trait par doigt

  const segment = (couleur, a, b) => {
    ctx.strokeStyle = couleur;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  const redessiner = () => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, FEUILLE.l, FEUILLE.h);
    for (const { couleur, points } of traits) {
      points.forEach((p, i) => segment(couleur, points[Math.max(0, i - 1)], p));
    }
  };

  const choix = installerAtelier(zone, toile, () => {
    enCours.clear();
    traits.pop();
    redessiner();
  });

  toile.addEventListener('pointerdown', (e) => {
    const p = versFeuille(toile.getBoundingClientRect(), e.clientX, e.clientY);
    const trait = { couleur: choix.couleur, points: [p] };
    traits.push(trait);
    enCours.set(e.pointerId, trait);
    segment(trait.couleur, p, p);
    toile.setPointerCapture(e.pointerId);
  });
  toile.addEventListener('pointermove', (e) => {
    const trait = enCours.get(e.pointerId);
    if (!trait) return;
    const cadre = toile.getBoundingClientRect();
    // Points intermédiaires, pour des courbes lisses quand le doigt va vite.
    const etapes = e.getCoalescedEvents?.() ?? [];
    for (const etape of etapes.length ? etapes : [e]) {
      const p = versFeuille(cadre, etape.clientX, etape.clientY);
      segment(trait.couleur, trait.points.at(-1), p);
      trait.points.push(p);
    }
  });
  for (const type of ['pointerup', 'pointercancel']) {
    toile.addEventListener(type, (e) => enCours.delete(e.pointerId));
  }
  redessiner();
}

function coloriage(zone, sujet) {
  const svg = creer('svg', { viewBox: '100 -60 800 600' });
  const fond = { class: 'zone', fill: '#ffffff', stroke: '#3a3346', 'stroke-width': 5, x: 100, width: 800 };
  const image = dessinerSujet(sujet);
  const pieces = [...image.querySelectorAll('.zone')];
  pieces.forEach((p) => p.setAttribute('fill', '#ffffff'));
  svg.append(
    creer('rect', { ...fond, y: -60, height: 485 }),
    creer('rect', { ...fond, y: 425, height: 115 }),
    image,
  );

  const gestes = [];
  const aColorier = new Set(pieces);
  const choix = installerAtelier(zone, svg, () => {
    const geste = gestes.pop();
    geste?.cible.setAttribute('fill', geste.avant);
  });

  svg.addEventListener('pointerdown', (e) => {
    const cible = e.target.closest('.zone');
    if (!cible || cible.getAttribute('fill') === choix.couleur) return;
    gestes.push({ cible, avant: cible.getAttribute('fill') });
    cible.setAttribute('fill', choix.couleur);
    if (aColorier.delete(cible) && aColorier.size === 0) {
      sons.feter();
      dire(`Bravo ! Il est beau, ton dessin !`);
    } else {
      sons.prendre();
    }
  });
}

/** Miniature d'un gribouillage, pour la feuille blanche. */
function apercuLibre() {
  const svg = creer('svg', { viewBox: '0 0 200 200' });
  svg.innerHTML = `<rect width="200" height="200" fill="#fff"/><g fill="none" stroke-width="13" stroke-linecap="round">
    <path d="M30 70q20-50 45 0t45 0 45 0" stroke="#2f7de1"/><path d="M45 112q55 55 110 0" stroke="#e23b2e"/>
    <path d="M60 172h80" stroke="#3fa653"/></g>`;
  return svg;
}

const icone = `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/>
  <path d="M28 160q30-45 60-10t62-14" fill="none" stroke="#e23b2e" stroke-width="13" stroke-linecap="round"/>
  <g transform="translate(92 140) rotate(35)"><path d="M-17-30h34L0 6z" fill="#f0c794"/><path d="M-7-9H7L0 6z" fill="#2f7de1"/>
  <rect x="-17" y="-112" width="34" height="82" fill="#2f7de1"/><rect x="-17" y="-130" width="34" height="20" rx="6" fill="#f58fb0"/></g></svg>`;

export const dessin = {
  id: 'dessin',
  nom: 'Le dessin',
  icone,
  demarrer: jeuAvecChoix({
    consigne: 'Dessine, ou choisis un coloriage !',
    options: [
      { nom: 'À toi de dessiner !', image: apercuLibre },
      ...parTheme((sujet) => ({ nom: sujet.nom, image: () => vignette(sujet), sujet })),
    ],
    jouer: (zone, { sujet }) => (sujet ? coloriage(zone, sujet) : dessinLibre(zone)),
  }),
};
