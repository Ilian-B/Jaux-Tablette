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

- `js/main.js` affiche l'accueil et le bouton retour, et lance les jeux du registre `js/jeux/index.js`.
- Contrat d'un jeu : `{ id, nom, icone, demarrer(zone) -> { quitter(), retour?() } }`. `quitter` arrête les
  minuteries ; `main.js` retire le DOM et coupe la voix. `retour`, facultatif, est appelé par le bouton maison pour
  remonter d'un écran dans le jeu ; s'il renvoie `false`, on revient à l'accueil.
- `js/core/` contient ce que les jeux partagent : sons synthétisés (WebAudio, aucun fichier audio), voix
  (`speechSynthesis`, fr-FR), pièces à glisser dans un SVG (`ajouterPiece`), en coordonnées du viewBox.
- `js/core/choix.js` (`jeuAvecChoix`) fabrique le `demarrer` d'un jeu qui s'ouvre sur un écran de choix, et gère
  retour, sous-menus (`suite`) et minuteries : dans un jeu, utiliser son `apres` plutôt que `setTimeout`.
- `js/core/vehicules.js` décrit les véhicules (pièces géométriques + décor) ; `dessin.js` les affiche. Un véhicule
  ajouté ici apparaît dans tous les jeux.
- Chaque jeu sépare ses règles pures, testées sans DOM (`logique.js`), de l'affichage (`index.js`).

## Pièges

- Tout nouveau fichier de `js/`, `css/` ou `icones/` doit être ajouté à `FICHIERS` dans `sw.js`, sinon il manque
  hors ligne (un test le vérifie).
- Le service worker n'est actif qu'en HTTPS ou sur `localhost`, donc pas via l'adresse Wi-Fi du serveur local.
- iOS n'autorise le son qu'après un premier geste (`reveillerAudio`).
