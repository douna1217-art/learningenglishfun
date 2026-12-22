  /* ===================== Level 9 pictures: the sea, the islands and the little scenes ===================== */
  function sea9(h) { return '<rect width="600" height="330" fill="#CDEBFF"/>' + cloudS(70, 104) + cloudS(540, 96) + '<rect y="' + h + '" width="600" height="' + (330 - h) + '" fill="#5BB4EE"/><g class="wv"><path d="M-40 ' + (h + 4) + ' q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V' + (h + 18) + ' H-40Z" fill="#8FD0F7"/></g>'; }
  function isle9(x, y, w) { return '<path d="M' + (x - w / 2 - 14) + " " + (y + 34) + " Q" + (x - w / 2) + " " + y + " " + (x - w / 2 + 34) + " " + y + " H" + (x + w / 2 - 34) + " Q" + (x + w / 2) + " " + y + " " + (x + w / 2 + 14) + " " + (y + 34) + 'Z" fill="#F6D58A" stroke="#C99A4B" stroke-width="3"/><path d="M' + (x - w / 2 + 6) + " " + (y + 11) + " Q" + (x - w / 2 + 16) + " " + (y - 5) + " " + (x - w / 2 + 40) + " " + (y - 5) + " H" + (x + w / 2 - 40) + " Q" + (x + w / 2 - 16) + " " + (y - 5) + " " + (x + w / 2 - 6) + " " + (y + 11) + 'Z" fill="#7CC95F" stroke="#4E9A3B" stroke-width="3"/>'; }
  function palm9(x, y, s) { return gAt(x, y, s || 1, '<path d="M-4 0 Q4 -40 -2 -78 L7 -78 Q13 -40 7 0Z" fill="#B5763A"/><g fill="#2FB36B" stroke="#16733F" stroke-width="2"><path d="M2 -78 Q-30 -100 -44 -70 Q-20 -84 2 -78Z"/><path d="M2 -78 Q34 -100 48 -70 Q24 -84 2 -78Z"/><path d="M2 -78 Q-16 -116 -34 -108 Q-10 -100 2 -78Z"/><path d="M2 -78 Q20 -116 38 -108 Q14 -100 2 -78Z"/></g><circle cx="-2" cy="-74" r="5" fill="#8A5A20"/><circle cx="8" cy="-73" r="5" fill="#8A5A20"/>'); }
  function K9(n, x, o, cl) { var p = {}, q; for (q in KID6[n]) p[q] = KID6[n][q]; for (q in (o || {})) p[q] = o[q]; return '<g transform="translate(' + x + ' 0)"><g class="' + (cl || "") + '">' + kid("k9" + n, 0, 0, 0.66, p) + "</g></g>"; }
  function A9(x, y, s, h, cl) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')"><g class="' + (cl || "") + '">' + h + "</g></g>"; }
  function dg(x, s, cl) { return A9(x, 0, s || 0.8, dog("d9", 0, 0, 1), cl); }
  function ct(x, s, cl) { return A9(x, 0, s || 0.95, kitten("c9", 0, 0, 1), cl); }
  function rain9() { var h = ""; for (var i = 0; i < 12; i++) h += '<path class="rain6" style="animation-delay:' + (i * -0.13).toFixed(2) + 's" d="M' + (-88 + i * 16) + " " + (-88 + (i % 3) * 16) + ' l-3 11" stroke="#2F6FD6" stroke-width="3.5" stroke-linecap="round"/>'; return h; }
  function snow9() { var h = ""; for (var i = 0; i < 12; i++) h += '<circle class="rain6" style="animation-duration:1.8s;animation-delay:' + (i * -0.31).toFixed(2) + 's" cx="' + (-88 + i * 16) + '" cy="' + (-90 + (i % 3) * 16) + '" r="3.5" fill="#fff"/>'; return h; }
  function umb9(x, y) { return gAt(x, y, 1, '<path d="M0 0 V-46" stroke="#5B3A1E" stroke-width="3.5"/><path d="M-36 -44 Q-32 -76 0 -76 Q32 -76 36 -44 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0 q-9 -7 -18 0Z" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="2.5"/>'); }
  function think9(x, y, h) { return '<g><circle cx="' + (x - 20) + '" cy="' + (y + 26) + '" r="4" fill="#fff" stroke="#8FA3C0" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="27" ry="21" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/>' + gAt(x, y, 0.75, h) + "</g>"; }
  function bed9(h) { return '<rect x="-62" y="-40" width="9" height="40" rx="3" fill="#A86F36"/><rect x="56" y="-28" width="8" height="28" rx="3" fill="#A86F36"/><rect x="-58" y="-20" width="118" height="14" rx="4" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>' + h + '<path d="M-14 -34 H58 V-8 H-14Z" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="2.5"/>'; }
  function face9(sleep) { return '<ellipse cx="-34" cy="-27" rx="19" ry="9" fill="#FFE7B0"/><circle cx="-32" cy="-34" r="13" fill="#F6C9A0"/><path d="M-45 -34 Q-46 -51 -31 -50 Q-17 -49 -19 -36 Q-30 -44 -45 -34Z" fill="#2B1B0E"/>' + (sleep ? '<path d="M-39 -33 q3 3 6 0 M-29 -33 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<circle cx="-36" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-26" cy="-33" r="4" fill="#fff" stroke="#1E2A4A" stroke-width="1.5"/><circle cx="-36" cy="-33" r="1.6" fill="#1E2A4A"/><circle cx="-26" cy="-33" r="1.6" fill="#1E2A4A"/>') ; }
  function zz9(x, y) { return '<text class="flt" x="' + x + '" y="' + y + '" font-size="20" font-weight="700" fill="#7A4FD8">z</text><text class="flt" style="animation-delay:.6s" x="' + (x + 12) + '" y="' + (y - 8) + '" font-size="24" font-weight="700" fill="#7A4FD8">z</text>'; }
  function box9() { return '<rect x="-34" y="-60" width="68" height="60" rx="3" fill="#D9A066" stroke="#8A5A20" stroke-width="3"/><path d="M-6 -60 h12 v60 h-12Z" fill="#F3D08A"/>'; }
  function flower9(x, c, d) { return '<g transform="translate(' + x + ' 0)"><g class="grow9" style="animation-delay:' + d + 's"><path d="M0 0 V-34" stroke="#2FB36B" stroke-width="4"/><path d="M0 -12 q12 -10 16 0 q-10 6 -16 0Z" fill="#2FB36B"/><g fill="' + c + '"><circle cx="0" cy="-50" r="8"/><circle cx="-9" cy="-42" r="8"/><circle cx="9" cy="-42" r="8"/><circle cx="-5" cy="-33" r="8"/><circle cx="5" cy="-33" r="8"/></g><circle cx="0" cy="-41" r="6" fill="#FFD84D"/></g></g>'; }
  function sun9(s) { return '<g class="spin9"><circle r="17" fill="#FFD84D" stroke="#F0B400" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -22 V-31" stroke="#F0B400" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ')"/>'; }).join("") + "</g>"; }
  function moon9() { return '<path d="M8 -20 A20 20 0 1 0 20 8 A16 16 0 0 1 8 -20Z" fill="#FFE68A" stroke="#E0B400" stroke-width="2"/>'; }
  function bang9(t, x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop">' + star5(24, "#FFD84D", "#E5533D") + txt(0, 6, 13, "#A32A18", t) + "</g></g>"; }
  function icecream9(x, y) { return gAt(x, y, 1, '<path d="M-8 0 L0 22 L8 0Z" fill="#E0A050" stroke="#A86F36" stroke-width="2"/><circle cy="-5" r="10" fill="#FF8FB1" stroke="#C23A6B" stroke-width="2"/><circle cx="-3" cy="-16" r="7" fill="#fff" stroke="#C9D2DE" stroke-width="2"/>'); }
  function thg(k, x, y, s, cl) { return A9(x, y, s, THING[k], cl); }
  function house9(h) { return '<rect x="-56" y="-62" width="112" height="62" fill="#FFE7B0" stroke="#C97A00" stroke-width="3"/><path d="M-66 -60 L0 -100 L66 -60Z" fill="#E5533D" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><rect x="-42" y="-52" width="84" height="46" rx="3" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>' + h; }
  function shadow9(h) { return '<g style="filter:brightness(0)">' + h + "</g>" + txt(0, -66, 34, "#7A4FD8", "?"); }
  // every scene: [background, drawing]; the ground is y = 0, the frame is 190 wide and 126 high
  var V9 = {
    benball: ["park", function () { return K9("Ben", -14) + thg("ball", 18, -30, 0.75, "bob6"); }],
    miakite: ["park", function () { return K9("Mia", -20) + kite6(-6, -32, 34, -72); }],
    redball: ["park", function () { return thg("ball", 0, -24, 1.6, "hop7"); }],
    blueballoon: ["park", function () { return thg("balloon", 0, -58, 1.35, "bob6"); }],
    dogsmall: ["park", function () { return dg(0, 0.62) + '<path d="M42 0 V-30 M36 0 h12 M36 -30 h12" stroke="#7A4FD8" stroke-width="3.5"/>'; }],
    dogstrong: ["park", function () { return dg(0, 0.62) + '<g class="lift9">' + thg("ball", 2, -72, 2) + "</g>" + bang9("WOW", 62, -66); }],
    dogtiny: ["park", function () { return dg(0, 0.3) + '<circle cx="4" cy="-12" r="27" fill="none" stroke="#5B6B86" stroke-width="5"/><path d="M24 6 L42 22" stroke="#5B6B86" stroke-width="7"/>'; }],
    doglittle: ["park", function () { return '<g class="shr9">' + dg(0, 0.62) + "</g>"; }],
    bigbox: ["room", function () { return K9("Ben", -52) + A9(20, 0, 1.25, box9()); }],
    lightbox: ["room", function () { return A9(10, 0, 0.72, K9("Ben", 0)) + '<g class="bob6">' + A9(10, -56, 0.78, box9()) + "</g>" + '<path d="M-6 -30 L-10 -58 M26 -30 L30 -58" stroke="#F6C9A0" stroke-width="6" stroke-linecap="round"/>'; }],
    swim: ["pool", function () { return A9(0, 22, 1, K9("Kim", -34) + K9("Ben", 30)); }],
    playball: ["park", function () { return K9("Kim", -56) + K9("Ben", 46) + '<g class="ballp9">' + thg("ball", -24, -14, 0.7) + "</g>"; }],
    apple: ["room", function () { return thg("apple", 0, -34, 2, "bob6"); }],
    cake: ["room", function () { return gAt(0, 0, 1.15, cake6()); }],
    rain: ["rain", function () { return rain9(); }],
    umbrella: ["rain", function () { return rain9() + K9("Kim", -8) + umb9(8, -26); }],
    dogmud: ["park", function () { return A9(0, 0, 0.95, dog("d9", 0, 0, 1) + mud6()); }],
    wash: ["park", function () { return K9("Ben", -52) + dg(24, 0.72, "shk9") + '<path d="M-14 -20 H64 L56 2 H-6Z" fill="#8FC7F5" stroke="#2F6FD6" stroke-width="3"/><g fill="#fff" stroke="#8FC7F5" stroke-width="2"><circle class="flt" cx="0" cy="-26" r="7"/><circle class="flt" style="animation-delay:.5s" cx="24" cy="-28" r="9"/><circle class="flt" style="animation-delay:.9s" cx="48" cy="-25" r="7"/></g>'; }],
    miahappy: ["park", function () { return K9("Mia", 0, null, "jump6"); }],
    miaballoon: ["park", function () { return K9("Mia", -10) + thg("balloon", 16, -64, 0.8, "bob6"); }],
    balloonpop: ["park", function () { return K9("Mia", -10, { sad: 1 }) + bang9("POP", 36, -72); }],
    balloongone: ["park", function () { return thg("balloon", 40, -78, 0.6, "away9") + K9("Mia", -20, { sad: 1 }); }],
    miasad: ["park", function () { return K9("Mia", 0, { sad: 1 }); }],
    losthat: ["park", function () { return K9("Mia", -16, { sad: 1 }) + think9(40, -76, THING.hat); }],
    flowers: ["park", function () { return flower9(-50, "#FF8FB1", 0) + flower9(0, "#E5533D", 0.3) + flower9(50, "#7A4FD8", 0.6); }],
    stars: ["night", function () { return K9("Kim", -26) + K9("Ben", 26); }],
    dark: ["night", function () { return gAt(0, -58, 1.3, moon9()); }],
    home: ["rain", function () { return rain9() + house9('<svg x="-40" y="-50" width="80" height="42" viewBox="-60 -85 120 63">' + K9("Kim", -24) + K9("Ben", 26) + "</svg>"); }],
    benhungry: ["room", function () { return K9("Ben", -20, { sad: 0 }) + think9(38, -78, THING.apple); }],
    beneat: ["room", function () { return K9("Ben", 0, { eat: 1 }) + thg("apple", 16, -52, 0.62, "munch9"); }],
    kimcat: ["park", function () { return K9("Kim", -30) + ct(30, 0.85); }],
    bendog: ["park", function () { return K9("Ben", -34) + dg(28, 0.7); }],
    frogjump: ["park", function () { return A9(0, 0, 1.05, frog(0, 0, 1, false), "jump6"); }],
    frogfall: ["park", function () { return A9(0, 0, 1, '<path d="M-14 -24 L-44 -40 L-30 -10Z M14 -24 L44 -40 L30 -10Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2.5" stroke-linejoin="round"/>' + frog(0, 0, 1, false), "flap9") + txt(58, -52, 40, "#E5533D", "✗"); }],
    iscat: ["room", function () { return shadow9(ct(0, 1)); }],
    isdog: ["room", function () { return shadow9(dg(0, 0.85)); }],
    bensleep: ["night", function () { return bed9(face9(true)) + zz9(-20, -56); }],
    benawake: ["night", function () { return bed9(face9(false)) + A9(66, 0, 0.42, mo(0, 0, 1)) + thg("drum", 44, -52, 0.62, "hop7"); }],
    bentired: ["room", function () { return K9("Ben", -4, { sleep: 1 }, "sw9") + think9(42, -78, '<rect x="-20" y="-4" width="40" height="12" rx="3" fill="#4FA3E8"/><rect x="-20" y="-10" width="14" height="8" rx="3" fill="#FFE7B0"/>'); }],
    kimcold: ["snow", function () { return snow9() + K9("Kim", 0, null, "shiv9"); }],
    kimcoat: ["snow", function () { return snow9() + K9("Kim", 0, { shirt: "#E5533D" }) + '<rect x="-11" y="-53" width="22" height="7" rx="3" fill="#FFD84D"/><rect x="4" y="-50" width="7" height="18" rx="3" fill="#FFD84D"/><path d="M-13 -72 Q0 -92 13 -72Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/><circle cy="-83" r="5" fill="#fff"/>'; }],
    icecube: ["snow", function () { return snow9() + '<rect x="-36" y="-88" width="72" height="92" rx="8" fill="#BDE6FB" stroke="#5BB4EE" stroke-width="4"/>' + K9("Kim", -4, null, "shiv9") + icecream9(20, -44) + '<path d="M-28 -80 L-14 -80 M-28 -72 L-28 -60" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; }],
    coldpool: ["pool", function () { return A9(0, 22, 1, K9("Kim", 0, null, "shiv9")) + '<path d="M-60 -14 l16 -12 18 4 6 12Z M34 -14 l12 -10 20 3 4 9Z" fill="#fff" stroke="#8FD0F7" stroke-width="2"/>'; }],
    doghungry: ["park", function () { return dg(-20, 0.75) + think9(44, -70, THING.bone); }],
    dogbone: ["park", function () { return dg(-12, 0.8) + thg("bone", 38, -8, 0.7, "munch9"); }],
    dogdrum: ["park", function () { return dg(-16, 0.8) + thg("drum", 36, -20, 1, "shk9") + bang9("CRUNCH", 52, -70); }],
    dogking: ["park", function () { return dg(0, 0.8) + thg("crown", 26, -50, 0.9, "bob6"); }],
    benrain: ["rain", function () { return rain9() + K9("Ben", 0, { sad: 1 }) + '<path d="M-24 2 q24 -8 48 0 q-24 8 -48 0Z" fill="#4FA3E8"/>'; }],
    benwet: ["park", function () { return K9("Ben", 0, null, "shiv9") + '<g fill="#4FA3E8"><circle cx="-24" cy="-50" r="4"/><circle cx="25" cy="-42" r="4"/><circle cx="-20" cy="-22" r="4"/><circle cx="22" cy="-16" r="4"/></g><path d="M-30 2 q30 -9 60 0 q-30 9 -60 0Z" fill="#4FA3E8"/>'; }],
    bensun: ["park", function () { return A9(52, -72, 1.1, sun9()) + K9("Ben", -14, null, "hop7"); }],
    catwake: ["room", function () { return ct(0, 1, "jump6") + txt(44, -62, 34, "#E5533D", "!"); }],
    dogbark: ["park", function () { return dg(-20, 0.8, "shk9") + bang9("WOOF", 50, -58); }],
    catsleep: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52); }],
    quiet: ["room", function () { return A9(0, 0, 1.2, sleepCat()) + zz9(-20, -52) + txt(48, -66, 24, "#2F6FD6", "Shh"); }],
    kiterain: ["rain", function () { return rain9() + K9("Ben", -26, { sad: 1 }) + '<path d="M-10 -32 Q14 0 34 -8" stroke="#5B6B86" stroke-width="2" fill="none"/>' + A9(44, -14, 1, '<g transform="rotate(70)">' + THING.kite + "</g>"); }],
    sunbathe: ["rain", function () { return rain9() + '<path d="M-60 0 L50 -8 L66 -34" stroke="#E5533D" stroke-width="8" fill="none" stroke-linecap="round"/>' + '<g transform="translate(46 -10) rotate(-84)">' + K9("Ben", 0) + "</g>"; }],
    umbtwo: ["rain", function () { return rain9() + A9(0, 0, 0.82, K9("Kim", -20) + K9("Ben", 24)) + A9(0, -22, 1.12, umb9(0, 0)); }],
    kimtwo: ["park", function () { return K9("Kim", -4) + ct(-54, 0.7) + dg(52, 0.6); }],
    nocat: ["park", function () { return K9("Kim", -30, { sad: 1 }) + ct(34, 0.85, "shk9") + txt(34, -60, 24, "#E5533D", "?!"); }],
    catdog: ["park", function () { return K9("Kim", -38) + ct(30, 0.85) + bang9("WOOF", 56, -66); }],
    walk: ["park", function () { return K9("Kim", -26, null, "walk6") + K9("Ben", 24, null, "walk6"); }],
    feet: ["park", function () { function ft(x, y, d) { return '<g transform="translate(' + x + " " + y + ')"><g class="walk6" style="animation-delay:' + d + 's"><ellipse cy="6" rx="15" ry="24" fill="#F6C9A0" stroke="#C98F63" stroke-width="2.5"/>' + [-13, -5, 3, 10, 16].map(function (a, i) { return '<circle cx="' + a + '" cy="' + [-22, -26, -26, -22, -16][i] + '" r="' + [6.5, 5, 4.6, 4.2, 3.8][i] + '" fill="#F6C9A0" stroke="#C98F63" stroke-width="2"/>'; }).join("") + "</g></g>"; } return ft(-34, -34, 0) + ft(34, -46, -0.4); }],
    boat: ["pool", function () { return A9(0, 4, 0.9, '<g class="bob6"><path d="M4 -34 V-96 L52 -40Z" fill="#fff" stroke="#5B6B86" stroke-width="2.5"/>' + K9("Kim", -28) + K9("Ben", 8) + '<path d="M-62 -34 H58 L42 6 H-46Z" fill="#E5533D" stroke="#A32A18" stroke-width="3"/></g>'); }]
  };
  function back9(k) {
    if (k === "night") return '<rect x="-100" y="-112" width="200" height="134" fill="#27336B"/>' + [[-70, -90], [-34, -72], [0, -98], [40, -84], [76, -96], [70, -56], [-80, -50]].map(function (p, i) { return gAt(p[0], p[1], 1, '<g class="tw9" style="animation-delay:' + i * 0.2 + 's">' + star5(6, "#FFE68A", "#FFE68A") + "</g>"); }).join("") + '<path d="M-100 0 H100 V24 H-100Z" fill="#3F5B4A"/>';
    if (k === "snow") return '<rect x="-100" y="-112" width="200" height="134" fill="#C9DDF0"/><path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#fff"/>';
    return back6({ bg: k === "rain" ? "park" : k, prop: k === "rain" ? "rain" : "" });
  }
  function pic9(id, x, y, s, k) {
    var v = V9[k], C = id + "c";
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs><clipPath id="' + C + '"><rect x="-95" y="-110" width="190" height="126" rx="12"/></clipPath></defs><g class="pb6"><g clip-path="url(#' + C + ')">' + back9(v[0]) + v[1]() + (v[0] === "pool" ? '<g class="wv"><path d="M-110 -14 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-110Z" fill="#4FA3E8"/></g>' : "") + '</g><rect x="-95" y="-110" width="190" height="126" rx="12" fill="none" stroke="#5B6B86" stroke-width="5"/></g></g>';
  }
