// Formulaires d'examen — Programme enfant (transcription des feuilles Taekwon-Do ITF Québec)
var E = window.EXAMENS = window.EXAMENS || {};
E.enfant = [
{ id: "10", grade: "10<sup>e</sup> grade (gup)", sous: "Programme enfant", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Annun so jirugi", f: "Position assise coup de poing", r: 1, p: ["Amorce", "Angle du corps", "Position des pieds", "Jambes fléchies", "Position largeur", "Talons au sol", "Ligne centrale", "Épaules droites", "Synchronisme", "Trajectoire / Retour"] },
    { n: "Apcha busigi", f: "Coup de pied avant fouetté", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Hauteur", "Arme corporelle", "Angle du corps", "Action fouettée", "Jambe regroupée"] } ] },
  { type: "tech", titre: "Exercices fondamentaux", eval: { titre: "Évaluation globale des exercices fondamentaux", c: "TUL" }, items: [
    { n: "Saju jirugi", f: "Coup de poing 4 directions", r: 1, p: [] },
    { n: "Gunnun so kaunde ap jirugi", f: "Position de marche coup de poing", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so palmok najunde makgi", f: "Position de marche blocage bas", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] } ] },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>1. Atteinte des cibles immobiles ; 2. Déplacement (changement de côté sur place)</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MATE" },
    lignes: ["Garde", "Coup de poing du bras avant", "Coup de pied circulaire jambe avant", "Changement de côté"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Définition du nom « Taekwon-Do »", "Pays d'origine du Taekwon-Do", "Signification de la ceinture blanche",
    "Définition de <i>Saju jirugi</i> et le nombre de mouvements", "Utilité et/ou mécanisme des techniques relatives à <i>Saju jirugi</i>" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "Position pour réciter le credo", "Position pour attacher la ceinture" ] }
]},
{ id: "9", grade: "9<sup>e</sup> grade (gup)", sous: "Programme enfant", niveaux: ["Blanche I", "Blanche II"], sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Naeryo chagi", f: "Coup de pied marteau", r: 1, p: ["Amorce", "Trajectoire", "Hauteur", "Jambe fléchie", "Angle du corps", "Arme corporelle", "Descente du pied"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Saju makgi", niv: "Blanche I", r: 1 }, { n: "Chon-Ji", niv: "Blanche II", r: 1 } ], items: [
    { n: "Gunnun so an palmok kaunde makgi", f: "Position de marche blocage moyen", niv: "Blanche I", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sonkal najunde makgi", f: "Position de marche blocage bas tranchant de la main", niv: "Blanche I", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so palmok najunde makgi", f: "Position de marche blocage bas", niv: "Blanche II", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so kaunde ap jirugi", f: "Position de marche coup de poing", niv: "Blanche II", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so an palmok kaunde makgi", f: "Position en L blocage moyen", niv: "Blanche II", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 3 pas sans partenaire", niv: "Blanche I", eval: { titre: "Évaluation globale du combat sur 3 pas sans partenaire <i>(Sambo Matsogi)</i>", c: "BASE" }, p: "PAS" },
  { type: "pas", titre: "Combat sur 3 pas", niv: "Blanche II", eval: { titre: "Évaluation globale du combat sur 3 pas <i>(Sambo Matsogi)</i>", c: "PAS" }, p: "PAS" },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles immobiles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de poing bras arrière", "Coup de pied circulaire jambe arrière", "Coup de pied marteau ; switch circulaire (Blanche II)", "Déplacement pivot"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Dégagement sur saisie de poignet", "Utilisation du blocage bas"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Nom du fondateur du Taekwon-Do", "Utilité et/ou mécanisme des techniques relatives à <i>Saju makgi</i> ou Chon-Ji", "Définition de <i>Saju makgi</i> ou Chon-Ji et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "<i>Comportement</i> : lors d'une arrivée en retard / au moment de quitter la classe" ] }
]},
{ id: "8-7", grade: "8<sup>e</sup> et 7<sup>e</sup> grade (gup)", sous: "Programme enfant", niveaux: ["Jaune", "Jaune I"], sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Dollyo chagi", f: "Coup de pied circulaire", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Arme corporelle", "Angle du corps", "Jambe regroupée"] },
    { n: "Yopcha jirugi", f: "Coup de pied de côté", niv: "Jaune I", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Arme corporelle", "Maintenir 1 à 2 secondes", "Angle du corps", "Jambe regroupée"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Dan-Gun", r: 1, note: "# 13-14 = mouvement continu" }, { n: "Forme au choix de l'examinateur : Chon-Ji", choix: 1 } ], items: [
    { n: "Niunja so sonkal daebi makgi", f: "Position en L blocage moyen en garde avec tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so nopunde ap jirugi", f: "Position de marche coup de poing haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so sang palmok makgi", f: "Position en L double blocage haut et moyen", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so palmok nopunde makgi", f: "Position de marche blocage haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so sonkal kaunde yop taerigi", f: "Position en L coup du tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 3 pas sans partenaire", niv: "Jaune", eval: { titre: "Évaluation globale du combat sur 3 pas sans partenaire <i>(Sambo Matsogi)</i>", c: "BASE" }, p: "PAS" },
  { type: "pas", titre: "Combat sur 3 pas", niv: "Jaune I", eval: { titre: "Évaluation globale du combat sur 3 pas <i>(Sambo Matsogi)</i>", c: "PAS" }, p: "PAS" },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de poing sauté", "Coup de pied de côté", "Déplacement chassé", "Déplacement croisé"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Dégagement sur saisie par l'épaule arrière", "Utilisation du blocage moyen en garde avec tranchant de la main"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Date de la fondation du Taekwon-Do <i>(11 avril 1955)</i>", "Signification de la ceinture jaune", "Utilité et/ou mécanisme des techniques relatives à Dan-Gun", "Définition de Dan-Gun et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "<i>Comportement</i> : (1) lors d'une arrivée en retard / au moment de quitter la classe ; (2) lever la main pour une question ; saluer avant et après avoir reçu la réponse ; (3) garder le silence en classe", "Procédures pour entrer et sortir d'un plateau de compétition" ] }
]},
{ id: "7", grade: "7<sup>e</sup> grade (gup)", sous: "Programme enfant — Jaune II", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Golcho chagi", f: "Coup de pied crocheté avant", r: 1, p: ["Amorce", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Retour de la jambe"] } ] },
  "REF:adulte/7/1", "REF:adulte/7/2", "REF:adulte/7/3", "REF:adulte/7/4", "REF:adulte/7/5", "REF:adulte/7/6", "REF:adulte/7/7"
]},
{ id: "6-5", grade: "6<sup>e</sup> et 5<sup>e</sup> grade (gup)", sous: "Programme enfant", niveaux: ["Verte", "Verte I"], sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Bandae dollyo golcho chagi", f: "Coup de pied crocheté arrière", niv: "Verte", r: 1, p: ["Amorce", "Continuité de la rotation", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Retour de la jambe"] },
    { n: "Dwitcha jirugi", f: "Coup de pied de côté arrière", niv: "Verte I", r: 1, p: ["Amorce", "Continuité de la rotation", "Pivot du pied au sol", "Trajectoire", "Angle du pied", "Angle du corps", "Hauteur", "Arme corporelle", "Retour de la jambe"] } ] },
  "REF:adulte/6/1", "REF:adulte/6/2", "REF:adulte/6/3", "REF:adulte/6/4", "REF:adulte/6/5", "REF:adulte/6/6", "REF:adulte/6/7"
]},
{ id: "5", grade: "5<sup>e</sup> grade (gup)", sous: "Programme enfant — Verte II", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Dwitcha milgi", f: "Coup de pied arrière", r: 1, p: ["Amorce", "Continuité de la rotation", "Pivot du pied au sol", "Trajectoire", "Angle du corps", "Hauteur", "Arme corporelle", "Retour de la jambe"] },
    { n: "Twimyo ap chagi", f: "Coup de pied avant sauté", r: 1, p: ["Amorce", "Course", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour"] } ] },
  "REF:adulte/5/1", "REF:adulte/5/2", "REF:adulte/5/3", "REF:adulte/5/4", "REF:adulte/5/6", "REF:adulte/5/7", "REF:adulte/5/8"
]},
{ id: "4-3", grade: "4<sup>e</sup> et 3<sup>e</sup> grade (gup)", sous: "Programme enfant", niveaux: ["Bleue", "Bleue I"], sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Bandae dollyo chagi", f: "Coup de pied inverse avant", niv: "Bleue", r: 1, p: ["Amorce", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Jambe tendue", "Arme corporelle"] },
    { n: "Twimyo dollyo chagi", f: "Coup de pied circulaire sauté", niv: "Bleue", r: 1, p: ["Amorce", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour de la jambe"] },
    { n: "Twimyo yopcha jirugi", f: "Coup de pied de côté sauté", niv: "Bleue I", r: 1, p: ["Amorce", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour de la jambe"] } ] },
  "REF:adulte/4/1", "REF:adulte/4/2", "REF:adulte/4/3", "REF:adulte/4/4", "REF:adulte/4/6", "REF:adulte/4/7",
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Comportement</i> lors d'un séminaire : lorsque l'on quitte avant la fin ou l'on arrive en retard" ] }
]},
{ id: "3", grade: "3<sup>e</sup> grade (gup)", sous: "Programme enfant — Bleue II", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Bandae dollyo chagi", f: "Coup de pied inverse arrière", r: 1, p: ["Amorce", "Continuité de la rotation", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du corps", "Angle du pied au sol", "Jambe tendue", "Arme corporelle"] },
    { n: "Twimyo bandae dollyo golcho chagi", f: "Coup de pied crocheté arrière sauté", r: 1, p: ["Amorce", "Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Hauteur", "Arme corporelle", "Angle du pied", "Retour de la jambe"] } ] },
  "REF:adulte/3/1", "REF:adulte/3/2", "REF:adulte/3/3", "REF:adulte/3/4", "REF:adulte/3/6", "REF:adulte/3/7", "REF:adulte/3/8"
]},
{ id: "2", grade: "2<sup>e</sup> grade (gup)", sous: "Programme enfant", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Twimyo dolmyo chagi", f: "Coup de pied de côté arrière sauté", r: 1, p: ["Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Arme corporelle", "Angle du pied", "Retour de la jambe"] } ] },
  "REF:adulte/2/1",
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres inférieurs :</b> au choix de l'attaquant.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "POSITIONS", "Déplacement : pied parallèle au sol"] },
  "REF:adulte/2/3", "REF:adulte/2/4", "REF:adulte/2/6", "REF:adulte/2/7", "REF:adulte/2/8"
]},
{ id: "1", grade: "1<sup>er</sup> grade (gup)", sous: "Programme enfant — Rouge I", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Twimyo dolmyo chagi", f: "Coup de pied de côté arrière sauté 360°", r: 1, p: ["Course", "Pied d'appel", "Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Arme corporelle", "Angle du pied", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Choong-Moo", r: 1, note: "# 14-15 = mouvement rapide" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok, Joong-Gun, Toi-Gye, Hwa-Rang", choix: 1 } ], items: "REFITEMS:adulte/1/1" },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres inférieurs :</b> au choix de l'attaquant.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "POSITIONS", "Déplacement : pied parallèle au sol"] },
  "REF:adulte/2/3", "REF:adulte/1/4",
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["De côté"] }, items: [
    { n: "Coup de pied de côté", ref: "H et F = 1 planche" } ] },
  { type: "do" }, "REF:adulte/1/7",
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Interaction avec les seniors</i>" ] }
]},
{ id: "1-II", grade: "1<sup>er</sup> grade (gup)", sous: "Programme enfant — Rouge II", sections: [
  "REF:adulte/1/0", "REF:adulte/1/1", "REF:adulte/1/2", "REF:adulte/1/3", "REF:adulte/1/4",
  { type: "casse", titre: "Cassage", nb: "N.B. Pour les enfants, les hommes de moins de 125 lb et les 35 ans et plus, les critères de référence « F » sont appliqués.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["De côté sauté", "De côté"] }, items: [
    { n: "Coup de pied de côté sauté", ref: "H = 4 personnes ; F = 3 personnes" }, { n: "Coup de pied de côté", ref: "H = 3 planches ; F = 2 planches" } ] },
  "REF:adulte/1/6", "REF:adulte/1/7", "REF:adulte/1/8"
]}
];
