// Formulaires d'examen — Ceintures noires, 1er au 6e degré (Dan)
// Pas de feuille officielle : contenu établi d'après les fiches du site
// (docs/9-progression/ceintures/11_Noire_I.md … 16_Noire_VI.md et 7-combat/progression.md),
// dans la présentation des feuilles de grades Gup. Le formulaire du Ne degré sert à l'examen
// passé par un Ne Dan pour obtenir le degré suivant, comme les feuilles Gup.
var N = window.EXAMENS = window.EXAMENS || {};
var PAS_DAN = ["Amorce", "Trajectoire", "Finition", "POSITIONS", "Déplacement : pied parallèle au sol", "Mouvement de vague"];
var COMBAT_LIBRE = ["Position de combat : garde et position des pieds", "Mobilité / déplacement", "Enchaînements de techniques", "Esquives et blocages", "Timing et contre-attaque"];
var ETIQ_DAN = ["ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE",
  "<i>Exemple</i> : prêcher par l'exemple, implication dans la vie du club, encadrement des plus jeunes"];
function noireTheorie(tuls, extra) {
  return { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: extra.concat(
    tuls.map(function (t) { return "Utilité et/ou mécanisme des techniques relatives à " + t; }),
    tuls.map(function (t) { return "Définition de " + t + " et le nombre de mouvements"; })) };
}
function noireFormes(tuls, revision) {
  return { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" },
    formes: tuls.map(function (t) { return { n: t, r: 1 }; }).concat([{ n: "Forme de révision au choix de l'examinateur : " + revision, choix: 1 }]), items: [] };
}
function prerequis(items) {
  return { type: "liste", titre: "Admissibilité", eval: { titre: "Pré-requis vérifiés", sansCote: 1 }, items: items };
}
N.noire = [
{ id: "1", grade: "1<sup>er</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 2<sup>e</sup> Dan", sections: [
  prerequis(["Minimum d'un an et demi (18 mois) d'entraînement actif depuis l'obtention du 1er Dan ITF", "Trois évaluations préparatoires réussies sous un examinateur international (5e Dan ou plus)"]),
  noireFormes(["Kwang-Gae", "Po-Eun", "Ge-Baek"], "Chon-Ji à Choong-Moo"),
  { type: "pas", titre: "Combats arrangés", eval: { titre: "Évaluation globale des combats arrangés <i>(Sambo, Ibo, Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "2 combats sur 3 pas, 2 combats sur 2 pas, 6 combats sur 1 pas.",
    tables: [ { titre: "Combat sur 3 pas (2)", p: "PAS" }, { titre: "Combat sur 2 pas (2)", p: "PAS" }, { titre: "Combat sur 1 pas (6)", p: PAS_DAN } ] },
  { type: "grille", titre: "Combat libre", eval: { titre: "Évaluation globale du combat <i>(Jayu Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] }, lignes: COMBAT_LIBRE },
  { type: "grille", titre: "Autodéfense", obj: "Mise en situation contre un agresseur armé d'un bâton.", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Esquive ou blocage de l'attaque au bâton", "Contre-attaque", "Contrôle et désarmement"] },
  { type: "casse", titre: "Cassage", nb: "N.B. Coup de poing : coup du côté du poing pour les 40 ans et plus. Coup de pied circulaire sauté : non requis pour les 40 ans et plus.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Poing", "Inv. arr.", "Circ. sauté"] }, items: [
    { n: "Coup de poing", ref: "H = 3 planches" },
    { n: "Coup de pied circulaire inversé arrière", ref: "H = 3 planches ; H 40 ans et plus et F = 2 planches" },
    { n: "Coup de pied circulaire sauté", ref: "H et F = 1 planche au bout des doigts (bras levé) ; 35 à 39 ans = 1 planche au coude" } ] },
  { type: "do" },
  noireTheorie(["Kwang-Gae", "Po-Eun", "Ge-Baek"], ["Volume 1 de l'Encyclopédie du Taekwon-Do", "Lexique officiel", "Signification de la ceinture noire et du 1er degré"]),
  { type: "liste", titre: "Étiquette et responsabilité", eval: { titre: "Évaluation globale de l'étiquette" }, items: ETIQ_DAN }
]},
{ id: "2", grade: "2<sup>e</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 3<sup>e</sup> Dan", sections: [
  prerequis(["Minimum de deux ans (24 mois) d'entraînement actif depuis l'obtention du 2e Dan ITF", "Trois évaluations préparatoires sous un examinateur international (6e Dan ou plus)"]),
  noireFormes(["Eui-Am", "Choong-Jang", "Juche"], "Chon-Ji à Ge-Baek"),
  { type: "pas", titre: "Combats arrangés", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "10 techniques de combat sur 1 pas.", p: PAS_DAN },
  { type: "grille", titre: "Combat", obj: "Combat libre réglementaire ; combat utilisant exclusivement les jambes <i>(Bal Matsogi)</i>.", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: COMBAT_LIBRE.concat(["Combat de pieds : variété et contrôle des coups de pied"]) },
  { type: "grille", titre: "Autodéfense", obj: "Défense contre un agresseur armé d'un couteau.", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Esquive ou blocage de l'attaque au couteau", "Contrôle du bras armé", "Contre-attaque et désarmement"] },
  { type: "casse", titre: "Cassage", nb: "N.B. Les deux techniques sautées ne sont pas requises pour les 35 ans et plus.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Tranchant", "Côté sauté", "Avant sauté"] }, items: [
    { n: "Coup du tranchant de la main", ref: "H = 3 planches ; F = 2 planches" },
    { n: "Coup de pied de côté sauté en hauteur", ref: "H = 1 planche au coude (bras levé) ; F = 1 planche à hauteur des yeux" },
    { n: "Coup de pied avant sauté sur place", ref: "1 planche à hauteur du bout des doigts" } ] },
  { type: "do" },
  noireTheorie(["Eui-Am", "Choong-Jang", "Juche"], ["Volume 1 de l'Encyclopédie du Taekwon-Do", "Lexique officiel", "Signification du 2e degré"]),
  { type: "liste", titre: "Étiquette et responsabilité", eval: { titre: "Évaluation globale de l'étiquette" }, items: ETIQ_DAN }
]},
{ id: "3", grade: "3<sup>e</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 4<sup>e</sup> Dan (Sabum)", sections: [
  prerequis(["Minimum de trois ans (36 mois) d'entraînement actif depuis l'obtention du 3e Dan ITF, sous un instructeur de 7e degré ou plus", "Trois évaluations préparatoires sous un examinateur international (7e Dan ou plus)", "Cours d'Instructeur International de l'ITF réussi", "Protocole d'entente de collaboration avec son instructeur"]),
  noireFormes(["Sam-Il", "Yoo-Sin", "Choi-Yong"], "Chon-Ji à Juche"),
  { type: "grille", titre: "Combat semi-libre (50 secondes)", obj: "Combat semi-libre d'une durée continue de 50 secondes.", eval: { titre: "Évaluation globale du combat semi-libre <i>(Ban Jayu Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Continuité sur 50 secondes", "Variété des attaques", "Logique des défenses", "Contrôle des techniques", "Mobilité / déplacement"] },
  { type: "grille", titre: "Combat sportif", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] }, lignes: COMBAT_LIBRE },
  { type: "grille", titre: "Autodéfense", obj: "Démonstration technique continue de 2 minutes de défense réaliste contre un adversaire armé.", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position et distance de protection", "Défense contre l'arme", "Contre-attaque", "Contrôle et désarmement", "Continuité et réalisme sur 2 minutes"] },
  { type: "casse", titre: "Cassage", nb: "N.B. 40 ans et plus (H et F) : une technique de membre supérieur et une technique de membre inférieur au choix, en puissance pure.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Revers", "Arr. sauté", "Inv. sauté"] }, items: [
    { n: "Revers du poing <i>(Dung joomuk)</i>", ref: "H = 2 planches ; F = non requis" },
    { n: "Coup de pied arrière sauté en hauteur <i>(Twimyo dwit chagi)</i>", ref: "H = 1 planche au coude (bras levé) ; F = 1 planche à hauteur des yeux" },
    { n: "Coup de pied circulaire inversé arrière sauté <i>(Twimyo bandae dollyo chagi)</i>", ref: "H = 1 planche au bout des doigts ; F et H de 35 à 39 ans = 1 planche au coude" },
    { n: "Puissance combinée (40 ans et plus)", ref: "1 technique de main + 1 technique de pied au choix" } ] },
  { type: "do" },
  noireTheorie(["Sam-Il", "Yoo-Sin", "Choi-Yong"], ["Volumes 1 et 2 de l'Encyclopédie du Taekwon-Do", "Signification du titre de Sabum (instructeur international)"]),
  { type: "liste", titre: "Étiquette, responsabilité et enseignement", eval: { titre: "Évaluation globale de l'étiquette et de l'enseignement" }, items: ETIQ_DAN.concat(["<i>Enseignement</i> : capacité à diriger un groupe et à corriger un élève"]) }
]},
{ id: "4", grade: "4<sup>e</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 5<sup>e</sup> Dan", sections: [
  prerequis(["Minimum de quatre ans (48 mois) d'entraînement actif depuis l'obtention du 4e Dan ITF", "Trois évaluations préparatoires réussies sous un examinateur 7e Dan ou plus", "Cours d'Instructeur International suivi depuis son 4e Dan", "Protocole d'entente d'enseignement"]),
  noireFormes(["Yon-Gae", "Ul-Ji", "Moon-Moo"], "Chon-Ji à Choi-Yong"),
  { type: "grille", titre: "Combat semi-libre (50 secondes)", obj: "Combat semi-libre continu de 50 secondes.", eval: { titre: "Évaluation globale du combat semi-libre <i>(Ban Jayu Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Continuité sur 50 secondes", "Variété des attaques", "Logique des défenses", "Contrôle des techniques", "Mobilité / déplacement"] },
  { type: "grille", titre: "Combat sportif", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] }, lignes: COMBAT_LIBRE },
  { type: "grille", titre: "Autodéfense", obj: "Démonstration de défense et de contrôle contre deux agresseurs simultanés.", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Placement face aux deux agresseurs", "Distance de protection", "Défenses", "Contre-attaques", "Contrôle des deux agresseurs"] },
  { type: "casse", titre: "Cassage", nb: "N.B. 40 ans et plus (H et F) : programme aménagé en puissance.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Côté sauté", "Circ. sauté", "Vit. / préc."] }, items: [
    { n: "Coup de pied de côté sauté en hauteur", ref: "H = au coude ; F = à hauteur des yeux" },
    { n: "Coup de pied circulaire sauté", ref: "H = au bout des doigts ; F et H de 35 à 39 ans = au coude" },
    { n: "Vitesse et précision", ref: "Coup de pied de côté en puissance ; coup de pied circulaire en vitesse sur 1 planche suspendue" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie : thèse", eval: { titre: "Évaluation globale de la thèse", sous: "Contenu et soutenance" }, items: [
    "INPUT:Sujet de la thèse", "Thèse d'au moins 15 pages (double interligne) remise", "Sujet technique, philosophique ou historique du Taekwon-Do bien délimité",
    "Qualité de la recherche et des sources", "Clarté de la soutenance", "Réponses aux questions du jury",
    "Utilité et/ou mécanisme des techniques relatives à Yon-Gae, Ul-Ji et Moon-Moo" ] },
  { type: "liste", titre: "Étiquette, responsabilité et enseignement", eval: { titre: "Évaluation globale de l'étiquette et de l'enseignement" }, items: ETIQ_DAN.concat(["<i>Enseignement</i> : capacité à diriger un groupe et à corriger un élève"]) }
]},
{ id: "5", grade: "5<sup>e</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 6<sup>e</sup> Dan", sections: [
  prerequis(["Minimum de cinq ans (60 mois) d'entraînement actif depuis l'obtention du 5e Dan ITF", "Deux évaluations préparatoires réussies sous un examinateur 8e Dan ou plus", "Exigences académiques d'instructeur international et protocole d'entente"]),
  noireFormes(["So-San", "Se-Jong"], "Kwang-Gae à Moon-Moo"),
  { type: "casse", titre: "Cassage", nb: "N.B. Sur planches suspendues : H = 2 planches, F = 1 planche. Non requis pour les 40 ans et plus.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Mains", "Pieds"] }, items: [
    { n: "Trois techniques de main", ref: "surfaces de frappe différentes", champs: 3 },
    { n: "Trois techniques de pied", ref: "techniques différentes", champs: 3 } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie : thèse", eval: { titre: "Évaluation globale de la thèse", sous: "Contenu et soutenance" }, items: [
    "INPUT:Sujet de la thèse", "Thèse d'au moins 20 pages (double interligne) remise", "Sujet approfondi du Taekwon-Do bien délimité",
    "Qualité de la recherche et des sources", "Clarté de la soutenance", "Réponses aux questions du jury",
    "Utilité et/ou mécanisme des techniques relatives à So-San et Se-Jong" ] },
  { type: "liste", titre: "Étiquette, responsabilité et enseignement", eval: { titre: "Évaluation globale de l'étiquette et de l'enseignement" }, items: ETIQ_DAN.concat(["<i>Enseignement</i> : qualité de l'enseignement donné au club"]) }
]},
{ id: "6", grade: "6<sup>e</sup> degré (Dan)", sous: "Ceinture noire — examen pour le 7<sup>e</sup> Dan (Maître)", sections: [
  prerequis(["Minimum de six ans (72 mois) d'entraînement actif depuis l'obtention du 6e Dan ITF", "Deux évaluations préparatoires réussies sous un examinateur 8e Dan ou plus", "Exigences académiques d'instructeur international et protocole d'entente"]),
  noireFormes(["Tong-Il"], "Chon-Ji à Se-Jong"),
  { type: "casse", titre: "Cassage", nb: "N.B. Sur planches suspendues : H = 2 planches, F = 1 planche. Non requis pour les 40 ans et plus.", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Mains", "Pieds"] }, items: [
    { n: "Trois techniques de main", ref: "surfaces de frappe différentes", champs: 3 },
    { n: "Trois techniques de pied", ref: "techniques différentes", champs: 3 } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie : thèse", eval: { titre: "Évaluation globale de la thèse", sous: "Contenu et soutenance" }, items: [
    "INPUT:Sujet de la thèse", "Thèse d'au moins 20 pages (double interligne) remise", "Sujet approfondi du Taekwon-Do bien délimité",
    "Qualité de la recherche et des sources", "Clarté de la soutenance", "Réponses aux questions du jury",
    "Utilité et/ou mécanisme des techniques relatives à Tong-Il" ] },
  { type: "liste", titre: "Étiquette, responsabilité et enseignement", eval: { titre: "Évaluation globale de l'étiquette et de l'enseignement" }, items: ETIQ_DAN.concat(["<i>Enseignement</i> : qualité de l'enseignement donné au club"]) }
]}
];
