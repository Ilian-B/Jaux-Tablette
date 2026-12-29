import test from 'node:test';
import assert from 'node:assert/strict';
import { cases, commander, completer, etaler } from '../js/core/cuisine/logique.js';
import { preparerQuestions } from '../js/jeux/bruits/logique.js';
import { avancer } from '../js/jeux/chemin/logique.js';
import { parcours } from '../js/jeux/chemin/parcours.js';
import { placerOmbres, rangerBac, surOmbre } from '../js/jeux/ombres/logique.js';
import { ETAGES, placeBougie, pointsGateau, poserDecor } from '../js/jeux/gateau/logique.js';
import { composer, MAX_BOULES, poserGarniture, surGlace } from '../js/jeux/glaces/logique.js';
import { ingredients } from '../js/jeux/pizza/ingredients.js';
import { pointsAEtaler, poserSur } from '../js/jeux/pizza/logique.js';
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

test('pizza : le doigt couvre ce qu\'il touche, même en allant vite', () => {
  const points = pointsAEtaler();
  const nus = etaler(points, { x: -200, y: 0 }, { x: 200, y: 0 }, 48);
  assert.ok(nus.length < points.length);
  assert.ok(nus.every((p) => Math.abs(p.y) > 48));
  assert.equal(etaler(points, { x: 0, y: 0 }, { x: 0, y: 0 }, 500).length, 0);
});

test('pizza : un ingrédient se pose sur la pizza, jamais à côté', () => {
  assert.deepEqual(poserSur(50, -30), { x: 50, y: -30 });
  assert.ok(Math.hypot(...Object.values(poserSur(0, 260))) <= 200);
  assert.equal(poserSur(300, 0), null);
});

test('pizza : commandes sans doublon, de 1 à 3 de chaque, et bac dans la scène', () => {
  for (const n of [2, 3, 4]) {
    const commande = commander(ingredients, n);
    assert.equal(new Set(commande.map((c) => c.ingredient)).size, n);
    assert.ok(commande.every((c) => c.combien >= 1 && c.combien <= 3));
  }
  for (const [n, haut] of [[ingredients.length + 1, 0], [9, 262]]) {
    for (const { x, y } of cases(n, haut)) assert.ok(x - 62 >= 625 && x + 62 <= 1000 && y - 65 >= haut && y + 65 <= 700);
  }
});

test('cuisine : le bac contient tout ce qui est demandé, sans doublon', () => {
  const bac = completer([ingredients[0], ingredients[3], ingredients[0]], ingredients, 8);
  assert.equal(new Set(bac).size, 8);
  assert.ok(bac.includes(ingredients[0]) && bac.includes(ingredients[3]));
});

test('gâteau : décors sur le gâteau, bougies chacune à sa place', () => {
  const dedans = ({ x, y }) => ETAGES.some((e) => Math.abs(x) <= e.l / 2 && y >= e.haut && y <= e.haut + e.h);
  assert.ok(pointsGateau().every(dedans));
  assert.deepEqual(poserDecor(10, -200), { x: 10, y: -200 });
  assert.ok(dedans(poserDecor(240, -80)));
  assert.equal(poserDecor(-250, -350), null);
  const prises = [];
  for (let place; (place = placeBougie(0, -400, prises));) prises.push(place);
  assert.ok(prises.length >= 5);
  assert.equal(new Set(prises.map((p) => p.x)).size, prises.length);
  assert.equal(placeBougie(500, 0, []), null);
});

test('glaces : modèle de n boules puis une garniture, et pose sur la glace', () => {
  const [parfums, garnitures] = [['a', 'b', 'c'], ['x', 'y']];
  for (const n of [2, 3, 4]) {
    const modele = composer(parfums, garnitures, n);
    assert.equal(modele.length, n + 1);
    assert.ok(modele.slice(0, n).every((p) => parfums.includes(p)) && garnitures.includes(modele[n]));
    modele.slice(1, n).forEach((p, i) => assert.notEqual(p, modele[i], 'deux boules voisines différentes'));
  }
  assert.ok(surGlace(0, -100, 0));
  assert.ok(!surGlace(0, -100, MAX_BOULES));
  assert.ok(!surGlace(300, -100, 1));
  assert.equal(poserGarniture({}, 0, -40, 0), null, 'pas de garniture sans boule');
  assert.equal(poserGarniture({}, 0, -110, 2).boule, 1);
  assert.equal(poserGarniture({ sommet: true }, 0, -40, 3).boule, 2);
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
