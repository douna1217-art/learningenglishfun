  /* ===================== Oh No, the Moon!, the games: the props, the lion, the crew, the things for the ending (shared art: moon/moon.js) ===================== */
  // cd60: a sentence on a card at (x, y); never wider than o.max
  function cd60(t, x, y, fs, o) { o = o || {}; var w = function (f) { return t.split(" ").reduce(function (s, q) { return s + (o.hide && prp60(q) ? f * 3.2 : wd20(q, f)) + f * 0.28; }, f * 0.9); }; while (w(fs) > (o.max || 560)) fs *= 0.98; return gAt(x, y, 1, '<g class="' + (o.pop ? "pop28" : "") + '">' + crd60(t, Object.assign({ fs: fs }, o)) + "</g>"); }
  function sbx60(h, vb, x, y, w, hh, id) { return '<svg' + (id ? ' id="' + id + '"' : "") + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" viewBox="' + vb + '">' + h + "</svg>"; }
  /* ---------- the props: feet at (0, 0) ---------- */
  function ldr60() { return '<path d="M-16 0 L-11 -92 M16 0 L11 -92"' + s19("#5A3410", 10) + '/><path d="M-15 -14 H15 M-14 -32 H14 M-13 -50 H13 M-12 -68 H12 M-11 -84 H11"' + s19("#5A3410", 8) + '/><path d="M-16 0 L-11 -92 M16 0 L11 -92 M-15 -14 H15 M-14 -32 H14 M-13 -50 H13 M-12 -68 H12 M-11 -84 H11"' + s19("#E0A35E", 4) + "/>"; }
  function bbt60() { return '<path d="M12 -44 L30 -78"' + s19("#8E1F5B", 6) + '/><circle cx="35" cy="-88" r="11" fill="#CFF1FF"' + s19("#8E1F5B", 5) + '/><path d="M-19 0 V-34 Q-19 -42 -11 -42 H11 Q19 -42 19 -34 V0Z" fill="#FF8FC0"' + s19("#8E1F5B", 4.4) + "/>" + R30(-13, -52, 26, 12, 3, "#fff", "#8E1F5B", 4) + '<circle cy="-20" r="9" fill="#CFF1FF"' + s19("#8E1F5B", 3) + "/>"; }
  function bbl60(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#DDF5FF"' + s19("#4E9CC9", 3) + '/><path d="M' + (x - r * 0.5) + " " + (y - r * 0.1) + " Q" + (x - r * 0.45) + " " + (y - r * 0.55) + " " + x + " " + (y - r * 0.6) + '" fill="none"' + s19("#fff", 3) + '/><circle cx="' + (x + r * 0.4) + '" cy="' + (y + r * 0.35) + '" r="' + r * 0.16 + '" fill="#FFB3DA"/>'; }
  var PP60 = { drum: function () { return drum37(); }, hat: function () { return gAt(0, -6, 1.5, hat19(0, 0, 1)); }, ladder: ldr60, bubbles: bbt60 };
  var BX60 = { red: ["#E5483D", "#7A1210"], blue: ["#4FA3F0", "#17507A"], green: ["#5CC48A", "#1F6B40"], yellow: ["#FFD23F", "#8A5A08"] };
  // a box, 84 wide, 62 high; o.open, o.in: what looks out
  function bx60(c, o) { o = o || {}; var q = BX60[c]; return (o.open ? '<path d="M-42 -58 L-66 -78 L-30 -82 L-12 -60Z M42 -58 L66 -78 L30 -82 L12 -60Z" fill="' + q[0] + '"' + s19(q[1], 4) + "/>" + (o["in"] ? gAt(0, -30, 0.86, o["in"]) : "") : "") + R30(-42, -60, 84, 60, 5, q[0], q[1], 5) + (o.open ? "" : R30(-46, -70, 92, 18, 5, q[0], q[1], 5)) + star31(0, -27, 15, "#fff", q[1]); }
  function hd60(x, y, c, k) { return '<circle cx="' + x + '" cy="' + y + '" r="7.500" fill="' + (c || "#A9714B") + '"' + s19(k || "#53301A", 3) + "/>"; }
  // the monkey carries something to the left; w: drum hat ladder bubbles
  function mkc60(w) {
    var it = w === "drum" ? gAt(46, -28, 0.72, drum37()) : w === "hat" ? gAt(42, -48, 1.1, hat19(0, 0, 1)) : w === "ladder" ? '<g transform="translate(-24 -66) rotate(82)">' + gAt(0, 46, 1.25, ldr60()) + "</g>" : gAt(44, -34, 0.74, bbt60());
    return '<g transform="scale(-1 1)">' + side21("monkey", { grab: 1 }).replace(/gr21/g, "") + it + (w === "ladder" ? hd60(30, -62) : hd60(36, -50)) + "</g>";
  }
  /* ---------- the lion at work: the arm of the right side of the picture is drawn new and really holds the thing ---------- */
  function arx60(h, d) { return h.replace(arm19(19, -54, -16, B19.lion[0], B19.lion[1], "", ""), "").concat(d ? '<path d="' + d + '" fill="none"' + s19(B19.lion[1], 15) + '/><path d="' + d + '" fill="none"' + s19(B19.lion[0], 9) + "/>" : ""); }
  function cup60() { return '<path d="M12 -20 q14 -2 12 9 q-2 9 -14 7" fill="none"' + s19("#1D4F8F", 5) + '/><path d="M-14 -24 H14 L11 0 H-11Z" fill="#7FC4F5"' + s19("#1D4F8F", 4) + '/><ellipse cy="-24" rx="14" ry="4" fill="#C98A45"' + s19("#1D4F8F", 3) + '/><path d="M-5 -34 q-4 -6 0 -11 M5 -34 q-4 -6 0 -11" fill="none"' + s19("#fff", 3.4) + "/>"; }
  function spg60() { return '<path d="M-30 -8 Q-26 -30 -8 -26 Q0 -36 10 -26 Q28 -28 30 -8Z" fill="#FFD873"' + s19("#B07A10", 3.4) + '/><path d="M-20 -12 q6 -10 13 -2 q6 -12 13 -2 q6 -9 13 2 M-10 -20 q8 -6 14 0" fill="none"' + s19("#B07A10", 2.6) + '/><circle cx="-4" cy="-28" r="7" fill="#E5483D"' + s19("#7A1210", 2.6) + '/><path d="M-38 -8 H38 Q30 4 0 4 Q-30 4 -38 -8Z" fill="#fff"' + s19("#5B6B86", 4) + "/>"; }
  function cmb60() { return '<path d="M-30 -8 H30 V2 H-30Z" fill="#9B5DE5"' + s19("#4E2A94", 3.4) + '/><path d="M-26 2 V14 M-18 2 V14 M-10 2 V14 M-2 2 V14 M6 2 V14 M14 2 V14 M22 2 V14 M28 2 V14"' + s19("#4E2A94", 4) + "/>"; }
  var IT60 = { tea: cup60, crown: function () { return gAt(0, 0, 1.1, crn60()); }, spaghetti: function () { return gAt(0, -3, 0.8, spg60()); }, comb: function () { return gAt(0, -14, 0.9, cmb60()); } };
  // the lion uses the thing in the right way
  function lac60(w, o) {
    o = Object.assign({ bow: 1 }, o || {});
    if (w === "tea") return arx60(lio60(o), "M19 -54 Q40 -44 22 -66") + gAt(11, -58, 0.8, cup60().replace("M12 -20 q14 -2 12 9 q-2 9 -14 7", "M12 -20 q14 -2 12 9 q-2 9 -14 7")) + hd60(24, -68, B19.lion[0], B19.lion[1]);
    if (w === "crown") return lio60(Object.assign(o, { crown: 1, arm: "out", face: "o" }));
    if (w === "spaghetti") return arx60(lio60(o), "M19 -54 Q42 -46 26 -62") + '<path d="M26 -62 L8 -68"' + s19("#5B6B86", 4) + '/><path d="M8 -68 q-9 -2 -7 6 q-1 8 4 12" fill="none"' + s19("#B07A10", 5) + '/><path d="M8 -68 q-9 -2 -7 6 q-1 8 4 12" fill="none"' + s19("#FFD873", 2.600) + "/>" + hd60(26, -62, B19.lion[0], B19.lion[1]) + gAt(-6, -26, 0.8, spg60()) + hd60(-28, -30, B19.lion[0], B19.lion[1]);
    if (w === "comb") return arx60(lio60(o), "M19 -54 Q48 -50 36 -80") + '<g class="saw60"><g transform="translate(30 -98) rotate(52)">' + gAt(0, 0, 0.8, cmb60()) + "</g></g>" + hd60(37, -82, B19.lion[0], B19.lion[1]);
    return w === "bow" ? arx60(lio60(o), "M19 -54 Q36 -40 14 -52").replace(arm19(-19, -54, 16, B19.lion[0], B19.lion[1], "", ""), "") + '<path d="M-19 -54 Q-36 -40 -14 -52" fill="none"' + s19(B19.lion[1], 15) + '/><path d="M-19 -54 Q-36 -40 -14 -52" fill="none"' + s19(B19.lion[0], 9) + "/>" + btie60() + hd60(14, -52, B19.lion[0], B19.lion[1]) + hd60(-14, -52, B19.lion[0], B19.lion[1]) : lio60(o);
  }
  // the lion uses the thing at the wrong time: something funny
  function lwr60(w, z) {
    var o = { bow: 1, face: z === "during" ? "o" : "", arm: z === "during" ? "out" : "" }, h;
    if (w === "tea") return lio60(Object.assign(o, { face: "o" })) + [[14, -84, 9], [30, -96, 13], [2, -104, 10], [-18, -92, 12], [-34, -112, 8], [22, -122, 10], [46, -118, 7]].map(function (q, i) { return '<g class="flo59" style="animation-delay:-' + i * 0.4 + 's"><circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#D9A25F"' + s19("#7A4A1C", 3) + '/><circle cx="' + (q[0] - 3) + '" cy="' + (q[1] - 3) + '" r="2.500" fill="#fff"/></g>'; }).join("");
    if (w === "crown") return lio60(Object.assign(o, { face: "o" })) + gAt(0, -72, 1.5, crn60()); // over the eyes
    if (w === "spaghetti") return lio60(Object.assign(o, { mess: 1 })) + '<path d="M-26 -100 q8 -12 14 0 q8 -14 15 0 q8 -12 14 0 q8 -8 10 4 M-30 -84 q-8 8 0 16 q-6 8 2 12 M30 -84 q8 8 0 16 q6 8 -2 12 M-14 -104 q4 10 -2 16 M16 -104 q-4 10 2 16" fill="none"' + s19("#B07A10", 7) + '/><path d="M-26 -100 q8 -12 14 0 q8 -14 15 0 q8 -12 14 0 q8 -8 10 4 M-30 -84 q-8 8 0 16 q-6 8 2 12 M30 -84 q8 8 0 16 q6 8 -2 12 M-14 -104 q4 10 -2 16 M16 -104 q-4 10 2 16" fill="none"' + s19("#FFD873", 3.600) + '/><circle cx="2" cy="-108" r="8" fill="#E5483D"' + s19("#7A1210", 3) + "/>";
    return lio60(Object.assign(o, { mess: 1, face: "o" })) + '<g transform="translate(6 -112) rotate(-24)">' + cmb60() + "</g>";
  }
  // one moment of the show with the big lion: used for the windows of game 2; L: the lion, k its size
  var EHI60 = 1; // in the games the lion is big: the board The End hangs on the roof
  function mom60(z, L, o) { if (z === "before") return dre60(gAt(296, 274, 1.32, L)) + (o && o.top || ""); if (z === "after") return out60(gAt(404, 288, 1.32, L) + gtb60(404, 251, 200) + (o && o.tbl || "")); var h = gAt(o && o.x || 300, 240, 1.32, L); return the60(z, Object.assign({ moon: false }, { act: h }, o)); }
  function lwi60(z) { return mom60(z, z === "before" ? lac60("bow") : z === "during" ? lio60({ bow: 1, arm: "out", face: "o" }) + gAt(34, 0, 0.92, mic19()) : lio60({ bow: 1, arm: "up" }), z === "during" ? { top: nte57(170, 120, "#E5324E") + nte57(410, 110, "#8A4FE0") } : {}); }
  /* ---------- the little train, looks to the right, on y = 0, the middle at (0, 0), 118 wide; h: what it carries ---------- */
  function trn60(h) { var wh = function (x, r) { return '<circle cx="' + x + '" cy="' + -r + '" r="' + r + '" fill="#FFD23F"' + s19("#1E2A4A", 4) + "/>"; }; return '<path d="M-14 -12 H4"' + s19("#1E2A4A", 5) + "/>" + (h ? gAt(-37, -20, 0.9, h) : "") + R30(-60, -28, 46, 18, 4, "#59B7F0", "#17507A", 4) + wh(-49, 7) + wh(-25, 7) + '<path d="M36 -40 V-58 H50 V-40Z" fill="#33425E"' + s19("#1E2A4A", 4) + "/>" + R30(24, -42, 36, 30, 8, "#E5483D", "#7A1210", 4) + R30(2, -58, 26, 46, 4, "#E5483D", "#7A1210", 4) + R30(-3, -64, 36, 9, 4, "#FFD23F", "#8A5A08", 4) + R30(8, -50, 14, 15, 2, "#CFF1FF", "#7A1210", 3) + wh(14, 8) + wh(36, 8) + wh(54, 7); }
  function rai60(d) { return '<path d="' + d + '" fill="none"' + s19("#6E3A0C", 17) + '/><path d="' + d + '" fill="none"' + s19("#E6EDF6", 11) + '/><path d="' + d + '" fill="none"' + s19("#6E3A0C", 5) + "/>"; }
  /* ---------- the crew of game 3: one of them stands at the lower left and really holds the thing ---------- */
  function fli60(c, on) { return '<path d="M-20 -14 H14 L26 -24 V24 L14 14 H-20Z" fill="#4A5578"' + s19("#1E2A4A", 4) + '/><ellipse cx="26" rx="8" ry="24" fill="' + (on ? c || "#FFF27A" : "#8C96AE") + '"' + s19("#1E2A4A", 4) + "/>" + (on ? '<path d="M44 -26 l10 -6 M48 -9 l13 -3 M48 9 l13 3 M44 26 l10 6"' + s19("#FFD23F", 5) + "/>" : ""); }
  function crw60(w, on, c) {
    var K = "#1E2A4A";
    if (w === "light") return fr59("Kim", { up: 0, f: on ? "laugh" : "" }) + '<g transform="translate(46 -66) rotate(-24)">' + fli60(c, on) + '</g><path d="M14 -56 L32 -60"' + s19(K, 13) + '/><path d="M14 -56 L32 -60"' + s19("#FF7A9C", 8) + "/>" + hd60(34, -60, "#F6C9A0", K);
    if (w === "bubbles") return fr59("frog") + '<path d="M22 -34 L38 -48"' + s19("#24601C", 12) + '/><path d="M22 -34 L38 -48"' + s19("#6CC24A", 6) + "/>" + '<path d="M38 -44 L40 -66"' + s19("#8E1F5B", 5) + '/><circle cx="41" cy="-76" r="12" fill="#CFF1FF"' + s19("#8E1F5B", 5) + "/>" + hd60(39, -48, "#6CC24A", "#24601C") + gAt(-36, 0, 0.62, bbt60().replace(/^.*?(<path d="M-19 0)/, "$1"));
    if (w === "flowers") return fr59("Ben", { up: 0, f: on ? "laugh" : "" }) + '<path d="M14 -56 L36 -66"' + s19(K, 13) + '/><path d="M14 -56 L36 -66"' + s19("#2F6FD6", 8) + "/>" + gAt(38, -64, 0.95, bou60()) + hd60(38, -66, "#F6C9A0", K) + gAt(-40, 0, 1, '<path d="M-20 -26 H20 L15 0 H-15Z" fill="#D9A05B"' + s19("#5A3410", 4) + "/>" + [-12, 0, 12].map(function (x, i) { return gAt(x, -30, 1, flw60(FC60[i], 60)); }).join(""));
    var up = on ? 1 : 0, st = function (d) { return '<path d="M' + d * 36 + " " + (up ? -84 : -44) + " L" + d * (up ? 26 : 16) + " " + (up ? -116 : -56) + '"'  + s19("#8A5A20", 6) + '/><circle cx="' + d * (up ? 25 : 14) + '" cy="' + (up ? -118 : -57) + '" r="6" fill="#FFF3DD"' + s19("#8A5A20", 3) + "/>"; };
    return goat29({ arm: up ? "up" : "" }) + gAt(0, 6, 0.9, drum37()) + st(-1) + st(1);
  }
  // the three moments of the song
  function sng60(z, o) { o = o || {}; return z === "during" ? '<g class="sng12">' + lio60({ bow: 1, arm: "out", face: "o", crown: 1 }) + "</g>" + gAt(38, 0, 0.92, mic19()) : bow60(lio60({ bow: 1, crown: 1 })); }
  // the hot lamps melt the moon
  function plp60(x, y, s) { return gAt(x, y, 1, mon60(s, 0, { rope: y - 44, wet: 1 })) + dro60(x, y + rad60(s) + 12, 222 - y - rad60(s), 3, 30); }
  // an ice cream
  function ice60(c) { return '<path d="M-9 -20 L0 4 L9 -20Z" fill="#E9B36A"' + s19("#7A4A1C", 3) + '/><circle cy="-27" r="12" fill="' + (c || "#FF9EC4") + '"' + s19("#8E1F5B", 3) + '/><circle cx="-3" cy="-31" r="3" fill="#fff"/>'; }
  function tfs60() { return '<path d="M12 0 L30 -14 V14Z" fill="#FF8A3D"' + s19("#8E3A0A", 3.4) + '/><ellipse rx="20" ry="13" fill="#FF8A3D"' + s19("#8E3A0A", 3.4) + '/><path d="M-2 -10 q8 10 0 20" fill="none"' + s19("#8E3A0A", 3) + '/><circle cx="-10" cy="-3" r="3.400" fill="#1E2A4A"/>'; }
  var SU60 = { star: function () { return star31(0, 0, 19, "#FF5FA8", "#8E1F5B"); }, ball: function () { return gAt(0, 0, 0.82, ball19(20)); }, fish: function () { return gAt(-3, 0, 0.9, tfs60()); } };
  /* ---------- the monsters of the next level ---------- */
  function mst60(c, k, e) { return '<path d="M-26 -84 L-34 -108 L-14 -94Z M26 -84 L34 -108 L14 -94Z" fill="#FFE45C"' + s19("#8A5A08", 3.4) + '/><path d="M-36 0 Q-46 -96 0 -98 Q46 -96 36 0 q-9 -10 -18 0 q-9 -10 -18 0 q-9 -10 -18 0 q-9 -10 -18 0Z" fill="' + c + '"' + s19(k, 5) + "/>" + (e === 1 ? eye36(0, -68, 14) : eye36(-13, -68, 9) + eye36(13, -68, 9)) + '<path d="M-18 -44 Q0 -22 18 -44Z" fill="#8E2415"' + s19(k, 3.4) + '/><path d="M-10 -43 l4 7 l4 -7 M4 -43 l4 7 l4 -7" fill="#fff"/>'; }
