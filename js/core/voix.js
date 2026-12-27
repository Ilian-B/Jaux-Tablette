// Les enfants visés ne lisent pas : toute consigne passe par la voix.
export function dire(texte) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const phrase = new SpeechSynthesisUtterance(texte);
  phrase.lang = 'fr-FR';
  phrase.rate = 0.9;
  speechSynthesis.speak(phrase);
}

export function seTaire() {
  window.speechSynthesis?.cancel();
}
