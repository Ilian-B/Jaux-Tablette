import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { themes } from '../js/core/sujets/index.js';
import { CRIS } from '../js/core/cris.js';
import { rangerBac } from '../js/jeux/formes/logique.js';

const sujets = themes.flatMap((t) => t.sujets);

test('chaque thème suffit pour le plus grand memory (6 paires)', () => {
  for (const t of themes) assert.ok(t.sujets.length >= 6, t.nom);
  assert.equal(new Set(sujets.map((s) => s.nom)).size, sujets.length);
});

test('chaque sujet tient dans la scène, le cadre du puzzle et le bac', () => {
  for (const { nom, pieces, sol, illustration } of sujets) {
    assert.ok(sol && !/undefined|NaN/.test(illustration.join('')), nom);
    assert.ok(pieces.length >= 3 && pieces.length <= 6, nom);
    for (const p of pieces) {
      assert.ok(p.x - p.l / 2 >= 200 && p.x + p.l / 2 <= 800, `${nom} : ${p.forme} en largeur`);
      assert.ok(p.y - p.h / 2 >= 0 && p.y + p.h / 2 <= 440, `${nom} : ${p.forme} en hauteur`);
    }
    rangerBac(pieces, 1000, 585, 180).forEach(({ echelle }, i) => {
      assert.ok(pieces[i].l * echelle <= 1000 / pieces.length, nom);
      assert.ok(pieces[i].h * echelle <= 180, nom);
    });
  }
});

test('deux pièces de même forme et couleur sont identiques ou de tailles bien distinctes', () => {
  // Sinon l'enfant ne peut pas deviner laquelle va où.
  for (const { nom, pieces } of sujets) {
    for (const a of pieces) {
      for (const b of pieces) {
        if (a.forme !== b.forme || a.couleur !== b.couleur || (a.l === b.l && a.h === b.h)) continue;
        const rapport = Math.max(a.l * a.h, b.l * b.h) / Math.min(a.l * a.h, b.l * b.h);
        assert.ok(rapport >= 2, `${nom} : ${a.forme} ${a.couleur}`);
      }
    }
  }
});

test('chaque cri a son enregistrement et son crédit', () => {
  const credits = readFileSync(new URL('../sons/CREDITS.md', import.meta.url), 'utf8');
  for (const { cri, nom } of sujets) if (cri) assert.ok(CRIS[cri], nom);
  for (const { fichier } of Object.values(CRIS)) {
    assert.ok(existsSync(new URL(`../sons/${fichier}.m4a`, import.meta.url)), fichier);
    assert.ok(credits.includes(`| ${fichier} |`), `crédit : ${fichier}`);
  }
});
