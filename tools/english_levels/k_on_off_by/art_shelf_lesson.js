  /* ---------- lesson pictures of level k-11 (prefix 95) ---------- */
  var C95 = ["#1D6FB8", "#D2470E", "#2B8A3E"], W95 = ["on", "off", "by"], E95 = ["The cup is <i>on</i> the plate.", "The penguin slides <i>off</i> the drum.", "The dog is <i>by</i> the chair."], M95 = ["on top", "away from the top", "next to"];
  SFX.rol95 = function () { for (var i = 0; i < 26; i++) bz(170 + (i % 3) * 14, i * 0.045, 0.04, "triangle", 0.14 + i * 0.006); };
  SFX.clk95 = function () { bz(1500, 0, 0.03, "square", 0.2); bz(700, 0.07, 0.05, "square", 0.2); };
  function wrd95(i, x, y) { var w = [128, 136, 128][i]; return '<g class="pop">' + R30(x - w / 2, y - 38, w, 76, 18, "#fff", C95[i], 6) + txt80(W95[i], x, y + 17, 52, C95[i]) + "</g>"; }
  function lbl95(i, t, x, y) { var w = t.length * 16 + 44; return '<g class="pop">' + R30(x - w / 2, y - 27, w, 54, 16, C95[i], K19, 5) + txt80(t, x, y + 11, 31, "#fff") + "</g>"; }
  function flr95(c) { return R30(0, 0, 600, 330, 0, c) + R30(-6, 272, 612, 80, 0, "#D9A06A", "#8A5628", 5); }
  function dkp95(x, y, s) { return gAt(x, y, s, dck62({}) + gAt(16, -67, 0.72, plt93() + gAt(0, -8, 1, cup93()))); }
  // the camera in the corner: long shelf, table with glass and cup, the curtain is shut; rx: Robot walks, fall: it lies on the cushion, light, all
  function cam95(o) {
    var t = gAt(56, 0, 0.8, toy90("duck")), L = o.all ? t + gAt(130, 0, 0.8, rob93({})) + gAt(204, 0, 0.8, toy90("teddy")) + gAt(272, 0, 0.8, toy90("car")) : t, h = o.sw ? '<g class="shk93">' : "<g>";
    return nig93({ day: o.light, swing: o.sw, h: h + shl93(20, 170, 312, o.all ? L : "") + "</g>" + gAt(370, 318, 1, cus93()) + gAt(510, 316, 0.86, tbl93(gAt(-38, 0, 1, gls93(o.sw ? 3 : 0)) + gAt(38, 0, 1, cup93()))) + (o.all ? "" : '<g id="rb">' + (o.rx ? gAt(o.rx, 170, 0.95, rob93({})) : o.fall ? gAt(370, 286, 0.95, '<g transform="rotate(84 0 -40)">' + rob93({ arms: 1 }) + "</g>") : gAt(60, 170, 0.95, rob93({}))) + "</g>") + (o.fall && o.light ? gAt(250, 320, 1.15, act72("stand", "monkey", { still: 1 })) : "") + (o.light ? "" : txt80("NIGHT 02:15", 108, 318, 24, "#fff") + '<circle cx="14" cy="309" r="8" fill="#E5324E"/>') });
  }
  // the glass fills the picture
  function wat95(n) { return R30(0, 0, 600, 330, 0, "#2B3868") + R30(-6, 280, 612, 60, 0, "#D9974F", K19, 6) + gAt(300, 288, 4.2, gls93(n)) + gAt(510, 290, 2.4, cup93()); }
  function gue95(i) { return gAt(108 + i * 192, 0, 1, R30(-84, 150, 168, 164, 18, "#fff", K19, 6) + [gAt(6, 304, 1.15, act72("stand", "monkey", { still: 1 })), gAt(0, 300, 1.5, rob93({})), txt80("?", 0, 272, 110, "#8C5BC9")][i]); }
  function cir95(h) { var i, s = ""; for (i = 0; i < 9; i++) s += '<path d="M300 -120 L' + (-300 + i * 140) + " 262 L" + (-230 + i * 140) + ' 262Z" fill="#FFD98A"/>'; return R30(0, 0, 600, 330, 0, "#FFB26B") + s + R30(-6, 254, 612, 100, 0, "#C93A4C", K19, 5) + '<ellipse cx="300" cy="306" rx="250" ry="22" fill="#F7C948"' + s19(K19, 5) + "/>" + h; }
  function frm95(k, n) {
    var T = [["The cup is", "on", "the plate"], ["The penguin slides", "off", "the drum"], ["The dog is", "by", "the chair"]][k], W = [[214, 92, 190], [312, 86, 166], [214, 92, 180]][k], g = 10, x = (600 - W[0] - W[1] - W[2] - 2 * g) / 2, A = [gAt(300, 218, 2.6, plt93() + gAt(0, -8, 1, cup93())), gAt(210, 224, 0.96, drm93({})) + gAt(392, 176, 0.9, '<g transform="rotate(38 0 -40)">' + act74("penguin", "stand", { still: 1 }) + "</g>") + arr95(262, 104, 352, 100), gAt(238, 226, 1.25, chr93("")) + gAt(376, 226, 1.25, sit46("dog", {}))][k];
    return R30(0, 0, 600, 330, 0, "#FFF1DC") + A + T.map(function (t, i) { var on = n > i, m = i === 1, x0 = x; x += W[i] + g; return '<g class="' + (n === i + 1 ? "pop" : "") + '">' + R30(x0, 248, W[i], 60, 14, on ? (m ? C95[k] : "#fff") : "#F1E2C8", on ? (m ? K19 : "#8A5628") : "#D9C3A0", 5) + (on ? txt80(t, x0 + W[i] / 2, 290, k === 1 ? 30 : 33, m ? "#fff" : K19) : "") + "</g>"; }).join("");
  }
  function arr95(x1, y1, x2, y2) { return '<path d="M' + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + (Math.min(y1, y2) - 40) + " " + x2 + " " + y2 + " M" + x2 + " " + y2 + " l-5 -22 M" + x2 + " " + y2 + ' l-22 -2" fill="none"' + s19(C95[1], 8) + "/>"; }
  function pen95(i) {
    var p = act74("penguin", "stand", { still: 1 }), d = drm93({}), x = 104 + i * 196;
    return gAt(x - 0, 0, 1, R30(-88, 92, 176, 222, 18, "#fff", K19, 6) + (i === 0 ? gAt(-24, 296, 0.48, d) + gAt(46, 298, 0.78, p) : i === 1 ? inn95(p) : gAt(0, 296, 0.62, d) + gAt(0, 242, 0.95, p)));
  }
  // an open drum without its skin: the penguin stands inside
  function inn95(p) { var s = 0.66; return gAt(0, 296, s, '<ellipse cy="-92" rx="95" ry="24" fill="#6B2430"' + s19(K19, 5) + "/>" + gAt(0, -40, 1.3, p) + '<path d="M-95 -92 V-14 Q0 14 95 -14 V-92 Q88 -68 0 -68 Q-88 -68 -95 -92Z" fill="#E5324E"' + s19(K19, 5) + '/><path d="M-80 -70 l20 62 l20 -56 l20 60 l20 -60 l20 60 l20 -60 l20 56 l20 -62" fill="none"' + s19("#FFD23F", 5) + '/><path d="M-95 -92 Q-88 -68 0 -68 Q88 -68 95 -92" fill="none"' + s19(K19, 11) + '/><path d="M-95 -92 Q-88 -68 0 -68 Q88 -68 95 -92" fill="none"' + s19("#FFD23F", 4) + "/>"); }
  // the experiment: big drum, Duck with the stick; k 0 stick rests, 1 lifted, 2 on the drum
  function drx95(k, h, d, c) { var q = [[196, 118], [196, 60], [214, 150]][k]; return flr95("#FFE9F0") + gAt(92, 312, 1.35, dck62({})) + '<path d="M146 214 L' + q[0] + " " + q[1] + '"' + s19(K19, 13) + '/><path d="M146 214 L' + q[0] + " " + q[1] + '"' + s19("#D9974F", 6) + '/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="#fff"' + s19(K19, 5) + "/>" + gAt(330, 306 + (d || 0), 1.5, drm93({})) + (h && h.indexOf("rotate") > 0 ? "" : h || hpb95(0)) + (h && h.indexOf("rotate") > 0 ? gAt(530, 324, 0.98, cus93()) : gAt(536, 318, 0.66, ber82("sit", {}))) + (h && h.indexOf("rotate") > 0 ? h : ""); }
  var DOT95 = [[-80, 2], [-52, 10], [-20, -6], [6, 12], [28, -8], [60, 8], [84, -2]];
  // the dots hop, the ball flies over the edge down to Bear
  function hpb95(u) {
    var b = Math.max(0, Math.min(1, u * 1.15)), x = 356 + 176 * b, y = 160 - 130 * Math.sin(Math.PI * Math.min(1, b * 1.02)) * (1 - 0.25 * b) + 66 * b * b;
    return DOT95.map(function (p, i) { var j = Math.abs(Math.sin(Math.PI * Math.min(1, u * (1.3 + i % 3 * 0.35)))); return '<circle cx="' + (330 + p[0] * 1.4) + '" cy="' + (168 + p[1] - (u ? j * (34 + i % 3 * 22) : 0)) + '" r="8" fill="' + ["#2F7FD9", "#5DB85C", "#8C5BC9", "#F2A21D"][i % 4] + '"' + s19(K19, 2.4) + "/>"; }).join("") + '<circle cx="' + x + '" cy="' + y + '" r="19" fill="#E5324E"' + s19(K19, 4.4) + '/><path d="M' + (x - 15) + " " + (y + 4) + " q15 9 30 0" + '"' + s19("#fff", 5) + ' fill="none"/>';
  }
  // the penguin slides over the edge; at 1 it is in the air beside the drum, tilted
  function slp95(u) { var a = Math.min(1, u / 0.6), e = Math.max(0, (u - 0.6) / 0.4), x = 356 + 124 * a + 66 * e, y = 176 + 76 * e * e; return gAt(x, y, 1.15, '<g transform="rotate(' + (16 * a + 34 * e) + ' 0 -40)">' + act74("penguin", "stand", { still: 1 }) + "</g>"); }
  function hit95(f, ms) { tw33(ms, function (u) { setG("wld", drx95(u < 0.12 ? 2 : 1, f(u), u < 0.3 ? 4 * Math.sin(u * 90) : 0)); }); }
  function off95(i) {
    var p = act74("penguin", "stand", { still: 1 }), q = act74("penguin", "stand", { still: 1 }), x = 104 + i * 196;
    return gAt(x, 0, 1, R30(-90, 70, 180, 240, 18, "#fff", K19, 6) + (i === 1 ? gAt(-26, 292, 0.62, drm93({})) + gAt(54, 236, 0.88, '<g transform="rotate(34 0 -40)">' + q + "</g>") + arr95(-30, 140, 44, 142) : gAt(0, 292, 0.72, drm93({})) + (i ? gAt(8, 232, 0.9, '<g transform="translate(0 -26) rotate(84) translate(0 26)">' + q + "</g>") + txt80("z", 44, 176, 30, C95[0]) + txt80("z", 66, 152, 22, C95[0]) : gAt(-14, 228, 0.95, q))));
  }
  // garden and photo
  function tre95() { return R30(-13, -60, 26, 60, 4, "#A8653A", K19, 5) + '<circle cy="-112" r="58" fill="#5DB85C"' + s19(K19, 5) + '/><circle cx="-22" cy="-124" r="7" fill="#E5324E"/><circle cx="20" cy="-100" r="7" fill="#E5324E"/><circle cx="12" cy="-140" r="7" fill="#E5324E"/>'; }
  function gdn95(h) { return R30(0, 0, 600, 330, 0, "#BFE6FB") + cld90(130, 50) + cld90(460, 40) + '<path d="M0 206 Q300 178 600 206 V330 H0Z" fill="#9BD27F"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return R30(i * 50 - 6, 158, 16, 52, 3, "#fff", "#9FB2C8", 3); }).join("") + '<path d="M0 176 H600"' + s19("#fff", 9) + "/>" + h; }
  function cmr95(x, y) { return '<path d="M' + x + " " + (y - 84) + " L" + (x - 32) + " " + y + " M" + x + " " + (y - 84) + " L" + (x + 32) + " " + y + " M" + x + " " + (y - 84) + " V" + y + '"' + s19(K19, 8) + "/>" + R30(x - 36, y - 134, 66, 52, 7, "#5B3A66", K19, 5) + '<circle cx="' + (x + 40) + '" cy="' + (y - 108) + '" r="16" fill="#CFE9FB"' + s19(K19, 5) + "/>"; }
  // Grandma really sits: on the seat, knees bent, the lower legs hang down
  function gma95() { return per80("gma", "sit", { still: 1 }) + '<path d="M-27 -30 Q0 -40 27 -30 L30 4 H-30Z" fill="#7B4FC9"' + s19(K19, 4) + '/><path d="M-14 6 V50 M14 6 V50"' + s19(K19, 16) + '/><path d="M-14 6 V50 M14 6 V50"' + s19("#F6C9A0", 8) + '/><path d="M-23 56 q9 -14 18 0Z M5 56 q9 -14 18 0Z" fill="#5B3A66"' + s19(K19, 4) + "/>"; }
  function pho95(u) { return cmr95(84, 326) + gAt(290, 304, 1.35, chr93("")) + gAt(290, 240, 1.06, gma95()) + (u < 1 ? gAt(560 - 154 * u, 306, 1.15, '<g transform="scale(-1 1)">' + qud46("dog", { run: u > 0 }) + "</g>") : gAt(406, 306, 1.2, sit46("dog", {}))); }
  function pnd95() { return '<ellipse cx="236" cy="272" rx="170" ry="40" fill="#6FC0F0"' + s19("#2F7FA8", 6) + '/><path d="M130 268 q18 -9 36 0 M230 284 q18 -9 36 0 M280 258 q18 -9 36 0"' + s19("#fff", 5) + ' fill="none"/>' + gAt(462, 306, 1.5, ani76("frog", "stand", { still: 1 })); }
  function cat95(i) { var c = sit46("cat", {}); return gAt(104 + i * 196, 0, 1, R30(-90, 84, 180, 228, 18, "#EAF7E2", K19, 6) + (i === 0 ? gAt(-34, 298, 0.86, tre95()) + gAt(36, 300, 0.74, c) : i === 1 ? gAt(0, 298, 1.05, chr93(gAt(0, 0, 0.8, c))) : gAt(-52, 298, 0.5, tre95()) + gAt(56, 300, 0.46, c))); }
  // the friends watch: Bear, Duck, Monkey, Rabbit on cushions; the window on the right
  function wch95(o) {
    var T = o.tx != null ? R30(0, 0, 190, 130, 0, "#17204A") + gAt(o.tx, 124, 1, trn93(4, { roll: 1 })) : 0;
    return nig93({ swing: o.sw, cur: o.cur || 0, win: T || undefined, h: (o.sw ? '<g class="shk93">' : "<g>") + shl93(16, 128, 230, gAt(50, 0, 0.7, toy90("duck")) + gAt(116, 0, 0.7, rob93({})) + gAt(180, 0, 0.7, toy90("teddy")), 0) + "</g>" + gAt(76, 320, 0.94, ber82("sit", {})) + gAt(178, 322, 1.1, act72(o.laugh ? "jump" : "sit", "monkey", { still: 1 })) + gAt(262, 326, 1, dck62({})) + R30(216, 306, 92, 22, 11, "#FF8FB3", K19, 5) + gAt(410, 322, 1, tbl93(gAt(-44, 0, 1.25, gls93(o.r || 0)) + gAt(48, 0, 1.1, cup93()), 200)) });
  }
  // from the driver's seat: the track runs to us, the shop comes closer at the side of the track
  function fro95(u) {
    var i, h = R30(0, 0, 600, 330, 0, "#17204A") + str82(80, 40, 6) + str82(170, 84, 5) + str82(330, 34, 6) + str82(440, 80, 5) + '<circle cx="250" cy="52" r="18" fill="#FFF3B0"/>' + '<path d="M0 130 Q150 112 300 128 T600 124 V330 H0Z" fill="#2C4A4E"/><path d="M296 128 L70 330 H470 L304 128Z" fill="#6B5A6E"/>', z, y, w;
    for (i = 0; i < 9; i++) { z = ((i + u * 9) % 9) / 9; y = 128 + 202 * z * z; w = 4 + 176 * z * z; h += '<path d="M' + (300 - w - 24 * z * z) + " " + y + " H" + (300 + w - 24 * z * z) + '"' + s19("#8A5A35", 2 + 12 * z * z) + "/>"; }
    h += '<path d="M298 128 L130 330 M302 128 L410 330"' + s19("#C9D2E3", 6) + "/>";
    var s = 0.42 + 0.62 * u; h += gAt(400 + 66 * u, 150 + 118 * u, s, shp95());
    return h + '<path d="M0 0 H600 V330 H0Z M34 26 V262 H566 V26Z" fill="#7E2436" fill-rule="evenodd"/><path d="M34 26 H566 V262 H34Z" fill="none"' + s19(K19, 7) + "/>" + R30(90, 276, 60, 34, 8, "#FFD23F", K19, 5) + '<circle cx="250" cy="293" r="17" fill="#fff"' + s19(K19, 5) + '/><path d="M250 293 L258 283"' + s19("#E5324E", 5) + '/><circle cx="330" cy="293" r="13" fill="#5DDC7A"' + s19(K19, 5) + "/>";
  }
  function shp95() { return R30(-80, -124, 176, 124, 4, "#E98352", K19, 6) + '<path d="M-96 -120 L-66 -172 H82 L112 -120Z" fill="#5B3A66"' + s19(K19, 6) + "/>" + R30(-62, -102, 140, 78, 4, "#FFE98A", K19, 6) + '<g class="shk93">' + gAt(-34, -30, 0.7, toy90("duck")) + gAt(8, -30, 0.7, rob93({})) + gAt(50, -30, 0.7, toy90("teddy")) + "</g>" + R30(-62, -32, 140, 9, 2, "#C98A4B", K19, 4) + R30(-44, -160, 104, 30, 6, "#fff", K19, 4) + txt80("TOYS", 8, -137, 25, "#E5324E"); }
  function pic95(i) { return i === 0 ? gAt(0, 0, 1.5, plt93() + gAt(0, -8, 1, cup93())) : i === 1 ? gAt(-24, 0, 0.66, drm93({})) + gAt(62, -44, 0.72, '<g transform="rotate(36 0 -40)">' + act74("penguin", "stand", { still: 1 }) + "</g>") + '<g transform="translate(0 0)">' + arr95(-26, -80, 30, -84) + "</g>" : gAt(-34, 0, 0.82, chr93("")) + gAt(48, 0, 0.82, sit46("dog", {})); }
  function rul95(n) { return R30(0, 0, 600, 330, 0, "#FFF1DC") + [0, 1, 2].slice(0, n).map(function (i) { var x = 8 + i * 197; return '<g class="' + (n === i + 1 ? "pop" : "") + '">' + R30(x, 14, 190, 302, 20, "#fff", C95[i], 7) + txt80(W95[i], x + 95, 76, 60, C95[i]) + gAt(x + 95, 232, 0.98, pic95(i)) + R30(x + 12, 250, 166, 52, 14, C95[i]) + txt80(["on top", "away", "next to"][i], x + 95, 287, 33, "#fff") + "</g>"; }).join(""); }
  function pst70() {
    function ic(h, b) { return '<svg viewBox="' + (b || "-96 -130 192 136") + '">' + kill19(h) + "</svg>"; }
    var P2 = [gAt(0, 0, 0.62, drm93({})) + gAt(0, -54, 0.8, act74("penguin", "stand", { still: 1 })), gAt(-30, 0, 0.6, drm93({})) + '<circle cx="66" cy="-60" r="16" fill="#E5324E"' + s19(K19, 4) + "/>" + arr95(-10, -76, 62, -88), '<ellipse cx="-34" cy="-14" rx="60" ry="18" fill="#6FC0F0"' + s19("#2F7FA8", 5) + "/>" + gAt(60, 0, 1.2, ani76("frog", "stand", { still: 1 }))];
    $("poster").innerHTML = '<div class="zhead">' + ic(gAt(0, 0, 1.3, rob93({ cap: 1 })), "-60 -132 120 138") + "PREPOSITIONS</div>" + [0, 1, 2].map(function (i) { return '<div class="prow r74" id="pr_' + (i + 1) + '" style="border-color:' + C95[i] + ';background:#fff"><span class="w95"><b class="q85" style="color:' + C95[i] + '">' + W95[i] + '</b><b class="t85">' + M95[i] + '<em class="s85">' + E95[i] + '</em></b><span class="i85">' + ic(pic95(i)) + ic(P2[i]) + "</span></span></div>"; }).join("");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19('<g transform="rotate(5 300 200)">' + shl93(60, 210, 480, gAt(80, 0, 1.3, toy90("duck")) + gAt(220, 0, 1.45, toy90("teddy")) + gAt(352, 0, 1.45, toy90("car"))) + "</g>" + gAt(560, 200, 1.25, '<g transform="rotate(30 0 -40)">' + rob93({ arms: 1 }) + "</g>")) + "</svg>"; }
