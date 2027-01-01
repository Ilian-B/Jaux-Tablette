// Hors ligne : chaque version du jeu est mise en cache en entier, puis servie telle quelle.
// Une mise à jour s'installe en arrière-plan et prend effet quand le jeu est fermé puis
// rouvert : on ne mélange jamais des fichiers de deux versions.
// Bloc écrit par `npm run version-sw`.
const VERSION = 'ec5f503ab134';
const FICHIERS = [
  './',
  'css/style.css',
  'icones/icone-180.png',
  'icones/icone-512.png',
  'icones/icone.svg',
  'index.html',
  'js/core/audio.js',
  'js/core/choix.js',
  'js/core/cris.js',
  'js/core/cuisine/aliments.js',
  'js/core/cuisine/logique.js',
  'js/core/cuisine/scene.js',
  'js/core/dessin.js',
  'js/core/glisser.js',
  'js/core/melanger.js',
  'js/core/sujets/chantier.js',
  'js/core/sujets/dinosaures.js',
  'js/core/sujets/ferme.js',
  'js/core/sujets/index.js',
  'js/core/sujets/mer.js',
  'js/core/sujets/outils.js',
  'js/core/sujets/sauvages.js',
  'js/core/sujets/vehicules.js',
  'js/core/sujets/voitures.js',
  'js/jeux/bruits/index.js',
  'js/jeux/bruits/logique.js',
  'js/jeux/chemin/index.js',
  'js/jeux/chemin/logique.js',
  'js/jeux/chemin/parcours.js',
  'js/jeux/dessin/index.js',
  'js/jeux/dessin/logique.js',
  'js/jeux/formes/index.js',
  'js/jeux/formes/logique.js',
  'js/jeux/index.js',
  'js/jeux/memory/index.js',
  'js/jeux/memory/logique.js',
  'js/jeux/ombres/index.js',
  'js/jeux/ombres/logique.js',
  'js/jeux/puzzle/index.js',
  'js/jeux/puzzle/logique.js',
  'js/jeux/repas/bonhommes.js',
  'js/jeux/repas/gestes.js',
  'js/jeux/repas/glaces.js',
  'js/jeux/repas/index.js',
  'js/jeux/repas/logique.js',
  'js/jeux/repas/recettes.js',
  'js/jeux/repas/sale.js',
  'js/jeux/repas/sucre.js',
  'js/jeux/repas/table.js',
  'js/jeux/repas/vaisselle.js',
  'js/jeux/tri/index.js',
  'js/jeux/tri/logique.js',
  'js/jeux/tri/objets.js',
  'js/jeux/tri/paysages.js',
  'js/jeux/tri/tris.js',
  'js/main.js',
  'manifest.webmanifest',
  'sons/baleine.m4a',
  'sons/canard.m4a',
  'sons/cheval.m4a',
  'sons/cochon.m4a',
  'sons/crocodile.m4a',
  'sons/elephant.m4a',
  'sons/lion.m4a',
  'sons/mouton.m4a',
  'sons/ours.m4a',
  'sons/poule.m4a',
  'sons/singe.m4a',
  'sons/vache.m4a',
];
// Fin du bloc.
const CACHE = `jaux-${VERSION}`;

self.addEventListener('install', (e) => {
  // `reload` : ignorer le cache HTTP du navigateur, qui pourrait être périmé.
  const requetes = FICHIERS.map((f) => new Request(f, { cache: 'reload' }));
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(requetes)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((noms) =>
    Promise.all(noms.filter((n) => n.startsWith('jaux-') && n !== CACHE).map((n) => caches.delete(n)))));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then((c) => c.match(e.request, { ignoreSearch: true }))
    .then((reponse) => reponse ?? fetch(e.request)));
});
