  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, one = function (a) { return mix(a)[0]; }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    // the second half first, then one that is hot (what it is like) and one without a who
    R1 = L("G1", [one(["lion", "clown"])].concat(mix([one(["monkey", "seal"]), "soup"])).concat(mix(["dog", "bear"])));
    R2 = L("G2", mix(["bike", "drum"]).concat(mix([one(["jump", "song", "swim"]), "pie", "two"])));
    R3 = L("G3", [one(["bear", "birds"])].concat(mix(["soup", "swim", "kids"])));
    R4 = L("G4", ["clown"].concat(mix([one(["monkey", "seal"]), "two", "dog"]))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Flying Trapeze", zh: "空中飞人：接住对的那一半", n: 5, play: playG1 },
    { t: "Behind the Curtain", zh: "幕后是什么：缺了哪一部分？", n: 5, play: playG2 },
    { t: "Human Cannonball", zh: "人肉大炮：找出完整的句子", n: 4, play: playG3 },
    { t: "Achoo!", zh: "小心喷嚏：找到它，补好它", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
