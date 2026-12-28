// Cris d'animaux synthétisés. Un cri = des souffles :
//   t, d : début et durée (s) ; f : hauteurs successives (Hz) ; onde : 'sawtooth' par défaut ;
//   formants : [fréquence, finesse, force] = forme de la gueule ; bruit : part de souffle (0 à 1) ;
//   trem : [vitesse Hz, profondeur 0 à 1] = chevrotement ; v : volume relatif.
// `niveau` met tous les cris à un volume comparable.
const repeter = (temps, souffle) => temps.map((t) => ({ ...souffle, t }));
const GRAVE = [[250, 2, 1], [600, 3, 0.6]];

export const CRIS = {
  vache: { niveau: 0.73, souffles: [{ t: 0, d: 1.6, f: [105, 150, 160, 145, 105], formants: [[320, 4, 1], [750, 5, 0.6], [2200, 8, 0.15]] }] },
  mouton: { niveau: 0.97, souffles: [{ t: 0, d: 1, f: [290, 330, 315, 280], trem: [9, 0.7], formants: [[700, 4, 1], [1500, 5, 0.7]] }] },
  cochon: { niveau: 1.55, souffles: repeter([0, 0.28, 0.6], { d: 0.2, f: [110, 190, 120], bruit: 0.6, trem: [38, 0.6], formants: [[500, 3, 1], [1300, 4, 0.7]] }) },
  poule: {
    niveau: 0.82,
    souffles: [
      ...repeter([0, 0.2, 0.4], { d: 0.09, f: [520, 380], formants: [[900, 3, 1], [1900, 4, 0.6]] }),
      { t: 0.62, d: 0.4, f: [430, 820, 700], formants: [[1000, 3, 1], [2100, 4, 0.6]] },
    ],
  },
  canard: { niveau: 1.08, souffles: repeter([0, 0.27, 0.54], { d: 0.2, f: [270, 235, 200], formants: [[950, 6, 1], [1900, 6, 0.8], [2800, 7, 0.4]] }) },
  cheval: { niveau: 0.63, souffles: [{ t: 0, d: 1.5, f: [800, 1250, 1150, 850, 480], bruit: 0.15, trem: [13, 0.7], formants: [[1200, 2, 1], [2600, 3, 0.6]] }] },
  bebe: { niveau: 0.29, souffles: repeter([0, 0.28], { d: 0.2, f: [600, 1200, 900], onde: 'triangle' }) },
  strident: { niveau: 0.55, souffles: [{ t: 0, d: 0.8, f: [1200, 1800, 1500, 1000], bruit: 0.15, trem: [30, 0.5], formants: [[1700, 2, 1], [3000, 3, 0.5]] }] },
  rugissement: { niveau: 1.17, souffles: [{ t: 0, d: 1.7, f: [70, 125, 110, 80, 50], bruit: 0.5, trem: [27, 0.6], formants: GRAVE }] },
  grave: { niveau: 0.67, souffles: [{ t: 0, d: 1.5, f: [80, 130, 120, 75], trem: [6, 0.3], formants: GRAVE }] },
  lion: { niveau: 1.04, souffles: [{ t: 0, d: 1.2, f: [90, 170, 150, 80], bruit: 0.4, trem: [33, 0.5], formants: [[400, 2, 1], [900, 3, 0.6]] }, { t: 1.3, d: 0.5, f: [120, 80], bruit: 0.5, trem: [33, 0.5], formants: GRAVE, v: 0.7 }] },
  elephant: { niveau: 0.57, souffles: [{ t: 0, d: 1.1, f: [350, 680, 780, 740, 560], bruit: 0.1, trem: [24, 0.35], formants: [[900, 2, 1], [2000, 3, 0.7]] }] },
  singe: { niveau: 0.31, souffles: [...repeter([0, 0.24, 0.48], { d: 0.18, f: [330, 480, 380], onde: 'triangle' }), ...repeter([0.76, 0.96], { d: 0.16, f: [700, 1050, 800], onde: 'triangle' })] },
  grognement: { niveau: 1.15, souffles: repeter([0, 0.65], { d: 0.5, f: [75, 105, 70], bruit: 0.45, trem: [21, 0.7], formants: GRAVE }) },
  girafe: { niveau: 0.29, souffles: [{ t: 0, d: 1.1, f: [150, 175, 160], onde: 'triangle', trem: [5, 0.3] }] },
  baleine: { niveau: 0.23, souffles: [{ t: 0, d: 1.4, f: [220, 480, 560, 360], onde: 'sine', trem: [5, 0.25] }, { t: 1.3, d: 1, f: [360, 240, 180], onde: 'sine', v: 0.8 }] },
  bulles: { niveau: 0.25, souffles: [0, 0.13, 0.24, 0.42].map((t, i) => ({ t, d: 0.1, f: [300 + i * 70, 700 + i * 120], onde: 'sine' })) },
};

function bruitBlanc(ctx, duree) {
  const tampon = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duree), ctx.sampleRate);
  const donnees = tampon.getChannelData(0);
  for (let i = 0; i < donnees.length; i++) donnees[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = tampon;
  return source;
}

function jouerSouffle(ctx, sortie, debut, niveau, { d, f, onde = 'sawtooth', formants, bruit = 0, trem, v = 1 }) {
  const gain = (valeur) => {
    const g = ctx.createGain();
    g.gain.value = valeur;
    return g;
  };
  const sources = [];
  const gorge = gain(1);

  const voix = ctx.createOscillator();
  voix.type = onde;
  voix.frequency.setValueCurveAtTime(new Float32Array(f), debut, d);
  voix.connect(gain(1 - bruit)).connect(gorge);
  sources.push(voix);
  if (bruit) {
    const souffle = bruitBlanc(ctx, d);
    souffle.connect(gain(bruit)).connect(gorge);
    sources.push(souffle);
  }

  const chevrotement = gain(trem ? 1 - trem[1] / 2 : 1);
  if (trem) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = trem[0];
    lfo.connect(gain(trem[1] / 2)).connect(chevrotement.gain);
    sources.push(lfo);
  }
  if (formants) {
    for (const [frequence, finesse, force] of formants) {
      const filtre = ctx.createBiquadFilter();
      filtre.type = 'bandpass';
      filtre.frequency.value = frequence;
      filtre.Q.value = finesse;
      gorge.connect(filtre).connect(gain(force)).connect(chevrotement);
    }
  } else {
    gorge.connect(chevrotement);
  }

  const enveloppe = gain(0);
  const volume = niveau * v;
  enveloppe.gain.setValueAtTime(0, debut);
  enveloppe.gain.linearRampToValueAtTime(volume, debut + Math.min(0.08, d * 0.25));
  enveloppe.gain.setValueAtTime(volume, debut + d * 0.65);
  enveloppe.gain.linearRampToValueAtTime(0, debut + d);
  chevrotement.connect(enveloppe).connect(sortie);
  for (const s of sources) {
    s.start(debut);
    s.stop(debut + d);
  }
}

export function jouerCri(ctx, sortie, nom, debut) {
  const { niveau, souffles } = CRIS[nom];
  for (const s of souffles) jouerSouffle(ctx, sortie, debut + s.t, niveau, s);
}
