  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); };
    R1 = L("G1", ["hal"].concat(mix(["lab", "tha", "ear"]), ["lun"]));
    R2 = L("G2", [mix(["hal", "tha"])[0], mix(["sun", "bir"])[0], mix(["lab", "ear"])[0], "lun"]);
    var a = mix(["soap", "shoes"]); R3 = L("G3", ["cereal", "p" + a[0], a[1], "crackers"]);
    R4 = D.G4.slice(); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Snow Sled", zh: "雪橇冲冲冲：接住节日的名字", n: 5, play: playG1 },
    { t: "Boom Drum", zh: "咚咚锵：敲出首字母，Boom 就会跳", n: 4, play: playG2 },
    { t: "Flashlight Hunt", zh: "手电筒找 Boom：它躲在哪儿？", n: 4, play: playG3 },
    { t: "My TV Ad", zh: "我的广告：让座位坐满", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
