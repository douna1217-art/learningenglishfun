  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {}, FREE28 = { id: "free", w: "bunny" };
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); }, one = function (a) { return mix(a)[0]; };
    R1 = L("G1", ["band"].concat(mix(["baby", "race", "walk"]))); R2 = L("G2", ["baby", "bus", "soup", "game"]);
    R3 = L("G3", [one(["dog", "robot"]), one(["turtle", "ben"]), one(["bear", "bunny"]), one(["two1", "two2"])]);
    R4 = L("G4", ["r1"].concat(mix(["b1", "u1", "d1"]).slice(0, 2))).concat([FREE28]); my17 = {}; FREE28.w = one(D.FREE.w);
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p.concat([FREE28]); };
  var GAMES = [
    { t: "Shake the Box", zh: "摇一摇：什么样的玩具？", n: 4, play: playG1 },
    { t: "Mo’s Busy Day", zh: "Mo 忙碌的一天：怎样做？", n: 4, play: playG2 },
    { t: "Word Frisbee", zh: "单词飞盘：描述哪个词？", n: 4, play: playG3 },
    { t: "Dance Maker", zh: "舞蹈导演：选舞者，选舞步", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
