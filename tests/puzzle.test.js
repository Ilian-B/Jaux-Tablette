import test from 'node:test';
import assert from 'node:assert/strict';
import { bienPlacee, contour, decouper, rangerBac } from '../js/jeux/puzzle/logique.js';

test('les bords voisins s’emboîtent et le tour est droit', () => {
  const [colonnes, rangees] = [3, 3];
  const pieces = decouper(colonnes, rangees, 600);
  assert.equal(pieces.length, 9);
  pieces.forEach(({ bords: [haut, droite, bas, gauche] }, i) => {
    const [c, r] = [i % colonnes, Math.floor(i / colonnes)];
    if (c < colonnes - 1) assert.equal(droite + pieces[i + 1].bords[3], 0);
    if (r < rangees - 1) assert.equal(bas + pieces[i + colonnes].bords[0], 0);
    assert.equal(haut === 0, r === 0);
    assert.equal(droite === 0, c === colonnes - 1);
    assert.equal(bas === 0, r === rangees - 1);
    assert.equal(gauche === 0, c === 0);
  });
});

test('le contour a une courbe par languette ou encoche', () => {
  const d = contour({ l: 100, h: 100, bords: [0, 1, -1, 0] });
  assert.equal(d.match(/A/g).length, 2);
  assert.ok(!d.includes('NaN'));
});

test('une pièce n’est acceptée que sur sa propre case', () => {
  const [a, b] = decouper(2, 1, 600);
  assert.ok(bienPlacee(a, a.x + 100, a.y - 100));
  assert.ok(!bienPlacee(a, b.x, b.y));
});

test('les pièces tiennent dans le bac sans se chevaucher', () => {
  for (const [c, r] of [[2, 2], [3, 2], [3, 3]]) {
    const pieces = decouper(c, r, 560);
    const { l, h } = pieces[0];
    const places = rangerBac(pieces.length, pieces[0], { x: 700, y: 0, l: 300, h: 700 });
    places.forEach((p, i) => {
      assert.ok(p.x - (l * p.echelle) / 2 >= 700 && p.x + (l * p.echelle) / 2 <= 1000);
      assert.ok(p.y - (h * p.echelle) / 2 >= 0 && p.y + (h * p.echelle) / 2 <= 700);
      for (const q of places.slice(i + 1)) {
        assert.ok(Math.abs(p.x - q.x) >= l * p.echelle || Math.abs(p.y - q.y) >= h * p.echelle);
      }
    });
  }
});
