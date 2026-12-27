import { dire } from './voix.js';

/**
 * Fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix.
 * options : [{ nom, image() -> élément, ... }]
 * jouer(zone, option, { apres, finir }) : `apres(ms, action)` est une minuterie
 * annulée si l'enfant quitte ; `finir()` ramène au choix.
 */
export function jeuAvecChoix({ consigne, options, jouer }) {
  return function demarrer(zone) {
    let enChoix = true;
    const minuteries = new Set();
    const apres = (ms, action) => {
      const id = setTimeout(() => { minuteries.delete(id); action(); }, ms);
      minuteries.add(id);
    };
    const arreter = () => {
      minuteries.forEach(clearTimeout);
      minuteries.clear();
    };

    function choisir() {
      arreter();
      enChoix = true;
      const ecran = document.createElement('div');
      ecran.className = 'accueil';
      if (options.length > 3) ecran.classList.add('petites');
      for (const option of options) {
        const tuile = document.createElement('button');
        tuile.className = 'tuile';
        tuile.setAttribute('aria-label', option.nom);
        tuile.append(option.image());
        tuile.addEventListener('click', () => {
          enChoix = false;
          zone.replaceChildren();
          dire(option.nom);
          jouer(zone, option, { apres, finir: choisir });
        });
        ecran.append(tuile);
      }
      zone.replaceChildren(ecran);
      dire(consigne);
    }

    choisir();
    return {
      quitter: arreter,
      retour() {
        if (enChoix) return false;
        choisir();
        return true;
      },
    };
  };
}
