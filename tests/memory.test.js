import test from 'node:test';
import assert from 'node:assert/strict';
import { cacher, creerPartie, retourner } from '../js/jeux/memory/logique.js';

const partie = (...cartes) => ({ cartes, visibles: [], trouvees: new Set() });

test('une partie contient chaque image exactement deux fois', () => {
  const { cartes } = creerPartie(['a', 'b', 'c', 'd'], 3);
  assert.equal(cartes.length, 6);
  assert.equal(new Set(cartes).size, 3);
  for (const c of cartes) assert.equal(cartes.filter((x) => x === c).length, 2);
});

test('trouver toutes les paires termine la partie', () => {
  const p = partie('a', 'b', 'a', 'b');
  assert.deepEqual([0, 2, 1, 3].map((i) => retourner(p, i)), ['premiere', 'paire', 'premiere', 'fini']);
});

test('deux cartes différentes bloquent le jeu puis se recachent', () => {
  const p = partie('a', 'b', 'a', 'b');
  retourner(p, 0);
  assert.equal(retourner(p, 1), 'differentes');
  assert.equal(retourner(p, 2), 'ignore');
  assert.deepEqual(cacher(p), [0, 1]);
  assert.equal(retourner(p, 2), 'premiere');
});

test('retoucher une carte visible ou déjà trouvée ne fait rien', () => {
  const p = partie('a', 'a', 'b', 'b');
  retourner(p, 0);
  assert.equal(retourner(p, 0), 'ignore');
  retourner(p, 1);
  assert.equal(retourner(p, 1), 'ignore');
});
