import { crier, sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { confettis, FOND, groupe, icone, placer } from '../../core/cuisine/scene.js';
import { creer, dessinerSujet } from '../../core/dessin.js';
import { ajouterPiece } from '../../core/glisser.js';
import { BAC, bacVise, placerBacs, placerObjets, preparerTri } from './logique.js';
import { tris } from './tris.js';

const DIMENSIONS = { sujet: { l: 600, h: 440 }, objet: { l: 100, h: 100 } };
const dimensions = (objet) => (objet.sujet ? DIMENSIONS.sujet : DIMENSIONS.objet);

/** L'objet centré sur l'origine, dans un cadre l x h ; `taille` le réduit encore. */
function montrerObjet(objet, l, h, max = Infinity) {
  const d = dimensions(objet);
  const echelle = Math.min(max, l / d.l, h / d.h) * (objet.taille ?? 1);
  const g = groupe('', placer(0, 0, echelle));
  if (objet.sujet) {
    const centre = creer('g', { transform: 'translate(-500 -220)' });
    centre.append(dessinerSujet(objet.sujet));
    g.append(centre);
  } else g.innerHTML = objet.dessin;
  return { g, l: d.l * echelle, h: d.h * echelle };
}

/** Dessine un bac ; ranger(objet) y pose un objet, sauter() attire l'œil dessus. */
function dessinerBac(bac, place, combien) {
  const g = groupe('', placer(place.x, place.y, place.echelle));
  const corps = groupe(bac.fond);
  if (bac.vue) {
    // Un svg imbriqué coupe ce qui dépasse du cadre.
    const vue = creer('svg', { x: -BAC.l / 2, y: -BAC.h / 2, width: BAC.l, height: BAC.h, viewBox: `${-BAC.l / 2} ${-BAC.h / 2} ${BAC.l} ${BAC.h}` });
    vue.append(groupe(bac.vue));
    corps.append(vue, groupe(`<rect x="${-BAC.l / 2}" y="${-BAC.h / 2}" width="${BAC.l}" height="${BAC.h}" rx="6" fill="none" stroke="#fff" stroke-width="9"/>`));
  }
  const contenu = groupe();
  corps.append(contenu, groupe(bac.devant));
  g.append(corps);
  let ranges = 0;
  return {
    g,
    ranger(objet) {
      const rang = ranges++ - (combien - 1) / 2;
      const [l, h] = bac.vue ? [106, 78] : objet.sujet ? [118, 88] : [92, 92];
      const pose = groupe('', placer(rang * (bac.ecart ?? 74), bac.y + (bac.vue ? Math.abs(rang) * 38 : 0)));
      pose.append(montrerObjet(objet, l, h).g);
      if (rang === 0) contenu.prepend(pose); // celui du milieu, plus haut, reste derrière
      else contenu.append(pose);
    },
    sauter() {
      corps.classList.remove('saute');
      corps.getBoundingClientRect(); // relance l'animation
      corps.classList.add('saute');
    },
  };
}

function apercu(tri, n) {
  const svg = creer('svg', { viewBox: '-300 -300 600 600' });
  svg.append(groupe(FOND));
  const { bacs } = preparerTri({ ...tri.preparer(() => 0), ordonne: true }, n);
  const places = n === 2 ? [[-146, 0], [146, 0]] : [[-146, -130], [146, -130], [n === 3 ? 0 : -146, 140], [146, 140]];
  bacs.forEach((bac, i) => {
    const dessin = dessinerBac(bac, { x: places[i][0], y: places[i][1], echelle: 1 }, 1);
    dessin.ranger(bac.objets.at(-1));
    svg.append(dessin.g);
  });
  return svg;
}

function jouer(zone, { tri, n }, { apres, finir }) {
  const svg = creer('svg', { viewBox: '0 0 1000 700' });
  // Le parquet déborde du viewBox pour couvrir tous les écrans.
  svg.append(groupe(`<rect x="-1000" y="-1000" width="3000" height="2700" fill="#ecc795" stroke="none"/>
    <path d="M-1000-250h3000M-1000-80h3000M-1000 90h3000M-1000 260h3000M-1000 430h3000M-1000 600h3000M-1000 770h3000M-1000 940h3000" stroke="#ddb27a" stroke-width="5"/>
    <rect x="106" y="8" width="884" height="420" rx="34" fill="#cfeadf" stroke="#fff" stroke-width="8"/>
    <rect x="124" y="26" width="848" height="384" rx="22" fill="none" stroke="#9fd3bf" stroke-width="5" stroke-dasharray="16 16"/>`));
  zone.append(svg);

  const { bacs, objets, combien } = preparerTri(tri.preparer(), n);
  const dessins = placerBacs(n).map((place, i) => dessinerBac(bacs[i], place, combien));
  svg.append(...dessins.map((d) => d.g));

  const cases = placerObjets(objets.length);
  let restants = objets.length;
  objets.forEach(({ objet, bac }, i) => {
    const { g, l, h } = montrerObjet(objet, cases[i].l * 0.92, cases[i].h * 0.9, objet.sujet ? Infinity : 1.65);
    ajouterPiece(svg, {
      contenu: g, l, h, place: { x: cases[i].x, y: cases[i].y, echelle: 1 },
      lacher(x, y) {
        const vise = bacVise(n, x, y);
        if (vise < 0) return false;
        dessins[bac].sauter(); // le bon bac saute : il reçoit l'objet, ou montre où aller
        if (vise !== bac) return false;
        dessins[bac].ranger(objet);
        restants--;
        if (restants > 0) {
          sons.reussir();
          if (objet.sujet) crier(objet.sujet);
        } else {
          sons.feter();
          confettis(svg, apres);
          dessins.forEach((d) => d.sauter());
          apres(4000, finir);
        }
        return true;
      },
    });
  });
}

const petiteCaisse = (x, c, contenu) => `<g transform="translate(${x} 90)">${contenu}
  <path d="M-112-10H112L98 120H-98z" fill="${c}"/><path d="M-122-26H122V8H-122z" fill="${c}"/></g>`;

export const tri = {
  id: 'tri',
  nom: 'Le tri',
  icone: icone(petiteCaisse(-140, '#e8402f', '<circle cx="-42" cy="-60" r="50" fill="#e8402f"/><path d="M6-10V-100H92V-10z" fill="#e8402f"/>')
    + petiteCaisse(140, '#2f7de1', '<path d="M-92-10L-42-106L8-10z" fill="#2f7de1"/><circle cx="48" cy="-54" r="46" fill="#2f7de1"/>')
    + '<circle cx="140" cy="-170" r="54" fill="#2f7de1"/><path d="M-140-224L-84-124H-196z" fill="#e8402f"/>'),
  demarrer: jeuAvecChoix({
    options: tris.map((tri) => ({
      nom: tri.nom,
      image: () => apercu(tri, tri.niveaux.at(-1)),
      suite: { options: tri.niveaux.map((n) => ({ nom: `${n} bacs`, tri, n, image: () => apercu(tri, n) })) },
    })),
    jouer,
  }),
};
