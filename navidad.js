
/* =========================================================
   E C L I P S E — Navidad Premium  ·  navidad.js
   Ambientación navideña común para todas las páginas.
   No modifica localStorage ni la lógica de compra.
   ========================================================= */
(function () {
  "use strict";

  if (window.__eclipseXmas) return;
  window.__eclipseXmas = true;

  var d = document;
  var root = d.documentElement;
  var body = d.body;
  if (!body) return;

  var isCart = body.classList.contains("page-carrito");
  var isHome = body.classList.contains("page-home");

  root.classList.add("xmas");

  var R = Math.random;
  function rnd(a, b) { return a + R() * (b - a); }
  function small() { return window.innerWidth < 560; }

  function el(tag, cls) {
    var n = d.createElement(tag);
    if (cls) n.className = cls;
    n.setAttribute("aria-hidden", "true");
    return n;
  }

  /* ---------- Ambiente + nieve ---------- */
  function snowTile(n, rmin, rmax) {
    var g = [];
    for (var i = 0; i < n; i++) {
      var r = rnd(rmin, rmax);
      g.push(
        "radial-gradient(circle at " +
        rnd(5, 95).toFixed(0) + "% " +
        rnd(5, 95).toFixed(0) + "%," +
        "#fff 0 " + r.toFixed(1) + "px," +
        "rgba(196,176,128,.75) " +
        (r + 0.6).toFixed(1) + "px," +
        "rgba(196,176,128,0) " +
        (r + 1.6).toFixed(1) + "px)"
      );
    }
    return g.join(",");
  }

  function buildSnow() {
    var sm = small();
    body.appendChild(el("div", "xmas-bg"));

    var fx = el("div", "xmas-fx");

    var layers = [
      { c: "xs1", t: 200, d: 17, n: sm ? 5 : 8, r: [1, 1.8], o: 0.75, sw: 9 },
      { c: "xs2", t: 290, d: 11.5, n: sm ? 4 : 6, r: [1.8, 2.8], o: 0.9, sw: 7 },
      { c: "xs3", t: 400, d: 8, n: 5, r: [3, 4.6], o: 1, sw: 6 }
    ];

    layers.forEach(function (L) {
      var s = el("div", "xs " + L.c);
      s.style.setProperty("--t", L.t + "px");
      s.style.setProperty("--d", L.d + "s");
      s.style.setProperty("--sw", L.sw + "s");
      s.style.setProperty("--tile", snowTile(L.n, L.r[0], L.r[1]));
      s.style.opacity = L.o;
      fx.appendChild(s);
    });

    body.appendChild(fx);
  }

  /* ---------- Luces colgantes ---------- */
  var COLORS = [
    "#FFD27A",
    "#F3E4BC",
    "#FFF6E2",
    "#E0405A",
    "#38B07C"
  ];

  function buildLights() {
    var h = d.querySelector("header");
    if (!h) return;

    var box = h.querySelector(".xmas-lights");

    if (!box) {
      box = el("div", "xmas-lights");
      h.appendChild(box);
    }

    var W = Math.round(h.clientWidth);
    if (!W) return;

    var sm = small();
    var n = Math.max(2, Math.round(W / (sm ? 120 : 175)));
    var sw = W / n;
    var sag = sm ? 13 : 19;
    var H = sag + 26;
    var ts = sm ? [0.3, 0.7] : [0.18, 0.5, 0.82];

    var path = "M0 2";
    var hooks = "";
    var bulbs = "";
    var k = 0;

    for (var i = 0; i < n; i++) {
      var x0 = i * sw;
      var cx = x0 + sw / 2;
      var x1 = x0 + sw;

      path += " Q" + cx.toFixed(1) + " " +
        (2 + 2 * sag) + " " + x1.toFixed(1) + " 2";

      hooks += '<circle cx="' + x1.toFixed(1) +
        '" cy="2" r="2.6"/>';

      for (var j = 0; j < ts.length; j++) {
        var t = ts[j];
        var x = x0 + sw * t;
        var y = 2 + 4 * sag * t * (1 - t);

        bulbs +=
          '<i class="xb t' +
          "abc".charAt((k * 7 + i) % 3) +
          '" style="left:' + x.toFixed(1) +
          "px;top:" + (y - 1).toFixed(1) +
          "px;--c:" + COLORS[(k * 3 + i) % COLORS.length] +
          ";--d:" + rnd(1.6, 4.2).toFixed(2) +
          "s;--dl:-" + rnd(0, 4).toFixed(2) + 's"></i>';

        k++;
      }
    }

    box.style.height = H + "px";

    box.innerHTML =
      '<svg width="' + W + '" height="' + H +
      '" viewBox="0 0 ' + W + " " + H + '">' +
      '<path d="' + path +
      '" fill="none" stroke="#5b4a2a" stroke-width="1.4" stroke-linecap="round"/>' +
      '<g fill="#C9A56B">' + hooks +
      "</g></svg>" + bulbs;
  }

  /* ---------- Guirnaldas de pino ---------- */
  var gUid = 0;
  var GARLANDS = [];

  function grad(id, c) {
    return '<radialGradient id="' + id +
      '" cx=".35" cy=".3" r=".8">' +
      '<stop offset="0" stop-color="' + c[0] + '"/>' +
      '<stop offset=".55" stop-color="' + c[1] + '"/>' +
      '<stop offset="1" stop-color="' + c[2] +
      '"/></radialGradient>';
  }

  function starPts(cx, cy, ro, ri) {
    var p = [];

    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + (i * Math.PI) / 5;
      var r = i % 2 ? ri : ro;

      p.push(
        (cx + Math.cos(a) * r).toFixed(1) + "," +
        (cy + Math.sin(a) * r).toFixed(1)
      );
    }

    return p.join(" ");
  }

  function garlandSVG(W) {
    var sm = W < 560;
    var a = 22;
    var b = W - 22;
    var seg = Math.max(2, Math.round((b - a) / (sm ? 125 : 190)));
    var sw = (b - a) / seg;
    var sag = sm ? 12 : 16;
    var H = sag + 44;
    var u = "g" + ++gUid;
    var cols = ["r", "g", "c", "p"];

    var p = "M" + a + " 6";

    for (var i = 0; i < seg; i++) {
      var x0 = a + i * sw;

      p += " Q" + (x0 + sw / 2).toFixed(1) +
        " " + (6 + 2 * sag) +
        " " + (x0 + sw).toFixed(1) + " 6";
    }

    var out =
      '<svg width="' + W + '" height="' + H +
      '" viewBox="0 0 ' + W + " " + H + '">' +
      "<defs>" +
      grad(u + "r", ["#F2B8C2", "#8A1C2F", "#3E0A15"]) +
      grad(u + "g", ["#FFF3CF", "#C9A56B", "#6F5226"]) +
      grad(u + "c", ["#FFFFFF", "#E8D5A8", "#9C8450"]) +
      grad(u + "p", ["#8FD9B0", "#1F6B49", "#0A1F17"]) +
      "</defs>" +
      '<path d="' + p + '" fill="none" stroke="#0B281D" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="' + p + '" fill="none" stroke="#1C5A40" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="' + p + '" fill="none" stroke="#4FA27C" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5" transform="translate(0,-2)"/>' +
      '<path d="' + p + '" fill="none" stroke="#2E7A58" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 7" stroke-dashoffset="3" transform="translate(0,2)"/>';

    function delay() {
      return "animation-delay:-" + rnd(0, 4).toFixed(1) + "s";
    }

    for (var s = 0; s < seg; s++) {
      var sx = a + s * sw;

      [0.3, 0.7].forEach(function (t, j) {
        var x = sx + sw * t;
        var y = 6 + 4 * sag * t * (1 - t);
        var c = cols[(s * 2 + j) % 4];

        out +=
          '<g class="xsw" style="' + delay() + '">' +
          '<line x1="' + x.toFixed(1) +
          '" y1="' + (y + 3).toFixed(1) +
          '" x2="' + x.toFixed(1) +
          '" y2="' + (y + 12).toFixed(1) +
          '" stroke="#C9A56B" stroke-width="1"/>' +
          '<rect x="' + (x - 2.5).toFixed(1) +
          '" y="' + (y + 11).toFixed(1) +
          '" width="5" height="3" fill="#C9A56B"/>' +
          '<circle cx="' + x.toFixed(1) +
          '" cy="' + (y + 21).toFixed(1) +
          '" r="7.5" fill="url(#' + u + c + ')"/>' +
          '<circle cx="' + (x - 2.4).toFixed(1) +
          '" cy="' + (y + 18.4).toFixed(1) +
          '" r="1.8" fill="#fff" fill-opacity=".7"/></g>';
      });

      var mx = sx + sw * 0.5;
      var my = 6 + sag;

      out +=
        '<g class="xsw" style="' + delay() + '">' +
        '<line x1="' + mx.toFixed(1) +
        '" y1="' + (my + 3).toFixed(1) +
        '" x2="' + mx.toFixed(1) +
        '" y2="' + (my + 9).toFixed(1) +
        '" stroke="#C9A56B" stroke-width="1"/>' +
        '<polygon points="' + starPts(mx, my + 17, 8, 3.4) +
        '" fill="url(#' + u + 'g)" stroke="#8a6a2f" stroke-width=".5"/></g>';
    }

    for (var q = 0; q <= seg; q++) {
      var x = a + q * sw;

      out +=
        '<g>' +
        '<polygon points="' + (x - 1) + ",8 " +
        (x - 8) + ",26 " + (x - 3) + ",23 " +
        (x + 1) + ',8" fill="#6E1423"/>' +
        '<polygon points="' + (x + 1) + ",8 " +
        (x + 8) + ",26 " + (x + 3) + ",23 " +
        (x - 1) + ',8" fill="#6E1423"/>' +
        '<path d="M' + x + " 6 C" +
        (x - 9) + " -4 " + (x - 19) + " 4 " +
        (x - 14) + " 10 C" + (x - 11) + " 14 " +
        (x - 3) + " 9 " + x +
        ' 6Z" fill="#8A1C2F" stroke="#E8D5A8" stroke-width=".8"/>' +
        '<path d="M' + x + " 6 C" +
        (x + 9) + " -4 " + (x + 19) + " 4 " +
        (x + 14) + " 10 C" + (x + 11) + " 14 " +
        (x + 3) + " 9 " + x +
        ' 6Z" fill="#8A1C2F" stroke="#E8D5A8" stroke-width=".8"/>' +
        '<circle cx="' + x +
        '" cy="7" r="3.6" fill="url(#' + u + 'g)"/></g>';
    }

    return out + "</svg>";
  }

  function paintGarland(g) {
    var w = g.clientWidth;
    if (w > 80) g.innerHTML = garlandSVG(w);
  }

  function addGarland(parent, mode, before) {
    if (!parent) return;

    var g = el("div", "xmas-garland xmas-garland--" + mode);

    if (before) {
      parent.insertBefore(g, before);
    } else if (mode === "abs") {
      parent.insertBefore(g, parent.firstChild);
    } else {
      parent.appendChild(g);
    }

    GARLANDS.push(g);
    return g;
  }

  /* ---------- Destellos dorados ---------- */
  function addSparks(host, n) {
    if (!host) return;

    var w = el("div", "xmas-sparks");

    for (var i = 0; i < n; i++) {
      var s = el("i", "xsp");

      s.style.left = rnd(3, 96).toFixed(1) + "%";
      s.style.top = rnd(4, 94).toFixed(1) + "%";
      s.style.setProperty("--s", rnd(8, 18).toFixed(0) + "px");
      s.style.setProperty("--d", rnd(2.4, 5).toFixed(2) + "s");
      s.style.setProperty("--dl", "-" + rnd(0, 5).toFixed(2) + "s");

      w.appendChild(s);
    }

    host.appendChild(w);
  }

  /* ---------- Montaje por página ---------- */
  function mount() {
    buildSnow();
    buildLights();

    if (isCart) {
      // El carrito recibe la misma ambientación que las páginas interiores.
      var cartMain = d.querySelector("main.categoria");

      if (cartMain) {
        var cartGarland = addGarland(
          cartMain,
          "flow",
          cartMain.firstChild
        );

        if (cartGarland) {
          cartGarland.classList.add("xmas-garland--flow");
        }
      }

    } else if (isHome) {

      d.querySelectorAll(".home-section").forEach(function (s) {
        if (s.querySelector(".promo-split, #momentSlider")) {
          s.classList.add("xmas-pine");
          addGarland(s, "abs");
        }
      });

      addGarland(d.querySelector(".home-hero"), "abs");
      addGarland(d.querySelector(".home-final-cta"), "abs");

      var sm = small();

      addSparks(
        d.querySelector(".home-hero__media"),
        sm ? 6 : 16
      );

      addSparks(
        d.querySelector(".home-final-cta"),
        sm ? 5 : 12
      );

    } else {

      var title = d.querySelector(
        "main .subtitulo:not(.contacto-title)"
      );

      if (title) {
        var g = addGarland(
          title.parentNode,
          "flow",
          title.nextSibling
        );

        if (g) g.classList.add("xmas-garland--flow");

      } else {
        var hero = d.querySelector(".contacto-hero");

        if (hero) {
          addGarland(hero.parentNode, "flow", hero);
        }
      }
    }

    var m = d.querySelector("main");

    if (m && m.parentNode) {
      m.parentNode.insertBefore(
        el("div", "xmas-bank"),
        m.nextSibling
      );
    }

    GARLANDS.forEach(paintGarland);
  }

  mount();

  /* ---------- Resize, carga y visibilidad ---------- */
  var lastW = window.innerWidth;
  var timer;

  function repaint() {
    buildLights();
    GARLANDS.forEach(paintGarland);
  }

  window.addEventListener("resize", function () {
    clearTimeout(timer);

    timer = setTimeout(function () {
      if (Math.abs(window.innerWidth - lastW) < 24) return;

      lastW = window.innerWidth;
      repaint();
    }, 180);
  });

  window.addEventListener("load", repaint);

  d.addEventListener("visibilitychange", function () {
    root.classList.toggle("xmas-paused", d.hidden);
  });

})();
