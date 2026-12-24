  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {}, FREE29 = { id: "free" };
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); }, one = function (a) { return mix(a)[0]; };
    var a = mix(["turtle1", "lion1", "dog1", "cat1"]), b = mix(["turtle2", "lion2", "dog2", "cat2"]), k = function (x) { return x.slice(0, -1); }, b1 = b.filter(function (x) { return k(x) === k(a[0]); })[0], rest = b.filter(function (x) { return x !== b1 && k(x) !== k(a[1]); });
    R1 = L("G1", [a[0], b1].concat(mix([a[1], rest[0]])));
    R2 = L("G2", mix([one(["ben", "mo"]), one(["drum", "dogb"])]).concat(mix(["kim", "room"])));
    var c = mix(["turtle", "dog", "mo"]), d = mix(["lion", "cat", "kim"]); R3 = L("G3", mix([c[0], d[0]]).concat(mix([c[1], d[1]])));
    var e = mix([["song", "mia"], ["singer", "bear"], ["dancer", "frog"]]); R4 = L("G4", mix(e[0]).concat([one(e[1])])).concat([FREE29]); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p.concat([FREE29]); };
  var GAMES = [
    { t: "On Air!", zh: "开播啦：选对单词唱片", n: 4, play: playG1 },
    { t: "Snap On -ly", zh: "扣上 -ly：要不要加后缀？", n: 4, play: playG2 },
    { t: "Goat Chase", zh: "追小山羊：哪张稿子要这个词？", n: 4, play: playG3 },
    { t: "Talent Night", zh: "才艺之夜：good 还是 well？", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
