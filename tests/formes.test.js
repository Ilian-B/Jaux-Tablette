import test from 'node:test';
import assert from 'node:assert/strict';
import { melanger } from '../js/core/melanger.js';
import { trouverEmplacement, TOLERANCE } from '../js/jeux/formes/logique.js';

const rond = (x, y = 0) => ({ forme: 'rond', couleur: 'noir', x, y, l: 100, h: 100 });

test('une pièce lâchée près de sa place est acceptée, loin elle est refusée', () => {
  assert.equal(trouverEmplacement(rond(0), TOLERANCE, 0, [rond(0)], new Set()), 0);
  assert.equal(trouverEmplacement(rond(0), TOLERANCE + 1, 0, [rond(0)], new Set()), -1);
});

test('deux pièces identiques sont interchangeables', () => {
  const roues = [rond(0), rond(300)];
  assert.equal(trouverEmplacement(roues[0], 290, 0, roues, new Set()), 1);
});

test('un emplacement occupé ou de forme différente est ignoré', () => {
  assert.equal(trouverEmplacement(rond(0), 0, 0, [rond(0)], new Set([0])), -1);
  assert.equal(trouverEmplacement({ ...rond(0), forme: 'carré' }, 0, 0, [rond(0)], new Set()), -1);
});

test('melanger conserve les éléments sans modifier la liste', () => {
  const liste = [1, 2, 3, 4];
  assert.deepEqual(melanger(liste).sort(), liste);
  assert.deepEqual(liste, [1, 2, 3, 4]);
});
