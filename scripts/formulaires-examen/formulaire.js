/* Formulaire d'examen interactif : rendu, sauvegarde locale, impression. */
(function () {
  "use strict";
  var F = window.FORMULAIRE; // { cle, programme, grade, sous, niveaux, sections }
  var C = {
    BASE: ["Technique", "Puissance", "Équilibre", "Contrôle / respiration"],
    TUL: ["Technique", "Mouvement de vague", "Puissance", "Équilibre", "Contrôle / respiration", "Rythme", "Schéma"],
    PAS: ["Technique", "Mouvement de vague", "Puissance", "Équilibre", "Contrôle / respiration", "Synchronisme", "Distance", "Précision"],
    PAS1: ["Technique", "Mouvement de vague", "Puissance", "Équilibre", "Contrôle / respiration", "Synchronisme / vitesse de réaction", "Distance", "Précision"],
    MAT: ["Technique", "Vitesse", "Précision", "Distance", "Contrôle / respiration"],
    MATE: ["Technique", "Vitesse", "Précision", "Portée de frappe", "Contrôle / respiration"],
    MAT2: ["Vitesse", "Précision", "Distance", "Puissance", "Enchaînement", "Stratégie / efficacité"],
    CASSE: ["Distance <i>(préparation au cassage)</i>", "Technique <i>(amorce – trajectoire – impact)</i>", "Puissance <i>(masse × vitesse × vitesse)</i>", "Précision", "Équilibre <i>(revenir à la position de départ)</i>"]
  };
  var PTS_PAS = ["Amorce", "Trajectoire", "Finition", "Pos. de marche : longueur / largeur", "Déplacement : pied parallèle au sol", "Mouvement de vague"];
  var ET = {
    ET_DOBOK: "<i>Dobok</i> : propreté de l'uniforme ; ceinture bien attachée",
    ET_COMM: "<i>Communication</i> : salut (tronc à 15° d'inclinaison ; prononciation de « taekwon ») ; répondre aux questions de manière claire et courtoise",
    ET_MAINTIEN: "<i>Maintien</i> : position repos (sans bouger) ; ne pas tourner le dos",
    ET_ATTITUDE: "<i>Attitude</i> : respect, honnêteté, calme, patience, détermination, disponibilité"
  };
  var CASSE_NB = "N.B. Pour les hommes de moins de 125 lb et les 35 ans et plus, les critères de référence « F » sont appliqués.";

  var uid = 0;
  function id(prefixe) { uid += 1; return prefixe + uid; }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function texte(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }

  function abcde(nom) {
    return '<span class="abcde" role="radiogroup" aria-label="Cote">' + "ABCDE".split("").map(function (l) {
      var i = id("r");
      return '<input type="radio" id="' + i + '" name="' + nom + '" value="' + l + '" data-k="' + nom + '"><label for="' + i + '">' + l + "</label>";
    }).join("") + "</span>";
  }
  function caseTri(k, etiquette) { return '<button type="button" class="case" data-k="' + k + '" data-v="0" aria-label="' + esc(etiquette) + '"></button>'; }
  function coche(k, etiquette) { return '<label class="coche"><input type="checkbox" data-k="' + k + '"> ' + etiquette + "</label>"; }

  function evaluation(s, k) {
    var e = s.eval || {}, crit = e.c ? C[e.c] : null, cols = e.cols || [""];
    var h = '<div class="eval"><h3>' + e.titre + "</h3>";
    if (e.sous) h += '<div class="sous">' + e.sous + "</div>";
    if (crit) {
      h += '<div class="criteres" style="--n:' + cols.length + '">';
      if (cols.length > 1 || cols[0]) h += "<span></span>" + cols.map(function (c) { return '<span class="tete">' + c + "</span>"; }).join("");
      crit.forEach(function (c, i) {
        h += "<span>" + c + "</span>" + cols.map(function (col, j) { return caseTri(k + ".e" + i + "." + j, texte(c) + (col ? " – " + col : "")); }).join("");
      });
      h += "</div>";
    }
    h += '<textarea data-k="' + k + '.note" placeholder="Notes"></textarea>';
    if (!e.sansCote) h += abcde(k + ".cote");
    h += "</div>";
    return h;
  }

  function puces(k, liste) {
    if (!liste || !liste.length) return "";
    return '<div class="puces">' + liste.map(function (p, i) {
      return '<button type="button" class="puce" aria-pressed="false" data-k="' + k + ".p" + i + '">' + p + "</button>";
    }).join("") + "</div>";
  }
  function niv(o) { return o.niv ? ' data-niv="' + esc(o.niv) + '"' : ""; }
  function nivTag(o) { return o.niv ? '<span class="niv">(' + o.niv + ")</span>" : ""; }

  function techs(items, k) {
    return '<div class="techs">' + items.map(function (t, i) {
      var kk = k + ".t" + i;
      return '<div class="tech"' + niv(t) + '><div class="nom">' + t.n + nivTag(t) + '</div><div class="fr">' + t.f + "</div>" +
        puces(kk, t.p) + (t.r ? coche(kk + ".reprise", "Reprise") : "") + "</div>";
    }).join("") + "</div>";
  }

  function tablePas(points, k) {
    if (points === "PAS" || !points) points = PTS_PAS;
    return '<table class="grille"><thead><tr><th>Attaque</th><th>Points à observer</th><th>Défense</th></tr></thead><tbody>' +
      points.map(function (p, i) {
        var lib = p === "POSITIONS"
          ? 'Positions : <input type="text" data-k="' + k + '.positions" aria-label="Positions" style="width:9em;border:0;border-bottom:1px solid #000;font:inherit"><br>Longueur / largeur / angle des pieds'
          : p;
        var t = texte(lib);
        return '<tr><td class="c">' + caseTri(k + ".a" + i, "Attaque – " + t) + "</td><td>" + lib + '</td><td class="c">' + caseTri(k + ".d" + i, "Défense – " + t) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  var rendus = {
    tech: function (s, k) { return techs(s.items, k); },
    tul: function (s, k) {
      var h = '<div class="formes">' + s.formes.map(function (f, i) {
        var kk = k + ".f" + i;
        if (f.choix) return '<div class="forme"' + niv(f) + "><span>" + f.n + '</span><label>Forme choisie : <input type="text" data-k="' + kk + '.choix"></label>' + coche(kk + ".reprise", "Reprise") + "</div>";
        return '<div class="forme"' + niv(f) + '><span class="nom">' + f.n + "</span>" + nivTag(f) + (f.r ? coche(kk + ".reprise", "Reprise") : "") +
          (f.note ? '<span class="note">' + f.note + "</span>" : "") + "</div>";
      }).join("") + "</div>";
      if (!s.items || !s.items.length) return h;
      return h + '<p class="aide">Techniques à observer dans la forme :</p>' + techs(s.items, k);
    },
    pas: function (s, k) {
      var h = s.desc ? '<p class="desc">' + s.desc + "</p>" : "";
      if (s.tables) return h + '<div class="tables">' + s.tables.map(function (t, i) { return "<div><b>" + t.titre + "</b>" + tablePas(t.p, k + ".x" + i) + "</div>"; }).join("") + "</div>";
      return h + tablePas(s.p, k);
    },
    grille: function (s, k) {
      var h = s.obj ? '<p class="obj">' + s.obj + "</p>" : "";
      return h + '<table class="grille"><thead><tr><th>Technique</th><th>Amorce</th><th>Trajectoire</th><th>Finition</th></tr></thead><tbody>' +
        s.lignes.map(function (l, i) {
          return "<tr><td>" + l + "</td>" + ["Amorce", "Trajectoire", "Finition"].map(function (c, j) {
            return '<td class="c">' + caseTri(k + ".g" + i + "." + j, l + " – " + c) + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table>";
    },
    liste: function (s, k) {
      return '<ul class="liste">' + s.items.map(function (t, i) {
        var lib = ET[t] || t;
        if (t.indexOf("INPUT:") === 0) return '<li><label class="do-valeur">' + t.slice(6) + ' : <input type="text" data-k="' + k + ".l" + i + '"></label></li>';
        return "<li>" + caseTri(k + ".l" + i, texte(lib)) + "<span>" + lib + "</span></li>";
      }).join("") + "</ul>";
    },
    "do": function (s, k) {
      return '<label class="do-valeur">Valeur abordée : <input type="text" data-k="' + k + '.valeur"></label>' +
        '<ul class="liste" style="margin-top:8px"><li>' + caseTri(k + ".l0", "Définition de cette valeur") + "<span>Définition de cette valeur</span></li>" +
        ["Exemple de cette valeur", "Exemple d'un manque de cette valeur", "Avantages de cultiver cette valeur"].map(function (t, i) {
          return "<li>" + caseTri(k + ".l" + (i + 1), t) + "<span>" + t + " : a) à l'intérieur du Taekwon-Do ; b) à l'extérieur du Taekwon-Do</span></li>";
        }).join("") + "</ul>";
    },
    casse: function (s, k) {
      var nb = s.nb === "CASSE_NB" ? CASSE_NB : s.nb;
      return '<p class="nb">' + nb + '</p><div class="casse">' + s.items.map(function (it, ii) {
        var champs = "";
        for (var j = 0; j < (it.champs || 0); j++) champs += '<label class="do-valeur" style="display:block">' + (j + 1) + '. <input type="text" data-k="' + k + ".c" + ii + "." + j + '"> ' + caseTri(k + ".cr" + ii + "." + j, it.n + " " + (j + 1)) + "</label>";
        return '<div class="item"><b>' + it.n + "</b>Référence : " + it.ref + champs + "</div>";
      }).join("") + "</div>";
    }
  };

  var titres = { "do": "Le « Do »", casse: "Cassage" };
  var defauts = { "do": { titre: "Évaluation globale de la théorie en lien avec le « Do »" } };

  function construire() {
    var h = "";
    F.sections.forEach(function (s, i) {
      var k = "s" + i;
      if (!s.eval && defauts[s.type]) s.eval = defauts[s.type];
      h += '<section class="bloc"' + niv(s) + '><div class="contenu"><h2>' + (s.titre || titres[s.type]) + nivTag(s) + "</h2>" +
        rendus[s.type](s, k) + "</div>" + evaluation(s, k) + "</section>";
    });
    document.getElementById("sections").innerHTML = h;
    if (F.niveaux) {
      document.getElementById("niveaux").innerHTML = "Niveau : " + F.niveaux.map(function (n) {
        var i = id("n");
        return '<label class="coche"><input type="radio" name="niveau" id="' + i + '" value="' + esc(n) + '" data-k="niveau"> ' + n + "</label>";
      }).join("");
    }
    document.getElementById("resultat").innerHTML = abcde("resultat");
  }

  /* ---------- état et sauvegarde locale ---------- */
  var CLE = "examen-itf:" + F.cle;
  function lireTout() { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } }
  function ecrireTout(o) { try { localStorage.setItem(CLE, JSON.stringify(o)); return true; } catch (e) { return false; } }

  function etat() {
    var o = {};
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var k = el.getAttribute("data-k");
      if (el.classList.contains("case")) { if (el.dataset.v !== "0") o[k] = +el.dataset.v; }
      else if (el.classList.contains("puce")) { if (el.getAttribute("aria-pressed") === "true") o[k] = 1; }
      else if (el.type === "radio") { if (el.checked) o[k] = el.value; }
      else if (el.type === "checkbox") { if (el.checked) o[k] = 1; }
      else if (el.value) o[k] = el.value;
    });
    return o;
  }
  function appliquer(o) {
    o = o || {};
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var k = el.getAttribute("data-k"), v = o[k];
      if (el.classList.contains("case")) el.dataset.v = String(v || 0);
      else if (el.classList.contains("puce")) el.setAttribute("aria-pressed", v ? "true" : "false");
      else if (el.type === "radio") el.checked = v === el.value;
      else if (el.type === "checkbox") el.checked = !!v;
      else el.value = v || "";
    });
    majNiveau();
  }

  var courant = null; // identifiant du brouillon ouvert
  function nomCandidat() { var v = document.querySelector('[data-k="nom"]').value.trim(); return v || "(sans nom)"; }
  function sauver() {
    var tout = lireTout(), e = etat();
    if (!courant) courant = "b" + Date.now();
    tout[courant] = { nom: nomCandidat(), maj: new Date().toISOString(), etat: e };
    var ok = ecrireTout(tout);
    document.getElementById("etat").textContent = ok ? "Brouillon enregistré sur cet appareil à " + new Date().toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit" }) : "Sauvegarde impossible (stockage du navigateur indisponible)";
    listeBrouillons();
  }
  var minuterie;
  function plusTard() { clearTimeout(minuterie); minuterie = setTimeout(sauver, 400); }

  function listeBrouillons() {
    var sel = document.getElementById("brouillons"), tout = lireTout();
    var ids = Object.keys(tout).sort(function (a, b) { return tout[b].maj < tout[a].maj ? -1 : 1; });
    sel.innerHTML = '<option value="">Brouillons (' + ids.length + ")</option>" + ids.map(function (i) {
      var d = new Date(tout[i].maj);
      return '<option value="' + i + '"' + (i === courant ? " selected" : "") + ">" + esc(tout[i].nom) + " – " + d.toLocaleDateString("fr-CA") + "</option>";
    }).join("");
  }
  function nouveau() {
    courant = null; appliquer({});
    var d = document.querySelector('[data-k="date"]'); d.value = new Date().toISOString().slice(0, 10);
    document.getElementById("etat").textContent = "Nouveau formulaire";
    listeBrouillons(); window.scrollTo(0, 0);
  }

  function majNiveau() {
    if (!F.niveaux) return;
    var n = document.querySelector('input[name="niveau"]:checked');
    document.querySelectorAll("[data-niv]").forEach(function (el) {
      el.classList.toggle("attenue", !!n && el.getAttribute("data-niv") !== n.value);
    });
  }

  function brancher() {
    document.addEventListener("click", function (ev) {
      var c = ev.target.closest(".case");
      if (c) { c.dataset.v = String((+c.dataset.v + 1) % 3); plusTard(); return; }
      var p = ev.target.closest(".puce");
      if (p) { p.setAttribute("aria-pressed", p.getAttribute("aria-pressed") === "true" ? "false" : "true"); plusTard(); }
    });
    document.addEventListener("input", function (ev) { if (ev.target.name === "niveau") majNiveau(); plusTard(); });
    document.addEventListener("change", function (ev) { if (ev.target.name === "niveau") majNiveau(); plusTard(); });
    document.getElementById("imprimer").addEventListener("click", function () { sauver(); window.print(); });
    document.getElementById("nouveau").addEventListener("click", function () { if (confirm("Commencer un nouveau formulaire ? Le brouillon actuel reste enregistré.")) nouveau(); });
    document.getElementById("supprimer").addEventListener("click", function () {
      if (!courant) return;
      if (!confirm("Supprimer définitivement le brouillon de « " + nomCandidat() + " » de cet appareil ?")) return;
      var tout = lireTout(); delete tout[courant]; ecrireTout(tout); nouveau();
    });
    document.getElementById("brouillons").addEventListener("change", function (ev) {
      var i = ev.target.value; if (!i) return;
      var tout = lireTout(); courant = i; appliquer(tout[i].etat);
      document.getElementById("etat").textContent = "Brouillon de « " + tout[i].nom + " » rouvert";
    });
    window.addEventListener("beforeprint", function () {
      document.title = (F.titreCourt + " – " + nomCandidat()).replace(/[\\/:*?"<>|]/g, "-");
    });
  }

  construire();
  brancher();
  nouveau();
  document.getElementById("etat").textContent = "Les réponses sont enregistrées automatiquement sur cet appareil.";
})();
