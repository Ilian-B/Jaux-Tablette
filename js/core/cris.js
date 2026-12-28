// Vrais enregistrements d'animaux ; auteurs et licences dans sons/CREDITS.md.
// cri : { fichier de sons/, vitesse } ; ralentir rend plus grave, accélérer plus aigu.
// Personne n'a enregistré de dinosaure : comme au cinéma, on transforme des cris d'animaux.
const cri = (fichier, vitesse = 1) => ({ fichier, vitesse });

export const CRIS = {
  vache: cri('vache'),
  mouton: cri('mouton'),
  cochon: cri('cochon'),
  poule: cri('poule'),
  canard: cri('canard'),
  cheval: cri('cheval'),
  lion: cri('lion'),
  elephant: cri('elephant'),
  singe: cri('singe'),
  ours: cri('ours'),
  crocodile: cri('crocodile'),
  baleine: cri('baleine'),
  bebeDino: cri('ours', 1.6),
  pterodactyle: cri('elephant', 1.5),
  tyrannosaure: cri('lion', 0.65),
  triceratops: cri('vache', 0.6),
  stegosaure: cri('crocodile', 0.8),
  diplodocus: cri('elephant', 0.5),
};
