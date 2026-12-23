  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var g = function (G, id) { return D[G].filter(function (z) { return z.id === id; })[0]; }, mix = function (a) { return shuffle(a.slice()); }, one = function (a) { return mix(a)[0]; }, L = function (G, a) { return a.map(function (x) { return g(G, x); }); };
    // one person and more than one, first with food, then a mix
    R1 = L("G1", mix(["s1", "p1"]).concat(mix([one(["s2", "s3"])].concat(mix(["p2", "p3", "p4"]).slice(0, 2)))));
    // each of the three words, then a harder one (Ben and I; only one person)
    R2 = L("G2", mix(["we", "boys"]).concat(mix(["you", one(["dogs", "kids"]), one(["andI", "kim"])])));
    R3 = L("G3", mix([one(["we1", "we2"]), one(["boys", "mandd"])]).concat(mix([one(["one1", "one2"]), one(["two1", "two2"]), "dogs"])));
    R4 = L("G4", [one(["gself", "bself"]), one(["gthem", "bthem"])].concat(mix(["dself", one(["kself", "bone"])]))); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Sandwich Slingshot", zh: "三明治弹弓：一个人还是好几个人？", n: 5, play: playG1 },
    { t: "Skip the Stone", zh: "打水漂：哪个词是对的？", n: 5, play: playG2 },
    { t: "Pump the Tent", zh: "打气帐篷：两块拼成一个词", n: 5, play: playG3 },
    { t: "Whose Shadow?", zh: "帐篷里是谁？看影子，拉拉链", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
