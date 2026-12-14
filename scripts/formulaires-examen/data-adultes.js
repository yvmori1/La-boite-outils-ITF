// Formulaires d'examen — Programme adulte (transcription des feuilles Taekwon-Do ITF Québec)
// Abréviations : n = nom coréen, f = description française, p = points à observer, r = case « Reprise »
var A = window.EXAMENS = window.EXAMENS || {};
A.adulte = [
{ id: "10", grade: "10<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Annun so jirugi", f: "Position assise coup de poing", r: 1, p: ["Amorce", "Angle du corps", "Position des pieds", "Jambes fléchies", "Position largeur", "Talons au sol", "Ligne centrale", "Épaules droites", "Synchronisme", "Trajectoire / Retour"] },
    { n: "Apcha busigi", f: "Coup de pied avant fouetté", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Hauteur", "Arme corporelle", "Angle du corps", "Action fouettée", "Jambe regroupée"] },
    { n: "Naeryo chagi", f: "Coup de pied marteau", r: 1, p: ["Amorce", "Trajectoire", "Hauteur", "Jambe fléchie", "Angle du corps", "Arme corporelle", "Descente du pied"] } ] },
  { type: "tech", titre: "Exercices fondamentaux", eval: { titre: "Évaluation globale des exercices fondamentaux", c: "TUL" }, items: [
    { n: "Saju jirugi", f: "Coup de poing 4 directions", r: 1, p: [] },
    { n: "Saju makgi", f: "Blocage 4 directions (adulte : 13 ans +)", r: 1, p: [] },
    { n: "Gunnun so kaunde ap jirugi", f: "Position de marche coup de poing", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so palmok najunde makgi", f: "Position de marche blocage bas", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so an palmok kaunde makgi", f: "Position de marche blocage moyen", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sonkal najunde makgi", f: "Position de marche blocage bas tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] } ] },
  { type: "pas", titre: "Combat sur 3 pas, sans partenaire", eval: { titre: "Évaluation globale du combat sur 3 pas sans partenaire <i>(Sambo Matsogi)</i>", c: "BASE" }, p: "PAS" },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>1. Atteinte des cibles immobiles ; 2. Déplacement (changement de côté sur place)</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de poing du bras avant", "Coup de pied circulaire jambe avant", "Changement de côté"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Définition du nom « Taekwon-Do »", "Pays d'origine du Taekwon-Do", "Signification de la ceinture blanche",
    "Définition de <i>Saju jirugi</i> et le nombre de mouvements", "Utilité et/ou mécanisme des techniques relatives à <i>Saju jirugi</i>",
    "Définition de <i>Saju makgi</i> et le nombre de mouvements", "Utilité et/ou mécanisme des techniques relatives à <i>Saju makgi</i>" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "Position pour réciter le credo", "Position pour attacher la ceinture" ] }
]},
{ id: "9", grade: "9<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Dollyo chagi", f: "Coup de pied circulaire", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Arme corporelle", "Angle du corps", "Action fouettée", "Jambe regroupée"] },
    { n: "Yopcha jirugi", f: "Coup de pied de côté", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Arme corporelle", "Maintenir 1 à 2 secondes", "Angle du corps", "Jambe regroupée"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Chon-Ji", r: 1 } ], items: [
    { n: "Gunnun so palmok najunde makgi", f: "Position de marche blocage bas", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so kaunde ap jirugi", f: "Position de marche coup de poing", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so an palmok kaunde makgi", f: "Position en L blocage moyen", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 3 pas", eval: { titre: "Évaluation globale du combat sur 3 pas <i>(Sambo Matsogi)</i>", c: "PAS" }, p: "PAS" },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles immobiles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de poing bras arrière", "Coup de pied circulaire jambe arrière", "Coup de pied marteau", "Déplacement pivot"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Dégagement sur saisie de poignet", "Utilisation du blocage bas"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Nom du fondateur du Taekwon-Do", "Utilité et/ou mécanisme des techniques relatives à <i>Saju makgi</i> ou Chon-Ji", "Définition de <i>Saju makgi</i> ou Chon-Ji et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "<i>Comportement</i> : lors d'une arrivée en retard / au moment de quitter la classe" ] }
]},
{ id: "8", grade: "8<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Golcho chagi", f: "Coup de pied crocheté avant", r: 1, p: ["Amorce", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Jambe regroupée"] },
    { n: "Dwitcha jirugi", f: "Coup de pied de côté arrière", r: 1, p: ["Amorce", "Trajectoire", "Continuité de la rotation", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Dan-Gun", r: 1, note: "# 13-14 = mouvement continu" }, { n: "Forme au choix de l'examinateur : Chon-Ji", choix: 1 } ], items: [
    { n: "Niunja so sonkal daebi makgi", f: "Position en L blocage moyen en garde avec tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so nopunde ap jirugi", f: "Position de marche coup de poing haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so sang palmok makgi", f: "Position en L double blocage haut et moyen", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so palmok nopunde makgi", f: "Position de marche blocage haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so sonkal kaunde yop taerigi", f: "Position en L coup du tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 3 pas", eval: { titre: "Évaluation globale du combat sur 3 pas <i>(Sambo Matsogi)</i>", c: "PAS" }, p: ["Amorce", "Trajectoire", "Finition", "Pos. en L : longueur / angle des pieds", "Déplacement : pied parallèle au sol", "Mouvement de vague"] },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles mobiles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de poing sauté", "Coup de pied de côté", "Déplacement chassé", "Déplacement croisé"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Dégagement sur saisie par l'épaule arrière", "Utilisation du blocage moyen en garde avec tranchant de la main"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Date de la fondation du Taekwon-Do <i>(11 avril 1955)</i>", "Signification de la ceinture jaune", "Utilité et/ou mécanisme des techniques relatives à Dan-Gun", "Définition de Dan-Gun et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "<i>Comportement</i> : (1) lors d'une arrivée en retard / au moment de quitter la classe ; (2) lever la main pour une question ; saluer avant et après avoir reçu la réponse ; (3) garder le silence en classe", "Procédures pour entrer et sortir d'un plateau de compétition" ] }
]},
{ id: "7", grade: "7<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Bandae dollyo golcho chagi", f: "Coup de pied crocheté arrière", r: 1, p: ["Amorce", "Continuité de la rotation", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Retour de la jambe"] },
    { n: "Twimyo ap chagi", f: "Coup de pied avant sauté (adulte : 13-34 ans)", r: 1, p: ["Amorce", "Course", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Do-San", r: 1, note: "# 15-16 = mouvement rapide ; # 19-20 = mouvement rapide" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun", choix: 1 } ], items: [
    { n: "Gunnun so bakat palmok nopunde yop makgi", f: "Position de marche blocage haut latéral", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sun sonkut tulgi", f: "Position de marche piqué de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so dung joomuk nopunde yop taerigi", f: "Position de marche coup du revers du poing", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so bakat palmok nopunde hechyo makgi", f: "Position de marche double blocage d'arrêt", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Annun so sonkal yop taerigi", f: "Position assise coup du tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 2 pas", eval: { titre: "Évaluation globale du combat sur 2 pas <i>(Ibo Matsogi)</i>", c: "PAS" }, p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. assise : longueur / angle des pieds", "Déplacement : pied parallèle au sol", "Mouvement de vague"] },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de pied crocheté avant", "Déplacement chassé / glissé", "Feintes et diversions", "Timing offensif"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Dégagement sur tentative de saisie au collet de face (à une main et à deux mains)", "Utilisation du blocage moyen en garde avec le double blocage d'arrêt"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Date de la fondation de l'ITF <i>(22 mars 1966)</i>", "Utilité et/ou mécanisme des techniques relatives à Do-San", "Définition de Do-San et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "<i>Comportement</i> : (1) distance pour effectuer un salut ; (2) moment où l'élève se dirige pour serrer la main à son instructeur ou un maître" ] }
]},
{ id: "6", grade: "6<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Bandae dollyo chagi", f: "Coup de pied inverse arrière", r: 1, p: ["Amorce", "Continuité de la rotation", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Jambe tendue", "Arme corporelle"] },
    { n: "Bandae dollyo chagi", f: "Coup de pied inverse avant", r: 1, p: ["Amorce", "Trajectoire", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Jambe tendue", "Arme corporelle"] },
    { n: "Twimyo dollyo chagi", f: "Coup de pied circulaire sauté (adulte : 13-34 ans)", r: 1, p: ["Amorce", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Won-Hyo", r: 1 }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San", choix: 1 } ], items: [
    { n: "Niunja so sonkal nopunde anuro taerigi", f: "Position en L coup du tranchant de la main vers l'intérieur", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gojung so kaunde ap jirugi", f: "Position fixe coup de poing", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Guburyo junbi sogi", f: "Position d'attente fléchie A", p: ["Amorce", "Trajectoire", "Finition", "Angle du pied"] },
    { n: "Gunnun so palmok dollimyo makgi", f: "Position de marche blocage circulaire", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so palmok kaunde daebi makgi", f: "Position en L blocage moyen en garde", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 2 pas", eval: { titre: "Évaluation globale du combat sur 2 pas <i>(Ibo Matsogi)</i>", c: "PAS" }, p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. en L : longueur / angle des pieds", "Déplacement : pied parallèle au sol", "Mouvement de vague"] },
  { type: "grille", titre: "Combat", obj: "Objectifs d'évaluation : <i>Atteinte des cibles</i>", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT" },
    lignes: ["Garde", "Coup de pied crocheté arrière", "Switch circulaire en reculant", "Déplacement pivot arrière", "Timing défensif et technique en contre-attaque"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Défense sur coup de poing au visage (bras arrière)", "Défense sur coup de pied circulaire au corps", "Utilisation du blocage moyen en position de garde", "Utilisation du blocage circulaire"] },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Signification de la ceinture verte", "Utilité et/ou mécanisme des techniques relatives à Won-Hyo", "Définition de Won-Hyo et le nombre de mouvements" ] },
  { type: "do" },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Comportement</i> : (1) en dehors du <i>dojang</i> lors de la rencontre d'un instructeur ou d'un maître ; (2) distinction des degrés selon la couleur des cravates" ] }
]},
{ id: "5", grade: "5<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Dwitcha milgi", f: "Coup de pied arrière", r: 1, p: ["Amorce", "Continuité de la rotation", "Pivot du pied au sol", "Trajectoire", "Angle du corps", "Hauteur", "Arme corporelle", "Maintenir 1 à 2 secondes", "Retour de la jambe"] },
    { n: "Twimyo yopcha jirugi", f: "Coup de pied de côté sauté (adulte : 13-34 ans)", r: 1, p: ["Amorce", "Course", "Pied d'appel", "Amorce du saut", "Trajectoire", "Arme corporelle", "Hauteur", "Angle du corps", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Yul-Gok", r: 1, note: "# 2-3, 5-6, 9-10, 13-14 = mouvement rapide ; # 16-17, 19-20 = mouvement connecté" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo", choix: 1 } ], items: [
    { n: "Gunnun so sonbadak golcho makgi", f: "Position de marche blocage crocheté", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so ap palkup taerigi", f: "Position de marche coup de coude avant", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Kyocha so dung joomuk nopunde yop taerigi", f: "Position en X coup du revers du poing", p: ["Amorce", "Trajectoire", "Finition", "Croisement", "Talon soulevé"] },
    { n: "Gunnun so doo palmok nopunde makgi", f: "Position de marche double blocage haut latéral", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] } ] },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres supérieurs :</b> 1. Coup de poing direct ; 2. Coup du tranchant de la main descendant ; 3. Coup du revers du poing.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. en L : longueur / angle des pieds", "Pos. assise : largeur / angle des pieds", "Déplacement : pied parallèle au sol"] },
  { type: "grille", titre: "Combat", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Position de combat : garde et position des pieds", "Coup de pied arrière", "Coup de pied de côté arrière", "Mobilité / déplacement", "Esquives et blocages"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Utilisation du blocage crocheté"] },
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Coude", "De côté"] }, items: [
    { n: "Coup de coude", ref: "H = 2 planches ; F = 1 planche" }, { n: "Coup de pied de côté", ref: "H = 3 planches ; F = 2 planches" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Signification des points inscrits dans le <i>serment de l'adepte</i> : J'observerai le credo du taekwon-do ; Je respecterai mon instructeur et les seniors ; J'utiliserai le taekwon-do à de bonnes fins ; Je serai champion de la liberté et de la justice ; Je bâtirai un monde meilleur et pacifique",
    "Utilité et/ou mécanisme des techniques relatives à Yul-Gok", "Définition de Yul-Gok et le nombre de mouvements" ] },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Comportement</i> en dehors du <i>dojang</i> lors de la rencontre d'un instructeur ou d'un maître" ] }
]},
{ id: "4", grade: "4<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Twimyo bandae dollyo golcho chagi", f: "Coup de pied crocheté arrière sauté (adulte : 13-34 ans)", r: 1, p: ["Amorce", "Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Hauteur", "Arme corporelle", "Angle du pied", "Retour de la jambe"] },
    { n: "Yonso chagi", f: "Coup de pied consécutif : enchaînement de deux techniques au choix de l'examinateur (adulte : 35 ans +)", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Rotation du tronc", "Hauteur", "Arme corporelle", "Angle du corps", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Joong-Gun", r: 1, note: "# 15-16, 18-19 = mouvement rapide ; # 27, 29, 30 = mouvement lent" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok", choix: 1 } ], items: [
    { n: "Niunja so sonkal dung bakuro makgi", f: "Position en L blocage moyen du tranchant de la main inversé", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Dwitbal so sonbadak ollyo makgi", f: "Position arrière rapprochée blocage de la paume vers le haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so wi palkup taerigi", f: "Position de marche coup de coude vers le haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sang joomuk sewo jirugi", f: "Position de marche double coup de poing vertical", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sang joomuk dwijibo jirugi", f: "Position de marche double coup de poing inversé", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so kyocha joomuk chookyo makgi", f: "Position de marche blocage haut poings croisés", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Nachuo so sonbadak noollo makgi", f: "Position basse blocage des paumes avec pression", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gojung so mongdungi makgi", f: "Position fixe blocage en U", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres inférieurs :</b> 1. Coup de pied avant ; 2. Coup de pied circulaire ; 3. Coup de pied de côté.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. en L : longueur / angle des pieds", "Pos. assise : largeur / angle des pieds", "Déplacement : pied parallèle au sol"] },
  { type: "grille", titre: "Combat", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Position de combat : garde et position des pieds", "Switch coup de pied arrière", "Déplacement en angle et en cercle", "Mobilité / déplacement", "Esquives et blocages"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Utilisation du coup de coude", "Dégagement sur une attaque de côté", "Dégagement sur une prise de tête"] },
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Avant", "Circulaire"] }, items: [
    { n: "Coup de pied avant", ref: "H = 2 planches ; F = 1 planche" }, { n: "Coup de pied circulaire", ref: "H = 2 planches ; F = 1 planche" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Définition de la théorie de la puissance <i>(Masse × Vitesse²)</i>", "Signification de la ceinture bleue", "Utilité et/ou mécanisme des techniques relatives à Joong-Gun", "Définition de Joong-Gun et le nombre de mouvements" ] },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Comportement</i> lors d'un séminaire : (1) lorsque l'on quitte avant la fin ou l'on arrive en retard ; (2) lorsque l'on pose une question" ] }
]},
{ id: "3", grade: "3<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Twimyo dwitcha milgi", f: "Coup de pied arrière sauté", r: 1, p: ["Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Hauteur", "Arme corporelle", "Angle du pied", "Retour de la jambe"] },
    { n: "Dwitcha jirugi", f: "Coup de pied de côté arrière", r: 1, p: ["Amorce", "Trajectoire", "Continuité de la rotation", "Pivot du pied au sol", "Hauteur", "Angle du pied", "Angle du corps", "Angle du pied au sol", "Arme corporelle", "Retour de la jambe"] },
    { n: "Yonso chagi", f: "Coup de pied consécutif : enchaînement de deux techniques au choix de l'examinateur", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Rotation du tronc", "Hauteur", "Arme corporelle", "Angle du corps", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Toi-Gye", r: 1, note: "# 3 = mouvement lent ; # 6 = mouvement lent ; # 7-8 = mouvement continu ; # 12 = mouvement lent" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok, Joong-Gun", choix: 1 } ], items: [
    { n: "Gunnun so dwijibun sonkut najunde tulgi", f: "Position de marche piqué de la main inversé", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Moa so dung joomuk yopdwi taerigi", f: "Position rapprochée coup du revers du poing haut", p: ["Amorce", "Trajectoire", "Finition", "Angle des pieds"] },
    { n: "Gunnun so kyocha joomuk noollo makgi", f: "Position de marche blocage bas poings croisés", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Annun so bakat palmok san makgi", f: "Position assise blocage en W", p: ["Amorce", "Trajectoire", "Finition", "Largeur", "Angle des pieds"] },
    { n: "Niunja so doo palmok najunde miro makgi", f: "Position en L blocage bas poussé de l'avant-bras", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Moorup ollyo chagi", f: "Coup de genou vers le haut", p: ["Amorce", "Trajectoire", "Finition", "Position du pied"] },
    { n: "Gunnun so opun sonkut nopunde tulgi", f: "Position de marche piqué de la main haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Niunja so dung joomuk taerigi", f: "Position en L coup du revers du poing haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Kyocha so kyocha joomuk noollo makgi", f: "Position en X blocage bas poings croisés", p: ["Amorce", "Trajectoire", "Finition", "Croisement", "Talon soulevé"] },
    { n: "Niunja so sonkal najunde daebi makgi", f: "Position en L blocage bas en garde avec tranchant de la main", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres supérieurs :</b> au choix de l'attaquant.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. en L : longueur / angle des pieds", "Pos. assise : largeur / angle des pieds", "Déplacement : pied parallèle au sol"] },
  { type: "grille", titre: "Combat", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Position de combat : garde et position des pieds", "Pivot arrière, switch coup de pied circulaire", "Déplacement en angle et en cercle", "Mobilité / déplacement", "Esquives et blocages"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Utilisation du coup de genou sur une saisie de face", "Utilisation du coup de genou sur un étranglement de face", "Utilisation du coup de genou sur un étranglement de côté"] },
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Av. sauté", "Côté arr."] }, items: [
    { n: "Coup de pied avant sauté", ref: "H et F = 1 planche" }, { n: "Coup de pied de côté arrière", ref: "H = 2 planches ; F = 1 planche" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Énumération des cibles permises en combat sportif", "Définition du système de pointage en combat sportif", "Utilité et/ou mécanisme des techniques relatives à Toi-Gye", "Définition de Toi-Gye et le nombre de mouvements" ] },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Comportement</i> envers son instructeur ou son maître lors d'un repas officiel, d'un banquet" ] }
]},
{ id: "2", grade: "2<sup>e</sup> grade (gup)", sous: "Programme adulte", sections: [
  { type: "tech", titre: "Mouvements de base", eval: { titre: "Évaluation globale des mouvements de base", c: "BASE" }, items: [
    { n: "Twimyo dolmyo chagi", f: "Coup de pied de côté arrière sauté 360° (adulte : 13-34 ans)", r: 1, p: ["Course", "Pied d'appel", "Amorce du saut", "Rotation du tronc", "Trajectoire", "Angle du corps", "Arme corporelle", "Angle du pied", "Retour de la jambe"] },
    { n: "Yonso chagi", f: "Coup de pied consécutif : enchaînement de deux techniques au choix de l'examinateur (adulte : 35 ans +)", r: 1, p: ["Amorce", "Jambe groupée", "Trajectoire", "Pivot du pied au sol", "Rotation du tronc", "Hauteur", "Arme corporelle", "Angle du corps", "Retour de la jambe"] } ] },
  { type: "tul", titre: "Formes (Tul)", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Hwa-Rang", r: 1, note: "# 18-19 = mouvement rapide" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok, Joong-Gun, Toi-Gye", choix: 1 } ], items: [
    { n: "Annun so sonbadak miro makgi", f: "Position assise blocage poussé de la paume", p: ["Amorce", "Trajectoire", "Finition", "Largeur", "Angle des pieds"] },
    { n: "Soojik so sonkal naeryo taerigi", f: "Position verticale coup du tranchant de la main vers le bas", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Niunja so yop palkup tulgi", f: "Position en L coup de coude latéral arrière", p: ["Amorce", "Trajectoire", "Glissé", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Niunja so baro jirugi", f: "Position en L coup de poing direct", p: ["Amorce", "Trajectoire", "Angle du coup de poing", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Moa so palmok kaunde yobap makgi", f: "Position rapprochée blocage haut latéral interne", p: ["Amorce", "Trajectoire", "Finition", "Pieds collés", "Angle des pieds"] } ] },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres inférieurs :</b> au choix de l'attaquant.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Pos. en L : longueur / angle des pieds", "Pos. assise : largeur / angle des pieds", "Déplacement : pied parallèle au sol"] },
  { type: "grille", titre: "Combat", eval: { titre: "Évaluation globale du combat <i>(Matsogi)</i>", c: "MAT2", cols: ["Attaque", "Contre-attaque"] },
    lignes: ["Position de combat : garde et position des pieds", "Pivot avant, coup de pied crocheté arrière", "Enchaînement en variant les hauteurs des techniques / attaque surprise", "Mobilité / déplacement", "Esquives et blocages"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Utilisation du coup de coude arrière sur une saisie arrière", "Utilisation du coup de coude arrière sur un étranglement arrière"] },
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["Tech. main", "Inv. arr."] }, items: [
    { n: "Coup de poing", ref: "H = 2 planches" }, { n: "Coup du tranchant de la main", ref: "H = 2 planches ; F = 1 planche" }, { n: "Coup de pied inverse arrière", ref: "H = 2 planches ; F = 1 planche" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Définition du cycle d'entraînement en Taekwon-Do : <i>mouvements de base ; formes ; système de combat ; conditionnement physique ; autodéfense</i>", "Signification de la ceinture rouge", "Utilité et/ou mécanisme des techniques relatives à Hwa-Rang", "Définition de Hwa-Rang et le nombre de mouvements" ] },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "Procédures lors d'un déplacement en auto avec son instructeur ou son maître" ] }
]},
{ id: "1", grade: "1<sup>er</sup> grade (gup)", sous: "Programme adulte — Rouge I", sections: [
  { type: "tul", titre: "Formes (Tul) : Hwa-Rang", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Hwa-Rang", r: 1, note: "# 18-19 = mouvement rapide" }, { n: "Forme au choix de l'examinateur : Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok, Joong-Gun, Toi-Gye", choix: 1 } ], items: [
    { n: "Annun so sonbadak miro makgi", f: "Position assise blocage poussé de la paume", p: ["Amorce", "Trajectoire", "Finition", "Largeur", "Angle des pieds"] },
    { n: "Soojik so sonkal naeryo taerigi", f: "Position verticale coup du tranchant de la main vers le bas", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Niunja so yop palkup tulgi", f: "Position en L coup de coude latéral arrière", p: ["Amorce", "Trajectoire", "Glissé", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Niunja so baro jirugi", f: "Position en L coup de poing direct", p: ["Amorce", "Trajectoire", "Angle du coup de poing", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Moa so palmok kaunde yobap makgi", f: "Position rapprochée blocage haut latéral interne", p: ["Amorce", "Trajectoire", "Finition", "Pieds collés", "Angle des pieds"] } ] },
  { type: "tul", titre: "Formes (Tul) : Choong-Moo", eval: { titre: "Évaluation globale des formes <i>(Tul)</i>", c: "TUL" }, formes: [
    { n: "Choong-Moo", r: 1, note: "# 14-15 = mouvement rapide" } ], items: [
    { n: "Gunnun so sonkal nopunde ap taerigi", f: "Position de marche coup du tranchant de la main haut avant", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Gunnun so sondung nopunde ap taerigi", f: "Position de marche coup du tranchant de la main inversé", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] },
    { n: "Annun so palmok kaunde ap makgi", f: "Position assise blocage moyen avant", p: ["Amorce", "Trajectoire", "Finition", "Largeur", "Angle des pieds"] },
    { n: "Niunja so kyocha kaunde yop makgi", f: "Position en L blocage moyen mains croisées", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Angle des pieds"] },
    { n: "Gunnun so doo sonbadak ollyo makgi", f: "Position de marche double blocage des paumes vers le haut", p: ["Amorce", "Trajectoire", "Finition", "Longueur", "Largeur"] } ] },
  { type: "pas", titre: "Combat sur 3 et 2 pas", eval: { titre: "Évaluation globale du combat sur 3 et 2 pas <i>(Sambo - Ibo Matsogi)</i>", c: "PAS" },
    tables: [ { titre: "Combat sur 3 pas", p: "PAS" }, { titre: "Combat sur 2 pas", p: "PAS" } ] },
  { type: "pas", titre: "Combat sur 1 pas", eval: { titre: "Évaluation globale du combat sur 1 pas <i>(Ilbo Matsogi)</i>", c: "PAS1" },
    desc: "<b>Attaques membres inférieurs :</b> au choix de l'attaquant.<br><b>Défense :</b> 1. Logique de l'application du blocage ; 2. Logique de l'application de la contre-attaque.",
    p: ["Amorce", "Trajectoire", "Finition", "POSITIONS", "Déplacement : pied parallèle au sol"] },
  { type: "grille", titre: "Autodéfense", eval: { titre: "Évaluation globale de l'autodéfense <i>(Hoshinsoul)</i>", c: "MAT" },
    lignes: ["Position de protection", "Distance de protection", "Utilisation du blocage mains croisées sur un coup de poing", "Utilisation du blocage moyen avant sur un coup de poing"] },
  { type: "casse", titre: "Cassage", nb: "CASSE_NB", eval: { titre: "Évaluation globale du cassage", c: "CASSE", cols: ["De côté sauté", "De côté"] }, items: [
    { n: "Coup de pied de côté sauté", ref: "H = 4 personnes ; F = 3 personnes" }, { n: "Coup de pied de côté", ref: "H = 3 planches ; F = 2 planches" } ] },
  { type: "do" },
  { type: "liste", titre: "Théorie", eval: { titre: "Évaluation globale de la théorie", sous: "Exactitude des réponses" }, items: [
    "Signification de la ceinture noire", "Utilité et/ou mécanisme des techniques relatives à Choong-Moo", "Définition de Choong-Moo et le nombre de mouvements" ] },
  { type: "liste", titre: "Étiquette", eval: { titre: "Évaluation globale de l'étiquette" }, items: [
    "ET_DOBOK", "ET_COMM", "ET_MAINTIEN", "ET_ATTITUDE", "<i>Interaction avec les seniors</i> : arrêter la classe lors de l'arrivée de son instructeur" ] }
]}
];
