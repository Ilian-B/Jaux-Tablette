import { sons } from '../../core/audio.js';
import { jeuAvecChoix } from '../../core/choix.js';
import { completer } from '../../core/cuisine/logique.js';
import {
  animalAuHasard, apercuCommande, auHasard, bulle, coche, groupe, icone, image,
  installerCuisine, invite, placer, proposer, remplirBac, servir,
} from '../../core/cuisine/scene.js';
import { melanger } from '../../core/melanger.js';
import { contenants, garnitures, parfums } from './douceurs.js';
import { BOULE, composer, GLACE, hauteur, poserGarniture, surGlace } from './logique.js';

const MAX_GARNITURES = 8; // par boule
const HAUT_GARNITURE = 60;

const pose = (dessin, x, y) => `<g transform="translate(${x} ${y})">${dessin}</g>`;
/** Glace terminée : des boules de bas en haut, puis une garniture. */
function dessinerGlace(contenant, elements) {
  const boules = elements.filter((e) => e.parfum);
  return contenant.dessin + boules.map((b, i) => pose(b.dessin, 0, hauteur(i))).join('')
    + elements.filter((e) => !e.parfum).map((g) => pose(g.dessin, 0, hauteur(boules.length - 1) - BOULE.r - 12)).join('');
}

/** Le modèle, dans la bulle : à refaire dans l'ordre, de bas en haut. */
function demandeModele(plan, client, contenant, modele) {
  bulle(plan, client);
  const [haut, bas] = [hauteur(modele.length - 2) - BOULE.r - HAUT_GARNITURE, 200];
  const echelle = 212 / (bas - haut);
  const dessin = groupe(dessinerGlace(contenant, modele), placer(880, 134 - (echelle * (haut + bas)) / 2, echelle));
  plan.append(dessin);
  let faits = 0;
  return {
    accepte: (element) => element === modele[faits],
    noter(element) {
      const y = element.parfum ? hauteur(faits) : hauteur(faits - 1) - BOULE.r - 12;
      dessin.insertAdjacentHTML('beforeend', coche(100, y, 1.35));
      faits++;
      return faits === modele.length;
    },
  };
}

function jouer(zone, { n }, { apres, finir }) {
  const { svg, nouveauPlan, retirerPlan } = installerCuisine(zone);
  const client = animalAuHasard();
  const glace = groupe('', placer(GLACE.x, GLACE.y));
  svg.append(glace);
  const boules = [];

  function etapeContenant() {
    proposer(nouveauPlan(), contenants.map((c) => ({ ...c, contenant: c, dessin: `<g transform="translate(0 -62) scale(.72)">${c.dessin}</g>` })),
      ({ contenant }) => etapeBoules(contenant));
  }

  function etapeBoules(contenant) {
    glace.append(groupe(contenant.dessin, { class: 'apparait' }));
    const plan = nouveauPlan();
    const auSommet = garnitures.filter((g) => g.sommet);
    const modele = n ? composer(parfums, auSommet, n) : null;
    remplirBac(plan, {
      ingredients: modele
        ? [...completer(modele.slice(0, -1), parfums, 5), ...completer([modele.at(-1)], melanger(auSommet), 3)]
        : [...parfums, ...garnitures],
      demande: modele && demandeModele(plan, client, contenant, modele),
      poser(element, x, y) {
        const [gx, gy] = [x - GLACE.x, y - GLACE.y];
        if (element.parfum) {
          if (!surGlace(gx, gy, boules.length)) return false;
          const boule = groupe(element.dessin, placer(0, hauteur(boules.length)));
          boules.push(boule);
          glace.append(boule);
          return true;
        }
        const place = poserGarniture(element, gx, gy, boules.length);
        if (!place) return false;
        const boule = boules[place.boule];
        if (boule.querySelectorAll('.garniture').length >= MAX_GARNITURES) return false;
        const g = groupe(element.dessin, { class: 'garniture', ...placer(place.x, place.y) });
        // Ce qui se plante au sommet passe derrière la boule : il a l'air enfoncé dedans.
        if (element.sommet && element.nom !== 'chantilly') boule.prepend(g);
        else boule.append(g);
        return true;
      },
      bouton: invite(client, 0, 0, 0.19).outerHTML,
      suite: etapeRepas,
    });
  }

  function etapeRepas() {
    retirerPlan();
    glace.remove();
    // Tout part du haut : les boules, puis le contenant croustillant.
    const morceaux = [...glace.children].map((contenu, i) => {
      contenu.removeAttribute('transform');
      contenu.classList.remove('apparait');
      return { contenu, x: GLACE.x, y: GLACE.y + (i ? hauteur(i - 1) : 0) };
    });
    let reste = morceaux.length;
    servir(svg, {
      client, morceaux, dansLOrdre: true, apres, finir,
      bruit: () => (--reste ? sons.lecher() : sons.croquer()),
    });
  }

  if (n) etapeBoules(auHasard(contenants));
  else etapeContenant();
}

// --- Images des menus.
const de = (liste, ...noms) => noms.map((nom) => liste.find((e) => e.nom === nom));
const GRANDE = `<g transform="translate(0 85) scale(.98)">${dessinerGlace(contenants[0], [...de(parfums, 'chocolat', 'fraise', 'menthe'), ...de(garnitures, 'cerise')])}</g>`;
const PILES = { 2: ['vanille', 'fraise'], 3: ['chocolat', 'citron', 'barbe à papa'], 4: ['menthe', 'orange', 'myrtille', 'fraise'] };
const demande = (n) => `<g transform="translate(165 ${70 + n * 22}) scale(.72)">${dessinerGlace(contenants[0], de(parfums, ...PILES[n]))}</g>`;

export const glaces = {
  id: 'glaces',
  nom: 'Glaces',
  icone: icone(GRANDE),
  demarrer: jeuAvecChoix({
    options: [
      { nom: 'Glace libre', n: 0, image: () => image(GRANDE) },
      ...[['elephant', 2], ['singe', 3], ['ours', 4]].map(([cri, n]) => ({
        nom: `Commande de ${n} boules`, n, image: () => apercuCommande(cri, demande(n), -110, 60, 0.6),
      })),
    ],
    jouer,
  }),
};
