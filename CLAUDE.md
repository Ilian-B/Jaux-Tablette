# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Jeux web (PWA) pour enfants de 3-4 ans sur iPad. Code, commentaires et interface en français.
Les principes de jeu et la liste des jeux prévus sont dans `README.md` : tout nouveau jeu doit les respecter
(rien à lire, pas d'échec, grandes cibles, aucun lien sortant).

## Commandes

- `npm start` : serveur de développement sur le port 8080 (`PORT=…` pour changer), accessible depuis l'iPad en Wi-Fi
- `npm test` : tous les tests (`node --test`)
- `node --test tests/formes.test.js` : un seul fichier ; `--test-name-pattern="…"` pour un seul test

## Architecture

HTML/CSS/JS natif en modules ES, sans dépendance ni étape de build : les fichiers sont servis tels quels.
Ce choix évite aussi un `node_modules` dans iCloud Drive, où se trouve le projet.

- `js/main.js` affiche l'accueil et la navigation (maison = accueil, flèche = écran précédent), et lance les jeux du
  registre `js/jeux/index.js`, où est décrit le contrat d'un jeu.
- `js/core/` contient ce que les jeux partagent : petits sons synthétisés, cris d'animaux enregistrés (`cris.js` + `sons/` ;
  pas de voix ni de cris synthétiques, à la demande de l'utilisateur) et pièces à glisser dans un SVG (`ajouterPiece`), en coordonnées du viewBox.
- `js/core/choix.js` (`jeuAvecChoix`) fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix, et gère
  retour, sous-menus (`suite`) et minuteries : dans un jeu, utiliser son `apres` plutôt que `setTimeout`.
- `js/core/sujets/` contient les dessins (pièces géométriques pour Formes + illustration pour tout le reste), par thème ; `dessin.js` les affiche.
  Un sujet ajouté à un thème, ou un thème ajouté à `index.js`, apparaît dans tous les jeux. Le format et les limites
  de placement sont décrits dans `sujets/index.js` et vérifiés par `tests/sujets.test.js`.
- `parTheme` (dans `choix.js`) fournit les menus « thème puis image » aux jeux.
- `js/core/cuisine/` contient les briques de la cuisine : plan de travail, étalage au doigt, bac d'ingrédients, confettis
  (le tri s'en sert aussi).
- `js/jeux/repas/` : un plat est une donnée de `recettes.js`, une suite de gestes programmés dans `gestes.js`. Pour ajouter un
  plat, ajouter une recette et ses dessins ; `table.js` s'occupe ensuite du repas et de la vaisselle.
- Un jeu en plusieurs écrans passe de l'un à l'autre avec `ecran(afficher, precedent)` (voir `jeuAvecChoix`), qui règle la flèche.
- Chaque jeu sépare ses règles pures, testées sans DOM (`logique.js`), de l'affichage (`index.js`).

## Pièges

- Un son ajouté dans `sons/` doit être libre et avoir sa ligne dans `sons/CREDITS.md` (un test le vérifie).
- Après toute modification de `js/`, `css/`, `icones/`, `sons/` ou `index.html`, lancer `npm run version-sw` : il met à jour la
  liste et la version dans `sw.js`. Sans cela les iPad gardent l'ancienne version (un test le vérifie).
- Le service worker n'est actif qu'en HTTPS, ou sur `http://localhost:8080/?sw` pour l'essayer. Il sert une version
  entière depuis le cache ; une mise à jour apparaît après avoir fermé puis rouvert le jeu.
- iOS n'autorise le son qu'après un premier geste (`reveillerAudio`).
