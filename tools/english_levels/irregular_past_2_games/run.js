  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    var P = mix([["have", "make"], ["say", "do"], ["see", "take"]]).map(function (q) { return mix(q)[0]; });
    R1 = L("G1", P.concat([mix(["go", "eat"])[0]]));
    R2 = L("G2", mix(["eat", "make", "see", "do", "take", "say"]).slice(0, 5));
    R3 = L("G3", ["go"].concat(mix([mix(["see", "take"])[0], mix(["eat", "have"])[0], mix(["make", "do"])[0], "say"])));
    R4 = L("G4", ["bear"].concat(mix(["pie", "parrot", "bath", "apple"]).slice(0, 3))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Take Off the Mask", zh: "揭面具：它是谁的过去式？", n: 4, play: playG1 },
    { t: "Snap Yesterday", zh: "抓拍昨天：看准了按快门", n: 5, play: playG2 },
    { t: "Break the Pot", zh: "打彩罐：选对过去式", n: 5, play: playG3 },
    { t: "Wrong Costume", zh: "换错衣服了：找出来，换过来", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
