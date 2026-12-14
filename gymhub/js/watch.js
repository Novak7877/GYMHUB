/* Page de lecture d’une vidéo */
(function () {
  "use strict";
  var GH = window.GH, h = GH.h;
  var id = new URLSearchParams(location.search).get("v");
  var v = null;
  GH.D.videos.forEach(function (x) { if (x.id === id) v = x; });

  if (!v) { document.getElementById("introuvable").hidden = false; return; }

  var c = GH.creatorOf(v.creator);
  var scene = document.getElementById("scene");
  var cadre = document.getElementById("cadre");
  var lecteur = document.getElementById("lecteur");
  var bandeau = document.getElementById("bandeau");

  document.title = v.title + " – GYMHUB";
  document.getElementById("titre").textContent = v.title;
  document.getElementById("watch").hidden = false;

  /* Format portrait ou paysage : le cadre prend le ratio réel de la vidéo */
  function ratio(w, hh) {
    if (!w || !hh) return;
    var r = w / hh;
    cadre.style.setProperty("--ratio", r.toFixed(4));
    scene.setAttribute("data-orientation", r < 0.95 ? "portrait" : r > 1.05 ? "paysage" : "carre");
  }
  ratio(v.width, v.height);
  lecteur.addEventListener("loadedmetadata", function () { ratio(lecteur.videoWidth, lecteur.videoHeight); });
  lecteur.addEventListener("error", function () {
    cadre.textContent = "";
    cadre.appendChild(h("div", { class: "cadre-erreur", text: "Vidéo introuvable. Vérifie le chemin « " + v.file + " » dans data/videos.js." }));
  });
  if (v.poster) lecteur.setAttribute("poster", v.poster);
  lecteur.src = v.file;

  /* Hashtags qui défilent */
  function ticker() { GH.buildTicker(bandeau, v.tags); }
  ticker();
  var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(ticker, 250); });

  /* Pubs à gauche et à droite */
  GH.mountAd(document.getElementById("pubg"), GH.D.ads.left);
  GH.mountAd(document.getElementById("pubd"), GH.D.ads.right);

  /* Créateur */
  var zone = document.getElementById("createur");
  var bouton = h("button", { class: "abo", type: "button" });
  function peindre() {
    var actif = GH.subs.has(c.id);
    bouton.textContent = actif ? "Abonné" : "S’abonner";
    bouton.setAttribute("aria-pressed", actif ? "true" : "false");
  }
  bouton.addEventListener("click", function () { GH.subs.toggle(c.id); peindre(); });
  peindre();
  zone.appendChild(GH.avatar(c, "avatar-grand"));
  zone.appendChild(h("div", {}, h("p", { class: "nom-createur", text: c.name }), bouton));

  /* Description */
  var desc = document.getElementById("desc");
  var infos = [GH.fmtDate(v.date), v.description].filter(Boolean).join(" – ");
  if (infos) desc.textContent = infos; else desc.hidden = true;
})();
