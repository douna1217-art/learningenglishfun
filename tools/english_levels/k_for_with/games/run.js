  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Umbrella Post", zh: "小伞快递", n: 3, play: playG1 },
    { t: "Cable Cars in the Rain", zh: "雨中的缆车", n: 3, play: playG2 },
    { t: "Little Cooks", zh: "小厨房", n: 3, play: playG3 },
    { t: "The Get-Well Show", zh: "康复晚会", n: 3, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
