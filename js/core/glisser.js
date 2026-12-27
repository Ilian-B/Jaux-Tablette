// Glisser-déposer dans un SVG, en coordonnées du viewBox.
// Chaque élément suit son propre doigt : une paume posée ailleurs ne gêne pas.
export function rendreGlissable(element, svg, { debut, bouge, fin }) {
  let doigt = null;

  const position = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  };

  element.addEventListener('pointerdown', (e) => {
    if (doigt !== null) return;
    doigt = e.pointerId;
    element.setPointerCapture(doigt);
    debut(position(e));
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
