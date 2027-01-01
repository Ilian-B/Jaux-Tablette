import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cases, PLAN } from '../js/core/cuisine/logique.js';
import { bonhommes, dessinerBonhomme } from '../js/jeux/repas/bonhommes.js';
import {
  ecarter, EGOUTTOIR, ETAGES, grillePoints, MAX_BOULES, MAX_COUCHES, NB_BOUCHEES, NB_COUPS, niveau, placeBougie, poserDans,
  poserDecor, poserGarniture, preparerCarte, remuer, surBurger, surEgouttoir, surGateau, surGlace, teinteVisible, tranche,
} from '../js/jeux/repas/logique.js';
import { SERVICES } from '../js/jeux/repas/recettes.js';
import { CONTENANTS, salir } from '../js/jeux/repas/vaisselle.js';

const recettes = SERVICES.flat();

test('repas : trois services, chacun avec au moins trois plats différents', () => {
  assert.equal(SERVICES.length, 3);
  assert.ok(SERVICES.every((s) => s.length >= 3 && s.length <= 4));
  assert.equal(new Set(recettes.map((r) => r.nom)).size, recettes.length);
  const carte = preparerCarte(SERVICES);
  carte.forEach((service, i) => assert.deepEqual(new Set(service), new Set(SERVICES[i])));
});

test('repas : chaque recette est complète, et ses gestes existent', () => {
  // gestes.js a besoin du DOM : on lit la liste des gestes dans le code.
  const gestes = readFileSync(new URL('../js/jeux/repas/gestes.js', import.meta.url), 'utf8')
    .match(/export const GESTES = \{(.*)\}/)[1].split(',').map((g) => g.split(':')[0].trim());
  for (const recette of recettes) {
    assert.ok(CONTENANTS[recette.service], recette.nom);
    assert.ok(recette.etapes.length, recette.nom);
    for (const etape of recette.etapes) {
      assert.ok(gestes.includes(etape.geste), `${recette.nom} : ${etape.geste}`);
      if (etape.dans) assert.ok(CONTENANTS[etape.dans], `${recette.nom} : ${etape.dans}`);
      for (const i of etape.ingredients ?? etape.couches ?? etape.aliments ?? []) assert.ok(i?.dessin && i.nom, recette.nom);
      if (etape.sur) assert.ok(grillePoints(etape.sur).length > 20, recette.nom);
    }
    // Il faut une couleur pour salir l'assiette : celle du plat, ou celle qu'on étale.
    assert.ok(recette.teinte || recette.etapes.some((e) => e.couleurs), recette.nom);
    assert.ok(!/undefined|NaN/.test(JSON.stringify(recette)), recette.nom);
  }
});

test('repas : chaque bac tient dans le plan de travail', () => {
  const tailles = recettes.flatMap((r) => r.etapes).map((e) => e.ingredients ?? e.couches).filter(Boolean).map((l) => l.length);
  for (const n of tailles) {
    for (const { x, y } of cases(n + 1)) assert.ok(x - 62 >= PLAN.x && x + 62 <= 1000 && y - 62 >= 0 && y + 62 <= 700);
  }
});

test('repas : toute la vaisselle sale peut se laver', () => {
  for (const { service } of recettes) {
    const c = CONTENANTS[CONTENANTS[service].lavage ?? service];
    assert.ok(grillePoints(c.dedans, 24, 280).length > 30, service);
    assert.ok(c.taches.every(([x, y]) => c.dedans(x, y)), service);
  }
  assert.equal(salir('assiette', '#dd4630').match(/class="tache"/g).length, CONTENANTS.assiette.taches.length);
  assert.ok(EGOUTTOIR.every(({ x }) => surEgouttoir(x)));
  assert.ok(!surEgouttoir(362));
});

test('repas : les bonhommes se dessinent avec chaque expression', () => {
  for (const b of bonhommes) {
    for (const e of ['sourire', 'ouverte', 'mache', 'ravi']) assert.ok(!/undefined|NaN/.test(dessinerBonhomme(b, e)), b.nom);
  }
});

test('repas : un aliment se pose dans le récipient, jamais loin à côté', () => {
  assert.deepEqual(poserDans(50, -30, 170), { x: 50, y: -30 });
  assert.ok(Math.hypot(...Object.values(poserDans(0, 260, 170))) <= 170.01);
  assert.equal(poserDans(300, 0, 170), null);
  assert.deepEqual(poserDans(0, 0, 170), { x: 0, y: 0 });
});

test('repas : les tranches se suivent, et s\'écartent à chaque coup de couteau', () => {
  for (let i = 0; i < NB_COUPS; i++) assert.equal(tranche(i, 200)[1], tranche(i + 1, 200)[0]);
  assert.ok(tranche(0, 200)[0] < -200 && tranche(NB_COUPS, 200)[1] > 200);
  assert.ok([0, 1, 2, 3].every((i) => ecarter(i, 0) === 0));
  const places = [0, 1, 2, 3].map((i) => ecarter(i, NB_COUPS));
  assert.ok(places.every((x, i) => !i || x > places[i - 1]));
  assert.equal(ecarter(2, 1), ecarter(3, 1)); // pas encore coupées : elles bougent ensemble
});

test('repas : remuer compte tout le chemin, et l\'angle autour du centre', () => {
  const quart = remuer({ x: 100, y: 0 }, { x: 0, y: 100 });
  assert.ok(Math.abs(quart.angle - 90) < 1e-9 && quart.longueur > 141);
  assert.ok(remuer({ x: 0, y: 100 }, { x: 100, y: 0 }).angle < 0);
  assert.deepEqual(remuer({ x: -10, y: 0 }, { x: 10, y: 0 }), { longueur: 20, angle: 0 });
});

test('repas : burger et glace s\'empilent jusqu\'à une limite', () => {
  assert.ok(surBurger(0, 0, 0) && !surBurger(0, 0, MAX_COUCHES) && !surBurger(300, 0, 0));
  assert.ok(surGlace(0, 50, 0) && !surGlace(300, 50, 0) && !surGlace(0, 50, MAX_BOULES));
  assert.equal(poserGarniture({}, 0, 50, 0), null); // il faut d'abord une boule
  assert.equal(poserGarniture({ sommet: true }, 10, 0, 3).boule, 2);
  assert.ok(Math.hypot(poserGarniture({}, 90, 60, 1).x, 0) <= 36);
});

test('repas : décors sur le gâteau, bougies chacune à sa place', () => {
  assert.deepEqual(poserDecor(10, 30), { x: 10, y: 30 });
  const ramene = poserDecor(250, 180);
  assert.ok(surGateau(ramene.x, ramene.y));
  assert.equal(poserDecor(-250, -250), null);
  const prises = [];
  for (let place; (place = placeBougie(0, -140, prises));) prises.push(place);
  assert.ok(prises.length >= 5);
  assert.equal(new Set(prises.map((p) => p.x)).size, prises.length);
  assert.ok(prises.every((p) => ETAGES.some((e) => e.haut === p.y)));
  assert.equal(placeBougie(600, 0, []), null);
});

test('repas : le bol se vide peu à peu, et les taches restent visibles', () => {
  const niveaux = Array.from({ length: NB_BOUCHEES + 1 }, (_, i) => niveau(i));
  assert.ok(niveaux.every((v, i) => !i || v < niveaux[i - 1]));
  assert.equal(niveaux.at(-1), 0);
  assert.equal(teinteVisible('#dd4630'), '#dd4630');
  assert.notEqual(teinteVisible('#fff4dc'), '#fff4dc');
});
