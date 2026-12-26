  /* ===================== Why Is Dino So Big?, the art of the four games (shared art: ij/dino.js) ===================== */
  // the chest and the z of a sleeper, from the lesson before (act51 "open" needs the chest)
  function chs50(u, h) { return (u ? '<path d="M-82 -76 L-70 -138 H70 L82 -76Z" fill="#A8603C"' + s19("#3A2010", 6) + '/><path d="M-72 -82 L-62 -128 H62 L72 -82Z" fill="#5A2A0A"/>' + (h || "") : "") + R30(-82, -76, 164, 76, 6, "#8A4B2E", "#3A2010", 6) + '<path d="M-52 -72 V-4 M52 -72 V-4"' + s19("#FFD84D", 9) + "/>" + (u ? '<ellipse cy="-76" rx="76" ry="11" fill="#2A1408"' + s19("#3A2010", 5) + "/>" : R30(-88, -104, 176, 34, 14, "#A8603C", "#3A2010", 6) + R30(-14, -84, 28, 28, 5, "#FFD84D", "#8A5A08", 4)); }
  function zz50(x, y) { return '<g class="bobp34">' + tt9("z", x, y, 30, "#FFE98A", 800) + tt9("Z", x + 22, y - 22, 40, "#FFE98A", 800) + "</g>"; }
  // how big Dino is after n right answers (0 ... 16)
  function SZ51(n) { return 2.6 - 0.075 * n; }
  function cab51g(s) { return gAt(0, 0, s, '<circle cy="-36" r="38" fill="#7CC66A"' + s19("#2A6B1E", 5) + '/><path d="M-36 -26 Q-50 -64 -14 -70 M36 -26 Q50 -64 14 -70 M0 -4 Q-26 -30 0 -66 M0 -4 Q26 -30 0 -66 M0 -10 V-60" fill="none"' + s19("#2A6B1E", 4) + "/>"); }
  function msh51g(s) { return gAt(0, 0, s, '<path d="M-14 0 Q-10 -30 -14 -44 H14 Q10 -30 14 0Z" fill="#FFF3DD"' + s19("#5A3410", 5) + '/><path d="M-48 -42 Q-44 -92 0 -92 Q44 -92 48 -42Z" fill="#E0332B"' + s19("#6B0F0A", 5) + '/><circle cx="-18" cy="-62" r="8" fill="#fff"/><circle cx="12" cy="-74" r="7" fill="#fff"/><circle cx="26" cy="-54" r="6" fill="#fff"/>'); }
  // a hand that moves with the thing it holds: the arm of w goes to p, the thing h is drawn at the hand
  function arm51(w, p, h, o) { o = Object.assign({}, o || {}); var c = o.c == null ? "brs51" : o.c, q = {}; q[o.left ? "L" : "R"] = p; var b = Object.assign({ bare: 1 }, q, { face: o.face, cook: o.cook }); return per48(w, b) + '<g class="' + c + '">' + hnd48(w, q) + gAt(p[0], p[1], 1, h) + "</g>"; }
  function brt51(h, r) { return '<g transform="rotate(' + (r == null ? 58 : r) + ')">' + h + "</g>"; }
  function bow51(x, y, s) { return gAt(x, y, s, '<path d="M0 0 L-22 -13 V13Z M0 0 L22 -13 V13Z" fill="#FF6FA8"' + s19("#8E1F5B", 4) + '/><circle r="6" fill="#FF6FA8"' + s19("#8E1F5B", 4) + "/>"); }
  function lit51(x, y, s) { return gAt(x, y, s, din51({})); } // little Dino of yesterday looks on
  function spk51(P) { return P.map(function (p, i) { return star31(p[0], p[1], p[2] || 10, "#FFE98A", "#C98A1C"); }).join(""); }
  function mdk51(P) { return P.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (q[2] || 7) + '" fill="#6B4A2A"' + s19("#3A2010", 3) + "/>"; }).join(""); }
  /* ---------- somebody does it, about 300 wide, the floor at 0 ---------- */
  function doi51(k) {
    if (k === "wash") return gAt(0, 0, 0.9, tub41({ who: gAt(0, -52, 1.05, sit46("dog", {})) })) + '<g class="tug51">' + gAt(-118, 2, 1, per48("Kim", { R: [48, -76] })) + gAt(118, 2, 1, per48("Mia", { L: [-48, -76] })) + "</g>" + blb48([[-66, -78, 12], [66, -78, 12]]) + '<g class="bobp34">' + bub51([[-40, -138, 9], [38, -146, 12], [-84, -128, 7], [84, -124, 8]]) + "</g>";
    if (k === "paint") return gAt(76, 0, 1, gat51(0.4, 1)) + gAt(-72, 0, 1, arm51("king", [44, -60], brt51(brs51()))) + gAt(-22, 4, 0.9, pot51());
    if (k === "plant") return '<ellipse cx="62" cy="-2" rx="96" ry="13" fill="#6B4A2A"' + s19("#3A2010", 4) + "/>" + flr51("#FF7AB0", 100, -5, 1) + flr51("#FFB02E", 64, -5, 1) + '<ellipse cx="24" cy="-3" rx="13" ry="5" fill="#3A2010"/>' + gAt(-44, 0, 1, arm51("farmer", [44, -66], gAt(0, 72, 0.86, spd51()))) + gAt(-128, 6, 0.8, flr51("#B98AE8", -14, -20, 1) + flr51("#FF6B5B", 14, -20, 1) + '<path d="M-34 -30 H34 L26 0 H-26Z" fill="#D9A25F"' + s19("#5A3410", 5) + "/>");
    if (k === "stomp") return mud51(250) + '<g class="sto51">' + gAt(-52, -4, 1, wrb49(per48("boy", { arm: "up", face: "o" }), "mud")) + '</g><g class="sto51 b">' + gAt(52, -4, 1, wrb49(per48("Ben", { arm: "up", face: "o" }), "mud")) + '</g><g class="spm51">' + mdk51([[-104, -30], [-92, -52, 6], [0, -40], [-8, -66, 6], [100, -30], [90, -56, 6], [14, -24, 6]]) + "</g>";
    return "";
  }
  function bub51(L) { return L.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#E6F6FF"' + s19("#5FB4DE", 3) + "/>"; }).join(""); }
  /* ---------- the traces: only the thing that is left, about 200 wide ---------- */
  function trc51(k) {
    if (k === "dog") return gAt(56, 0, 0.6, tub41({ dry: 1 })) + gAt(-48, 0, 1, sit46("dog", {}) + bow51(0, -92, 0.8)) + spk51([[-96, -70, 10], [-8, -86, 9], [-92, -24, 7]]);
    if (k === "gate") return gAt(-16, 0, 1, gat51(1)) + gAt(84, 2, 0.95, pot51()) + gAt(84, -34, 0.9, '<g transform="rotate(84)">' + brs51() + "</g>");
    if (k === "row") return row51(4, 176) + gAt(98, 0, 0.9, spd51());
    if (k === "mud") return mud51(190) + mdk51([[-20, -1, 6], [-8, 2, 6], [16, 0, 6], [28, 3, 6]]) + gAt(-64, 2, 0.86, bts49("mud")) + gAt(64, 2, 0.86, bts49("mud"));
    if (k === "win") return R30(-92, -118, 184, 118, 3, "#FFF3DD", "#5A3410", 5) + gAt(0, -6, 0.92, win51({ hole: 1, ball: 1 }));
    if (k === "rope") return gAt(0, 0, 1.15, two51());
    if (k === "box") return gAt(0, 0, 0.72, chs50(1));
    return "";
  }
  // the gray film in the lens: who did it (little Dino looks on, when somebody else does it), about 300 wide
  var FL51 = { dog: "wash", gate: "paint", row: "plant", mud: "stomp", win: "kick", rope: "pull", box: "open" };
  function fil51(k) { return k === "win" || k === "rope" || k === "box" ? act51(FL51[k]) : gAt(0, 0, 0.9, doi51(FL51[k])) + lit51({ dog: 0, gate: 118, row: 118, mud: 0 }[k], { dog: 12, gate: 12, row: 14, mud: 12 }[k], 0.42); }
  // the washing line on top of the stage: P = photos so far [[key, now], ...] at the places X
  function wsl51(P, X, s) { return lin51(2, 600) + P.map(function (p, i) { return gAt(X[i], 8, s || 0.42, pht51("wl" + i + p[0], p[1], { now: p[2] })); }).join(""); }
  // the garden, wide; one picture for every round
  function gar51(r) { var C = ["#BFE6FF", "#CDEBFF", "#C6E9F2", "#D8E8FF"][r]; return R30(0, 0, 600, 330, 0, C) + '<circle cx="' + (140 + r * 40) + '" cy="86" r="22" fill="#FFD84D"/><path d="M0 170 Q120 118 300 160 Q470 112 600 168 V330 H0Z" fill="#B8E0A0"/><path d="M0 188 Q150 176 300 190 Q450 176 600 188 V330 H0Z" fill="#A3D68C"/><path d="M0 318 Q300 304 600 318 V330 H0Z" fill="#8FCB7A"/>'; }
  /* ---------- game 2: the cable car ---------- */
  function hed51(w, x, y, s, o) { return gAt(x, y, s, w === "Dino" ? gAt(0, 22, 0.92, din51({ face: (o || {}).face })) : per48(w, { face: (o || {}).face }) + ((o || {}).beard ? '<path d="M-17 -74 Q-20 -30 0 -14 Q20 -30 17 -74 Q8 -62 0 -66 Q-8 -62 -17 -74Z" fill="#fff"' + s19("#8A93A5", 3) + "/>" + '<ellipse cx="0" cy="-69" rx="5" ry="4" fill="#8E2415"/>' : "")); }
  // the car hangs at (0, 0): P = who sits in it (at most 4); o: gray, beard, face
  function car51(P, o) {
    o = o || {}; var n = P.length, h = '<path d="M0 0 V22" ' + s19("#33425E", 7) + '/><circle r="8" fill="#D9DEE8"' + s19("#33425E", 4) + "/>" + R30(-46, 20, 92, 70, 12, "#E5533D", "#6B0F0A", 5) + R30(-52, 16, 104, 13, 6, "#FFD84D", "#8A5A08", 4) + '<svg x="-39" y="32" width="78" height="34" viewBox="-39 -34 78 34"><rect x="-39" y="-34" width="78" height="34" fill="#DDF4FF"/>' + P.map(function (w, i) { return hed51(w, (i - (n - 1) / 2) * (n > 3 ? 19 : 23), 26, n > 2 ? 0.46 : 0.54, o); }).join("") + "</svg>" + R30(-39, 32, 78, 34, 5, "none", "#6B0F0A", 4);
    return o.gray ? '<g class="old51">' + h + "</g>" : h;
  }
  function mtn51() { return '<path d="M168 262 L262 96 L282 112 L300 84 L320 110 L336 98 L432 262Z" fill="#8E9BB8"' + s19("#33425E", 5) + '/><path d="M240 134 L262 96 L282 112 L300 84 L320 110 L336 98 L358 134 L336 126 L318 142 L300 124 L278 142 L262 126Z" fill="#fff"' + s19("#33425E", 4) + "/>"; }
  function val51() { return R30(0, 0, 300, 330, 0, "#D5DADF") + '<path d="M0 206 Q90 168 220 210 V330 H0Z" fill="#B4BAC2"/><path d="M0 256 H300 V330 H0Z" fill="#989FA8"/>' + '<circle cx="46" cy="86" r="18" fill="#EEF0F3"/>' + R30(300, 0, 300, 330, 0, "#BFE6FF") + '<circle cx="560" cy="86" r="20" fill="#FFD84D"/><path d="M380 210 Q500 168 600 206 V330 H380Z" fill="#B8E0A0"/><path d="M300 256 H600 V330 H300Z" fill="#8FCB7A"/>' + mtn51() + '<path d="M0 262 H300" stroke="#767E88" stroke-width="5"/><path d="M300 262 H600" stroke="#5E9E48" stroke-width="5"/><path d="M0 264 H600 V330 H0Z" fill="#33425E"/>'; }
  // the action of the sentence in a valley, about 190 wide; big: size of Dino (0.62 = little Dino of yesterday)
  function act51g(it, big, o) {
    o = o || {}; var b = big;
    if (it.id === "drum") return gAt(0, 0, b, din51({ L: [-40, -46], R: [40, -46] }) + gAt(0, 8, 0.66, drum37()) + '<g class="dru51"><path d="M-40 -46 L-15 -33"' + s19("#5A3410", 7) + '/></g><g class="dru51 b"><path d="M40 -46 L15 -33"' + s19("#5A3410", 7) + "/></g>");
    if (it.id === "ball") return gAt(-22 * b, 0, b, dsd51({ kick: 1 })) + '<g class="bkc51">' + gAt(46 * b, -10 * b, 0.62, bal47()) + "</g>";
    if (it.id === "cart") return gAt(8, 0, 0.62, gir51g("pull"));
    return gAt(0, 0, 0.6, doi51("wash"));
  }
  function gir51g() { return gAt(96, 0, 0.9, crt51({ mud: 1 })) + '<g class="tug51">' + rop51(-122, -42, 18, -31, 4) + gAt(-106, 0, 1, '<g transform="rotate(-7)">' + per48("Mia", { L: [16, -44], R: [34, -44] }) + "</g>") + gAt(-46, 0, 1, '<g transform="rotate(-7)">' + per48("Kim", { L: [16, -42], R: [32, -42] }) + "</g>") + rop51(-94, -42, -84, -42, 0) + "</g>"; }
  /* ---------- game 3: the cloud ---------- */
  // 270 x 150, the middle at (0, 0)
  function clo51(h, c) { var P = [[-104, 16, 36], [-84, -26, 38], [-38, -48, 42], [16, -52, 44], [66, -38, 40], [104, -6, 38], [94, 30, 32], [44, 44, 34], [-8, 48, 34], [-60, 42, 34]], g = function (w) { return P.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + w) + '"/>'; }).join(""); }; return '<g fill="#5B6B86">' + g(5) + '</g><g fill="' + (c || "#fff") + '">' + g(0) + '<rect x="-104" y="-50" width="208" height="98"/></g>' + (h || ""); }
  function cwd51(t, on) { var w = Math.max(150, wd20(t, 28) + 50), P = [[-w / 2 + 24, 0, 27], [-w / 4, -9, 29], [0, -12, 29], [w / 4, -9, 29], [w / 2 - 24, 0, 27], [w / 5, 9, 27], [-w / 5, 9, 27]], g = function (k) { return P.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + k) + '"/>'; }).join(""); }; return '<g fill="#5B6B86">' + g(5) + '</g><g fill="' + (on ? "#FFE98A" : "#fff") + '">' + g(0) + "</g>" + tt9(t, 0, 10, 28, K19, 800); }
  function pan51(h) { return R30(-46, -26, 92, 26, 5, "#5B6B86", "#1E2A4A", 5) + (h || "") + '<path d="M-38 -68 H38 V-36 Q36 -28 26 -28 H-26 Q-36 -28 -38 -36Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><path d="M-46 -68 H46"' + s19("#7A1D10", 9) + "/>"; }
  // Dino does exactly the verb with exactly this thing, about 270 wide, the floor at 0
  function clm51(id, v) {
    var ck = function (h, x) { return gAt(-56, 0, 1, dsd51({ hand: [44, -70] })) + gAt(62, 0, 1.06, pan51(h)) + '<g class="brs51"><path d="M-12 -72 L40 -80"' + s19("#5A3410", 8) + "/></g>" + (x || "") + '<path d="M20 -112 q8 -10 0 -20 M100 -112 q8 -10 0 -20" fill="none"' + s19("#8A94A6", 5) + "/>"; }, F = [[-20, -62], [0, -70], [20, -62]].map(function (p, i) { return flr51(["#FF7AB0", "#FFB02E", "#B98AE8"][i], p[0], p[1], 0.86); }).join("");
    if (id === "row") return v === "planted" ? gAt(-14, 0, 0.94, act51("plant")) : v === "cooked" ? ck(F) : gAt(-60, 0, 1, dsd51({ kick: 1 })) + '<g class="bkc51">' + gAt(28, -16, 1, brt51(flr51("#FF7AB0", 0, 0, 1), 60)) + gAt(56, -40, 1, brt51(flr51("#FFB02E", 0, 0, 1), 130)) + "</g>" + mdk51([[34, -4], [56, -10, 5], [14, -2, 5]]);
    if (id === "rope") return v === "pulled" ? gAt(-6, 0, 0.94, act51("pull")) : v === "cooked" ? ck('<path d="M-30 -66 q-6 -40 14 -34 q18 6 8 34 M-4 -66 q-4 -52 18 -46 q20 6 12 46" fill="none"' + s19("#5A3410", 12) + '/><path d="M-30 -66 q-6 -40 14 -34 q18 6 8 34 M-4 -66 q-4 -52 18 -46 q20 6 12 46" fill="none"' + s19("#E2B06A", 6) + "/>") : gAt(-72, 0, 0.96, dsd51({ hand: [40, -58] })) + gAt(58, 0, 0.74, tub41({})) + '<path d="M-34 -58 Q-14 -92 14 -72 Q40 -96 62 -74 Q96 -84 122 -20" fill="none"' + s19("#5A3410", 12) + '/><path d="M-34 -58 Q-14 -92 14 -72 Q40 -96 62 -74 Q96 -84 122 -20" fill="none"' + s19("#E2B06A", 6) + "/>";
    if (id === "ball") return v === "kicked" ? gAt(-16, 0, 0.94, act51("kick")) : v === "planted" ? '<ellipse cx="66" cy="-2" rx="66" ry="12" fill="#6B4A2A"' + s19("#3A2010", 4) + '/><path d="M70 -4 V-34 M70 -14 q-16 -2 -18 -14 M70 -18 q16 -2 18 -12" fill="none"' + s19("#2A6B1E", 6) + "/>" + gAt(70, -26, 0.72, bal47()) + gAt(-66, 0, 1, dsd51({ hand: [52, -46] })) + gAt(-12, 2, 0.8, '<g class="brs51">' + spd51() + "</g>") : gAt(-72, 0, 1, dsd51({ hand: [40, -56] })) + gAt(-8, -38, 0.8, can51({ pour: 1, word: false })) + gAt(76, 4, 0.74, bal47());
    return v === "painted" ? gAt(66, 0, 0.92, crt51({ stripe: 1 })) + gAt(-66, 0, 1, dsd51({ hand: [44, -48] })) + '<g class="brs51">' + gAt(-20, -52, 1, brt51(brs51("#2F6FD6"))) + "</g>" : v === "cooked" ? ck(gAt(0, -52, 0.5, crt51({})) ) : gAt(62, 0, 0.92, '<g transform="translate(-74 -74) rotate(-52)"><path d="M0 0 H150" ' + s19("#5A3410", 17) + '/><path d="M0 0 H150"' + s19("#C98E5A", 8) + "/></g>" + gAt(6, -62, 0.9, '<g class="bobp34">' + pic38("duck", {}) + "</g>") + crt51({})) + gAt(-78, 0, 1, dsd51({ hand: [54, -64], face: "o" }));
  }
  // the trace on the ground in front of Dino, about 170 wide
  function gtr51(id) { return id === "row" ? row51(4, 160) + gAt(-94, 0, 0.92, spd51()) : id === "rope" ? gAt(0, 0, 1.12, two51()) : id === "ball" ? R30(-84, -128, 168, 128, 3, "#FFF3DD", "#5A3410", 5) + gAt(0, -8, 1, win51({ hole: 1, ball: 1 })) : gAt(14, 0, 1, crt51({ stripe: 1 })) + gAt(-94, 2, 0.8, pot51("#2F6FD6")) + gAt(-94, -26, 0.8, '<g transform="rotate(84)">' + brs51("#2F6FD6") + "</g>"); }
  // five friends with their hats; H[i]: which hat sits on friend i
  var FH51 = [["king", "crown"], ["farmer", "sun"], ["Kim", "bow"], ["Ben", "tophat"], ["Dad", "cook"]];
  function hpl51(i) { return TOP49[FH51[i][0]] + 9; }
  function gde51(k) { var e = ["#FFE2B8", "#FFD0B0", "#F9BFB8", "#DDB2D8"][k]; return R30(0, 0, 600, 330, 0, e) + '<circle cx="' + (560 - k * 6) + '" cy="' + (120 + k * 22) + '" r="26" fill="#FF9D3A"/><path d="M0 206 Q140 160 300 200 Q460 156 600 200 V330 H0Z" fill="#B9C27A"/><path d="M0 240 Q300 226 600 240 V330 H0Z" fill="#8FAE62"/>'; }
  /* ---------- game 4: Party Street ---------- */
  function mou51(o) { return mo(0, 0, 1).replace(/ id="mo"/, "") + ""; }
  function wmp51(x) { return '<path d="M' + x + ' 262 V26" ' + s19("#1B1440", 11) + '/><path d="M' + x + ' 262 V26"' + s19("#5B6B86", 4) + '/><circle cx="' + x + '" cy="26" r="13" fill="#FFE98A"' + s19("#1B1440", 5) + "/>"; }
  var HL51 = [["#C7402B", "#5E0F0C"], ["#E08A00", "#5A3410"], ["#7A4FD8", "#24103F"], ["#2F7FC0", "#12305E"]];
  // the front of a hall with a thick door, 280 wide, the floor at 0; the sign shows only what kind of house it is
  function hal51(r) { var c = HL51[r], i, d = function (x) { return R30(x, -150, 62, 150, 3, "#8A4B2E", "#3A2010", 6) + R30(x + 10, -138, 42, 52, 3, "#A8623C", "#3A2010", 4) + R30(x + 10, -74, 42, 60, 3, "#A8623C", "#3A2010", 4) + '<circle cx="' + (x ? 9 : -9) + '" cy="-78" r="6" fill="#FFD84D"' + s19("#5A3410", 3) + "/>"; }; return R30(-140, -196, 280, 196, 3, c[0], c[1], 6) + '<path d="M-158 -192 H158 L128 -224 H-128Z" fill="' + c[1] + '"' + s19(c[1], 5) + "/>" + [-108, 108].map(function (x) { return R30(x - 18, -140, 36, 52, 3, "#1B1440", c[1], 5) + '<path d="M' + (x - 18) + " -132 h36 M" + (x - 18) + " -120 h36 M" + (x - 18) + ' -108 h36 M' + (x - 18) + ' -98 h36"' + s19("#5B6B86", 4) + "/>"; }).join("") + d(-62) + d(0) + '<circle cy="-176" r="21" fill="#FFF6E0"' + s19(c[1], 5) + "/>" + gAt(0, -176, 1, [tt9("♪", 0, 10, 32, K19, 800), gAt(0, 14, 0.34, pan51()), gAt(0, 4, 0.62, brt51(brs51("#E5486A"), 24)), '<path d="M0 -14 q15 20 0 26 q-15 -6 0 -26Z" fill="#6CC3F5"' + s19("#1D5FA0", 3) + "/>"][r]); }
  function str51(r) { var i, h = R30(0, 0, 600, 330, 0, "#2A2F6B"); for (i = 0; i < 20; i++) h += '<circle cx="' + ((i * 97) % 600) + '" cy="' + ((i * 41) % 130 + 30) + '" r="2.200" fill="#FFE98A"/>'; return h + '<circle cx="60" cy="70" r="20" fill="#FFF3C4"/><path d="M0 250 H600 V330 H0Z" fill="#4A4F7E"/><path d="M0 252 H600"' + s19("#1B1440", 5) + "/>" + bul51(58); }
  function bul51(y) { var i, h = '<path d="M0 ' + y + " Q150 " + (y + 26) + " 300 " + y + " T600 " + y + '" fill="none"' + s19("#1B1440", 4) + "/>"; for (i = 0; i < 15; i++) h += '<circle cx="' + (20 + i * 40) + '" cy="' + (y + 12 + (i % 2) * 3) + '" r="6" fill="' + ["#FFD84D", "#FF7AB0", "#5CC48A", "#6CC3F5"][i % 4] + '"' + s19("#1B1440", 2.4) + "/>"; return h; }
  // the things Dino can take along; the place of the hand is (0, 0)
  function thn51(k) {
    if (k === "drum") return gAt(0, 34, 0.62, drum37());
    if (k === "broom") return '<path d="M0 -44 V30"' + s19("#5A3410", 9) + '/><path d="M-10 26 H10 L22 58 H-22Z" fill="#FFD27A"' + s19("#8A5A08", 4) + '/><path d="M-12 40 L-15 56 M0 38 V56 M12 40 L15 56"' + s19("#8A5A08", 3) + "/>";
    if (k === "spoon") return '<path d="M0 42 V-14"' + s19("#5A3410", 11) + '/><path d="M0 42 V-14"' + s19("#C98E5A", 5) + '/><ellipse cy="-28" rx="16" ry="21" fill="#C98E5A"' + s19("#5A3410", 5) + "/>";
    if (k === "sponge") return R30(-30, -18, 60, 36, 9, "#FFD84D", "#B06A00", 5) + '<circle cx="-14" cy="-5" r="4" fill="#E0A100"/><circle cx="6" cy="6" r="5" fill="#E0A100"/><circle cx="16" cy="-7" r="3.600" fill="#E0A100"/>' + bub51([[-20, -28, 9], [4, -33, 11], [24, -26, 8]]);
    if (k === "brush") return gAt(0, 4, 1.3, brs51("#E5486A"));
    if (k === "bucket") return '<path d="M-26 -18 Q0 -54 26 -18" fill="none"' + s19("#33425E", 5) + '/><path d="M-30 -18 H30 L23 34 H-23Z" fill="#4C8FE0"' + s19("#1B2A6B", 5) + "/>" + bub51([[-16, -22, 10], [4, -26, 12], [20, -20, 9]]) + '<path d="M8 -16 H36 L32 20 L22 12 L14 22Z" fill="#fff"' + s19("#5B6B86", 4) + "/>";
    if (k === "ring") return '<circle r="30" fill="none"' + s19("#8E1F5B", 24) + '/><circle r="30" fill="none"' + s19("#fff", 16) + "/>" + [0, 90, 180, 270].map(function (a) { return '<path transform="rotate(' + a + ')" d="M21 -21 A30 30 0 0 1 30 -4" fill="none"' + s19("#FF6FA8", 16) + "/>"; }).join("");
    return '<path d="M0 -44 V28"' + s19("#5A3410", 9) + '/><path d="M-20 28 H20" ' + s19("#33425E", 10) + '/><path d="M-20 30 Q-34 52 -28 62 Q-16 68 0 64 Q16 68 28 62 Q34 52 20 30Z" fill="#EAF1FA"' + s19("#5B6B86", 4) + '/><path d="M-11 34 Q-16 50 -13 62 M0 34 V62 M11 34 Q16 50 13 62"' + s19("#5B6B86", 3) + ' fill="none"/>';
  }
  function crk51(x, y) { return gAt(x, y, 1, '<ellipse cx="0" cy="-9" rx="17" ry="8" fill="#5CA83A"' + s19("#24471A", 3.4) + '/><circle cx="17" cy="-14" r="7" fill="#5CA83A"' + s19("#24471A", 3.4) + '/><circle cx="19" cy="-16" r="2.200" fill="#1E2A4A"/><path d="M21 -20 q10 -10 18 -6 M-8 -10 L-16 -26 L-22 0 M4 -4 L8 2 M-2 -3 L-4 3" fill="none"' + s19("#24471A", 3) + "/>"); }
  function flo51(c, f) { return R30(0, 0, 600, 330, 0, c) + '<path d="M0 236 H600 V330 H0Z" fill="' + f + '"/><path d="M0 236 H600"' + s19("#24103F", 5) + "/>"; }
  function splt51(P) { return P.map(function (q) { return gAt(q[0], q[1], q[3] || 1, '<path d="M-26 0 Q-30 -9 -14 -8 Q-8 -16 2 -8 Q18 -14 18 -4 Q34 -2 20 5 Q8 12 -4 6 Q-20 11 -26 0Z" fill="' + q[2] + '"' + s19("#5B2A8C", 2.6) + "/>"); }).join(""); }
  function pct51(x, y, s, h) { return gAt(x, y, s, R30(-66, -50, 132, 100, 4, "#fff", "#5A3410", 8) + (h == null ? '<path d="M-60 40 V20 Q-30 0 0 22 T60 14 V40Z" fill="#5CC48A"/><circle cx="34" cy="-20" r="13" fill="#FFD84D"/>' + gAt(-14, 38, 0.6, din51()) : h)); }
  function ban51(o) { // the band: guitar, horn, bells
    var W = [["Ben", 0], ["queen", 1], ["captain", 2]]; return W.map(function (q, i) { var h = i === 0 ? per48("Ben", { L: [-26, -44], R: [26, -56] }) + gAt(2, -30, 0.72, ins45("guitar")) + '<circle cx="-19" cy="-42" r="7" fill="#F6C9A0"' + s19("#1E2A4A", 3) + "/>" : i === 1 ? per48("queen", { L: [18, -62], R: [40, -62] }) + gAt(40, -56, 0.72, ins45("horn")) : per48("captain", { L: [-26, -50], R: [26, -50], face: "o" }) + gAt(0, -32, 0.8, ins45("bells")); return gAt(i * 86, 0, 1, '<g class="' + (o === "still" ? "" : "bha50" + (i % 2 ? " b" : "")) + '">' + h + "</g>"); }).join(""); }
  // inside the hall r; m: "" (nobody new), "ok" Dino joins with the right thing, "no" the wrong thing; z = size of Dino
  function ins51(r, m, z) {
    var h, D = function (x, y, o, t, c) { return gAt(x, y, z, '<g class="' + (c || "") + '">' + din51(o) + (t || "") + "</g>"); }, U = 0.86 / z;
    if (r === 0) {
      h = flo51("#8E2F6B", "#5B2A8C") + [60, 180, 420, 540].map(function (x, i) { return '<path d="M' + x + " 0 L" + (x - 40) + " 236 H" + (x + 40) + 'Z" fill="' + ["#A8417F", "#B04E88"][i % 2] + '"/>'; }).join("") + R30(20, 214, 360, 30, 4, "#D98E3A", "#5A3410", 5);
      if (m === "no") return h + D(410, 316, { L: [-30, -34], R: [38, -48], face: "" }, gAt(-34, -30, 0.9 / z * 1.5, brt51(thn51("broom"), 34)), "tug51") + [["Ben", 40, 260, -40, 0], ["queen", 128, 290, -70, 1], ["captain", 226, 268, -30, 2]].map(function (q) { return gAt(q[1], q[2], 1, '<g transform="rotate(' + q[3] + ')">' + per48(q[0], { arm: "up", face: "o" }) + "</g>"); }).join("") + gAt(70, 110, 0.9, brt51(ins45("guitar"), 30)) + gAt(170, 130, 0.9, brt51(ins45("horn"), -40)) + gAt(260, 116, 0.8, ins45("bells"));
      h += gAt(80, 216, 1, ban51()) + [44, 140, 236, 330, 390, 560].map(function (x, i) { return nte50(x, 70 + (i % 2) * 22, MC[i % 5], i * 0.2); }).join("");
      return h + (m === "ok" ? D(470, 312, { L: [-40, -46], R: [40, -46] }, gAt(0, 8, 0.66, drum37()) + '<g class="dru51"><path d="M-40 -46 L-15 -33"' + s19("#5A3410", 7) + '/></g><g class="dru51 b"><path d="M40 -46 L15 -33"' + s19("#5A3410", 7) + "/></g>") : "");
    }
    if (r === 1) {
      h = flo51("#FFE2B0", "#C9824A") + R30(30, 60, 150, 14, 3, "#8A5A34", "#5A3410", 4) + [60, 105, 150].map(function (x, i) { return R30(x - 14, 32, 28, 28, 4, ["#5CC48A", "#4C8FE0", "#FF9D3A"][i], "#33425E", 4); }).join("");
      if (m === "no") return h + gAt(330, 312, 1.1, pan51()) + D(230, 316, { L: [-36, -30], R: [44, -50], face: "o" }, "") + '<g class="brs51">' + gAt(230 + 44 * z, 316 - 50 * z, 1, brt51(thn51("spoon"), 128)) + "</g>" + crk51(500, 306) + tt9("... chirp ...", 480, 270, 25, "#5A3410", 800);
      return h + R30(20, 222, 210, 14, 4, "#B9763A", "#5A3410", 5) + '<path d="M40 236 V310 M210 236 V310"' + s19("#5A3410", 11) + "/>" + [66, 122, 178].map(function (x) { return gAt(x, 216, 0.5, plt41("")); }).join("") + gAt(268, 306, 1.12, '<g transform="rotate(4)">' + shu50(nak49("king") + gAt(0, -112, 0.94, hat49("cook"))) + "</g>") + zz50(330, 140).replace(/#FFE98A/g, "#7A2E10") + (m === "ok" ? gAt(512, 316, 1.1, tub51(pan52())) + D(410, 316, { L: [-36, -30], R: [46, -46] }) + gAt(410 + 46 * z, 316 - 46 * z, 0.8, '<g class="brs51">' + thn51("sponge") + "</g>") + bub51([[460, 170, 9], [500, 150, 12], [540, 176, 8]]) : gAt(470, 310, 1.1, pan52()));
    }
    if (r === 2) {
      h = flo51("#E4D8FF", "#B98A5A") + pct51(150, 104, 1.1) + splt51([[70, 290, "#E5486A"], [250, 266, "#2F6FD6"], [360, 306, "#FFC93C"], [180, 316, "#5CC48A"]]);
      if (m === "no") return h + D(300, 316, { L: [-36, -30], R: [44, -58], face: "o" }, "") + gAt(300 + 44 * z, 316 - 58 * z, 1, brt51(thn51("brush"), 30)) + crk51(500, 306) + tt9("... chirp ...", 480, 270, 25, "#5B2A8C", 800);
      return h + gAt(50, 300, 1, per48("Mia", { R: [40, -96] })) + gAt(262, 300, 1, per48("Kim", { L: [-40, -96] })) + (m === "ok" ? D(430, 316, { L: [-46, -4], R: [44, -40] }, "") + '<g class="tug51">' + gAt(430 - 52 * z, 314, 1, '<path d="M-22 -8 Q0 -18 24 -8 L20 6 H-20Z" fill="#fff"' + s19("#5B6B86", 4) + "/>") + "</g>" + gAt(430 + 44 * z, 316 - 8 * z, 1.1, thn51("bucket")) : "");
    }
    h = flo51("#BFEFFF", "#F2D9A8") + [90, 510].map(function (x) { return '<path d="M' + x + ' 236 V120" ' + s19("#8A5A2E", 12) + '/><path d="M' + x + " 122 q-50 -30 -66 6 M" + x + " 122 q50 -30 66 6 M" + x + " 122 q-20 -50 -52 -36 M" + x + ' 122 q20 -50 52 -36" fill="none"' + s19("#2F8F4E", 12) + "/>"; }).join("");
    var P = [[150, 292], [246, 306], [340, 292]], dk = function (c) { return P.map(function (q, i) { return gAt(q[0], q[1], 1, '<g class="' + (c ? c + (i % 2 ? " b" : "") : "") + '">' + pic38("duck", { arm: c ? "up" : "" }) + "</g>"); }).join(""); }, wt = '<path d="M40 286 Q300 262 560 286 L574 330 H26Z" fill="#5BBDEB"' + s19("#1D5FA0", 5) + "/>";
    if (m === "no") return h + '<path d="M40 286 Q300 262 560 286 L574 330 H26Z" fill="#DCE9F2"' + s19("#5B6B86", 5) + "/>" + dk("") + D(476, 318, { L: [-34, -40], R: [38, -48] }, "", "tug51") + '<g class="tug51">' + gAt(476 - 34 * z, 318 - 40 * z, 1.1, thn51("mop")) + "</g>";
    return h + wt + dk("bha50") + (m === "ok" ? D(470, 322, { L: [-44, -62], R: [42, -62] }, gAt(0, -22, 1.05, '<path d="M-40 0 A40 15 0 0 0 40 0" fill="none"' + s19("#8E1F5B", 23) + '/><path d="M-40 0 A40 15 0 0 0 40 0" fill="none"' + s19("#FF6FA8", 15) + "/>"), "bobp34") : "") + '<path d="M30 306 q26 -14 52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 t52 0 V330 H26Z" fill="#8AD6F5"' + s19("#1D5FA0", 4) + "/>" + '<g class="spm51">' + drp51([[70, 250], [110, 220], [198, 232], [296, 226], [392, 240], [420, 210], [540, 240], [560, 206]]) + "</g>";
  }
  function drp51(P) { return P.map(function (q) { return '<path d="M' + q[0] + " " + (q[1] - 10) + ' q12 16 0 22 q-12 -6 0 -22Z" fill="#6CC3F5"' + s19("#1D5FA0", 3) + "/>"; }).join(""); }
  function pan52() { return '<path d="M-46 -56 H46 V-10 Q44 0 32 0 H-32 Q-44 0 -46 -10Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><ellipse cy="-56" rx="50" ry="11" fill="#5A1D10"' + s19("#7A1D10", 5) + '/><path d="M-30 -52 q4 22 12 20 q8 -2 6 -18 M10 -50 q4 16 12 12 q6 -4 4 -14" fill="#FFB84D"' + s19("#8A5A08", 3) + "/>"; }
  function tub51(h) { return gAt(0, -10, 0.94, h) + bub51([[-48, -14, 13], [-24, -8, 15], [4, -10, 14], [30, -8, 15], [52, -14, 12]]); }
  /* ---------- sounds ---------- */
  SFX.shr51 = function () { for (var i = 0; i < 10; i++) bz(980 - i * 72, i * 0.045, 0.06, "triangle", 0.16); };
  SFX.cam51 = function () { var c = ac(); if (c) [0, 0.09].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "highpass", 2600, 0.05, 0.4); }); };
  SFX.crk51 = function () { [0, 0.7].forEach(function (d) { for (var i = 0; i < 5; i++) bz(4200, d + i * 0.06, 0.03, "sine", 0.07); }); };
  SFX.bel51 = function () { [0, 0.7, 1.4].forEach(function (d) { bz(392, d, 0.6, "sine", 0.24); bz(784, d, 0.4, "sine", 0.1); bz(1175, d, 0.25, "sine", 0.05); }); };
  SFX.ban51 = function () { var M = [60, 64, 67, 72, 71, 67, 64, 67, 65, 69, 72, 69, 67, 0, 60, 0]; M.forEach(function (m, i) { if (m) { bz(440 * Math.pow(2, (m - 69) / 12), i * 0.16, 0.15, "square", 0.05); bz(440 * Math.pow(2, (m - 57) / 12), i * 0.16, 0.1, "triangle", 0.05); } if (i % 2 === 0) bz(i % 4 ? 190 : 90, i * 0.16, 0.09, "triangle", 0.3); }); };
  SFX.spr51 = function () { [150, 210, 320, 480, 700, 980].forEach(function (f, i) { bz(f, i * 0.05, 0.09, "sawtooth", 0.08); }); };
  function nte50(x, y, c, d) { return '<g class="hwv41" style="animation-delay:-' + (d || 0) + 's">' + gAt(x, y, 0.72, '<ellipse cx="-6" cy="0" rx="10" ry="8" fill="' + c + '"' + s19("#1E2A4A", 3) + '/><path d="M3 -1 V-34 h14" fill="none"' + s19("#1E2A4A", 5) + "/>") + "</g>"; }
  function shu50(h) { return h.replace(/<g class="cblink">[^]*?<\/g>/, '<path d="M-11 -82 q4 4 8 0 M3 -82 q4 4 8 0" fill="none"' + s19("#1E2A4A", 2.6) + "/>").replace('d="M-7 -76 Q0 -67 7 -76Z"', 'd="M-4 -73 h8"'); }
  SFX.knk50 = function () { [0, 0.22, 0.44].forEach(function (d) { bz(150, d, 0.08, "triangle", 0.35); bz(420, d, 0.03, "square", 0.1); }); };
  SFX.stp50 = function () { [0, 0.36, 0.72, 1.08].forEach(function (d, i) { bz(i % 2 ? 120 : 140, d, 0.08, "triangle", 0.3); }); };
  SFX.chu50 = function () { var c = ac(), i; if (c) for (i = 0; i < 6; i++) hit4(c, c.destination, c.currentTime + i * 0.2, "bandpass", i % 2 ? 700 : 500, 0.09, 0.3); };
  SFX.wnd50 = function () { for (var i = 0; i < 10; i++) bz(240 + (i % 2) * 40, i * 0.08, 0.06, "square", 0.05); };
