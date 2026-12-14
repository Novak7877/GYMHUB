/* Outils partagés par toutes les pages de GYMHUB */
(function () {
  "use strict";
  var D = window.GYMHUB || { creators: [], videos: [], ads: {} };
  D.creators = D.creators || [];
  D.videos = D.videos || [];
  D.ads = D.ads || {};

  /* Petit créateur d’éléments HTML : h("div", {class:"x"}, enfant1, "texte") */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null) continue;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }

  function creatorOf(id) {
    for (var i = 0; i < D.creators.length; i++) if (D.creators[i].id === id) return D.creators[i];
    return { id: id || "inconnu", name: id || "Inconnu", avatar: "" };
  }

  function initial(c) { return (c.name || "?").trim().charAt(0).toUpperCase(); }

  function avatar(c, extra) {
    var box = h("span", { class: "avatar " + (extra || "") });
    if (c.avatar) {
      var img = h("img", { src: c.avatar, alt: "", loading: "lazy" });
      img.addEventListener("error", function () { img.remove(); box.textContent = initial(c); });
      box.appendChild(img);
    } else {
      box.textContent = initial(c);
    }
    return box;
  }

  function fmtDate(s) {
    if (!s) return "";
    var d = new Date(s + "T12:00:00");
    if (isNaN(d)) return s;
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  function tag(t) {
    t = String(t).trim().replace(/\s+/g, "");
    if (!t) return "";
    return t.charAt(0) === "#" ? t : "#" + t;
  }

  /* Abonnements : gardés dans le navigateur de chaque visiteur */
  var KEY = "gymhub.abonnements";
  function lireAbos() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  var subs = {
    has: function (id) { return lireAbos().indexOf(id) !== -1; },
    toggle: function (id) {
      var l = lireAbos(), i = l.indexOf(id);
      if (i === -1) l.push(id); else l.splice(i, 1);
      try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {}
      return i === -1;
    }
  };

  /* Bandeau de hashtags qui défile en boucle */
  function buildTicker(el, tags) {
    tags = (tags || []).map(tag).filter(Boolean);
    el.textContent = "";
    if (!tags.length) { el.hidden = true; return; }
    el.hidden = false;
    var track = h("div", { class: "ticker-track" });
    var group = h("div", { class: "ticker-group" });
    function fill() { tags.forEach(function (t) { group.appendChild(h("span", { text: t })); }); }
    fill();
    track.appendChild(group);
    el.appendChild(track);
    var largeur = el.clientWidth || 600, n = 0;
    while (group.scrollWidth < largeur && n++ < 40) fill();
    var copie = group.cloneNode(true);
    copie.setAttribute("aria-hidden", "true");
    track.appendChild(copie);
    el.style.setProperty("--dur", Math.max(8, group.scrollWidth / 70) + "s");
  }

  /* Zone de pub : images, courtes vidéos ou textes qui défilent */
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function slide(it) {
    var s = h("div", { class: "ad-slide" }), inner;
    if (it.type === "image") {
      inner = h("img", { src: it.src, alt: it.alt || "", loading: "lazy" });
    } else if (it.type === "video") {
      inner = h("video", { src: it.src, muted: true, loop: true, playsinline: true, preload: "metadata" });
      inner.muted = true;
    } else {
      inner = h("div", { class: "ad-text" }, h("strong", { text: it.titre || "" }), h("span", { text: it.texte || "" }));
    }
    if (it.lien) {
      s.appendChild(h("a", { href: it.lien, target: "_blank", rel: "noopener sponsored" }, inner));
    } else {
      s.appendChild(inner);
    }
    return s;
  }

  function mountAd(zone, items) {
    zone.textContent = "";
    if (!items || !items.length) {
      items = [{ type: "texte", titre: "Ta pub ici", texte: "Ajoute une image, une courte vidéo ou un texte dans data/videos.js." }];
    }
    var slides = items.map(slide);
    slides.forEach(function (s) { zone.appendChild(s); });
    zone.appendChild(h("span", { class: "ad-etiquette", text: "Pub" }));

    var points = [], courant = 0, timer = null;
    function afficher(n) {
      courant = n;
      slides.forEach(function (s, k) {
        var actif = k === n;
        s.classList.toggle("est-actif", actif);
        var v = s.querySelector("video");
        if (v) { if (actif) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }
        if (points[k]) points[k].setAttribute("aria-current", actif ? "true" : "false");
      });
    }
    function lancer() {
      clearInterval(timer);
      if (slides.length > 1 && !reduit) timer = setInterval(function () { afficher((courant + 1) % slides.length); }, 6000);
    }
    if (slides.length > 1) {
      var bloc = h("div", { class: "ad-points" });
      slides.forEach(function (_, k) {
        var b = h("button", { type: "button", "aria-label": "Pub " + (k + 1), onclick: function () { afficher(k); lancer(); } });
        points.push(b); bloc.appendChild(b);
      });
      zone.appendChild(bloc);
    }
    afficher(0);
    lancer();
  }

  window.GH = { D: D, h: h, creatorOf: creatorOf, avatar: avatar, fmtDate: fmtDate, tag: tag, subs: subs, buildTicker: buildTicker, mountAd: mountAd };
})();
