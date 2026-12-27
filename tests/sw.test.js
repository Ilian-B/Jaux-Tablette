import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('..', import.meta.url));

test('le service worker met en cache tous les fichiers du jeu', () => {
  const source = readFileSync(`${racine}sw.js`, 'utf8');
  const liste = source.match(/FICHIERS = \[([^\]]*)\]/)[1];
  const caches = [...liste.matchAll(/'([^']+)'/g)].map((m) => m[1]).filter((f) => f !== './');
  const surDisque = ['css', 'js', 'icones'].flatMap((d) =>
    readdirSync(`${racine}${d}`, { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && !f.name.startsWith('.'))
      .map((f) => `${f.parentPath}/${f.name}`.slice(racine.length)));
  assert.deepEqual(caches.sort(), [...surDisque, 'index.html', 'manifest.webmanifest'].sort());
});
