  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {}, FREE30 = { id: "free" };
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); };
    var a = mix(["fish", "ride", "ship", "walk"]), b = mix(["swim", "sail", "bus"].filter(function (x) { return !(x === "swim" && a[0] === "fish") && !(x === "bus" && a[0] === "walk"); }));
    R1 = L("G1", [a[0], b[0]].concat(mix([a[1], b[1]])));
    var c = mix(["lakeP", "riverP", "mountP"])[0], d = mix(["lakeC", "riverC", "mountC"].filter(function (x) { return x.slice(0, 4) !== c.slice(0, 4); }));
    R2 = L("G2", [mix(["texas", "boston", "alaska"])[0], d[0]].concat(mix([c, d[1]])));
    var e = mix(["nile", "erie", "ocean"]), f = mix(["texas", "alaska"])[0], g = mix(["river", "city"].filter(function (x) { return !(x === "river" && e[0] === "nile"); }))[0];
    R3 = L("G3", [f, g].concat(mix([e[0], e[1]]))); if (mix([0, 1])[0]) R3 = [R3[1], R3[0], R3[2], R3[3]];
    R4 = L("G4", mix([["roadP", "lakeC4"], ["lakeP4", "roadC"]])[0]).concat([FREE30]); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p.concat([FREE30]); };
  var GAMES = [
    { t: "Satellite Zoom", zh: "卫星追踪：一个特定的地方，还是任何一个？", n: 4, play: playG1 },
    { t: "Flip the Board", zh: "机场翻牌：大写还是小写？", n: 4, play: playG2 },
    { t: "Balloon Burner", zh: "热气球点火：几个大写字母？", n: 4, play: playG3 },
    { t: "Name My Town", zh: "我的小镇：给湖、路和山起名字", n: 3, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
