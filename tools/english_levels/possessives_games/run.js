  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my14 = { w: "", n: 0, th: "", c: "" };
  function newRun() {
    function of(g, t) { return shuffle(D[g].filter(t)); }
    // things first, then "Kim's cat"
    R1 = of("G1", function (z) { return !PL14[z.th]; }).slice(0, 3).concat(of("G1", function (z) { return PL14[z.th]; }).slice(0, 1));
    // one owner, many owners, then one of each again and one sentence without a hook; five different animals or nearly so
    var w = shuffle(["dog", "bird", "cat", "duck", "frog"]), g = function (k, n) { return D.G2.filter(function (z) { return z.w === k && z.n === n && !z.no; })[0]; };
    R2 = [g(w[0], 1), g(w[1], 3)].concat(shuffle([g(w[2], 1), g(w[3], 3)].concat(of("G2", function (z) { return z.no && z.w !== w[2] && z.w !== w[3]; }).slice(0, 1))));
    R3 = of("G3", function (z) { return z.pc === "’"; }).slice(0, 1).concat(of("G3", function (z) { return z.n > 1 && z.pc !== "’"; }).slice(0, 2), of("G3", function (z) { return z.n === 1; }).slice(0, 1));
    var a = shuffle(["cat", "dog", "bird", "frog"]), h = function (k, n) { return D.G4.filter(function (z) { return z.w === k && z.n === n; })[0]; }, u = rnd(2);
    R4 = shuffle([h(a[0], 1), h(a[1], 3), h(a[2], u ? 1 : 3)]).concat([h("mouse", rnd(2) ? 1 : 3)]);
    my14 = { w: "", n: 0, th: "", c: "" };
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Slide Delivery", zh: "送货滑梯：东西是谁的", n: 4, play: playG1 },
    { t: "Apostrophe Toss", zh: "甩撇号：主人有几个", n: 5, play: playG2 },
    { t: "Change Machine", zh: "变身机：主人变了，标签也要改", n: 4, play: playG3 },
    { t: "Flashlight Detective", zh: "手电筒侦探：按标签找主人", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
