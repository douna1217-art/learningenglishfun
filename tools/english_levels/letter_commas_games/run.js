  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() {
    var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }, mix = function (a) { return shuffle(a.slice()); };
    R1 = L("G1", ["mo"].concat(mix(["gma", "bolt", "bear"]).slice(0, 2), ["crab"]));
    R2 = D.G2.slice(); R3 = L("G3", ["kim"].concat(mix(["mo", "bolt", "gma"]))); R4 = D.G4.slice(); my17 = {};
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Seagull Drop", zh: "海鸥空投：把逗号投到正确的位置", n: 4, play: playG1 },
    { t: "Letter Raft", zh: "信件木筏：拼好一封信，出海闯浪", n: 5, play: playG2 },
    { t: "Take a Breath!", zh: "换口气：在该停的地方点一下", n: 4, play: playG3 },
    { t: "My Bottle", zh: "我的漂流瓶：写一封自己的信", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
