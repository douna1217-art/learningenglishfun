/* Prizes that hatch from book eggs (book-eggs.js): pet accessories that cannot be bought with stars. A child gets one egg for every
   book finished for the first time; an egg holds one of these, or a little animal friend for the pet's home.
   They are drawn like the other accessories and registered in ITEMS once pet-art.js has made PetKit and ITEMS, so the pet wears them
   on the home page, in the shop and in every math game (this file is loaded next to game-prizes.js).
   Which ones were hatched is kept by book-eggs.js in localStorage "lef_eggs_v1" = {got: {book: time}, open: {book: prize id}, friends: [...]}.
   EggPrizes.ids(), .get(id), .isPrize(id), .owned(id), .thumb(id)
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";
  var STORE = "lef_eggs_v1";
  var INK = "#3A2C6B";
  function heart(x, y, s, fill) {
    return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M0 4C-6 -2 -10 -6 -6 -10C-3 -12 0 -10 0 -7C0 -10 3 -12 6 -10C10 -6 6 -2 0 4Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (1.6 / s).toFixed(2) + '" stroke-linejoin="round"/>';
  }
  var LIST = [
    { id: "eg-shellhat", slot: "hat", name: "Eggshell hat", cn: "蛋壳帽", vb: "18 4 84 50", a: { hx: 60, hy: 46, hs: 1 },
      draw: function (a, G) {
        return G(a, '<path d="M-24 2Q-26 -30 0 -34Q26 -30 24 2L17 -6L10 2L3 -6L-4 2L-11 -6L-18 2Z" fill="#FFF8EA" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
          '<ellipse cx="-9" cy="-20" rx="4" ry="6" fill="#FFD7A8"/><ellipse cx="8" cy="-26" rx="3" ry="4" fill="#BDE3FF"/><ellipse cx="11" cy="-12" rx="2.6" ry="3.4" fill="#FFC0D6"/>' +
          '<path d="M-15 -27Q-10 -32 -4 -32" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>');
      } },
    { id: "eg-chickhat", slot: "hat", name: "Chick friend", cn: "小鸡帽", vb: "22 -2 76 56", a: { hx: 60, hy: 46, hs: 1 },
      draw: function (a, G) {
        return G(a, '<path d="M-20 2Q-20 -10 -10 -12H10Q20 -10 20 2Z" fill="#FFF8EA" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<path d="M-20 -4L-14 -12L-8 -5L-2 -12L4 -5L10 -12L16 -5L20 -9" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
          '<circle cx="0" cy="-22" r="13" fill="#FFD84A" stroke="' + INK + '" stroke-width="2.8"/><path d="M-3 -38Q0 -44 3 -38Q6 -42 6 -36" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="-5" cy="-24" r="2.2" fill="' + INK + '"/><circle cx="5" cy="-24" r="2.2" fill="' + INK + '"/><path d="M-3 -19L0 -15L3 -19Z" fill="#FF9A3C" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<circle cx="-9" cy="-19" r="2.4" fill="#FF9DB8" opacity=".8"/><circle cx="9" cy="-19" r="2.4" fill="#FF9DB8" opacity=".8"/>');
      } },
    { id: "eg-flowercrown", slot: "hat", name: "Flower crown", cn: "花环", vb: "18 14 84 40", a: { hx: 60, hy: 46, hs: 1 },
      draw: function (a, G) {
        var c = ["#FF8FB1", "#FFD84A", "#8FD3FF", "#B9A2FF", "#FF8FB1"], h = '<path d="M-24 -4Q0 -16 24 -4" fill="none" stroke="#5BAA5B" stroke-width="4" stroke-linecap="round"/>';
        for (var i = 0; i < 5; i++) {
          var x = -20 + i * 10, y = -6 - Math.sin(i / 4 * Math.PI) * 6;
          for (var k = 0; k < 5; k++) { var t = k * 1.2566; h += '<circle cx="' + (x + Math.cos(t) * 4).toFixed(1) + '" cy="' + (y + Math.sin(t) * 4).toFixed(1) + '" r="3.4" fill="' + c[i] + '" stroke="' + INK + '" stroke-width="1.1"/>'; }
          h += '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="2.4" fill="#FFF3B0" stroke="' + INK + '" stroke-width="1"/>';
        }
        return G(a, h);
      } },
    { id: "eg-heartglasses", slot: "face", name: "Heart glasses", cn: "爱心眼镜", vb: "16 18 88 44", a: { ey: 40, edx: 20, er: 10 },
      draw: function (a) {
        var x1 = 60 - a.edx, x2 = 60 + a.edx, s = (a.er + 6) / 9;
        return '<g>' + heart(x1, a.ey + 3, s, "rgba(255,105,150,.75)") + heart(x2, a.ey + 3, s, "rgba(255,105,150,.75)") +
          '<path d="M' + (x1 + 7 * s) + ' ' + (a.ey - 4) + 'Q60 ' + (a.ey - 10) + ' ' + (x2 - 7 * s) + ' ' + (a.ey - 4) + '" fill="none" stroke="#C2185B" stroke-width="3"/></g>';
      } },
    { id: "eg-monocle", slot: "face", name: "Fancy monocle", cn: "单片眼镜", vb: "20 18 80 56", a: { ey: 40, edx: 20, er: 10 },
      draw: function (a) {
        var x = 60 + a.edx, r = a.er + 4;
        return '<g><circle cx="' + x + '" cy="' + a.ey + '" r="' + r + '" fill="rgba(255,255,255,.35)" stroke="#C9A227" stroke-width="3.5"/>' +
          '<path d="M' + (x + r * .7) + ' ' + (a.ey + r * .7) + 'Q' + (x + r + 4) + ' ' + (a.ey + r + 12) + ' ' + (x + 2) + ' ' + (a.ey + r + 20) + '" fill="none" stroke="#C9A227" stroke-width="1.8"/>' +
          '<path d="M' + (x - r * .5) + ' ' + (a.ey - r * .3) + 'q3 -4 8 -4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>';
      } },
    { id: "eg-rainbowglasses", slot: "face", name: "Rainbow glasses", cn: "彩虹眼镜", vb: "14 20 92 40", a: { ey: 40, edx: 20, er: 10 },
      draw: function (a) {
        var x1 = 60 - a.edx, x2 = 60 + a.edx, r = a.er + 4, c = ["#FF5A5A", "#FFB23C", "#FFE14A", "#5CC96B", "#4A9BFF", "#9A6BFF"], h = "";
        [x1, x2].forEach(function (x) { c.forEach(function (col, i) { h += '<circle cx="' + x + '" cy="' + a.ey + '" r="' + (r - i * 1.4).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="1.6"/>'; }); });
        return '<g>' + h + '<path d="M' + (x1 + r) + ' ' + a.ey + 'Q60 ' + (a.ey - 6) + ' ' + (x2 - r) + ' ' + a.ey + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/></g>';
      } },
    { id: "eg-bookmedal", slot: "neck", name: "Reading medal", cn: "读书奖牌", vb: "28 94 64 50", a: { ny: 104 },
      draw: function (a) {
        var y = a.ny;
        return '<g><path d="M40 ' + (y - 4) + 'L56 ' + (y + 12) + 'M80 ' + (y - 4) + 'L64 ' + (y + 12) + '" stroke="#3D8BFD" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="60" cy="' + (y + 20) + '" r="11" fill="#FFD84A" stroke="#B88A00" stroke-width="2.6"/>' +
          '<path d="M53 ' + (y + 16) + 'Q57 ' + (y + 14) + ' 60 ' + (y + 17) + 'Q63 ' + (y + 14) + ' 67 ' + (y + 16) + 'V' + (y + 25) + 'Q63 ' + (y + 23) + ' 60 ' + (y + 26) + 'Q57 ' + (y + 23) + ' 53 ' + (y + 25) + 'Z" fill="#fff" stroke="#B88A00" stroke-width="1.6" stroke-linejoin="round"/>' +
          '<path d="M60 ' + (y + 17) + 'V' + (y + 26) + '" stroke="#B88A00" stroke-width="1.4"/></g>';
      } },
    { id: "eg-pearls", slot: "neck", name: "Pearl necklace", cn: "珍珠项链", vb: "26 94 68 34", a: { ny: 104 },
      draw: function (a) {
        var y = a.ny, h = "";
        for (var i = 0; i <= 10; i++) { var t = i / 10, x = 32 + t * 56, yy = y - 2 + Math.sin(t * Math.PI) * 14; h += '<circle cx="' + x.toFixed(1) + '" cy="' + yy.toFixed(1) + '" r="3.6" fill="#FFFDF5" stroke="#B9A88A" stroke-width="1.3"/>'; }
        return '<g>' + h + '<circle cx="60" cy="' + (y + 17) + '" r="5" fill="#FFC0D6" stroke="' + INK + '" stroke-width="1.6"/></g>';
      } },
    { id: "eg-bell", slot: "neck", name: "Golden bell collar", cn: "金铃铛项圈", vb: "26 94 68 44", a: { ny: 104 },
      draw: function (a) {
        var y = a.ny;
        return '<g><path d="M32 ' + (y - 4) + 'Q60 ' + (y + 12) + ' 88 ' + (y - 4) + 'L87 ' + (y + 3) + 'Q60 ' + (y + 19) + ' 33 ' + (y + 3) + 'Z" fill="#E8456A" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<circle cx="60" cy="' + (y + 18) + '" r="8" fill="#FFD84A" stroke="#B88A00" stroke-width="2.4"/><path d="M53 ' + (y + 18) + 'H67" stroke="#B88A00" stroke-width="1.6"/>' +
          '<circle cx="60" cy="' + (y + 22) + '" r="1.8" fill="#8A6400"/><path d="M56 ' + (y + 14) + 'q2 -2 4 -2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>';
      } }
  ];
  var BY_ID = {};
  LIST.forEach(function (p) { BY_ID[p.id] = p; });

  function owned(id) {
    try {
      var s = JSON.parse(root.localStorage.getItem(STORE)), o = s && s.open;
      if (!o || typeof o !== "object") return false;
      for (var k in o) if (o[k] === id) return true;
    } catch (e) {}
    return false;
  }
  function thumb(id) {
    var it = root.ITEMS && root.ITEMS[id];
    if (!it || !it.draw) return "";
    var inner = it.draw(it.a);
    return '<svg viewBox="' + it.vb + '" aria-hidden="true">' + (typeof root.softSvg === "function" ? root.softSvg(inner) : inner) + "</svg>";
  }
  function register() {
    var K = root.PetKit;
    if (!K || !root.ITEMS || !K.G) return false;
    LIST.forEach(function (p) {
      root.ITEMS[p.id] = { id: p.id, slot: p.slot, name: p.name, cn: p.cn, vb: p.vb, a: p.a, price: 0, prize: true, draw: function (a) { return p.draw(a, K.G); } };
    });
    return true;
  }
  register();

  root.EggPrizes = {
    STORE: STORE,
    ids: function () { return LIST.map(function (p) { return p.id; }); },
    get: function (id) { return BY_ID[id] || null; },
    isPrize: function (id) { return !!BY_ID[id]; },
    owned: owned,
    thumb: thumb
  };
})(window);
