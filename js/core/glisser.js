// Glisser-déposer dans un SVG, en coordonnées du viewBox.
import { sons } from './audio.js';
import { creer } from './dessin.js';

const TAILLE_TACTILE_MIN = 130;

// Chaque élément suit son propre doigt : une paume posée ailleurs ne gêne pas.
function rendreGlissable(element, svg, { debut, bouge, fin }) {
  let doigt = null;

  const position = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  };

  element.addEventListener('pointerdown', (e) => {
    if (doigt !== null) return;
    doigt = e.pointerId;
    debut(position(e)); // avant la capture : déplacer l'élément dans le DOM la ferait perdre
    element.setPointerCapture(doigt);
  });
  element.addEventListener('pointermove', (e) => {
    if (e.pointerId === doigt) bouge(position(e));
  });
  for (const type of ['pointerup', 'pointercancel']) {
    element.addEventListener(type, (e) => {
      if (e.pointerId !== doigt) return;
      doigt = null;
      fin();
    });
  }
}

/**
 * Pose dans le bac une pièce à glisser, dessinée autour de l'origine.
 * place : { x, y, echelle } dans le bac ; la pièce reprend sa taille réelle sous le doigt.
 * lacher(x, y) -> true si la pièce est à sa place : elle est alors retirée.
 * Sinon elle rentre dans le bac, sans son d'échec.
 */
export function ajouterPiece(svg, { contenu, l, h, place, lacher }) {
  const element = creer('g', { class: 'piece' });
  // Zone tactile invisible, élargie pour les petites pièces.
  const tl = Math.max(l, TAILLE_TACTILE_MIN / place.echelle);
  const th = Math.max(h, TAILLE_TACTILE_MIN / place.echelle);
  element.append(
    creer('rect', { x: -tl / 2, y: -th / 2, width: tl, height: th, fill: 'transparent', stroke: 'none' }),
    contenu,
  );
  svg.append(element);

  let { x, y } = place;
  let decalage = { x: 0, y: 0 };
  const poser = (echelle) => {
    element.style.transform = `translate(${x}px, ${y}px) scale(${echelle})`;
  };
  poser(place.echelle);

  rendreGlissable(element, svg, {
    debut(doigt) {
      element.classList.remove('revient');
      svg.append(element); // au premier plan
      decalage = { x: x - doigt.x, y: y - doigt.y };
      poser(1);
      sons.prendre();
    },
    bouge(doigt) {
      x = doigt.x + decalage.x;
      y = doigt.y + decalage.y;
      poser(1);
    },
    fin() {
      if (lacher(x, y)) {
        element.remove();
        return;
      }
      ({ x, y } = place);
      element.classList.add('revient');
      poser(place.echelle);
    },
  });
}
