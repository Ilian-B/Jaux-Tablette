import test from 'node:test';
import assert from 'node:assert/strict';
import { versFeuille } from '../js/jeux/dessin/logique.js';

test('le trait suit le doigt même si la feuille a des marges', () => {
  // Cadre plus large que la feuille : 100 px de marge de chaque côté, échelle 1/2.
  const cadre = { left: 10, top: 20, width: 1000, height: 600 };
  assert.deepEqual(versFeuille(cadre, 110, 20), { x: 0, y: 0 });
  assert.deepEqual(versFeuille(cadre, 910, 620), { x: 1600, y: 1200 });
});
