import {
  BLANC, BLEU, FOND_MARIN, GRIS_FONCE, JAUNE, ORANGE, ROSE, ROUGE, VERT, VERT_CLAIR, VIOLET, VITRE, detail,
  joue, miroir, oeil, ombre, ovale, reflet, tache, trait, tube, zone,
} from './outils.js';

export const mer = [
  {
    nom: 'la baleine',
    cri: 'baleine',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'triangle', couleur: BLEU, x: 270, y: 130, l: 120, h: 120 },
      { forme: 'demi-rond', couleur: BLEU, x: 480, y: 245, l: 480, h: 230 },
      { forme: 'rectangle', couleur: BLANC, x: 480, y: 385, l: 400, h: 44 },
      { forme: 'triangle', couleur: VIOLET, x: 480, y: 330, l: 120, h: 120 },
    ],
    illustration: [
      tube('M598 128v-44q0-40-44-34M598 84q0-40 44-34', VITRE, 9),
      zone('M262 200q-60-10-56-80q40-4 60 30q20-34 64-30q0 60-36 90q40 60 100 30q60-110 200-104q180 10 190 150q-20 120-200 124h-100q-210-10-222-210z', '#4a90e2'),
      zone('M322 344q210 50 460-34q-30 94-198 100h-100q-104-4-162-66z', BLANC), trait('M430 372q14 20 40 32M500 376q10 18 28 30M570 372q8 18 20 30M640 360q8 16 16 24', '#b9cbe0', 4),
      ombre('M322 344q210 50 460-34q-6 26-26 48q-200 60-400 20q-20-14-34-34z'), reflet('M430 208q60-52 150-56q-90 20-136 70z'),
      zone('M520 322q-20 70-100 78q-10-54 34-90z', '#2f6fbe'), tache(460, 260, 14), tache(500, 226, 10), tache(420, 290, 10),
      oeil(686, 246, 1.25), joue(660, 290), trait('M706 304q46 4 74-28'),
    ],
  },
  {
    nom: 'le poisson',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'triangle', couleur: JAUNE, x: 290, y: 230, l: 150, h: 200 },
      { forme: 'demi-rond', couleur: JAUNE, x: 500, y: 85, l: 170, h: 84 },
      { forme: 'ovale', couleur: ORANGE, x: 510, y: 235, l: 380, h: 240 },
      { forme: 'triangle', couleur: ROUGE, x: 480, y: 245, l: 96, h: 84 },
    ],
    illustration: [
      zone('M350 230l-114-100q-34 100 0 204z', JAUNE), trait('M256 176l50 38M250 232h54M256 290l50-40', '#d99f00', 4),
      zone('M400 134q80-92 196-10l-6 30h-180z', JAUNE), zone('M450 338q20 50 80 56q20-30 10-52z', JAUNE), trait('M450 110l10 28M494 92l4 36M540 98l-4 32', '#d99f00', 4),
      zone('M320 230q60-120 200-122q134 4 172 112q-30 130-172 134q-140-2-200-124z', ORANGE), ombre('M344 264q170 90 330 20q-46 66-154 70q-114-2-176-90z'),
      zone('M416 134q-34 94 4 188q26 18 54 26q-44-110 2-236q-34 6-60 22z', BLANC), zone('M568 116q-34 110 2 230q26-6 46-18q-32-100-4-192q-20-14-44-20z', BLANC),
      zone('M488 236q62-24 72 20q-20 54-76 40q-14-30 4-60z', JAUNE), trait('M504 256q20-6 38 2M506 274q16-2 30 2', '#d99f00', 4),
      oeil(646, 196, 1.35), trait('M644 268q26 0 38-22'), joue(630, 244),
    ],
  },
  {
    nom: 'la pieuvre',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'rectangle', couleur: ROSE, x: 370, y: 345, l: 54, h: 150 },
      { forme: 'rectangle', couleur: ROSE, x: 457, y: 345, l: 54, h: 150 },
      { forme: 'rectangle', couleur: ROSE, x: 543, y: 345, l: 54, h: 150 },
      { forme: 'rectangle', couleur: ROSE, x: 630, y: 345, l: 54, h: 150 },
      { forme: 'rond', couleur: VIOLET, x: 500, y: 170, l: 250, h: 250 },
    ],
    illustration: [
      ...['M600 230q40 60 100 50q40-16 20-50q8-16 26-4q32 62-28 98q-90 20-150-60z', 'M560 260q20 80 70 110q40 10 50-30q16-8 22 10q-4 64-72 64q-94-10-124-130z', 'M510 270q14 90 4 130q10 24 36 10q26-50 14-146z']
        .flatMap((d) => [zone(d, VIOLET), miroir(zone(d, VIOLET))]),
      ...[[690, 298], [640, 390], [534, 380]].flatMap(([x, y]) => [ovale(x, y, 8, 8, ROSE), ovale(1000 - x, y, 8, 8, ROSE)]),
      zone('M366 200q0-152 134-158q134 6 134 158q0 60-30 94q-104 30-208 0q-30-34-30-94z', VIOLET), ombre('M372 236q128 50 256 0q-6 36-24 58q-104 30-208 0q-18-22-24-58z'),
      tache(430, 96, 16), tache(470, 72, 9), tache(560, 90, 12), tache(590, 130, 8),
      oeil(452, 178, 1.6), oeil(548, 178, 1.6), joue(418, 226), joue(582, 226), trait('M466 232q34 30 68 0'),
    ],
  },
  {
    nom: 'la tortue',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'ovale', couleur: VERT_CLAIR, x: 370, y: 360, l: 140, h: 76 },
      { forme: 'ovale', couleur: VERT_CLAIR, x: 570, y: 360, l: 140, h: 76 },
      { forme: 'rond', couleur: VERT_CLAIR, x: 705, y: 235, l: 130, h: 130 },
      { forme: 'demi-rond', couleur: VERT, x: 470, y: 205, l: 350, h: 175 },
      { forme: 'rectangle', couleur: JAUNE, x: 470, y: 312, l: 350, h: 44 },
    ],
    illustration: [
      zone('M296 290q-44 6-70 40q40 14 80-10z', VERT_CLAIR), zone('M400 306q-90 20-120 96q84 10 160-76z', '#5fb552'),
      zone('M610 260q20-80 94-88q76 4 74 72q-10 60-76 58q-40 44-100 14z', VERT_CLAIR), tache(672, 200, 8), tache(700, 190, 6),
      zone('M290 290q10-160 180-166q170 6 180 166q-170 50-360 0z', VERT),
      zone('M428 158h84l32 56l-36 54h-76l-36-54z', '#69b85c'), zone('M344 196l44 18l36 56l-8 30q-54 0-98-12q0-54 26-92z', '#69b85c'), zone('M596 196l-44 18l-36 56l8 30q54 0 98-12q0-54-26-92z', '#69b85c'),
      ombre('M296 260q170 60 350 0l4 30q-170 50-360 0z'), reflet('M390 158q30-20 66-24l-8 14q-28 4-48 20z'),
      zone('M282 284q190 52 376 0q12 26-10 40q-180 42-356 0q-22-14-10-40z', JAUNE),
      zone('M510 316q20 90 96 108q34-50-6-120z', VERT_CLAIR), tache(566, 350, 9), tache(584, 380, 7),
      oeil(716, 222, 1.15), joue(706, 264), trait('M734 266q22 2 34-16'),
    ],
  },
  {
    nom: 'le crabe',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'rond', couleur: ORANGE, x: 290, y: 150, l: 130, h: 130 },
      { forme: 'rond', couleur: ORANGE, x: 710, y: 150, l: 130, h: 130 },
      { forme: 'ovale', couleur: ROUGE, x: 500, y: 300, l: 320, h: 190 },
      { forme: 'rond', couleur: BLANC, x: 445, y: 170, l: 70, h: 70 },
      { forme: 'rond', couleur: BLANC, x: 555, y: 170, l: 70, h: 70 },
    ],
    illustration: [
      ...[0, 1].flatMap((cote) => [tube('M390 320q-90-10-112 70M400 346q-70 10-74 78M430 366q-40 20-36 58', ROUGE, 13), tube('M380 270q-76-4-90-70', ROUGE, 18),
        zone('M292 214q-76-10-80-86q10-66 76-66q-20 44 8 66q10-44 54-42q34 66-58 128z', ROUGE)].map((s) => (cote ? miroir(s) : s))),
      tube('M456 214v-40M544 214v-40', ROUGE, 14),
      zone('M344 296q10-104 156-108q146 4 156 108q-20 94-156 96q-136-2-156-96z', ROUGE), ombre('M352 326q150 60 296 0q-30 64-148 66q-118-2-148-66z'), reflet('M400 220q40-18 90-18q-50 14-76 34z'),
      tache(400, 280, 10), tache(600, 280, 10), tache(580, 250, 7), tache(424, 252, 7),
      oeil(456, 158, 1.6), oeil(544, 158, 1.6), trait('M446 306q54 44 108 0'), joue(420, 316), joue(580, 316),
    ],
  },
  {
    nom: 'le requin',
    sol: FOND_MARIN,
    pieces: [
      { forme: 'triangle', couleur: BLEU, x: 270, y: 190, l: 130, h: 140 },
      { forme: 'triangle', couleur: BLEU, x: 500, y: 125, l: 130, h: 140 },
      { forme: 'ovale', couleur: GRIS_FONCE, x: 500, y: 255, l: 480, h: 180 },
      { forme: 'ovale', couleur: BLANC, x: 530, y: 300, l: 300, h: 70 },
    ],
    illustration: [
      zone('M430 176q10-88 100-122q-4 66 44 108z', '#6b8099'),
      zone('M300 240q120-110 290-94q134 10 204 104q-30 72-124 92q-200 40-370-72l-74 84q-32-44-8-94q-32-64-16-138q62 34 98 118z', '#8299b3'),
      zone('M400 314q150 24 260-14q64-10 106-28q-26 52-96 70q-140 28-270-28z', BLANC), ombre('M392 312q160 40 380-42q-26 54-102 72q-144 28-278-30z'), reflet('M400 196q90-40 190-32q-100 6-176 44z'),
      zone('M530 304q-6 76-86 98q-8-64 30-108z', '#6b8099'), trait('M560 214q-14 30 0 62M584 210q-14 34 0 68M608 208q-12 34 0 68', '#566a82'),
      detail('M668 290q60 0 100-34q-6 48-56 58q-34 0-44-24z', '#7c1f2b'), detail('M676 290l10 12l10-13l11 12l9-15l12 10l8-16l12 8l6-15l10 2z', BLANC),
      oeil(694, 212, 1.15), trait('M676 180q20-6 34 6'),
    ],
  },
];
