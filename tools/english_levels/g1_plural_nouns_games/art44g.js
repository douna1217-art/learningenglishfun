  /* ---------- pictures of the four games of "Too Many Frogs!" ---------- */
  // how full the shop still is after round r (0-3) of game g (0-3): 8 at the start, 1 at the end
  function V44(g, r) { return 8 - (g * 4 + r) * 7 / 16; }
  // the ruler at the left and the frogs at the right edge get lower together
  function amb44(v) { return gAt(38, 310, 0.96, rul44(v)) + (v > 0.4 ? fld44(v / 9, { x0: 536, x1: 600 }) : ""); }
  function wag44(L) { // a small wagon with toys; L: words
    var h = "", i; for (i = 0; i < L.length; i++) h += gAt(-42 + (i % 4) * 28, i < 4 ? -38 : -62, 0.42, thg44(L[i]));
    return h + R30(-62, -40, 124, 28, 5, "#E5533D", "#7A1D10", 4) + '<path d="M62 -26 L84 -44"' + s19("#7A1D10", 5) + '/><circle cx="-38" cy="-8" r="11" fill="#33323F"' + s19("#1E2A4A", 3) + '/><circle cx="38" cy="-8" r="11" fill="#33323F"' + s19("#1E2A4A", 3) + '/><circle cx="-38" cy="-8" r="4" fill="#fff"/><circle cx="38" cy="-8" r="4" fill="#fff"/>';
  }
  function eys44(x, y) { return gAt(x, y, 1, '<circle cx="-12" r="12" fill="#6CC24A"' + s19("#1F6B2A", 3) + '/><circle cx="12" r="12" fill="#6CC24A"' + s19("#1F6B2A", 3) + '/><circle cx="-12" r="8" fill="#fff"/><circle cx="12" r="8" fill="#fff"/><circle cx="-11" r="4" fill="#1E2A4A"/><circle cx="13" r="4" fill="#1E2A4A"/>'); }
  function net44(d) { return '<path d="M-86 -52 Q0 ' + (-30 + d * 2) + " 86 -52 L78 -38 Q0 " + (-8 + d * 2) + ' -78 -38Z" fill="#FFD84D"' + s19("#8A5A08", 5) + "/>"; }
  /* game 2 */
  function hed44(x, y, w) { return '<svg x="' + (x - w / 2) + '" y="' + (y - w * 0.94) + '" width="' + w + '" height="' + w * 0.94 + '" viewBox="-34 -94 68 64">' + pic38("frog", {}) + "</svg>"; }
  function bus44(n) { var i, h = R30(-116, -128, 232, 100, 16, "#FFD84D", "#8A5A08", 6); for (i = 0; i < 3; i++) h += R30(-100 + i * 56, -114, 48, 44, 5, "#BDE6FF", "#8A5A08", 5) + ((n === 1 ? i === 1 : i < n) ? hed44(-76 + i * 56, -72, 42) : ""); return h + R30(72, -114, 32, 84, 5, "#EAF6FF", "#8A5A08", 5) + '<path d="M-116 -52 H66"' + s19("#E08A00", 6) + '/><circle cx="-66" cy="-24" r="22" fill="#33323F"' + s19("#1E2A4A", 4) + '/><circle cx="58" cy="-24" r="22" fill="#33323F"' + s19("#1E2A4A", 4) + '/><circle cx="-66" cy="-24" r="8" fill="#fff"/><circle cx="58" cy="-24" r="8" fill="#fff"/>'; }
  function drs44(n) { return '<path d="M0 -186 q14 -16 0 -22 q-12 2 -8 10 M0 -186 L-46 -160 M0 -186 L46 -160" fill="none"' + s19("#8A5A2E", 5) + '/><path d="M-34 -168 L-14 -160 Q0 -148 14 -160 L34 -168 L52 -134 L32 -122 L32 -104 L78 -6 Q0 14 -78 -6 L-32 -104 L-32 -122 L-52 -134Z" fill="#FF9DB8"' + s19("#8A2F55", 5) + '/><path d="M-32 -104 H32"' + s19("#8A2F55", 7) + "/>" + (n === 1 ? [[0, -16]] : [[-40, -12], [0, -46], [40, -12]]).map(function (q) { return gAt(q[0], q[1], 0.46, pic39("duck", {})); }).join(""); }
  function cts44(n) { var X = n === 1 ? [0] : [-92, 0, 92]; return X.map(function (x, i) { return gAt(x, 0, 1, '<ellipse cx="4" cy="2" rx="50" ry="13" fill="#7A4FD8"' + s19("#43208A", 4) + "/>" + gAt(0, 0, 1.5, sleepCat()) + tt9("z", 30, -52 - (i % 2) * 8, 24, "#1E2A4A", 800)); }).join(""); }
  // the dark shop with a round light on the thing of the sentence
  function drk44(id, n, v) { return shp44({ night: 1, empty: 1 }) + '<circle cx="306" cy="218" r="138" fill="#FFF0BE"' + s19("#D9A441", 5) + "/>" + '<clipPath id="lg44"><circle cx="306" cy="218" r="136"/></clipPath><g clip-path="url(#lg44)"><rect x="150" y="284" width="320" height="80" fill="#C98F5E"/><path d="M150 284 H470"' + s19("#8A5A2E", 5) + "/></g>"
    + (id === "cups" ? gAt(306, 300, 1, '<path d="M-96 0 V-66 M96 0 V-66"' + s19("#8A5A2E", 12) + "/>" + R30(-112, -80, 224, 16, 5, "#D9A25F", "#7A4A1E", 4) + gAt(0, -80, 1.35, row44("cup", n === 1 ? 1 : 2, { gap: 0.85 }))) : id === "frogs" ? gAt(306, 312, 1, bus44(n)) : id === "ducks" ? gAt(306, 306, 1, drs44(n)) : gAt(306, 294, 0.84, cts44(n))) + amb44(v); }
  /* game 3 */
  function eng44(t, on) { return (on ? '<g class="flm44"><path d="M46 -18 Q96 -14 118 0 Q96 14 46 18Z" fill="#F5A623"' + s19("#C8641B", 4) + '/><path d="M46 -9 Q72 -6 86 0 Q72 6 46 9Z" fill="#FFF3B0"/></g>' : "") + '<path d="M34 -20 L56 -28 V28 L34 20Z" fill="#8894AA"' + s19("#2A3048", 5) + "/>" + R30(-48, -31, 88, 62, 13, "#D7DEEA", "#2A3048", 5) + tt9(t, -4, 13, 46, K19, 800); }
  // the rocket lies on its side, nose left; h: what rides on top
  function roc44(w, end, h) {
    var fs = 50, a = wd20(w, fs), b = end ? wd20(end, fs) : 60, x = -(a + (end ? 0 : 10) + b) / 2;
    return (h || "") + '<path d="M96 -36 L150 -78 L156 -34Z M96 36 L150 78 L156 34Z" fill="#E5533D"' + s19("#7A1D10", 5) + '/><path d="M-110 -40 H150 V40 H-110 Q-178 28 -204 0 Q-178 -28 -110 -40Z" fill="#fff"' + s19("#2A3048", 6) + '/><path d="M-116 -39 Q-176 -28 -204 0 Q-176 28 -116 39Z" fill="#E5533D"' + s19("#7A1D10", 5) + "/>"
      + (end ? wrd44(w, end, 14, 17, { fs: fs }) : '<text x="' + (14 + x) + '" y="17" font-size="' + fs + '" font-weight="800" fill="' + K19 + '" style="font-family:Fredoka,sans-serif">' + w + "</text>" + R30(14 + x + a + 10, -28, 60, 56, 9, "#FFF3B0", "#E08A00", 4));
  }
  function gnd44(r) { // where the rocket is: shop, moon, orange planet, the hill with the new home
    var st = function (c) { return R30(0, 0, 600, 330, 0, c) + [[60, 30], [150, 70], [246, 22], [330, 60], [420, 26], [506, 78], [566, 34], [100, 120], [470, 130], [200, 150]].map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (2 + i % 3) + '" fill="#FFF3B0"/>'; }).join(""); };
    if (r === 0) return lwn39();
    if (r === 1) return st("#1B2452") + '<path d="M0 262 Q300 226 600 262 V330 H0Z" fill="#C9CFDC"' + s19("#6B7690", 5) + '/><ellipse cx="130" cy="296" rx="34" ry="9" fill="#A5AEC2"/><ellipse cx="330" cy="312" rx="44" ry="10" fill="#A5AEC2"/><ellipse cx="478" cy="288" rx="28" ry="8" fill="#A5AEC2"/><circle cx="506" cy="60" r="30" fill="#5BB8EA"' + s19("#1D6FB0", 4) + "/>";
    if (r === 2) return st("#3A1F56") + '<path d="M0 266 Q300 236 600 266 V330 H0Z" fill="#E89A4C"' + s19("#8A4B0C", 5) + '/><ellipse cx="500" cy="62" rx="60" ry="12" fill="none"' + s19("#FFD84D", 7) + '/><circle cx="500" cy="60" r="28" fill="#FF9DB8"' + s19("#8A2F55", 4) + "/>";
    return sky39() + '<path d="M0 270 Q180 190 420 236 Q520 250 600 270 V330 H0Z" fill="#8FD07A"' + s19("#2C6B1E", 5) + "/>";
  }
  function hom44() { return R30(-66, -70, 132, 70, 4, "#FFE9C7", "#8A5A08", 5) + '<path d="M-84 -66 L0 -122 L84 -66Z" fill="#E5533D"' + s19("#7A1D10", 5) + "/>" + R30(-16, -44, 32, 44, 4, "#4C8DF0", "#1D3F8A", 4) + R30(-54, -52, 26, 24, 3, "#BDE6FF", "#8A5A08", 4) + R30(28, -52, 26, 24, 3, "#BDE6FF", "#8A5A08", 4); }
  /* game 4 */
  function tbl44() { return '<path d="M126 236 H474 L486 330 H114Z" fill="#fff"' + s19("#C2263F", 5) + '/><path d="M126 236 H474 L477 256 q-14 14 -28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 t-28 0 L122 256Z" fill="#FF7A9C"' + s19("#C2263F", 4) + "/>"; }
  function gst44(x, w, o) { return gAt(x, 322, 1.1, pic39(w, o || {})); }
