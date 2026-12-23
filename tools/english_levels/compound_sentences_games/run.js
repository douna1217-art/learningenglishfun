  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    R1 = L("G1", ["dan"].concat(mix(["drum", "big", "flag", "sea", "loud"]).slice(0, 4)));
    var a = mix(["do", "du", "ca"]), b = mix(["mo", "li"]); R2 = L("G2", ["el", b[0], a[0]].concat(mix([b[1], a[1]])));
    a = mix(["duck", "fly"]); b = mix(["sing", "flag"]); R3 = L("G3", ["kim", "dance"].concat(mix([a[0], b[0]])));
    R4 = L("G4", ["dog"].concat(mix(["ben", "frog", "mia", "rab"]).slice(0, 3))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Hop On!", zh: "接朋友：完整的句子上花车", n: 5, play: playG1 },
    { t: "Which Way?", zh: "惊喜转弯：and 还是 but 的路", n: 5, play: playG2 },
    { t: "Pull It Apart!", zh: "拆花车试验场：一个句子还是两个？", n: 4, play: playG3 },
    { t: "Float Spinner", zh: "花车转转台：两边都要对", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
