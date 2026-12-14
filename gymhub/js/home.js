/* Page d’accueil : liste des vidéos */
(function () {
  "use strict";
  var GH = window.GH, h = GH.h;
  var grille = document.getElementById("grille");
  var recherche = document.getElementById("recherche");

  var videos = GH.D.videos.slice().sort(function (a, b) {
    return String(b.date || "").localeCompare(String(a.date || ""));
  });

  function carte(v) {
    var c = GH.creatorOf(v.creator);
    var thumb = h("div", { class: "thumb" });
    if (v.poster) {
      var bg = h("div", { class: "thumb-bg" });
      bg.style.backgroundImage = 'url("' + encodeURI(v.poster) + '")';
      thumb.appendChild(bg);
      thumb.appendChild(h("img", { src: v.poster, alt: "", loading: "lazy" }));
    } else {
      thumb.appendChild(h("span", { class: "thumb-none", text: "GYMHUB" }));
    }
    var tags = (v.tags || []).map(GH.tag).filter(Boolean).join(" ");
    return h("a", { class: "card", href: "watch.html?v=" + encodeURIComponent(v.id), "aria-label": v.title + ", par " + c.name },
      thumb,
      h("div", { class: "card-body" },
        GH.avatar(c),
        h("div", {},
          h("h2", { text: v.title }),
          h("div", { class: "nom", text: c.name }),
          h("div", { class: "date", text: GH.fmtDate(v.date) }),
          tags ? h("p", { class: "tags", text: tags }) : null
        )
      )
    );
  }

  function afficher(q) {
    q = (q || "").trim().toLowerCase();
    grille.textContent = "";
    var liste = videos.filter(function (v) {
      if (!q) return true;
      var texte = [v.title, GH.creatorOf(v.creator).name, (v.tags || []).join(" ")].join(" ").toLowerCase();
      return texte.indexOf(q) !== -1;
    });
    if (!liste.length) {
      grille.appendChild(h("div", { class: "vide" },
        h("strong", { text: videos.length ? "Aucune vidéo trouvée" : "Pas encore de vidéo" }),
        videos.length ? "Essaie un autre mot ou un autre hashtag." : "Ouvre l’onglet Ajouter pour publier la première."));
      return;
    }
    liste.forEach(function (v) { grille.appendChild(carte(v)); });
  }

  recherche.addEventListener("input", function () { afficher(recherche.value); });
  afficher("");
})();
