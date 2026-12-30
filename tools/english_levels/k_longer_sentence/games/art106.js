  /* ===================== The Foggy Photo: art and helpers of the four games, prefix 106 (needs kf/foggy.js 105 and everything before) ===================== */
  function txt80(t, x, y, z, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka, Baloo 2, sans-serif" font-weight="800" font-size="' + z + '" fill="' + c + '">' + t + "</text>"; }
  // a task of several sounds: L = functions (next); it stops as soon as somebody taps, and is heard again after a long silence (twice at most)
  function ask106(my, S, L) {
    var t = S.tk = (S.tk || 0) + 1, n = 0; S.L = L; if ($("qtx")) $("qtx").textContent = "";
    function go() { var i = 0; (function nx() { if (my !== run || S.tk !== t || S.busy || i >= L.length) return; L[i++](nx); })(); } go();
    (function w() { later(function () { if (S.tk !== t || S.busy || paused || ++n > 2) return; go(); w(); }, T(FAST ? 90000 : 16000)); })();
  }
  function sy106(k) { return function (nx) { say(k, nx); }; }
  function fx106(k, ms) { return function (nx) { SFX[k](); later(nx, T(ms)); }; }
  function pnl106(zh, my, S) { pn31("<b>👂 Listen!</b>", zh, lis69()); $("hear").onclick = function () { if (can28(my, S)) { hush(); ask106(my, S, S.L); } }; }
  SFX.tap97 = function () { bz(900, 0, 0.03, "square", 0.08); bz(450, 0.01, 0.04, "triangle", 0.2); };
  // where the finger is, in units of the picture
  function pt97(e) { var r = $("sv").getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.width]; }
  function drg97(my, dn, mv, up) {
    var v = $("sv"), id = null; v.classList.add("dr97");
    v.addEventListener("pointerdown", function (e) { if (my !== run || locked() || id !== null) return; id = e.pointerId; try { v.setPointerCapture(id); } catch (x) {} dn(pt97(e)); });
    v.addEventListener("pointermove", function (e) { if (my === run && e.pointerId === id && !locked()) mv(pt97(e)); });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { if (e.pointerId !== id) return; id = null; if (my === run) up(n === "pointerup" && !locked(), pt97(e)); }); });
  }
  function run106(ms, f, cb) { f(0); run37(ms, f, cb); }  // the first picture is right at once, too
  function flip106(h) { return '<g transform="scale(-1 1)">' + h + "</g>"; }
  function ask4106(x, y) { return gAt(x, y, 1, '<g class="pop69"><circle r="17" fill="#fff"' + s19(K19, 4) + "/>" + txt80("?", 0, 9, 26, K19) + "</g>"); }
  // the sentence in its coloured parts (blue who, orange does what, green the new part): only after the pick
  var CO106 = { b: B102, o: O102, g: G105, w: "#fff" };
  function sen106(L, x, y, s) { var f = 27, w = L.map(function (q) { return wd20(q[0], f) + 24; }), W = w.reduce(function (a, b) { return a + b; }, 0) + 5 * (L.length - 1); s = Math.min(s || 1, 490 / W); var m = W * s / 2 * 1.13 + 10, p = -W / 2; x = Math.max(m, Math.min(600 - m, x)); y = Math.max(y, 64); return gAt(x, y, s, '<g class="pop69 lab106">' + L.map(function (q, i) { var h = R30(p, -23, w[i], 46, 11, CO106[q[1]], K19, 4.4) + txt80(q[0], p + w[i] / 2, 9, f, q[1] === "w" ? K19 : "#fff"); p += w[i] + 5; return h; }).join("") + "</g>"); }
  function col106(L) { return L.map(function (q) { return '<b class="p' + q[1] + '106">' + q[0] + "</b>"; }).join(" "); }
  function yes106(it) { ok31('<span class="wd69">' + it.vt.slice(0, it.vt.indexOf(" ")) + " " + col106(it.P) + "</span>"); }
  function no106(k) { note('<span class="bad">✗</span> ' + ["<b class=\"pg106\">which one?</b> 哪一个？", "<b class=\"pg106\">where?</b> 去哪儿？", "<b class=\"pg106\">where?</b> 在哪儿？"][k || 0] + " 再听一听！"); }
  // the nest in the corner: n = 0..12, how much of it is mended. 1 straw 2 moss 3 feather, 4 to 6 twigs, 7 to 9 ropes, 12 quiet
  function nst106(n, h) { return nst105({ st: n > 0, mo: n > 1, fe: n > 2, tw: Math.max(0, Math.min(3, n - 3)), h: h }); }
  function cor106(n, h) { return '<circle cx="552" cy="74" r="43" fill="#FFF1CF"' + s19(K19, 5) + "/>" + (n > 6 ? '<path d="M552 32 V' + (n > 8 ? 58 : 46) + (n > 7 ? " M534 38 L526 76" : "") + (n > 8 ? " M570 38 L578 76" : "") + '"' + s19("#6E4A1E", 6) + '/><path d="M552 32 V' + (n > 8 ? 58 : 46) + (n > 7 ? " M534 38 L526 76" : "") + (n > 8 ? " M570 38 L578 76" : "") + '"' + s19("#E3B66E", 3) + "/>" : "") + gAt(552, 102, 0.6, nst106(n, h)); }
  function pot106() { return '<path d="M-26 -30 H26 V-2 Q0 8 -26 -2Z" fill="#8FA0B8"' + s19(K19, 4.4) + '/><path d="M-30 -30 H30"' + s19(K19, 7) + '/><path d="M-26 -18 h-12 M26 -18 h12"' + s19(K19, 5) + "/>"; }
  // one of the animals of game 1, looks to the left; o.th: it has the thing, o.pot: a pot on the head, o.go: it moves
  function ani106(an, a, o) {
    var k = a === "big" ? 1 : 0, th = o.th ? gAt(an === "dog" ? 16 : 0, 10, an === "dog" ? 0.56 : 0.72, thg105(o.th)) : "";
    if (an === "dog") return dog105(k, o.go ? "run" : "stand", { flip: 1, still: !o.go, mouth: th, pot: o.pot, t: 0.4 });
    if (an === "frog") return frg105(k, o.go ? "jump" : "stand", { still: !o.go, t: 0.6, arm: (th ? gAt(0, -4, 0.72, thg105(o.th)) : "") + (o.pot ? gAt(0, -8, 0.9, pot106()) : "") });
    return brd105(a, "stand", { flip: 1, still: 1, beak: th }) + (o.pot ? gAt(-16, -66, 0.7, pot106()) : "");
  }
  // game 1: the yard above, the shelf with the horns below
  function yar106(h) { return R30(0, 0, 600, 334, 0, "#BDE6FB") + cld65(250, 62, 0.5, "#fff") + '<path d="M-4 130 Q150 96 320 126 T604 116 V200 H-4Z" fill="#C4E59A"/><path d="M-4 152 Q300 142 604 152 V200 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 4) + "/>" + h + R30(-8, 188, 616, 150, 0, "#C98A4B", K19, 5) + '<path d="M0 238 H600 M0 288 H600"' + s19("#AE7238", 3) + "/>"; }
  var HC106 = { big: "#8C5BC9", little: "#F08A24", red: "#5B6F96", blue: "#5B6F96", yellow: "#5B6F96" };
  function hor106(w, c, on) { return '<g class="' + (on ? "wig106" : "") + '">' + gAt(0, -14, 1.22, hrn105(c, { on: on })) + "</g>" + R30(-52, 28, 104, 38, 10, "#fff", K19, 4) + txt80(w, 0, 56, 26, K19); }
  // game 2: the radio desk. The window shows the land, the screen shows Frog, very near
  function dsk106() { return R30(0, 0, 600, 334, 0, "#5B6F96") + R30(3, 33, 440, 246, 14, "#31405F", K19, 5) + R30(452, 34, 142, 118, 14, "#31405F", K19, 5) + R30(3, 285, 440, 41, 12, "#31405F", K19, 5); }
  function scr106(o) { return '<svg x="458" y="40" width="130" height="106" viewBox="0 0 130 106">' + R30(0, 0, 130, 106, 0, o.wet ? "#9BD0F2" : "#E3EAF0") + (o.wet ? "" : '<path d="M-10 30 q20 -24 44 0 t44 0 t44 0 t44 0 M-20 84 q20 -24 44 0 t44 0 t44 0 t44 0" fill="none"' + s19("#C6D2DD", 12) + "/>") + gAt(65, 104, 1.5, hed102("frog", { op: o.op, sad: o.sad })) + (o.wet ? '<path d="M28 34 q6 -22 37 -22 q31 0 37 22Z" fill="#4FA3E8"' + s19(K19, 4.4) + '/><path d="M18 40 q-7 14 0 18 q7 -4 0 -18 M112 44 q-7 14 0 18 q7 -4 0 -18" fill="#4FA3E8"' + s19("#2F6FD6", 3) + "/>" : "") + "</svg>"; }
  function btn106(on) { return '<g class="' + (on ? "glo97" : "") + '">' + '<ellipse cx="523" cy="248" rx="67" ry="66" fill="#135E33"' + s19(K19, 5) + '/><ellipse cx="523" cy="238" rx="67" ry="62" fill="' + (on ? "#3CC46F" : "#2FA85A") + '"' + s19(K19, 5) + "/>" + txt80("Yes!", 523, 253, 42, "#fff") + "</g>"; }
  function rib106(t) { return t ? R30(8, 290, 430, 31, 8, "#fff", K19, 3.4) + txt80(t, 223, 314, 25, K19) : ""; }
  // game 3: the meadow with the forked path
  var PT106 = { bridge: [306, 112], house: [512, 208], tree: [330, 262] }, JN106 = [160, 186];
  function pth106(c, w) { return '<path d="M92 126 L160 186 M92 272 L160 186 M160 186 Q214 126 306 124 M160 186 Q330 196 484 212 M160 186 Q214 270 330 270" fill="none"' + s19(c, w) + "/>"; }
  function mea106(o) { o = o || {}; return R30(0, 0, 600, 334, 0, "#A9DC7E") + '<path d="M-4 -4 H604 V52 Q300 34 -4 56Z" fill="#BDE6FB"' + s19("#4C9A3A", 4) + "/>" + pth106("#B98F4E", 30) + pth106("#F2DDAE", 22) + '<path d="M236 158 Q246 88 306 92 Q372 88 378 158 Q306 168 236 158Z" fill="#8CCBF2"' + s19("#3F7FBF", 4) + "/>" + '<g id="brg">' + brd106(0) + "</g>" + gAt(530, 226, 1, hse106()) + gAt(388, 300, 0.42, big65()) ; }
  function brd106(r) { return '<g transform="rotate(' + r + ' 306 100)">' + gAt(306, 126, 0.86, '<path d="M-74 0 Q0 22 74 0 L74 14 Q0 36 -74 14Z" fill="#C98A4B"' + s19(K19, 4.6) + '/><path d="M-46 7 v14 M-18 12 v14 M12 12 v14 M42 8 v14"' + s19("#8A5A20", 4) + '/><path d="M-74 0 V-36 M74 0 V-36 M-74 -32 Q0 -8 74 -32" fill="none"' + s19(K19, 8) + '/><path d="M-74 0 V-36 M74 0 V-36 M-74 -32 Q0 -8 74 -32" fill="none"' + s19("#E3B66E", 3.4) + "/>") + "</g>"; }
  function big65() { return '<path d="M-24 0 Q-14 -60 -20 -120 H20 Q14 -60 24 0Z" fill="#A8692F"' + s19(K19, 8) + '/><path d="M-70 -110 Q-116 -140 -78 -176 Q-86 -236 -30 -230 Q0 -266 34 -230 Q90 -232 80 -174 Q116 -136 66 -110 Q0 -84 -70 -110Z" fill="#4FAE5B"' + s19("#2F7D45", 10) + "/>"; }
  // game 4: the owl with its lantern; glow-worms carry the words
  function owl106(o) { o = o || {}; return '<g class="' + (o.fly ? "sng12" : "") + '">' + gAt(0, 40, 1.02, owl82({ fly: o.fly, shut: 0 })) + '<path d="M0 38 V52"' + s19(K19, 4) + '/>' + R30(-13, 50, 26, 28, 6, "#FFE14D", K19, 4) + "</g>"; }
  function wrm106(t, on, g) { return '<g class="' + (on ? "wig106" : "swg106") + '">' + '<path d="M-14 -34 Q-34 -62 -6 -54 M14 -34 Q34 -62 6 -54" fill="#DDF1FF"' + s19(K19, 3.6) + '/><ellipse cy="-24" rx="16" ry="20" fill="#8A5A34"' + s19(K19, 4.4) + '/><ellipse cy="-6" rx="17" ry="13" fill="' + (on ? "#FFF7B8" : "#FFD23F") + '"' + s19(K19, 4.4) + '/><circle cx="-6" cy="-32" r="3" fill="#fff"/><circle cx="6" cy="-32" r="3" fill="#fff"/></g>' + R30(-wd20(t, 23) / 2 - 11, 14, wd20(t, 23) + 22, 37, 10, g ? G105 : "#fff", K19, 4) + txt80(t, 0, 40, 23, g ? "#fff" : K19); }
  var FP106 = { leaf: [330, 262], stone: [490, 238], log: [106, 226], log2: [190, 226] };
  function frs106(N, awake) { return N.map(function (f, i) { var p = FP106[f[0]], on = f[2] || awake === i; return gAt(p[0], p[1], 0.92, frg105(f[1], awake === "all" ? "sleep" : on ? "sing" : "sleep", {})) + (on && awake !== "all" ? '<g class="swg106">' + txt80("♪", p[0] + (f[1] ? 62 : 38), p[1] - (f[1] ? 74 : 44), 34, "#FFE14D") + "</g>" : ""); }).join(""); }
  // the photos of the free part; k "" | big | little, w "" | barn | pond
  function ph106(a, k, w) {
    var V = { dog: "run", frog: "jump", rabbit: "hop" }[a], F = { dog: dog105, frog: frg105, rabbit: rab105 }[a], g = k === "big" ? 1 : 0, bg = R30(0, 0, 184, 126, 0, "#CFEBFF") + '<path d="M0 88 Q90 80 184 88 V128 H0Z" fill="#A9DC7E"' + s19("#4C9A3A", 3) + "/>";
    if (w === "barn") bg += brn76(142, 90, 0.5, { open: 1 }); if (w === "pond") bg += gAt(140, 104, 0.42, pnd65(200));
    var X = w ? 58 : 96; if (!k) return bg + gAt(X, 114, 0.62 / 1.02, '<g transform="scale(' + 1.02 / (a === "frog" ? 1.4 : 1.4) + ')">' + F(1, V, {}) + "</g>");
    return bg + gAt(g ? (w ? 112 : 152) : (w ? 40 : 48), 104, 0.54, F(1 - g, "stand", { still: 1 })) + gAt(g ? (w ? 48 : 66) : (w ? 104 : 134), 116, 0.54, F(g, V, {}));
  }
  function hse106() { return R30(-44, -58, 88, 58, 2, "#FFE2A8", "#8A5A20", 5) + '<path d="M-56 -54 L0 -100 L56 -54Z" fill="#E5533D"' + s19("#6B0F0A", 5) + "/>" + R30(-12, -34, 24, 34, 2, "#8A5628", "#4A2C10", 4) + R30(18, -46, 18, 17, 2, "#8FD3F7", "#17507A", 3); }
  // the photo of the lesson, one picture whose fog goes away (from the lesson)
  function bt106() { return '<path d="M-14 -42 H10 V-17 Q24 -15 23 1 H-14Z" fill="#E5324E"' + s19(K19, 4.4) + '/><path d="M-11 -35 H7"' + s19("#fff", 4) + "/>"; }
  // the one photo of the lesson. The dog keeps its place, its size and its pose; only the fog goes. 0: the gray shape, 1: the dog and a flower (the right side is still fog), 3: all clear
  function flw106() { return '<path d="M0 0 V-44"' + s19("#2F7D3A", 5) + '/><path d="M0 -12 q-14 -2 -14 -14 q12 0 14 14 M0 -18 q12 -2 12 -13 q-11 0 -12 13" fill="#5FBF6A"' + s19("#2F7D3A", 3) + "/>" + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-61" rx="6" ry="8" transform="rotate(' + a + ' 0 -52)" fill="#fff"' + s19(K19, 3) + "/>"; }).join("") + '<circle cy="-52" r="6" fill="#FFC93C"' + s19(K19, 3) + "/>"; }
  function dog106(m) { return gAt(66, 97, 0.92, dog105(0, "run", { still: 1, mouth: m ? gAt(4, 34, 0.94, bt106()) : "" })); }
  function dph106(n) {
    if (n === 0) return dog106(0);
    var bg = gAt(0, 0, 0.40, R30(0, 0, 600, 330, 0, "#CFEBFF") + '<path d="M-4 230 Q300 210 604 230 V334 H-4Z" fill="#A9DC7E"' + s19("#4C9A3A", 5) + "/>");
    if (n === 1) return dog106(0) + gAt(18, 97, 0.9, flw106()) + '<path d="M114 -4 Q100 14 112 28 Q104 44 116 56 Q102 68 110 82 Q98 98 108 112 Q104 124 112 132 H190 V-4Z" fill="#DCE5EC"/><ellipse cx="150" cy="30" rx="30" ry="9" fill="#EDF2F6"/><ellipse cx="160" cy="66" rx="26" ry="8" fill="#CFDAE3"/><ellipse cx="146" cy="100" rx="32" ry="9" fill="#EDF2F6"/>';
    return bg + gAt(156, 90, 0.34, brn76(0, 0, 1, { open: 1 })) + gAt(18, 97, 0.9, flw106()) + dog106(1);
  }
  SFX.cam29 = function () { bz(1500, 0, 0.03, "square", 0.12); bz(900, 0.08, 0.04, "square", 0.12); };
