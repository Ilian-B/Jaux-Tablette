// Petits sons synthétisés, et cris d'animaux enregistrés.
import { CRIS } from './cris.js';

let contexte = null;
let criEnCours = null;

// Fichiers chargés dès le départ, décodés au premier geste : le cri part ensuite sans délai.
const fichiers = new Map([...new Set(Object.values(CRIS).map((c) => c.fichier))].map((nom) => [
  nom,
  fetch(new URL(`../../sons/${nom}.m4a`, import.meta.url)).then((r) => {
    if (!r.ok) throw new Error(`${nom} : ${r.status}`);
    return r.arrayBuffer();
  }).catch((e) => console.warn('Cri indisponible', e)),
]));
const enregistrements = new Map();

function decoder() {
  for (const [nom, donnees] of fichiers) {
    donnees.then((d) => d && contexte.decodeAudioData(d))
      .then((son) => { if (son) enregistrements.set(nom, son); })
      .catch((e) => console.warn('Cri illisible', nom, e));
  }
}

export function reveillerAudio() {
  if (!contexte) {
    contexte = new AudioContext();
    decoder();
  }
  if (contexte.state !== 'running') contexte.resume().catch(() => {});
}

function note(frequence, debut, duree, type = 'sine', volume = 0.2) {
  if (contexte?.state !== 'running') return;
  const t = contexte.currentTime + debut;
  const oscillateur = contexte.createOscillator();
  const gain = contexte.createGain();
  oscillateur.type = type;
  oscillateur.frequency.value = frequence;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duree);
  oscillateur.connect(gain).connect(contexte.destination);
  oscillateur.start(t);
  oscillateur.stop(t + duree);
}

export const sons = {
  prendre: () => note(440, 0, 0.12),
  reussir: () => { note(660, 0, 0.15); note(880, 0.1, 0.25); },
  feter: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.14, 0.35)),
};

/** Coupe le cri en cours, en douceur. */
export function couperCri() {
  criEnCours?.gain.setTargetAtTime(0, contexte.currentTime, 0.03);
  criEnCours = null;
}

/** Cri du sujet, s'il en a un ; renvoie false sinon. */
export function crier(sujet) {
  couperCri();
  const cri = CRIS[sujet.cri];
  if (!cri) return false;
  const son = enregistrements.get(cri.fichier);
  if (contexte?.state === 'running' && son) {
    const source = contexte.createBufferSource();
    source.buffer = son;
    source.playbackRate.value = cri.vitesse;
    criEnCours = contexte.createGain();
    source.connect(criEnCours).connect(contexte.destination);
    source.start();
  }
  return true;
}
