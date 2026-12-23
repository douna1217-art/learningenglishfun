  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    var a = mix(["small", "spotted", "muddy", "hot", "big"]).slice(0, 4), w = mix(["pond", "beach", "kitchen"]), n = mix(["night", "morning", "star"]);
    R1 = L("G1", ["fluffy"].concat(a));
    R2 = L("G2", mix(["dog", "frog"]).concat(mix(["soup", "cake"])).concat(mix(["see", "kid"]).slice(0, 1)));
    // where, when, then one of each in any order; never the same performer twice in a row
    R3 = L("G3", [w[0], n[0]].concat(mix([w[1], n[1]])));
    // two for Mia, then two that the child picks in secret
    R4 = L("G4", ["a", "b", "c", "d"]); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Bubble Zap", zh: "泡泡变身：哪个细节对？", n: 5, play: playG1 },
    { t: "Conga Line", zh: "单词康加舞：放在哪里？", n: 5, play: playG2 },
    { t: "Magic Door", zh: "任意门：在哪里？什么时候？", n: 4, play: playG3 },
    { t: "Secret Pick", zh: "猜猜我选谁：用细节说清楚", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
