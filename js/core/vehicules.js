// Véhicules, du plus simple au plus riche. Scène : 1000 x 440, sol à y = 430.
// x, y = centre de la pièce. L'ordre des pièces est l'ordre d'empilement.
// `depart: 'haut'` fait décoller le véhicule au lieu de rouler.
// `decor` est dessiné par-dessus une fois le véhicule terminé.
const ROUGE = '#e23b2e', BLEU = '#2f7de1', JAUNE = '#ffc82e', ORANGE = '#ff8a2b', NOIR = '#2d3440', BLANC = '#ffffff', VERT = '#3fa653';
const ROUTE = '#7d8794', EAU = '#3f9fd8', HERBE = '#79bf5a';

const roue = (x, y) => ({ forme: 'rond', couleur: NOIR, x, y, l: 120, h: 120 });
const moyeu = (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="#dfe5ec"/>`;

export const vehicules = [
  {
    nom: 'le bateau',
    sol: EAU,
    pieces: [
      { forme: 'rectangle', couleur: ROUGE, x: 500, y: 380, l: 460, h: 100 },
      { forme: 'triangle', couleur: JAUNE, x: 590, y: 200, l: 220, h: 240 },
      { forme: 'triangle', couleur: ORANGE, x: 390, y: 235, l: 150, h: 170 },
    ],
    decor: '<rect x="470" y="60" width="14" height="270" rx="7" fill="#8a5a35"/>'
      + [380, 500, 620].map((x) => `<circle cx="${x}" cy="380" r="22" fill="#eaf7ff"/>`).join(''),
  },
  {
    nom: "l'hélicoptère",
    sol: HERBE,
    depart: 'haut',
    pieces: [
      { forme: 'rectangle', couleur: ORANGE, x: 350, y: 255, l: 260, h: 50 },
      { forme: 'triangle', couleur: ROUGE, x: 240, y: 180, l: 90, h: 110 },
      { forme: 'rond', couleur: BLEU, x: 570, y: 270, l: 220, h: 220 },
      { forme: 'rectangle', couleur: JAUNE, x: 570, y: 115, l: 440, h: 40 },
    ],
    decor: '<rect x="562" y="135" width="16" height="27" fill="#2d3440"/>'
      + '<path d="M590 195a78 78 0 0 1 72 85h-72z" fill="#eaf7ff"/>'
      + '<path d="M520 372v40M620 372v40M460 412h230" stroke="#2d3440" stroke-width="14" stroke-linecap="round" fill="none"/>',
  },
  {
    nom: 'la voiture',
    sol: ROUTE,
    pieces: [
      { forme: 'demi-rond', couleur: ORANGE, x: 490, y: 195, l: 280, h: 140 },
      { forme: 'rectangle', couleur: BLEU, x: 500, y: 320, l: 520, h: 110 },
      roue(350, 370), roue(650, 370),
    ],
    decor: '<path d="M385 250a105 90 0 0 1 95-90v90zM500 250v-90a105 90 0 0 1 95 90z" fill="#eaf7ff"/>'
      + '<circle cx="735" cy="305" r="18" fill="#ffc82e"/>' + moyeu(350, 370) + moyeu(650, 370),
  },
  {
    nom: 'le tracteur',
    sol: HERBE,
    pieces: [
      { forme: 'rectangle', couleur: VERT, x: 550, y: 285, l: 340, h: 110 },
      { forme: 'carré', couleur: ROUGE, x: 370, y: 175, l: 150, h: 150 },
      { forme: 'rond', couleur: NOIR, x: 370, y: 330, l: 200, h: 200 },
      roue(660, 370),
    ],
    decor: '<rect x="620" y="150" width="20" height="80" rx="6" fill="#2d3440"/>'
      + '<rect x="325" y="125" width="90" height="75" rx="10" fill="#eaf7ff"/>'
      + '<circle cx="370" cy="330" r="50" fill="#ffc82e"/>' + moyeu(660, 370),
  },
  {
    nom: "l'ambulance",
    sol: ROUTE,
    pieces: [
      { forme: 'rectangle', couleur: BLANC, x: 420, y: 255, l: 360, h: 210 },
      { forme: 'carré', couleur: BLANC, x: 677, y: 285, l: 150, h: 150 },
      roue(330, 370), roue(677, 370),
    ],
    decor: '<rect x="380" y="122" width="80" height="28" rx="12" fill="#2f7de1"/>'
      + '<path d="M400 175h40v30h30v40h-30v30h-40v-30h-30v-40h30z" fill="#2f7de1"/>'
      + '<rect x="242" y="285" width="356" height="20" fill="#ff8a2b"/>'
      + '<rect x="675" y="228" width="66" height="60" rx="10" fill="#9fd6f2"/>' + moyeu(330, 370) + moyeu(677, 370),
  },
  {
    nom: 'le camion de pompiers',
    sol: ROUTE,
    pieces: [
      { forme: 'rectangle', couleur: JAUNE, x: 390, y: 145, l: 380, h: 50 },
      { forme: 'rectangle', couleur: ROUGE, x: 400, y: 270, l: 400, h: 180 },
      { forme: 'carré', couleur: ROUGE, x: 695, y: 270, l: 180, h: 180 },
      roue(300, 370), roue(695, 370),
    ],
    decor: [240, 300, 360, 420, 480, 540].map((x) => `<rect x="${x - 5}" y="125" width="10" height="40" fill="#b98500"/>`).join('')
      + '<rect x="655" y="150" width="80" height="30" rx="12" fill="#2f7de1"/>'
      + '<rect x="690" y="200" width="80" height="70" rx="10" fill="#eaf7ff"/>'
      + '<rect x="230" y="225" width="340" height="24" fill="#fff"/>' + moyeu(300, 370) + moyeu(695, 370),
  },
  {
    nom: 'la fusée',
    sol: HERBE,
    depart: 'haut',
    pieces: [
      { forme: 'triangle', couleur: ORANGE, x: 410, y: 310, l: 110, h: 140 },
      { forme: 'triangle', couleur: ORANGE, x: 590, y: 310, l: 110, h: 140 },
      { forme: 'demi-rond', couleur: BLEU, x: 500, y: 350, l: 110, h: 60 },
      { forme: 'rectangle', couleur: BLANC, x: 500, y: 225, l: 140, h: 190 },
      { forme: 'triangle', couleur: ROUGE, x: 500, y: 75, l: 140, h: 110 },
    ],
    decor: '<circle cx="500" cy="200" r="36" fill="#2f7de1"/><circle cx="500" cy="200" r="24" fill="#eaf7ff"/>'
      + '<path d="M455 382h90l-45 55z" fill="#ffc82e"/>',
  },
  {
    nom: 'le train',
    sol: ROUTE,
    pieces: [
      { forme: 'triangle', couleur: JAUNE, x: 690, y: 160, l: 100, h: 90 },
      { forme: 'rectangle', couleur: ROUGE, x: 600, y: 270, l: 320, h: 130 },
      { forme: 'carré', couleur: BLEU, x: 350, y: 245, l: 180, h: 180 },
      roue(330, 370), roue(510, 370), roue(690, 370),
    ],
    decor: '<circle cx="660" cy="85" r="22" fill="#fff"/><circle cx="615" cy="55" r="30" fill="#fff"/>'
      + '<rect x="305" y="185" width="90" height="75" rx="10" fill="#eaf7ff"/>'
      + '<rect x="345" y="362" width="330" height="16" rx="8" fill="#ffc82e"/>'
      + moyeu(330, 370) + moyeu(510, 370) + moyeu(690, 370),
  },
];
