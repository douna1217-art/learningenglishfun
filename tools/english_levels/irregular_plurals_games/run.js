  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); }, one = function (a) { return mix(a)[0]; };
    R1 = L("G1", ["goose", one(["man", "woman"])].concat(mix(["mouse", "child"])));
    R2 = L("G2", ["mice", one(["goose", "woman"])].concat(mix([one(["children", "men"]), "child", "geese"]).slice(0, 2)));
    R3 = L("G3", [one(["sheep3", "sheep4"]), one(["fish1", "fish2"]), one(["sheep1", "sheep2"]), one(["fish4", "fish5"])]);
    R4 = L("G4", ["foot"].concat(mix(["child", one(["mouse", "goose"]), one(["man", "woman"])]), ["tooth"])); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Knock Knock!", zh: "敲敲门：拼对复数，门就开", n: 4, play: playG1 },
    { t: "Wobbly Boat", zh: "摇摇船：一个还是很多？", n: 4, play: playG2 },
    { t: "Gate Keeper", zh: "小小守门员：看清数量词", n: 4, play: playG3 },
    { t: "Surprise Show", zh: "惊喜表演：选对复数名词", n: 5, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
