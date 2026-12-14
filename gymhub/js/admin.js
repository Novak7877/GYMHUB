/* Page Ajouter : prépare le bloc à coller dans data/videos.js + la miniature */
(function () {
  "use strict";
  var GH = window.GH, h = GH.h;
  function $(id) { return document.getElementById(id); }

  var fichier = $("fFichier"), titre = $("fTitre"), createur = $("fCreateur");
  var sonde = $("sonde"), nomFichier = "", urlObjet = "";

  function slug(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  /* Liste des créateurs */
  GH.D.creators.forEach(function (c) { createur.appendChild(h("option", { value: c.id, text: c.name })); });
  createur.appendChild(h("option", { value: "__nouveau", text: "Nouveau créateur…" }));

  $("fDate").value = new Date().toISOString().slice(0, 10);

  function base() { return nomFichier.replace(/\.[^.]+$/, ""); }

  function maj() {
    var nouveau = createur.value === "__nouveau";
    $("nouveau").hidden = !nouveau;
    $("blocCreateur").hidden = !nouveau;

    var idCreateur = createur.value;
    if (nouveau) {
      idCreateur = slug($("fNom").value) || "nouveau-createur";
      $("sortieCreateur").textContent = "    { id: " + JSON.stringify(idCreateur) + ", name: " + JSON.stringify($("fNom").value.trim() || "Nom") +
        ", avatar: " + JSON.stringify($("fAvatar").value.trim()) + " },";
    }

    if (!nomFichier) { $("sortieVideo").textContent = "Choisis une vidéo pour commencer."; return; }

    var tags = $("fTags").value.split(/[\s,]+/).map(GH.tag).filter(Boolean);
    var b = base();
    var lignes = [
      "    {",
      "      id: " + JSON.stringify(slug(titre.value) || slug(b)) + ",",
      "      title: " + JSON.stringify(titre.value.trim()) + ",",
      "      file: " + JSON.stringify("videos/" + nomFichier) + ",",
      "      poster: " + JSON.stringify("thumbnails/" + b + ".jpg") + ",",
      "      creator: " + JSON.stringify(idCreateur) + ",",
      "      tags: " + JSON.stringify(tags) + ",",
      "      date: " + JSON.stringify($("fDate").value) + ",",
      "      description: " + JSON.stringify($("fDesc").value.trim()),
      "    },"
    ];
    $("sortieVideo").textContent = lignes.join("\n");
  }

  fichier.addEventListener("change", function () {
    var f = fichier.files[0];
    if (!f) return;
    nomFichier = f.name.replace(/[^A-Za-z0-9._-]+/g, "-");
    var hint = $("nomHint");
    if (nomFichier !== f.name) {
      hint.hidden = false;
      hint.textContent = "Renomme le fichier « " + f.name + " » en « " + nomFichier + " » avant de l’envoyer.";
    } else hint.hidden = true;
    if (!titre.value) {
      titre.value = base().replace(/[_-]+/g, " ").replace(/^./, function (m) { return m.toUpperCase(); });
    }
    if (urlObjet) URL.revokeObjectURL(urlObjet);
    urlObjet = URL.createObjectURL(f);
    sonde.src = urlObjet;
    maj();
  });

  /* Miniature : image prise dans la vidéo */
  sonde.addEventListener("loadedmetadata", function () {
    sonde.currentTime = Math.min(1, (sonde.duration || 2) / 2);
  });
  sonde.addEventListener("seeked", function () {
    var w = sonde.videoWidth, hh = sonde.videoHeight;
    if (!w || !hh) return;
    var echelle = Math.min(1, 640 / Math.max(w, hh) * (w >= hh ? 1 : 1.5));
    var cv = document.createElement("canvas");
    cv.width = Math.round(w * echelle); cv.height = Math.round(hh * echelle);
    cv.getContext("2d").drawImage(sonde, 0, 0, cv.width, cv.height);
    var data = cv.toDataURL("image/jpeg", 0.82);
    $("miniature").src = data;
    var dl = $("dlMiniature");
    dl.href = data;
    dl.download = base() + ".jpg";
    $("format").textContent = "Format détecté : " + (w < hh ? "portrait" : w > hh ? "paysage" : "carré") + " (" + w + " × " + hh + ").";
    $("apercu").hidden = false;
  });

  ["input", "change"].forEach(function (ev) {
    document.querySelector(".admin-grille").addEventListener(ev, function (e) { if (e.target !== fichier) maj(); });
  });

  function copier(idPre, bouton) {
    var texte = $(idPre).textContent, ancien = bouton.textContent;
    function ok() { bouton.textContent = "Copié"; setTimeout(function () { bouton.textContent = ancien; }, 1500); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texte).then(ok, function () { selectionner(idPre); });
    } else selectionner(idPre);
  }
  function selectionner(idPre) {
    var r = document.createRange(); r.selectNodeContents($(idPre));
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
  $("copierVideo").addEventListener("click", function () { copier("sortieVideo", this); });
  $("copierCreateur").addEventListener("click", function () { copier("sortieCreateur", this); });

  maj();
})();
