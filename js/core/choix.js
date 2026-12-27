import { dire } from './voix.js';

/**
 * Fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix.
 * menu : { consigne, options: [{ nom, image() -> élément, suite?, ... }] }
 * `suite` est un second menu, affiché quand l'option est touchée.
 * jouer(zone, option, { apres, finir }) : `apres(ms, action)` est une minuterie
 * annulée si l'enfant quitte ; `finir()` ramène au premier menu.
 */
export function jeuAvecChoix({ consigne, options, jouer }) {
  return function demarrer(zone) {
    let remonter = null; // action du bouton maison ; null = aller à l'accueil
    const minuteries = new Set();
    const apres = (ms, action) => {
      const id = setTimeout(() => { minuteries.delete(id); action(); }, ms);
      minuteries.add(id);
    };
    const arreter = () => {
      minuteries.forEach(clearTimeout);
      minuteries.clear();
    };

    function montrer(menu, parent) {
      arreter();
      remonter = parent;
      const revenirIci = () => montrer(menu, parent);
      const ecran = document.createElement('div');
      ecran.className = 'accueil';
      if (menu.options.length > 3) ecran.classList.add('petites');
      for (const option of menu.options) {
        const tuile = document.createElement('button');
        tuile.className = 'tuile';
        tuile.setAttribute('aria-label', option.nom);
        tuile.append(option.image());
        tuile.addEventListener('click', () => {
          if (option.suite) {
            montrer(option.suite, revenirIci);
            return;
          }
          remonter = revenirIci;
          zone.replaceChildren();
          dire(option.nom);
          jouer(zone, option, { apres, finir: debuter });
        });
        ecran.append(tuile);
      }
      zone.replaceChildren(ecran);
      dire(menu.consigne);
    }

    const debuter = () => montrer({ consigne, options }, null);

    debuter();
    return {
      quitter: arreter,
      retour() {
        if (!remonter) return false;
        remonter();
        return true;
      },
    };
  };
}
