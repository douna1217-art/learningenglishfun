  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    R1 = L("G1", ["sat", "ride"].concat(mix([mix(["hid", "met"])[0], mix(["give", "write"])[0]])));
    R2 = L("G2", [mix(["sit", "hide"])[0], "find", "tell", mix(["give", "meet", "ride", "write"])[0]]);
    R3 = L("G3", ["sit"].concat(mix(["ride", "give"]), mix(["write", "meet"])));
    R4 = L("G4", ["letter"].concat(mix(["sled", "hat"]), mix(["snow", "boot"]))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Pull the Sky", zh: "拉天空：每天还是昨晚？", n: 4, play: playG1 },
    { t: "Ice Fishing", zh: "冰上钓鱼：找到过去式", n: 4, play: playG2 },
    { t: "Roll the Vowel", zh: "滚雪球：换一个元音", n: 5, play: playG3 },
    { t: "Thaw the Band", zh: "解冻乐队：看图选词", n: 5, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
