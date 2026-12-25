  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Toy Rain", zh: "玩具雨", n: 4, play: playG1 },
    { t: "Catch the S!", zh: "捉迷藏抓小 S", n: 4, play: playG2 },
    { t: "Rocket Move", zh: "火箭搬家", n: 4, play: playG3 },
    { t: "My Opening Party", zh: "我的开门派对", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
