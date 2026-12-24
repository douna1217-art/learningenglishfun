  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4, my17 = {};
  function newRun() { var L = function (G, a) { return a.map(function (x) { return D[G].filter(function (z) { return z.id === x; })[0]; }); }; R1 = D.G1.slice(); R2 = D.G2.slice(); R3 = D.G3.slice(); R4 = D.G4.slice(); my17 = {}; }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Runaway Bone", zh: "骨头快跑：把 's 扔给主人", n: 4, play: playG1 },
    { t: "Bubble Bath", zh: "泡泡洗澡：看画面选词", n: 5, play: playG2 },
    { t: "Tug-of-War", zh: "神秘拔河：帮主人把东西拉回来", n: 4, play: playG3 },
    { t: "My Puppy House", zh: "我的小狗屋：给小狗布置一个家", n: 4, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });

