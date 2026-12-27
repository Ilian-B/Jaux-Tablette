import { vignetteTheme } from './dessin.js';
import { themes } from './sujets/index.js';
import { dire } from './voix.js';

/** Grille de grandes images à toucher. options : [{ nom, image() -> élément }] */
export function grille(options, toucher) {
  const n = options.length;
  const colonnes = n <= 4 ? n : Math.ceil(n / 2);
  const ecran = document.createElement('div');
  ecran.className = 'accueil';
  ecran.style.setProperty('--colonnes', colonnes);
  ecran.style.setProperty('--rangees', Math.ceil(n / colonnes));
  ecran.style.setProperty('--colonnes-portrait', Math.min(n, 2));
  ecran.style.setProperty('--rangees-portrait', Math.ceil(n / 2));
  for (const option of options) {
    const tuile = document.createElement('button');
    tuile.className = 'tuile';
    tuile.setAttribute('aria-label', option.nom);
    tuile.append(option.image());
    tuile.addEventListener('click', () => toucher(option));
    ecran.append(tuile);
  }
  return ecran;
}

/** Options « un thème, puis un de ses sujets ». versOption(sujet) -> option du second menu. */
export function parTheme(versOption) {
  return themes.map((theme) => ({
    nom: theme.nom,
    image: () => vignetteTheme(theme),
    suite: { consigne: `${theme.nom} ! Choisis une image !`, options: theme.sujets.map(versOption) },
  }));
}

/**
 * Fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix.
 * menu : { consigne, options: [{ nom, image() -> élément, suite?, ... }], reglage? }
 * `suite` est le menu suivant, affiché quand l'option est touchée.
 * jouer(zone, option, { apres, finir }) : `apres(ms, action)` est une minuterie
 * annulée si l'enfant quitte ; `finir()` ramène au dernier menu, ou au précédent si
 * celui-ci est un `reglage` (nombre de morceaux, par exemple).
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
      zone.replaceChildren(grille(menu.options, (option) => {
        if (option.suite) {
          montrer(option.suite, revenirIci);
          return;
        }
        remonter = revenirIci;
        zone.replaceChildren();
        dire(option.nom);
        jouer(zone, option, { apres, finir: menu.reglage ? parent : revenirIci });
      }));
      dire(menu.consigne);
    }

    montrer({ consigne, options }, null);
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
