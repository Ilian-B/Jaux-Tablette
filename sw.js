// Réseau d'abord, cache en secours : toujours à jour en ligne, jouable hors ligne.
const CACHE = 'jaux-v3';
// tests/sw.test.js vérifie que cette liste est complète.
const FICHIERS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'icones/icone.svg',
  'icones/icone-180.png',
  'icones/icone-512.png',
  'js/main.js',
  'js/core/audio.js',
  'js/core/choix.js',
  'js/core/dessin.js',
  'js/core/glisser.js',
  'js/core/melanger.js',
  'js/core/vehicules.js',
  'js/core/voix.js',
  'js/jeux/index.js',
  'js/jeux/formes/index.js',
  'js/jeux/formes/logique.js',
  'js/jeux/memory/index.js',
  'js/jeux/memory/logique.js',
  'js/jeux/puzzle/index.js',
  'js/jeux/puzzle/logique.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((noms) => Promise.all(noms.filter((n) => n.startsWith('jaux-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((reponse) => {
    if (reponse.ok) {
      const copie = reponse.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copie)));
    }
    return reponse;
  }).catch(async () => (await caches.match(e.request)) ?? Response.error()));
});
