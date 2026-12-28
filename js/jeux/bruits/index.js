import { crier, sons } from '../../core/audio.js';
import { grille, jeuAvecChoix } from '../../core/choix.js';
import { creer, vignette } from '../../core/dessin.js';
import { themes } from '../../core/sujets/index.js';
import { preparerQuestions } from './logique.js';

// Seulement des cris faciles à reconnaître, et un seul animal par cri.
const CRIS_CONNUS = ['vache', 'mouton', 'cochon', 'poule', 'canard', 'cheval', 'lion', 'elephant', 'singe', 'baleine'];
const animaux = CRIS_CONNUS.map((cri) => themes.flatMap((t) => t.sujets).find((s) => s.cri === cri));
const NB_QUESTIONS = 5;

const HAUT_PARLEUR = `<path d="M18 38h16l24-20v64L34 62H18z" fill="#2f7de1" stroke="#2f7de1" stroke-width="5" stroke-linejoin="round"/>
  <path d="M68 36q10 14 0 28M80 26q18 24 0 48" fill="none" stroke="#ff8a2b" stroke-width="7" stroke-linecap="round"/>`;

function apercu(n) {
  const svg = creer('svg', { viewBox: '0 0 200 200' });
  const [cote, ecart] = [38, 46];
  svg.innerHTML = `<rect width="200" height="200" fill="#fff3d6"/><g transform="translate(50 12)">${HAUT_PARLEUR}</g>`
    + Array.from({ length: n }, (_, i) =>
      `<rect x="${100 + (i - n / 2) * ecart + 4}" y="126" width="${cote}" height="${cote}" rx="9" fill="${['#e23b2e', '#3fa653', '#8e62c9', '#ffc82e'][i]}"/>`).join('');
  return svg;
}

function jouer(zone, { n }, { apres, finir }) {
  const questions = preparerQuestions(animaux, NB_QUESTIONS, n);

  function poser(numero) {
    const { reponse, choix } = questions[numero];
    let geste = 0; // annule une réécoute programmée si l'enfant a retouché l'écran
    let trouve = false;

    const ecran = document.createElement('div');
    ecran.className = 'ecoute';
    const ecouter = document.createElement('button');
    ecouter.className = 'ecouter';
    ecouter.setAttribute('aria-label', 'Écouter');
    ecouter.innerHTML = `<svg viewBox="0 0 100 100">${HAUT_PARLEUR}</svg>`;
    ecouter.addEventListener('click', () => {
      if (trouve) return;
      geste++;
      crier(reponse);
    });

    const options = choix.map((sujet) => ({ nom: sujet.nom, sujet, image: () => vignette(sujet) }));
    const images = grille(options, (option) => {
      if (trouve) return;
      const tuile = images.children[options.indexOf(option)];
      geste++;
      crier(option.sujet);
      if (option.sujet === reponse) {
        trouve = true;
        tuile.classList.add('trouvee');
        sons.feter();
        apres(2600, numero + 1 < questions.length ? () => poser(numero + 1) : finir);
      } else {
        // L'animal touché fait son propre cri, s'efface, puis on réécoute la question.
        tuile.classList.add('ecartee');
        const attendu = geste;
        apres(2400, () => { if (geste === attendu) crier(reponse); });
      }
    });
    ecran.append(ecouter, images);
    zone.replaceChildren(ecran);
    apres(500, () => { if (geste === 0) crier(reponse); });
  }

  poser(0);
}

export const bruits = {
  id: 'bruits',
  nom: 'Qui fait ce bruit ?',
  icone: `<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3d6"/><g transform="translate(14 14) scale(1.72)">${HAUT_PARLEUR}</g></svg>`,
  demarrer: jeuAvecChoix({
    options: [2, 3, 4].map((n) => ({ nom: `${n} animaux`, n, image: () => apercu(n) })),
    jouer,
  }),
};
