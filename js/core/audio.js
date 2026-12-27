// Sons synthétisés : aucun fichier à charger, aucun droit d'auteur à gérer.
let contexte = null;

export function reveillerAudio() {
  contexte ??= new AudioContext();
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
