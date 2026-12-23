  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    R1 = L("G1", ["ball"].concat(mix(["drum", "bike", "pie", "soup", "fish"]).slice(0, 4)));
    R2 = L("G2", ["chase"].concat(mix(["catch", "carry", "wash", "pull", "carry2"]).slice(0, 4))); flip21(R2);
    var a = mix(["rain", "ship", "beach"]), b = mix(["night", "morning"]); R3 = L("G3", [a[0], b[0]].concat(mix([a[1], b[1]])));
    R4 = L("G4", ["cat"].concat(mix(["duck", "ben", "kim"]))); my17 = {};
  }
  // one movie is already right when it starts, never the first one
  function flip21(R) { var k = 1 + Math.floor(Math.random() * Math.max(1, R.length - 1)); R.forEach(function (it, i) { it.st = i === k ? 0 : 1; }); }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) { R2 = p; flip21(R2); } else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Shark Bridge", zh: "鲨鱼桥：把词排好顺序", n: 5, play: playG1 },
    { t: "Flip the Movie", zh: "颠倒电影：谁在前面？", n: 5, play: playG2 },
    { t: "Lasso", zh: "套绳搬家：整组搬到句首", n: 4, play: playG3 },
    { t: "Octopus Guard", zh: "章鱼守门：意思一样吗？", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
