#!/usr/bin/env node
// Génère un formulaire HTML autonome par grade (programmes adulte et enfant) + une page d'index.
// Usage : node scripts/formulaires-examen/generer.js  (écrit dans docs/9-progression/formulaires-examen/)
// La page de la section (README.md, liste des formulaires) est écrite à la main ; ajouter --index pour une page index.html autonome.
"use strict";
const fs = require("fs");
const path = require("path");
const ici = __dirname;
const args = process.argv.slice(2);
const avecIndex = args.includes("--index");
const sortie = path.resolve(args.find((a) => !a.startsWith("--")) || path.join(ici, "..", "..", "docs", "9-progression", "formulaires-examen"));
global.window = {};
require(path.join(ici, "data-adultes.js"));
require(path.join(ici, "data-enfants.js"));
require(path.join(ici, "data-noires.js"));
const X = window.EXAMENS;
const css = fs.readFileSync(path.join(ici, "gabarit.css"), "utf8");
const js = fs.readFileSync(path.join(ici, "formulaire.js"), "utf8");
const clone = (o) => JSON.parse(JSON.stringify(o));
const trouver = (prog, gid) => {
  const g = X[prog].find((x) => x.id === gid);
  if (!g) throw new Error("Grade introuvable : " + prog + "/" + gid);
  return g;
};
function resoudre(sections) {
  return sections.map((s) => {
    if (typeof s === "string" && s.startsWith("REF:")) {
      const [prog, gid, i] = s.slice(4).split("/");
      const r = trouver(prog, gid).sections[+i];
      if (!r || typeof r === "string") throw new Error("Référence invalide : " + s);
      return clone(r);
    }
    s = clone(s);
    if (typeof s.items === "string" && s.items.startsWith("REFITEMS:")) {
      const [prog, gid, i] = s.items.slice(9).split("/");
      s.items = clone(trouver(prog, gid).sections[+i].items);
    }
    return s;
  });
}
const sansBalises = (h) => h.replace(/<[^>]+>/g, "");
const fichier = (prog, g) => `${prog}-${g.id.toLowerCase()}.html`;
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function page(prog, g) {
  const titreCourt = `Examen ${sansBalises(g.grade)} – ${sansBalises(g.sous)}`;
  const F = { cle: `${prog}-${g.id}`, programme: prog, titreCourt, niveaux: g.niveaux || null, sections: resoudre(g.sections) };
  return `<!DOCTYPE html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(titreCourt)}</title>
<style>${css}</style>
</head>
<body>
<div class="barre">
  <a class="retour" href="index.html">← Tous les formulaires</a>
  <span class="etat" id="etat" aria-live="polite"></span>
  <select id="brouillons" aria-label="Rouvrir un brouillon"></select>
  <button type="button" id="nouveau">Nouveau candidat</button>
  <button type="button" id="supprimer">Supprimer le brouillon</button>
  <button type="button" id="imprimer" class="principal">Imprimer / PDF</button>
</div>
<main class="page">
<header class="entete">
  <div>
    <h1>${g.grade}<small>${g.sous}</small></h1>
    <div class="champs">
      <label>Nom<input type="text" data-k="nom" autocomplete="off"></label>
      <label>Âge<input type="number" min="3" max="99" data-k="age"></label>
      <label class="large">Instructeur<input type="text" data-k="instructeur"></label>
      <label class="large">Examinateur<input type="text" data-k="examinateur"></label>
      <label>Date d'examen<input type="date" data-k="date"></label>
    </div>
    <div class="niveaux" id="niveaux"></div>
    <div class="resultat"><b>Résultat :</b> <span id="resultat"></span>
      <label class="coche"><input type="checkbox" data-k="reprise"> Reprise</label>
      <label class="coche"><input type="checkbox" data-k="elite"> Potentiel élite</label>
    </div>
  </div>
  <div class="legende"><b style="width:auto">LÉGENDE</b><br>
    <b>A</b> Dépasse les exigences<br><b>B</b> Satisfait aux exigences<br><b>C</b> Satisfait avec de l'aide aux exigences<br>
    <b>D</b> Ne satisfait pas encore aux exigences (reprise)<br><b>E</b> Ne satisfait pas du tout aux exigences (échec)
  </div>
</header>
<p class="aide">Touchez un point à observer pour l'encercler (à corriger). Touchez une case une fois pour ✓, deux fois pour ✗, trois fois pour l'effacer.</p>
<div id="sections"></div>
<div class="final">
  <b>Commentaires généraux</b>
  <textarea data-k="commentaires" placeholder="Commentaires"></textarea>
  <div class="signatures"><div>Signature de l'examinateur</div><div>Signature du candidat ou du parent</div></div>
</div>
<p class="source">${prog === "noire" ? "Établi d'après la fiche du grade de La boîte à outils ITF (pas de feuille d'évaluation officielle)." : `D'après la feuille d'évaluation « ${esc(sansBalises(g.grade))}, ${esc(sansBalises(g.sous))} ».`} Les données restent sur cet appareil.</p>
</main>
<script>window.FORMULAIRE=${JSON.stringify(F)};</script>
<script>${js}</script>
</body>
</html>
`;
}

function index() {
  const lien = (prog) => X[prog].map((g) => `<li><a href="${fichier(prog, g)}">${g.grade}</a> <span>${sansBalises(g.sous).replace(/^Programme (adulte|enfant)( — )?/, "")}</span></li>`).join("\n");
  return `<!DOCTYPE html>
<html lang="fr-CA">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Formulaires d'examen</title>
<style>body{font:16px/1.5 system-ui,sans-serif;margin:0;background:#f5f5f7;color:#1d1d1f}main{max-width:760px;margin:0 auto;padding:24px}
h1{font-size:26px;margin:0 0 4px}.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:16px}
section{background:#fff;border:1px solid #c9c9cf;border-radius:10px;padding:12px 16px}ul{padding-left:18px;margin:0}li span{color:#6b6b70;font-size:14px}a{color:#b3261e}</style></head>
<body><main>
<h1>Formulaires d'examen de grade</h1>
<p>Un formulaire par grade, à remplir sur tablette ou ordinateur pendant l'examen. Les réponses sont enregistrées sur l'appareil (aucun envoi) ; le bouton « Imprimer / PDF » produit la feuille remplie.</p>
<div class="cols">
<section><h2>Programme adulte</h2><ul>
${lien("adulte")}
</ul></section>
<section><h2>Programme enfant</h2><ul>
${lien("enfant")}
</ul></section>
</div>
</main></body></html>
`;
}

fs.mkdirSync(sortie, { recursive: true });
let n = 0;
for (const prog of ["adulte", "enfant", "noire"]) {
  for (const g of X[prog]) { fs.writeFileSync(path.join(sortie, fichier(prog, g)), page(prog, g)); n++; }
}
if (avecIndex) fs.writeFileSync(path.join(sortie, "index.html"), index());
console.log(`${n} formulaires générés dans ${sortie}`);
