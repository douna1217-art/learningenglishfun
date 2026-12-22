  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool, easy first ---------- */
  var R1, R2, R3, R4, my12 = { w: "", g: "", p: "", s: "" };
  function newRun() {
    R1 = shuffle(D.G1.filter(function (z) { return !z.a.zp; })).concat(shuffle(D.G1.filter(function (z) { return z.a.zp && z.id !== "pho" && z.id !== "buf"; })), shuffle(D.G1.filter(function (z) { return z.id === "pho" || z.id === "buf"; })));
    function lv(k) { return shuffle(D.G2.filter(function (z) { return z.lv === k; })).slice(0, 2); }
    R2 = lv(1).concat(lv(2), lv(3), lv(4));
    // five different mistakes and one more; the comma in the wrong place comes last
    var q = shuffle(D.G3.filter(function (z) { return z.id !== "egg"; })); R3 = q.slice(0, 5).concat(D.G3.filter(function (z) { return z.id === "egg"; }));
    R4 = shuffle(D.G4).slice(0, 6);
    my12 = { w: "", g: "", p: "", s: "" };
  }
  window.__setR = function (g, ids) { var p = D["G" + g].filter(function (x) { return ids.indexOf(x.id) >= 0; }); if (g === 1) R1 = p; else if (g === 2) R2 = p; else if (g === 3) R3 = p; else R4 = p; };
  var GAMES = [
    { t: "Load the Balloon", zh: "热气球装货：街道、城市、州、邮编", n: 6, play: playG1 },
    { t: "Hit the Brakes!", zh: "刹车！把逗号放对地方", n: 8, play: playG2 },
    { t: "Envelope Hospital", zh: "信封医院：找出写错的逗号", n: 6, play: playG3 },
    { t: "Mystery Parcel", zh: "神秘包裹：听一听，拼地址", n: 6, play: playG4 }
  ];
  var HERO = GAMES.map(function (g) { return { t: g.t }; });
