import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calculer } from '../outils/version.mjs';

test('sw.js correspond aux fichiers du jeu', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.ok(sw.includes(calculer()), 'Lancer `npm run version-sw`');
});
