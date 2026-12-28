import test from 'node:test';
import assert from 'node:assert/strict';
import { preparerQuestions } from '../js/jeux/bruits/logique.js';
import { avancer } from '../js/jeux/chemin/logique.js';
import { parcours } from '../js/jeux/chemin/parcours.js';
import { placerOmbres, rangerBac, surOmbre } from '../js/jeux/ombres/logique.js';
import { themes } from '../js/core/sujets/index.js';

test('ombres : tout tient dans la scène, hors navigation, et chaque ombre est distincte', () => {
  for (const n of [3, 4, 6]) {
    const { places, l, h } = placerOmbres(n);
    places.forEach((p, i) => {
      assert.ok(p.x - l / 2 >= 100 && p.x + l / 2 <= 1000 && p.y - h / 2 >= 0 && p.y + h / 2 <= 470);
      places.forEach((q, j) => assert.equal(surOmbre(q, { l, h }, p.x, p.y), i === j));
    });
    for (const { x, y, echelle } of rangerBac(n, { l, h })) {
      assert.ok(x - (l * echelle) / 2 >= 0 && x + (l * echelle) / 2 <= 1000);
      assert.ok(y - (h * echelle) / 2 >= 470 && y + (h * echelle) / 2 <= 700);
    }
  }
});

test('bruits : la réponse est toujours proposée, et les cris sont différents', () => {
  const animaux = ['a', 'b', 'c', 'd', 'e', 'f'].map((cri) => ({ cri }));
  const questions = preparerQuestions(animaux, 5, 4);
  assert.equal(new Set(questions.map((q) => q.reponse)).size, 5);
  for (const { reponse, choix } of questions) {
    assert.ok(choix.includes(reponse));
    assert.equal(new Set(choix.map((c) => c.cri)).size, 4);
  }
});

test('chemin : avance avec le doigt, sans reculer, sauter ni couper', () => {
  const points = Array.from({ length: 101 }, (_, i) => ({ x: i * 10, y: 0 }));
  assert.equal(avancer(points, 0, 50, 20, 10), 5);
  assert.equal(avancer(points, 50, 300, 0, 10), 50, 'ne recule pas');
  assert.equal(avancer(points, 0, 900, 0, 10), 0, 'ne saute pas');
  assert.equal(avancer(points, 0, 50, 200, 10), 0, 'doigt hors de la route');
});

test('chemin : chaque parcours utilise un sujet existant', () => {
  const noms = new Set(themes.flatMap((t) => t.sujets).map((s) => s.nom));
  for (const { sujet } of parcours) assert.ok(noms.has(sujet), sujet);
});
