// Lieux de vie, dessinés dans 270 x 210 autour de l'origine. Chacun a sa couleur dominante et un grand
// décor en haut ; le bas (y > 20) reste dégagé pour les animaux.
import { detail, ovale, trait } from '../../core/sujets/outils.js';

const fond = (d, couleur) => `<path d="${d}" fill="${couleur}" stroke="none"/>`;
const repeter = (n, dessin) => Array.from({ length: n }, (_, i) => dessin(i)).join('');
const poser = (x, y, t, svg) => `<g transform="translate(${x} ${y}) scale(${t})">${svg}</g>`;
const scene = (svg) => `<g stroke-width="3">${svg}</g>`;

const nuage = (x, y, t) => poser(x, y, t, fond('M-30 10a13 13 0 0 1 2-26a20 20 0 0 1 38-4a15 15 0 0 1 18 30z', '#fff'));
export const FERME = scene(fond('M-140-110H140V110H-140z', '#aee0fa') + nuage(-104, -78, 0.8) + nuage(16, -84, 0.7)
  + fond('M-140 0Q-70-34 0-8T140-14V110H-140z', '#9ad67f')
  // Silo, puis grange
  + detail('M84 20V-58a20 20 0 0 1 40 0V20z', '#dfe5ec') + trait('M84-54h40M84-30h40M84-6h40', '#a9b4c0', 3)
  + detail('M-58 22V-46L-34-82L10-98L54-82L78-46V22z', '#dd4334')
  + trait('M-40 20V-44M-22 20V-44M42 20V-44M60 20V-44', '#b93125', 3)
  + detail('M-68-40L-40-88L10-106L60-88L88-40L76-34L52-77L10-92L-32-77L-56-34z', '#fff')
  + detail('M-8-74h36v24h-36z', '#5b3a28') + fond('M-6-52Q10-68 26-52z', '#ffd45c')
  + detail('M-18 22V-36H38V22z', '#fff') + detail('M-12 22V-30H7V22zM13 22V-30H32V22z', '#dd4334')
  + trait('M-12-30L7 22M7-30L-12 22M13-30L32 22M32-30L13 22', '#fff', 4)
  + trait('M-135 12H-62M-135 24H-62M80 12H135M80 24H135', '#3a3346', 9) + trait('M-135 12H-62M-135 24H-62M80 12H135M80 24H135', '#fff', 4)
  + `<g>${repeter(3, (i) => detail(`M${-130 + i * 26} 34V6l6-7l6 7V34z`, '#fff') + detail(`M${84 + i * 20} 34V6l6-7l6 7V34z`, '#fff'))}</g>`
  + fond('M-140 30Q0 18 140 30V110H-140z', '#6fbf4d')
  // Botte de paille
  + poser(-98, 4, 1, `<ellipse rx="25" ry="25" fill="#f2c84b"/>${trait('M0 0a5 5 0 0 1 9 3a11 11 0 0 1-19 3a15 15 0 0 1 22-20', '#c9962a', 3)}`));

const algue = (x, y, h, c) => trait(`M${x} ${y}q-14-${h / 4} 0-${h / 2}t0-${h / 2}`, '#3a3346', 13) + trait(`M${x} ${y}q-14-${h / 4} 0-${h / 2}t0-${h / 2}`, c, 8);
const branches = 'M0 0V-62M0-14Q-26-16-26-46M0-24Q26-24 25-56M-26-34Q-38-36-38-52';
const corail = (c) => trait(branches, '#3a3346', 18) + trait(branches, c, 12);
export const MER = scene(fond('M-140-110H140V110H-140z', '#2f9fdc')
  + fond('M-140-10Q-60-24 0-10T140-10V110H-140z', '#2388c8')
  // Ciel et vagues, tout en haut
  + fond('M-140-110H140V-76H-140z', '#d3f1ff')
  + `<path d="M-140-68${repeter(8, () => 'q18-22 36 0')}V-50H-140z" fill="#2f9fdc" stroke="none"/>`
  + trait(`M-140-68${repeter(8, () => 'q18-22 36 0')}`, '#fff', 7)
  // Voilier à la surface
  + poser(44, -74, 0.62, detail('M-34 0H36Q30 22 14 22H-16Q-30 22-34 0z', '#e8402f') + detail('M-3-6V-52L-32-6z', '#fff') + detail('M4-6V-44L30-6z', '#ffc82e'))
  // Rayons de lumière
  + '<path d="M-70-56L-110 60H-66L-44-56zM10-56L0 60H46L34-56z" fill="#fff" fill-opacity=".14" stroke="none"/>'
  + fond('M-140 62Q-70 48 0 62T140 58V110H-140z', '#f6dc9a')
  + algue(-122, 74, 96, '#37b06b') + algue(-104, 78, 66, '#5ccf80') + poser(-72, 68, 0.5, corail('#ffb03a'))
  + poser(100, 74, 1, corail('#ff6f91')) + algue(70, 74, 60, '#37b06b')
  + [[-60, -26, 7], [-48, -42, 4], [58, -30, 6], [70, -44, 4], [2, -36, 5]].map(([x, y, r]) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="2"/>`).join('')
  + poser(-14, 90, 0.26, detail('M0-48L14-17L48-13L23 10L30 44L0 27L-30 44L-23 10L-48-13L-14-17z', '#ff7a45'))
  + detail('M34 96a12 12 0 0 1 24 0z', '#ffd9e4') + trait('M46 96V85M46 96L39 87M46 96L53 87', '#d98aa2', 2));

const acacia = detail('M-6 60Q0 20-4-2L-34-34L-27-38L0-14L4-40H11L10-14L36-38L42-33L12 0Q10 24 18 60z', '#7a4a2a')
  + detail('M-70-34Q-72-52-46-54Q-36-72-8-68Q14-82 36-66Q66-68 72-48Q84-36 66-32Q0-22-70-34z', '#5f9434')
  + fond('M-52-46Q-36-62-10-58Q16-70 34-58Q8-58-10-50Q-30-52-52-46z', '#8abb4c');
const herbe = (x, y) => trait(`M${x - 5} ${y}l-7-15M${x} ${y}v-20M${x + 5} ${y}l7-15`, '#b27a1e', 4);
export const SAVANE = scene(fond('M-140-110H140V110H-140z', '#ffb14a') + fond('M-140-110H140V-66Q0-46-140-66z', '#ff9440')
  + ovale(-52, -34, 48, 48, '#ffd873') + ovale(-52, -34, 37, 37, '#fff0a8')
  + fond('M-140-2Q-116-30-92-28H-60Q-40-26-20 0L140 4V40H-140z', '#c9743a')
  + fond('M-140 10Q-60-4 20 6T140 2V110H-140z', '#f0c04e') + fond('M-140 52Q-40 38 40 50T140 46V110H-140z', '#e3ab3b')
  + poser(-104, 0, 0.36, acacia) + poser(66, -22, 0.98, acacia)
  + herbe(-118, 44) + herbe(-20, 26) + herbe(122, 50) + herbe(18, 100) + herbe(-70, 102) + herbe(104, 98));
