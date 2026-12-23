  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, two = function (a) { return shuffle(a.slice()); }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    // himself or herself, then him or her (somebody else), then a mix of both
    var s = two(["ben1", "kim1"]), o = two(["ben2", "kim2"]), s2 = two(["dad1", "dog1"]), o2 = two(["mia2", "dad2"]);
    R1 = L("G1", [s[0], o[0]].concat(shuffle([s2[0], o2[0], s2[1]])));
    // each of the five words once; myself and yourself first
    R2 = L("G2", two(["I", "you"]).concat(shuffle([two(["ben", "dad"])[0], two(["kim", "mom"])[0], two(["cat", "dog"])[0]])));
    R3 = L("G3", shuffle([two(["ben", "dad"])[0], two(["kim", "mom"])[0], two(["cat", "dog"])[0]]).concat(two(["I", "you"])));
    var a = two(["ben1", "kim1", "dad1"]), b = two(["dad2", "mom2", "kim3"]), c = two(["cat1", "dog1"]);
    R4 = L("G4", [a[0], b[0]].concat(shuffle([c[0], b[1]]))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Splash!", zh: "泼水啦：谁会被泼湿？", n: 5, play: playG1 },
    { t: "Mirror Maze", zh: "镜子迷宫：把光送到对的词", n: 5, play: playG2 },
    { t: "Snap Together", zh: "拼词机：两块拼成一个词", n: 5, play: playG3 },
    { t: "Director", zh: "小导演：排好这一幕，开演！", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });

