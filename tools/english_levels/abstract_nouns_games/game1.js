  /* ===================== Level 3 games: concrete and abstract nouns ===================== */
  function T(ms) { return FAST ? Math.round(ms / 5) : ms; }
  /* ---------- this run: a few items from each pool ---------- */
  var R1, SPOT = {};
  function spots(k, n) { var out = []; n = n || 3; while (out.length < k) { var s3 = shuffle([0, 1, 2, 3].slice(0, n)); if (out.length && s3[0] === out[out.length - 1]) s3.reverse(); out = out.concat(s3); } return out.slice(0, k); }
  function place(right, others, p) { var a = shuffle(others); a.splice(Math.min(p, a.length), 0, right); return a; }
  function pick1(pool, f) { var a = shuffle(pool.filter(f)); return a[0]; }
  function newRun() {
    // game 1: one person, place, animal and thing; two plain feelings, then two words made with ness / ship / hood.
    // Each pair is shuffled, so the same answer never comes three times in a row.
    var con = shuffle(["p", "l", "n", "t"]).map(function (g) { return pick1(D.G1, function (z) { return z.g === g; }); });
    var f = shuffle(D.G1.filter(function (z) { return z.g === "f"; })), x = shuffle(D.G1.filter(function (z) { return z.g === "x"; }));
    var ab = [f[0], f[1], x[0], x[1]];
    R1 = [];
    for (var i = 0; i < 4; i++) R1 = R1.concat(shuffle([con[i], ab[i]]));
    CLOUDK = []; BOXK = [];
  }
  var GAMES = [
    { t: "Mo's Claw Machine", zh: "Mo 的抓娃娃机：具体名词还是抽象名词", n: 8, play: playG1 }
  ];
  // the start screen shows all four games of the level
  var HERO = [{ t: "Mo's Claw Machine" }, { t: "Firefly Night" }, { t: "Word Smoothie Bar" }, { t: "Kim's Feelings Theater" }];
  var BAG = [["balloon", "a balloon", "一个气球"], ["cake", "a cake", "一个蛋糕"], ["hat", "a party hat", "一顶派对帽"], ["gift", "a gift", "一个礼物"]];
