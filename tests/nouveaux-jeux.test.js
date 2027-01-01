import test from 'node:test';
import assert from 'node:assert/strict';
import { etaler } from '../js/core/cuisine/logique.js';
import { preparerQuestions } from '../js/jeux/bruits/logique.js';
import { avancer } from '../js/jeux/chemin/logique.js';
import { parcours } from '../js/jeux/chemin/parcours.js';
import { placerOmbres, rangerBac, surOmbre } from '../js/jeux/ombres/logique.js';
import { disque, grillePoints } from '../js/jeux/repas/logique.js';
import { BAC, bacVise, placerBacs, placerObjets, preparerTri } from '../js/jeux/tri/logique.js';
import { tris } from '../js/jeux/tri/tris.js';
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

test('cuisine : le doigt couvre ce qu\'il touche, même en allant vite', () => {
  const points = grillePoints(disque(190));
  const nus = etaler(points, { x: -200, y: 0 }, { x: 200, y: 0 }, 48);
  assert.ok(nus.length < points.length);
  assert.ok(nus.every((p) => Math.abs(p.y) > 48));
  assert.equal(etaler(points, { x: 0, y: 0 }, { x: 0, y: 0 }, 500).length, 0);
});

test('tri : chaque objet a son bac, et tout tient dans la scène', () => {
  for (const tri of tris) {
    for (const n of tri.niveaux) {
      const { bacs, objets, combien } = preparerTri(tri.preparer(), n);
      assert.equal(new Set(bacs.map((b) => b.nom)).size, n, tri.nom);
      assert.equal(objets.length, n * combien, tri.nom);
      for (const { objet, bac } of objets) assert.ok(bacs[bac].objets.includes(objet));
      assert.ok(!/undefined|NaN/.test(JSON.stringify(bacs)), tri.nom);
      for (const { x, y, l, h } of placerObjets(objets.length)) {
        assert.ok(x - l / 2 >= 99 && x + l / 2 <= 1000 && y - h / 2 >= 0);
        assert.equal(bacVise(n, x, y), -1, 'un objet pas déplacé ne tombe pas dans un bac');
      }
    }
  }
  for (const n of [2, 3, 4]) {
    placerBacs(n).forEach(({ x, y, echelle }, i) => {
      assert.equal(bacVise(n, x, y), i);
      assert.ok(x - (BAC.l / 2) * echelle >= 100 && y - (BAC.h / 2) * echelle >= 428 && y + (BAC.h / 2) * echelle <= 700);
    });
  }
});

test('tri : à deux tailles, on compare la petite et la grande', () => {
  const tailles = tris.find((t) => t.nom === 'Petit, moyen, grand');
  assert.deepEqual(preparerTri(tailles.preparer(), 2).bacs.map((b) => b.nom), ['petite maison', 'grande maison']);
});
