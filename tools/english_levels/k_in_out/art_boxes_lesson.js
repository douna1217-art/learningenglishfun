  /* ---------- lesson pictures of level k-10 (prefix 92) ---------- */
  var C92 = ["#1D6FB8", "#D2470E"], W92 = ["in", "out of"];
  SFX.plp92 = function () { bz(420, 0, 0.09, "sine", 0.45); bz(210, 0.07, 0.14, "sine", 0.45); bz(120, 0.2, 0.06, "triangle", 0.3); };
  SFX.pp92 = function () { bz(300, 0, 0.05, "sine", 0.4); bz(760, 0.05, 0.09, "sine", 0.45); bz(1200, 0.13, 0.07, "sine", 0.18); };
  SFX.bel92 = function () { [0, 0.3].forEach(function (t) { bz(1760, t, 0.5, "sine", 0.24); bz(2640, t, 0.3, "sine", 0.1); }); };
  SFX.snr92 = function () { [0, 1.15].forEach(function (t) { for (var i = 0; i < 9; i++) bz(74 + i * 3, t + i * 0.055, 0.05, "sawtooth", 0.13); bz(620, t + 0.62, 0.3, "sine", 0.07); }); };
  SFX.rew92 = function () { for (var i = 0; i < 16; i++) bz(500 + (i * 173) % 700, i * 0.06, 0.05, "square", 0.07); };
  SFX.brs92 = function () { for (var i = 0; i < 22; i++) bz(1800 + (i * 677) % 1500, i * 0.055, 0.05, "triangle", 0.045); };
  function wrd92(i, x, y) { var w = i ? 206 : 116; return '<g class="pop">' + R30(x - w / 2, y - 38, w, 76, 18, "#fff", C92[i], 6) + txt80(W92[i], x, y + 17, 52, C92[i]) + "</g>"; }
  function lbl92(i, t, x, y) { var w = t.length * 17 + 44; return '<g class="pop">' + R30(x - w / 2, y - 27, w, 54, 16, C92[i], K19, 5) + txt80(t, x, y + 11, 32, "#fff") + "</g>"; }
  function rng92(x, y, r) { return '<ellipse class="pop" cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 0.52 + '" fill="none"' + s19("#fff", 13) + '/><ellipse class="pop" cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 0.52 + '" fill="none"' + s19("#E5324E", 7) + "/>"; }
  function ZM92(h) { return dwb92() + h; }
  // the yard: n boxes are counted, list: Rabbit reads (the list hides the eyes), bx: the walking box
  function bll92(r) { return '<path d="M520 246 V84 H556"' + s19(K19, 13) + ' fill="none"/><path d="M520 246 V84 H556"' + s19("#A8692F", 6) + ' fill="none"/><g transform="translate(536 86)"><g class="' + (r ? "ringb" : "") + '"><path d="M-22 44 Q-20 8 0 6 Q20 8 22 44Z" fill="#FFD23F"' + s19(K19, 5) + '/><path d="M-28 45 H28"' + s19(K19, 9) + '/><circle cy="54" r="7" fill="#E5324E"' + s19(K19, 4) + "/></g></g>"; }
  function yar92(o) {
    var h = yrd90({}), i; if (!o.no) h += bll92(o.ring);
    if (o.no) return h;
    [214, 330, 446].forEach(function (x, i) { h += gAt(x, 262, 0.72, box90({ feet: "", s: ["robot", "ball", "teddy"][i] })) + (o.n > i && !o.list && !o.up ? '<g class="pop">' + '<circle cx="' + x + '" cy="172" r="24" fill="#fff"' + s19(C92[0], 5) + "/>" + txt80(i + 1, x, 184, 34, C92[0]) + "</g>" : ""); });
    h += gAt(92, 318, 1.35, act72(o.list ? "stand" : o.up ? "stand" : "point", "rabbit", { still: 1 })) + (o.list ? gAt(92, 0, 1, R30(-38, 178, 76, 78, 5, "#fff", K19, 5) + '<path d="M-24 198 H24 M-24 215 H24 M-24 232 H12"' + s19("#8FA0B8", 6) + "/>") : "");
    if (o.n === 4) h += gAt(400, 318, 0.92, box90({ feet: "", tilt: 0 }));
    if (o.bx) h += '<g id="wbx">' + gAt(o.bx, 316, 0.92, box90(o.up ? { feet: "", tilt: 0 } : { walk: o.walk })) + "</g>";
    return h;
  }
  function near92() { return R30(0, 0, 600, 330, 0, "#BFE6FB") + cld90(110, 50) + cld90(520, 44) + R30(-6, 112, 612, 230, 0, "#E8D3B0", "#A8875A", 4); }
  function drk92(h) { return '<g class="shd92">' + h + "</g>"; }
  function gue92(i) { return gAt(108 + i * 192, 0, 1, R30(-84, 160, 168, 152, 18, "#FFF6DC", K19, 6) + drk92([gAt(0, 300, 1.05, qud46("dog", {})), gAt(-32, 300, 0.95, dck62({})) + gAt(38, 300, 1, act72("stand", "monkey", { still: 1 })), gAt(0, 300, 1.2, act74("penguin", "stand", { still: 1 }))][i])); }
  // from above
  function dwb92() { return R30(0, 0, 600, 330, 0, "#E8D3B0") + [[40, 40], [560, 60], [70, 300], [540, 290], [300, 20]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + ' h24"' + s19("#CDB387", 6) + "/>"; }).join(""); }
  function dwn92(L, hi) { var P = [topr90, topc90, topk90]; return dwb92() + [0, 1, 2].map(function (i) { return gAt(104 + i * 196, 134, 1, (hi === i + 1 ? R30(-98, -84, 196, 168, 12, "#FFF3B0", "#F2A21D", 6) : "") + (L[i] ? top90(i, P[i]()) : clo92(i))); }).join(""); }
  function clo92(c) { var C = BXC90[c]; return R30(-75, -60, 150, 120, 3, C[0], K19, 5) + R30(-11, -60, 22, 120, 0, "#F3D9A8") + '<path d="M0 -60 V60"' + s19(C[2], 3.4) + "/>"; }
  function thr92(i) { return i === 1 ? gAt(300, 176, 1.25, topk90()) : i ? gAt(516, 234, 1.4, tng80("cup")) : gAt(86, 200, 1.5, thi86("ball")); }
  // the sentence in three parts: n = how many are lit
  function frm92(k, n) {
    var T = k ? ["The cat jumps", "out of", "the box"] : ["The cat is", "in", "the box"], X = k ? [150, 356, 508] : [150, 312, 458], W = k ? [252, 136, 146] : [210, 88, 170];
    return R30(0, 0, 600, 330, 0, "#FFF1DC") + (k ? gAt(210, 214, 1.1, con90("box", "")) + gAt(400, 214, 1.1, ani76("cat", "stand", { still: 1 })) + '<path d="M246 100 Q320 40 384 104 M384 104 l-4 -22 M384 104 l-22 -4" fill="none"' + s19(C92[1], 8) + "/>" : gAt(300, 214, 1.25, con90("box", sit46("cat", {}), { dy: 26 }))) + [0, 1, 2].map(function (i) { var on = n > i, m = i === 1; return '<g class="' + (on && n === i + 1 ? "pop" : "") + '">' + R30(X[i] - W[i] / 2, 248, W[i], 60, 14, on ? (m ? C92[k] : "#fff") : "#F1E2C8", on ? (m ? K19 : "#8A5628") : "#D9C3A0", 5) + (on ? txt80(T[i], X[i], 290, 34, m ? "#fff" : K19) : "") + "</g>"; }).join("");
  }
  // the sports show
  function spt92(h) { return R30(0, 0, 600, 330, 0, "#BFE0F5") + R30(0, 96, 600, 110, 0, "#7F8FC4") + [0, 1, 2].map(function (r) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return '<circle cx="' + (20 + i * 41 + r % 2 * 20) + '" cy="' + (116 + r * 32) + '" r="11" fill="' + ["#FFD23F", "#FF8FA8", "#fff", "#8FD66B", "#FFB26B"][(i * 3 + r * 2) % 5] + '"/>'; }).join(""); }).join("") + R30(0, 200, 600, 140, 0, "#E9774F", "#8E3A1C", 4) + '<path d="M0 246 H600 M0 322 H600"' + s19("#fff", 6) + "/>" + gAt(62, 262, 1.02, act74("penguin", "stand", { still: 1 })) + '<path d="M98 214 L90 232"' + s19(K19, 9) + '/><circle cx="101" cy="208" r="10" fill="#8FA0B8"' + s19(K19, 4) + "/>" + h; }
  function who92(w, u) { return w === "cat" ? (u > 0.98 ? ani76("cat", "stand", { still: 1 }) : '<g transform="rotate(' + (-24 + 40 * Math.max(0, (u - 0.4) / 0.6)) + ' 0 -40)">' + ani76("cat", "run", { still: 1 }) + "</g>") : ani76("frog", u > 0.98 ? "stand" : "jump", { still: 1, bare: 1, off: 1 }); }
  // u 0 in, 1 out: first straight up, then in a bow over the rim to the ground
  function jmp92(k, w, u) {
    var Z = 1.35, x0 = 250, y0 = 306, H = CON90[k][1] + 34, a = 0.4, front = w === "cat" ? sit46("cat", {}) : ani76("frog", "stand", { still: 1 }), lo = w === "cat" ? 26 : 40, e;
    if (u <= 0.001) return gAt(x0, y0, Z, con90(k, front, { dy: lo }));
    if (u < a) { e = u / a; return gAt(x0, y0, Z, con90(k, e < 0.45 ? front : who92(w, 0.5), { dy: lo + (H - lo) * e })); }
    e = (u - a) / (1 - a); return gAt(x0, y0, Z, con90(k, "") + gAt(196 * e, -(H + 6) * (1 - e * e) - 46 * Math.sin(Math.PI * e) * (1 - e), 1, who92(w, u)));
  }
  function run92(i) { return gAt(196 + i * 158, 312, 0.9, R30(-84, -152, 168, 160, 14, "#fff", K19, 5) + (i === 2 ? gAt(-34, 0, 0.66, con90("box", "", { c: 2 })) + gAt(36, 0, 0.78, qud46("dog", {})) : gAt(0, 0, 1, con90("box", i ? ani76("pig", "stand", { still: 1 }) : sit46("cat", {}), { c: i, dy: i ? 38 : 26 })))); }
  // the drive, the front seat
  function drv92(u) { return R30(0, 0, 600, 330, 0, "#BFE6FB") + cld90(110, 56) + cld90(420, 40) + '<path d="M0 220 Q160 160 330 214 T600 190 V330 H0Z" fill="#9BD27F"/>' + R30(-6, 262, 612, 80, 0, "#A88A5E", "#6B4F2A", 4) + [70, 260, 470].map(function (x) { return '<path d="M' + x + ' 300 q20 -12 44 0 q-20 12 -44 0Z" fill="#7A4A22"/>'; }).join("") + gAt(-60 + 380 * u, 296, 1.2, trk90({ mud: 1, roll: u < 1, h: gAt(22, 82, 0.62, act72("stand", "bear", { still: 1 })) + gAt(58, 60, 0.3, box90({ feet: "", nohole: 1 })) })); }
  function cab92(e) { return R30(0, 0, 600, 330, 0, "#B9384C") + '<path d="M40 22 H560 L540 168 H60Z" fill="#CFE9FB"' + s19(K19, 7) + '/><path d="M60 166 L66 128 Q200 104 330 130 T536 124 L540 168Z" fill="#9BD27F"/>' + R30(-6, 236, 612, 110, 0, "#7E2436", K19, 5) + gAt(110, 316, 1.55, ber82("sit", {})) + '<ellipse cx="118" cy="226" rx="54" ry="20" fill="none"' + s19(K19, 14) + '/><ellipse cx="118" cy="226" rx="54" ry="20" fill="none"' + s19("#5B6585", 6) + "/>" + gAt(292, 306, 1.05, box90({ feet: "", eye: 0 })) + gAt(484, 306, 1.05, box90({ lid: "open", feet: "", c: 1, s: "ball" })); }
  // your own eyes: inside the box, two round holes, the lid above
  function hol92(x, y, r, h) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 12) + '" fill="#7A4E22"/><svg class="hol92" x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" viewBox="-100 -100 200 200"><clipPath id="c92' + x + '"><circle r="98"/></clipPath><g clip-path="url(#c92' + x + ')">' + h + '</g></svg><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none"' + s19("#5B3716", 7) + "/>"; }
  function ins92(o) {
    var wash = R30(-100, -100, 200, 200, 0, "#CFE9FB") + (o.wash ? '<g class="bru92">' + R30(-52, -100, 104, 200, 40, "#2F7FD9") + [-80, -56, -32, -8, 16, 40, 64, 88].map(function (y) { return '<path d="M-66 ' + y + ' L66 ' + (y - 14) + '"' + s19(y % 48 ? "#5AA2EC" : "#1D5FB0", 10) + "/>"; }).join("") + "</g>" + [[-70, -40, 26], [66, 30, 30], [-60, 60, 30], [60, -66, 24], [0, 84, 22], [-20, -86, 18]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff"' + s19("#A9CDE8", 5) + "/>"; }).join("") : '<path d="M-100 40 Q-20 10 100 36 V100 H-100Z" fill="#9BD27F"/><circle cx="40" cy="-40" r="22" fill="#FFD23F"/>');
    return R30(0, 0, 600, 330, 0, "#B57C41") + '<path d="M0 0 L72 70 V270 L0 330Z" fill="#9A6632"/><path d="M600 0 L528 70 V270 L600 330Z" fill="#9A6632"/><path d="M0 330 L72 270 H528 L600 330Z" fill="#85562A"/><path d="M0 0 H600 L528 70 H72Z" fill="' + (o.lid ? "#E3B981" : "#A97038") + '"' + s19("#5B3716", 5) + '/><path d="M72 70 V270 H528 V70 M72 270 L0 330 M528 270 L600 330" fill="none"' + s19("#5B3716", 5) + "/>" + (o.lid ? '<path d="M300 0 V70"' + s19("#FFF3B0", 9) + "/>" : "")
      + hol92(212, 170, 80, wash) + hol92(470, 186, 48, R30(-100, -100, 200, 200, 0, "#4A2C12") + (o.eye ? R30(-100, -100, 200, 200, 0, "#A8653A") + '<path d="M-100 -70 Q0 -110 100 -70 V-100 H-100Z" fill="#6E3D1D"/><ellipse rx="66" ry="60" fill="#F1C794"/><g class="blk90"><circle r="44" fill="#fff"' + s19("#5A3110", 6) + '/><circle cx="-8" cy="2" r="24" fill="#6E3D1D"/><circle cx="-8" cy="2" r="13" fill="#1E2A4A"/><circle cx="-15" cy="-6" r="6" fill="#fff"/></g>' : ""));
  }
  function cln92() { return R30(0, 0, 600, 330, 0, "#BFE6FB") + cld90(90, 60) + cld90(500, 44) + '<path d="M0 230 Q200 180 600 224 V330 H0Z" fill="#9BD27F"/>' + R30(-6, 268, 612, 80, 0, "#C9CFDC", "#8FA0B8", 4) + gAt(190, 296, 1.05, trk90({ h: gAt(22, 82, 0.62, act72("stand", "bear", { still: 1 })) })) + [[60, 120], [300, 150], [170, 116]].map(function (p) { return '<path class="fl" d="M' + p[0] + " " + (p[1] - 16) + " l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5 l11 -5Z" + '" fill="#fff"' + s19("#F2A21D", 3) + "/>"; }).join("") + gAt(438, 314, 1.1, box90({ feet: "" })) + gAt(550, 314, 0.8, con90("box", "", { c: 1, s: "ball" })); }
  // the evening in the shop: sup 0..3 = who is out already
  function eve92(o) {
    var h = shp90({ t: "eve", n: o.sup > 2 ? 0 : 0 }) + gAt(500, 306, 0.86, box90({ feet: "", c: 1, s: "ball" })) + gAt(484, 232, 0.76, box90({ feet: "", c: 2, s: "teddy" })) + gAt(562, 320, 0.7, box90({ feet: "", c: 3, s: "car" })) + gAt(560, 258, 0.58, box90({ feet: "", s: "duck" })) + (o.sup == null ? gAt(316, 276, 0.62, box90({ feet: "", c: 1, s: "robot" })) : "");
    h += gAt(o.sup != null ? 420 : 390, 322, 1.3, act72(o.sup > 0 ? "wave" : o.look || o.sup === 0 ? "point" : "stand", "rabbit", { still: 1 }));
    if (o.bx != null) h += '<g id="wbx">' + gAt(o.bx, 318, 1.12, box90({ walk: o.walk, tail: 1 })) + "</g>";
    if (o.sup != null) { var n = o.sup; h += gAt(200, 312, 1.3, con90("box", (n < 1 ? gAt(-24, 0, 0.9, dck62({})) : "") + (n < 2 ? gAt(22, 0, 1, act72("stand", "monkey", { still: 1 })) : ""), { dy: 34 })) + (n > 0 ? gAt(66, 322, 1.25, dck62({})) : "") + (n > 1 ? gAt(330, 322, 1.2, act72("wave", "monkey", { still: 1 })) : "") + (n > 2 ? gAt(354, 206, 0.8, mus90()) : ""); }
    return h;
  }
  function crb92(k, big) { return k ? gAt(-44, 0, 0.8, con90("box", "")) + gAt(52, 0, 0.95, dck62({})) + '<path d="M-44 -84 Q4 -138 52 -88 M52 -88 l-2 -20 M52 -88 l-20 -3" fill="none"' + s19(C92[1], 7) + "/>" : gAt(0, 0, 1, con90("box", dck62({}), { dy: 32 })); }
  function rul92(n, m) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1].slice(0, n).map(function (i) { var x = 14 + i * 292; return '<g class="' + (m === i + 1 ? "pop" : "") + '">' + R30(x, 12, 280, 306, 22, "#fff", C92[i], 7) + txt80(W92[i], x + 140, 76, 60, C92[i]) + gAt(x + 140, 234, 1.1, crb92(i)) + R30(x + 18, 252, 244, 52, 16, C92[i]) + txt80(i ? "from inside" : "inside", x + 140, 290, 36, "#fff") + "</g>"; }).join(""); }
  function say92(m) { return shp90({ t: "eve" }) + (m === 2 ? gAt(170, 312, 1.5, con90("box", "")) + gAt(340, 316, 1.5, dck62({})) : gAt(230, 312, 1.7, con90("box", m ? dck62({}) : "", { dy: 32 }))); }
  function end92() { return shp90({ t: "eve" }) + gAt(120, 312, 1.1, box90({ feet: "", s: "robot" })) + gAt(512, 312, 1.1, box90({ feet: "", c: 1, s: "teddy" })) + gAt(248, 318, 1, act72("wave", "monkey", { still: 1 })) + gAt(330, 318, 1.1, act72("stand", "rabbit", { still: 1 })) + gAt(390, 320, 0.8, dck62({})); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + (b || "-96 -130 192 136") + '">' + kill19(h) + "</svg>"; }
    function row(n, q, t, a) { return '<div class="prow r74" id="pr_' + n + '" style="border-color:' + C92[n - 1] + ';background:#fff"><span class="w92"><b class="q85" style="color:' + C92[n - 1] + '">' + q + '</b><b class="t85">' + t + '<em class="s85">' + (n === 1 ? "The cat is <i>in</i> the box." : "The cat jumps <i>out of</i> the box.") + '</em></b><span class="i85">' + a.join("") + "</span></span></div>"; }
    $("poster").innerHTML = '<div class="zhead">' + ic(box90({}), "-76 -112 152 118") + "PREPOSITIONS</div>" + row(1, "in", "inside", [ic(con90("box", sit46("cat", {}), { dy: 26 })), ic(con90("bucket", ani76("frog", "stand", { still: 1 }), { dy: 44 })), ic(con90("box", dck62({}), { dy: 32, c: 1 }))]) + row(2, "out of", "from inside", [ic(gAt(-44, 0, 0.8, con90("box", "")) + gAt(40, 0, 0.84, ani76("cat", "stand", { still: 1 }))), ic(gAt(-40, 0, 0.9, con90("bucket", "")) + gAt(48, 0, 1.1, ani76("frog", "stand", { still: 1 }))), ic(crb92(1))]);
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19('<ellipse cx="300" cy="306" rx="210" ry="14" fill="#C9D6EE"/>' + gAt(290, 306, 2.45, box90({ lid: "nod", tail: 1 }))) + "</svg>"; }
