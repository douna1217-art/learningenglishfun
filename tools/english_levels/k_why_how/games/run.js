  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "The Cold House", zh: "冷冰冰的家", n: 3, play: playG1 },
    { t: "The Wool Sledge", zh: "羊毛雪橇", n: 3, play: playG2 },
    { t: "The Story Knitting Machine", zh: "故事织布机", n: 3, play: playG3 },
    { t: "The Long Scarf", zh: "长长的围巾", n: 3, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
