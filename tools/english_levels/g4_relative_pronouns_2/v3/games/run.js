  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run ---------- */
  var R1, R2, R3, R4;
  function newRun() { R1 = D.G1; R2 = D.G2; R3 = D.G3; R4 = D.G4; }
  var GAMES = [
    { t: "Windy Day", zh: "大风天", n: 5, play: playG1 },
    { t: "Pass It On!", zh: "送过池塘", n: 5, play: playG2 },
    { t: "Tie the Kites", zh: "系风筝线", n: 5, play: playG3 },
    { t: "Read It Right!", zh: "读对再送", n: 5, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
