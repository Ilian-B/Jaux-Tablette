import { couperCri, crier } from './audio.js';
import { vignetteTheme } from './dessin.js';
import { themes } from './sujets/index.js';

/** Grille de grandes images à toucher. options : [{ nom, image() -> élément }] */
export function grille(options, toucher) {
  const n = options.length;
  // Au-delà de 8 images, une rangée de plus garde des tuiles assez grandes.
  const colonnes = n <= 4 ? n : Math.ceil(n / (n > 8 ? 3 : 2));
  const colonnesPortrait = Math.min(n, n > 8 ? 3 : 2);
  const ecran = document.createElement('div');
  ecran.className = 'accueil';
  ecran.style.setProperty('--colonnes', colonnes);
  ecran.style.setProperty('--rangees', Math.ceil(n / colonnes));
  ecran.style.setProperty('--colonnes-portrait', colonnesPortrait);
  ecran.style.setProperty('--rangees-portrait', Math.ceil(n / colonnesPortrait));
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
    suite: { options: theme.sujets.map(versOption) },
  }));
}

/**
 * Fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix.
 * menu : { options: [{ nom, image() -> élément, sujet?, suite?, ... }], reglage? }
 * `suite` est le menu suivant, affiché quand l'option est touchée ; `sujet` pousse son cri.
 * jouer(zone, option, { apres, finir, ecran }) : `apres(ms, action)` est une minuterie
 * annulée si l'enfant quitte ; `finir()` ramène au dernier menu, ou au précédent si
 * celui-ci est un `reglage` (nombre de morceaux, par exemple) ;
 * `ecran(afficher, precedent)` change d'écran dans un jeu qui en a plusieurs : la zone est vidée, les
 * minuteries annulées, et la flèche appelle `precedent` (par défaut, elle ramène au menu).
 */
export function jeuAvecChoix({ options, jouer }) {
  return function demarrer(zone, { fleche }) {
    const minuteries = new Set();
    const apres = (ms, action) => {
      const id = setTimeout(() => { minuteries.delete(id); action(); }, ms);
      minuteries.add(id);
    };
    const arreter = () => {
      minuteries.forEach(clearTimeout);
      minuteries.clear();
      couperCri();
    };

    function montrer(menu, parent) {
      arreter();
      fleche(parent);
      const revenirIci = () => montrer(menu, parent);
      zone.replaceChildren(grille(menu.options, (option) => {
        if (option.suite) {
          montrer(option.suite, revenirIci);
        } else {
          fleche(revenirIci);
          zone.replaceChildren();
          const ecran = (afficher, precedent = revenirIci) => {
            arreter();
            fleche(precedent);
            zone.replaceChildren();
            afficher();
          };
          jouer(zone, option, { apres, finir: menu.reglage ? parent : revenirIci, ecran });
        }
        if (option.sujet && !menu.reglage) crier(option.sujet);
      }));
    }

    montrer({ options }, null);
    return arreter;
  };
}
