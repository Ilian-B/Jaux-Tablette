# Jaux Tablette

Des jeux gratuits et adaptés aux enfants de 3-4 ans, pour iPad. Le constat de
départ : les jeux existants sont payants ou trop limités.

Usage familial d'abord. Images : véhicules, voitures, chantier, animaux de la ferme, animaux sauvages, mer et dinosaures.

## Principes de jeu

- **Rien à lire, pas de voix** : tout passe par l'image et de petits sons ; les animaux poussent leur cri.
- **Pas d'échec** : ni score, ni chrono, ni son d'erreur. Une pièce mal posée revient à sa place.
- **Gestes simples** : toucher ou glisser, avec de grandes cibles et une visée tolérante.
- **L'enfant choisit** : les niveaux sont des images à toucher, rangées du plus simple au plus riche.
- **Deux boutons de navigation** : la maison ramène à l'accueil, la flèche à l'écran précédent.
- **Aucune publicité, aucun achat, aucun lien sortant, aucune donnée collectée.**

## Jeux

- [x] Formes : assembler des formes, qui se transforment en image
- [x] Memory : retrouver les paires d'images (3, 4 ou 6 paires)
- [x] Ombres : poser chaque image sur son ombre (3, 4 ou 6)
- [x] Tri : ranger par couleur, taille, forme, lieu de vie ou usage, dans 2, 3 ou 4 bacs
- [x] Qui fait ce bruit ? : retrouver l'animal qui crie, parmi 2, 3 ou 4
- [x] Chemin : suivre la route du doigt, sur 8 parcours
- [x] Pizza : étaler, garnir, cuire puis servir une pizza, libre ou commandée par un animal
- [x] Gâteau : glacer, décorer, souffler les bougies puis partager un gâteau d'anniversaire
- [x] Glaces : empiler des boules, librement ou pour reproduire un modèle
- [x] Dessin libre et coloriage, avec dix couleurs
- [x] Puzzle : reconstituer une image (4, 6 ou 9 morceaux)

## Lancer

Il faut Node.js ; il n'y a rien à installer.

    npm start    # affiche l'adresse pour le Mac et pour l'iPad (même Wi-Fi)
    npm test

Sur l'iPad : ouvrir l'adresse dans Safari, puis Partager > Sur l'écran d'accueil.

Le mode hors ligne demande HTTPS. Il ne marche donc pas avec l'adresse Wi-Fi
locale, seulement avec la version en ligne.

## En ligne

https://ilian-b.github.io/Jaux-Tablette/ : chaque envoi sur `main` lance les tests,
puis publie le jeu sur GitHub Pages (`.github/workflows/publier.yml`).

Pour empêcher l'enfant de quitter le jeu : Réglages > Accessibilité > Accès guidé.

## Crédits

Cris d'animaux : enregistrements libres de Wikimedia Commons, voir `sons/CREDITS.md`.
