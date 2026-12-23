  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, RT15, my15 = {};
  function newRun() {
    function of(g, t) { return shuffle(D[g].filter(t || function () { return true; })); }
    var k = function (v) { return function (z) { return z.k === v; }; };
    // the quiet e first, then y, a word that does not change, and one more
    var e = of("G1", k("e")), y = of("G1", k("y")), a = of("G1", k("add"));
    R1 = [e[0], y[0]].concat(shuffle([a[0], rnd(2) ? e[1] : a[1]]));
    // one hopping, one hoping, one tapping, one taping; four different actors or nearly so
    var u = rnd(2), g2 = function (id) { return D.G2.filter(function (z) { return z.id === id; })[0]; }; R2 = [g2(u ? "rhop" : "fhop"), g2(u ? "fhope" : "rhope")].concat(shuffle([g2(rnd(2) ? "btap" : "ktap"), g2("")].filter(Boolean)));
    R2.push(g2(R2[2].who === "Ben" ? "ktape" : "btape"));
    var used = R1.map(function (z) { return z.id; }), nu = function (v) { return function (z) { return z.k === v && used.indexOf(z.id) < 0; }; };
    // each wagon once, and one more word that does not change or takes a twin
    // a train for each suffix; ed: each wagon once and one more word; ing: each wagon once and two more
    var tr = function (s) { return function (v) { return of("G3", function (z) { return z.s === s && nu(v)(z); }); }; }, E = tr("ed"), I = tr("ing"), a1 = E("add"), t1 = E("two"), a2 = I("add"), e2 = I("e"), t2 = I("two"), more = shuffle([a2[1], e2[1], t2[1]]);
    RT15 = { ed: [a1[0]].concat(shuffle([E("e")[0], t1[0], E("y")[0]]), [rnd(2) ? a1[1] : t1[1]]), ing: [a2[0]].concat(shuffle([e2[0], t2[0]]), more.slice(0, 2)) }; R3 = RT15.ed;
    var t = of("G4", k("two")); used = used.concat(RT15.ed.concat(RT15.ing).map(function (z) { return z.id; })); var f = function (v) { var c = of("G4", k(v)), i; for (i = 0; i < c.length; i++) if (used.indexOf(c[i].t) < 0) return c[i]; return c[0]; };
    R4 = [f("e")].concat(shuffle([f("two"), f("y")])); R4.push(shuffle(D.G4.filter(function (z) { return R4.indexOf(z) < 0 && z.k !== "y"; }))[0]); my15 = {};
  }
  window.__trains = function () { return RT15; };
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Door and Hat", zh: "变身门：词尾要变吗", n: 4, play: playG1 },
    { t: "Hop or Hope", zh: "跳还是盼：一个字母，意思大不同", n: 4, play: playG2 },
    { t: "Tail Express", zh: "尾巴快车：送单词上对的车厢", n: 5, play: playG3 },
    { t: "Word Hospital", zh: "单词医院：找出错词，重新拼对", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
