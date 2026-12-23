  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my16 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, two = function (a) { return shuffle(a.slice()); };
    // one group, two groups, one group, two groups
    R1 = [g("G1", "cows"), g("G1", "sheep"), g("G1", "fish"), g("G1", "bananas")];
    // herd, flock, school, a thing or a second kind of people, a group of people: every word once
    var h = two(["cows", "elephants"]), f = two(["birds", "sheep"]), p = two(["team", "class", "crowd", "family"]), b = two(["bananas", "grapes"]);
    R2 = [g("G2", h[0])].concat(shuffle([g("G2", f[0]), g("G2", "fish"), g("G2", b[0])]), [g("G2", p[0])]);
    // the parade: the other herd and flock, the school, and two kinds of people
    var q = two(["team", "class", "crowd"].filter(function (x) { return x !== p[0]; }));
    R3 = [g("G3", f[1])].concat(shuffle([g("G3", h[1]), g("G3", "fish"), g("G3", q[0])])); R3.push(g("G3", q[1]) || g("G3", q[0]));
    var s = shuffle(["birds", "cows", "elephants", "players"]); R4 = [g("G4", "fish")].concat(shuffle([g("G4", s[0]), g("G4", s[1]), g("G4", "bananas")])); my16 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Round Them Up", zh: "赶回来：一群一群数一数", n: 4, play: playG1 },
    { t: "Big Horn", zh: "大喇叭：一个词叫回一整群", n: 5, play: playG2 },
    { t: "Parade Gates", zh: "游行开门：听词，开对门", n: 5, play: playG3 },
    { t: "Silly Photos", zh: "搞笑照片：找出错词，改对它", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
