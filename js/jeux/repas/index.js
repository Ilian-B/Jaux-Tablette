// Repas complet : cuisiner l'entrée, le plat et le dessert, servir le convive, puis faire la vaisselle.
import { sons } from '../../core/audio.js';
import { grille, jeuAvecChoix } from '../../core/choix.js';
import { groupe, icone, image, installerCuisine, placer } from '../../core/cuisine/scene.js';
import { bonhommes, dessinerBonhomme } from './bonhommes.js';
import { GESTES, vapeur } from './gestes.js';
import { CENTRE, preparerCarte } from './logique.js';
import { SERVICES } from './recettes.js';
import { inviter, laver, manger, saluer } from './table.js';
import { CONTENANTS } from './vaisselle.js';

function jouer(zone, { convive }, { apres, finir, ecran }) {
  const carte = preparerCarte(SERVICES);
  const plats = []; // [{ recette, contenu, teinte }], dans l'ordre des services

  const choisir = (rang) => ecran(() => {
    zone.append(grille(
      carte[rang].map((recette) => ({ nom: recette.nom, image: () => image(recette.apercu), recette })),
      ({ recette }) => cuisiner(rang, recette),
    ));
  }, rang ? () => choisir(rang - 1) : undefined);

  const cuisiner = (rang, recette) => ecran(() => {
    const { svg, nouveauPlan, retirerPlan } = installerCuisine(zone);
    const contenu = groupe();
    let recipient = null;
    const cuisine = {
      svg, contenu, apres, nouveauPlan, retirerPlan, convive, teinte: recette.teinte,
      /** Pose la préparation au centre, dans ce contenant ; null : sans rien dessous. */
      poste(nom = recette.service) {
        recipient?.remove();
        // Déplacer un élément dans la page relancerait son animation d'apparition.
        contenu.querySelectorAll('.apparait').forEach((e) => e.classList.remove('apparait'));
        recipient = groupe(nom ? CONTENANTS[nom].dessin : '', placer(CENTRE.x, CENTRE.y));
        contenu.setAttribute('transform', placer(CENTRE.x, CENTRE.y).transform);
        svg.append(recipient, contenu);
      },
      /** Le convive attend, à droite. */
      regarder() {
        const perso = inviter(convive, 812, 320, 0.92);
        svg.append(perso.g);
        cuisine.attente?.g.remove();
        cuisine.attente = perso;
        return perso;
      },
    };

    const avancer = (i) => {
      cuisine.attente?.g.remove();
      cuisine.attente = null;
      const etape = recette.etapes[i];
      if (!etape) {
        presenter();
        return;
      }
      GESTES[etape.geste](cuisine, { ...etape, suivante: recette.etapes[i + 1]?.geste }, () => avancer(i + 1));
    };

    function presenter() {
      cuisine.poste();
      nouveauPlan();
      if (recette.echelle) contenu.setAttribute('transform', placer(CENTRE.x, CENTRE.y, recette.echelle).transform);
      const perso = cuisine.regarder();
      perso.expression('ravi');
      perso.sauter();
      const fumee = vapeur();
      fumee.setAttribute('transform', placer(CENTRE.x, CENTRE.y - 60).transform);
      if (rang < 2) svg.append(fumee);
      sons.feter();
      plats[rang] = { recette, contenu: contenu.cloneNode(true), teinte: recette.teinte ?? cuisine.teinte };
      apres(2300, () => (rang + 1 < SERVICES.length ? choisir(rang + 1) : servir()));
    }

    avancer(0);
  }, () => choisir(rang));

  const servir = () => ecran(
    () => manger(zone, convive, plats, { apres, suite: vaisselle }),
    () => choisir(SERVICES.length - 1),
  );
  const vaisselle = () => ecran(
    () => laver(zone, plats, { apres, suite: () => ecran(() => saluer(zone, convive, plats, { apres, suite: finir }), vaisselle) }),
    servir,
  );

  choisir(0);
}

// --- Images des menus.
const portrait = (b, expression) => `<rect x="-300" y="-300" width="600" height="600" fill="${b.rayures}" fill-opacity=".45" stroke="none"/><g transform="translate(0 -20) scale(1.35)">${dessinerBonhomme(b, expression)}</g>`;
const mini = (recette, x, y, t) => `<g transform="translate(${x} ${y}) scale(${t})">${recette.apercu}</g>`;
const parNom = (rang, nom) => SERVICES[rang].find((r) => r.nom === nom);

export const repas = {
  id: 'repas',
  nom: 'Repas complet',
  icone: icone(`<g transform="translate(0 -75) scale(1.12)">${dessinerBonhomme(bonhommes[0], 'ouverte')}</g><path d="M-300 130H300V300H-300z" fill="#ffb3b3"/>
    ${mini(parNom(0, 'Soupe'), -195, 190, 0.36)}${mini(parNom(1, 'Hamburger'), 0, 190, 0.42)}${mini(parNom(2, 'Glace'), 200, 165, 0.42)}`),
  demarrer: jeuAvecChoix({
    options: bonhommes.map((b) => ({ nom: b.nom, convive: b, image: () => image(portrait(b, 'sourire')) })),
    jouer,
  }),
};
