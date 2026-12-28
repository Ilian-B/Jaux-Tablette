// Dessin SVG des formes et des sujets, partagé par les jeux.
import { EAU, FOND_MARIN, HERBE, ROUTE, SAVANE, TERRE } from './sujets/outils.js';

export function creer(nom, attributs = {}) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', nom);
  for (const [cle, valeur] of Object.entries(attributs)) e.setAttribute(cle, valeur);
  return e;
}

/** Dessine une forme centrée sur l'origine. */
export function dessiner({ forme, l, h }, style) {
  const [x, y] = [l / 2, h / 2];
  switch (forme) {
    case 'rond': return creer('circle', { r: x, ...style });
    case 'ovale': return creer('ellipse', { rx: x, ry: y, ...style });
    case 'triangle': return creer('path', { d: `M0 ${-y}L${x} ${y}H${-x}Z`, 'stroke-linejoin': 'round', ...style });
    case 'demi-rond': return creer('path', { d: `M${-x} ${y}A${x} ${h} 0 0 1 ${x} ${y}Z`, ...style });
    default: return creer('rect', { x: -x, y: -y, width: l, height: h, rx: 10, ...style });
  }
}

/** Pièce en couleur ; le léger contour garde les pièces blanches visibles. */
export function peindre(piece, attributs = {}) {
  return dessiner(piece, {
    fill: piece.couleur, stroke: '#2d3440', 'stroke-opacity': 0.3, 'stroke-width': 4, ...attributs,
  });
}

/** L'illustration du sujet. */
export function dessinerSujet(sujet) {
  const g = creer('g', {
    stroke: '#3a3346', 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
  });
  g.innerHTML = sujet.illustration.join('');
  return g;
}

/** Ombre chinoise du sujet : tout ce qui est peint prend la même couleur. */
export function silhouette(sujet, couleur = '#54607a') {
  const g = dessinerSujet(sujet);
  for (const e of [g, ...g.querySelectorAll('*')]) {
    for (const peinture of ['fill', 'stroke']) {
      const valeur = e.getAttribute(peinture);
      if (valeur && valeur !== 'none') e.setAttribute(peinture, couleur);
      e.removeAttribute(`${peinture}-opacity`);
    }
  }
  return g;
}

const touffe = (x, y, c) => `<path d="M${x - 4} ${y}l-9-22M${x} ${y}v-28M${x + 4} ${y}l9-22" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const SOLS = {
  [SAVANE]: [[240, 474], [420, 520], [600, 480], [760, 530], [300, 550]].map(([x, y]) => touffe(x, y, '#b08f35')).join(''),
  [TERRE]: [[250, 480, 16], [400, 520, 11], [560, 476, 9], [700, 510, 15], [330, 550, 9], [620, 550, 12]].map(([x, y, r]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#b08248"/>`).join(''),
  [FOND_MARIN]: [[270, 480], [480, 520], [720, 490], [620, 550]].map(([x, y]) =>
    `<path d="M${x} ${y - 14}l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="#ef9a5a"/>`).join('')
    + '<path d="M350 470q20-18 40 0zM560 480q20-18 40 0z" fill="#fff" fill-opacity=".8"/>',
  [ROUTE]: '<path d="M-1000 492h3000" stroke="#fff" stroke-width="10" stroke-dasharray="70 50"/><path d="M-1000 550h3000v200h-3000z" fill="#79bf5a"/>',
  [EAU]: '<path d="M-1000 480q30-18 60 0t60 0M300 490q25-16 50 0t50 0M560 470q25-16 50 0t50 0M420 540q25-16 50 0t50 0M660 545q25-16 50 0t50 0" fill="none" stroke="#8fd0f2" stroke-width="7" stroke-linecap="round"/>',
  [HERBE]: '<path d="M240 470l-8-22M244 470v-26M248 470l8-22M590 500l-8-22M594 500v-26M598 500l8-22M750 460l-8-18M754 460v-22M758 460l8-18" stroke="#4f9440" stroke-width="5" stroke-linecap="round"/>'
    + [[330, 500, '#fff'], [470, 470, '#ffd1e0'], [690, 520, '#fff'], [280, 550, '#ffd1e0'], [520, 550, '#fff']].map(([x, y, c]) =>
      `<g fill="${c}"><circle cx="${x - 8}" cy="${y}" r="7"/><circle cx="${x + 8}" cy="${y}" r="7"/><circle cx="${x}" cy="${y - 8}" r="7"/><circle cx="${x}" cy="${y + 8}" r="7"/></g><circle cx="${x}" cy="${y}" r="6" fill="#ffc82e"/>`).join(''),
};

/** Paysage derrière le sujet, plus large que la scène : à cadrer avec un viewBox. */
export function paysage(sol) {
  const g = creer('g');
  if (sol === FOND_MARIN) {
    g.innerHTML = `<rect x="-1000" y="-1500" width="3000" height="1930" fill="#9bdcf2"/>
      <path d="M-1000 430v-70q300-90 600-10t600-20t600 20t600-10t600 0v90z" fill="#7fcbe6"/>
      <path d="M206 430q-24-50 4-90t-4-90M232 430q20-40-4-80t10-70M786 430q24-50-4-100t6-90M762 430q-20-36 4-70t-6-60" fill="none" stroke="#4fae8b" stroke-width="11" stroke-linecap="round"/>
      <g fill="#fff" fill-opacity=".45"><circle cx="240" cy="60" r="13"/><circle cx="262" cy="24" r="8"/><circle cx="770" cy="90" r="11"/><circle cx="752" cy="50" r="7"/><circle cx="780" cy="20" r="14"/><circle cx="222" cy="130" r="7"/></g>
      <rect x="-1000" y="425" width="3000" height="1500" fill="${sol}"/>${SOLS[sol]}`;
    return g;
  }
  g.innerHTML = `<rect x="-1000" y="-1500" width="3000" height="1930" fill="#bfe6f7"/>
    <g fill="#fff" fill-opacity=".75"><path d="M215 20a24 24 0 0 1 8-46a34 34 0 0 1 64 2a22 22 0 0 1 4 44z"/><path d="M700-10a20 20 0 0 1 6-38a28 28 0 0 1 54 2a18 18 0 0 1 4 36z"/></g>
    <path d="M-1000 430v-60q200-110 420-20t420-10t420 10t420-30t420 30t420-20t480 0v100z" fill="#a5d99b"/>
    <path d="M-1000 430v-20q250-60 500 0t500-10t500 0t500-10t500 10t500-10v40z" fill="#8fcb7f"/>
    <rect x="-1000" y="425" width="3000" height="1500" fill="${sol}"/>${SOLS[sol]}`;
  return g;
}

/** Image carrée du sujet dans son paysage. */
export function vignette(sujet) {
  const svg = creer('svg', { viewBox: '170 -90 660 660' });
  svg.append(paysage(sujet.sol), dessinerSujet(sujet));
  return svg;
}

/** Image d'un thème : quatre de ses sujets. */
export function vignetteTheme({ sujets }) {
  const svg = creer('svg', { viewBox: '0 0 200 200' });
  sujets.slice(-4).forEach((sujet, i) => {
    const petite = vignette(sujet);
    for (const [cle, valeur] of Object.entries({ x: (i % 2) * 102, y: i > 1 ? 102 : 0, width: 98, height: 98 })) {
      petite.setAttribute(cle, valeur);
    }
    svg.append(petite);
  });
  return svg;
}
