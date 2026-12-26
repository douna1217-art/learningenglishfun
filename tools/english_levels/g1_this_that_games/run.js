  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Bolt's Long Arm", zh: "波特的长手臂", n: 4, play: playG1 },
    { t: "The Flying Camera", zh: "会飞的相机", n: 4, play: playG2 },
    { t: "Who Is Calling?", zh: "谁在喊话？", n: 4, play: playG3 },
    { t: "Light the Way Home", zh: "点亮回家路", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
