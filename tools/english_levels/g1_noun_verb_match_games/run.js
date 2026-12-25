  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = shuffle(D.G2.slice()); R3 = D.G3.slice(); R4 = shuffle(D.G4.slice()); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Wind-Up Escape", zh: "发条大逃跑", n: 4, play: playG1 },
    { t: "Honk!", zh: "捣蛋鹅按喇叭", n: 4, play: playG2 },
    { t: "Water Slide", zh: "水上滑梯", n: 4, play: playG3 },
    { t: "S Coaster", zh: "小 S 过山车", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
