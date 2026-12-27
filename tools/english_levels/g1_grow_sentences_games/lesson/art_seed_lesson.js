  /* ---------- lesson pictures of level g1-21 ---------- */
  function L65(w, k) { return L64(w, k); }
  // words with doors between them. G: indexes after which a door stands; gives {h, x: [door positions]}
  function drs65(W, G, o) { o = o || {}; var fs = o.fs || 32, ws = wsz64(W, fs), all = ws.reduce(function (a, b) { return a + b; }, 0) + 8 * (W.length - 1) + 44 * G.length, x = -all / 2, h = "", D = []; W.forEach(function (t, i) { h += '<g transform="translate(' + (x + ws[i] / 2) + ' 0)">' + crd65(t, fs, ws[i], (o.c || {})[i]) + "</g>"; x += ws[i] + 8; if (G.indexOf(i) >= 0) { D.push(x + 18); x += 44; } }); return { h: h, x: D }; }
  function crd65(t, fs, w, k) { var c = PR64[k || "plain"]; return R30(-w / 2, -fs * 0.8, w, fs * 1.6, 11, k ? c[1] : "#fff", k ? c[0] : "#5B6B86", 5) + tt9(t, 0, fs * 0.35, em64(t) ? fs * 1.25 : fs, k ? c[2] : K19, 800); }
  function dor65(op) { return op ? '<path d="M-17 -28 H17 V28 H-17Z" fill="#6CC24A"' + s19("#1F6B2A", 5) + "/>" : R30(-17, -28, 34, 56, 9, "#FFD84D", "#C98A00", 5) + '<circle cy="-4" r="6" fill="#7A4A08"/><path d="M0 0 V13"' + s19("#7A4A08", 6) + "/>"; }
  // the plant at the right side of a scene; its stem comes from below. n: stripes of the bud
  function side65(o) { o = o || {}; return gAt(o.x || 538, 336, 1, stm65(o.h || 116, 2)) + gAt(o.x || 538, 336 - (o.h || 116), 0.78, gAt(0, -40, 0.92, bud65(o.n || 0, o)) + hed65(o.f || "happy")); }
  function room65(h, w) { return R30(0, 0, 600, 330, 0, w || "#FFEFD2") + R30(0, 272, 600, 58, 0, "#D9A55B") + '<path d="M0 272 H600"' + s19("#A8692F", 5) + "/>" + (h || ""); }
  function gdn65(h) { return R30(0, 0, 600, 330, 0, "#FFD9A8") + '<circle cx="96" cy="112" r="38" fill="#FFC23C"' + s19("#E08A00", 5) + '/><path d="M0 196 Q160 160 330 190 T600 184 V330 H0Z" fill="#9AD678"/><path d="M0 258 Q260 236 600 256 V330 H0Z" fill="#7ABB57"/>' + (h || ""); }
  function roof65(h, dark) { return R30(0, 0, 600, 330, 0, dark ? "#10142E" : "#8CC8F0") + (dark ? "" : '<path d="M0 262 H600 V330 H0Z" fill="#C9573F"/><path d="M0 262 H600 M0 296 H600"' + s19("#8A2E1C", 6) + '/><path d="M60 266 V292 M160 266 V292 M260 266 V292 M360 266 V292 M460 266 V292 M560 266 V292 M20 300 V330 M110 300 V330 M210 300 V330 M310 300 V330 M410 300 V330 M510 300 V330"' + s19("#8A2E1C", 5) + "/>") + (h || ""); }
  function flm65(on) { return gAt(66, 272, 1, '<path d="M0 -84 L-24 0 M0 -84 L24 0 M0 -84 V0"' + s19("#2B313C", 7) + "/>" + (on ? '<path d="M20 -112 L120 -160 V-50 L20 -92Z" fill="#FFF6C4"/>' : "") + R30(-28, -124, 50, 42, 8, "#4A5468", "#14182A", 5) + R30(20, -114, 12, 22, 3, "#FFE14D", "#14182A", 4)); }
  function cld65(x, y, k, c) { return gAt(x, y, k, '<path d="M-70 14 Q-96 12 -88 -12 Q-80 -30 -58 -22 Q-46 -54 -10 -44 Q18 -64 42 -34 Q78 -40 82 -8 Q84 14 60 14Z" fill="' + (c || "#fff") + '"' + s19("#8FB4D6", 5) + "/>"); }
  function sky65(h) { return R30(0, 0, 600, 330, 0, "#8FD0F7") + cld65(80, 320, 1.4) + cld65(300, 326, 1.6) + cld65(520, 320, 1.4) + (h || ""); }
  function nig65(h) { return R30(0, 0, 600, 330, 0, "#1C2350") + str65([[40, 96], [120, 130], [210, 90], [330, 118], [420, 90], [580, 110]]) + (h || ""); }
  function day65(h) { return R30(0, 0, 600, 330, 0, "#A9DDF7") + '<circle cx="60" cy="104" r="28" fill="#FFD84D"' + s19("#E08A00", 5) + "/>" + (h || ""); }
  function yrd65(n) { return '<path d="M0 262 Q300 240 600 262 V330 H0Z" fill="' + (n ? "#2F6B4A" : "#8CCB6B") + '"' + s19(n ? "#1B4530" : "#5FA344", 5) + "/>"; }
  function mns65(h) { return R30(0, 0, 600, 330, 0, "#141A3E") + str65([[40, 90], [130, 116], [240, 84], [350, 122], [450, 90], [90, 180], [430, 190]]) + gAt(44, 226, 0.8, '<circle r="30" fill="#5AB4EE"' + s19("#1D4E7A", 5) + '/><path d="M-18 -12 q14 -10 20 4 q-4 14 -14 10Z M6 6 q14 -4 14 8 q-10 10 -16 2Z" fill="#7CC95A"/>') + '<path d="M0 276 Q300 226 600 276 V330 H0Z" fill="#EDE3B4"' + s19("#B8A960", 6) + '/><ellipse cx="150" cy="300" rx="34" ry="9" fill="#D3C68A"/><ellipse cx="400" cy="306" rx="44" ry="10" fill="#D3C68A"/>' + (h || ""); }
  /* the heap of white sheets with the white cat */
  function shp65(cat) { return '<path d="M-150 0 Q-160 -44 -110 -52 Q-96 -82 -40 -74 Q10 -98 60 -76 Q120 -80 130 -44 Q168 -30 150 0Z" fill="#fff"' + s19("#C3CCDA", 5) + '/><path d="M-110 -50 Q-60 -34 -20 -46 M-40 -72 Q10 -60 60 -74 M20 -30 Q80 -22 130 -42 M-130 -16 Q-60 -8 0 -20" fill="none"' + s19("#D8DEE8", 4) + "/>" + (cat ? gAt(6, -62, 0.9, nap65("white")) : ""); }
  function hid65() { return '<g>' + shp65(0) + gAt(6, -62, 0.9, nap65("white", { still: 1 }).replace(/#7C869A|#1E2A4A|#FFD9E2/g, "#D3DAE5")) + "</g>"; }
  function bsk65() { return '<path d="M-44 -46 H44 L34 0 H-34Z" fill="#D9A55B"' + s19("#5A3410", 5) + '/><path d="M-38 -24 H38"' + s19("#5A3410", 4) + '/><path d="M-28 -46 L-34 -76 L-14 -48 M0 -46 V-80 L16 -48 M26 -46 L38 -74"' + ' fill="#FF9A3C"' + s19("#B5530A", 4) + "/>"; }
  function bsh65() { return '<path d="M-58 0 Q-78 -40 -40 -52 Q-30 -88 10 -76 Q52 -84 52 -44 Q78 -28 58 0Z" fill="#4FAE58"' + s19("#1F6B33", 5) + '/><circle cx="-22" cy="-32" r="7" fill="#E5324E"/><circle cx="16" cy="-50" r="7" fill="#E5324E"/><circle cx="30" cy="-20" r="7" fill="#E5324E"/>'; }
  function wcn65(t) { return '<g transform="rotate(' + (t ? 28 : 0) + ')">' + '<path d="M34 -34 L74 -58" ' + s19("#1D3F7A", 14) + '/><path d="M34 -34 L74 -58"' + s19("#4A90E2", 6) + '/><path d="M66 -70 L84 -46"' + s19("#1D3F7A", 9) + '/><path d="M-30 -48 Q-66 -50 -58 -18 Q-52 -6 -34 -8" fill="none"' + s19("#1D3F7A", 9) + "/>" + R30(-36, -58, 72, 58, 9, "#4A90E2", "#1D3F7A", 6) + "</g>" + (t ? [0, 1, 2].map(function (i) { return '<path class="drp65" style="animation-delay:' + i * 0.2 + 's" d="M' + (86 + i * 10) + " " + (-2 + i * 6) + ' q-7 12 0 16 q7 -4 0 -16Z" fill="#5AB4EE"' + s19("#1D3F7A", 2.4) + "/>"; }).join("") : ""); }
  /* the studio: paint pots on a shelf, a brush that talks */
  function std65(c, k, w) { var i, s = ""; for (i = 0; i < 4; i++) s += gAt(54 + i * 44, 128, 0.62, '<path d="M-26 -44 H26 V0 H-26Z" fill="#E8ECF4"' + s19("#5B6B86", 6) + '/><path d="M-26 -44 H26 V-28 q-6 12 -12 0 q-8 16 -16 0 q-8 10 -24 0Z" fill="' + ["#E5324E", "#FFC93C", "#2F6FD6", "#1E2A4A"][i] + '"' + s19("#5B6B86", 4) + "/>"); return room65(R30(24, 130, 184, 11, 4, "#B5713A", "#5A3410", 4) + s + R30(258, 82, 190, 150, 8, "#BFE6FB", "#5A3410", 8) + gAt(353, 238, 1, R30(-116, -6, 232, 18, 6, "#C98A45", "#5A3410", 5)) + (c ? gAt(353, 232, k || 1, nap65(c)) : "") + (w || "")); }
  function brs65(x, y, c, f) { return gAt(x, y, 1, '<path d="M0 -6 L30 -92"' + s19("#5A3410", 15) + '/><path d="M0 -6 L30 -92"' + s19("#E5B26A", 7) + '/><path d="M-17 -10 Q-28 26 -14 40 Q4 34 14 0Z" fill="' + c + '"' + s19(K19, 5) + '/><circle cx="7" cy="-30" r="5" fill="#fff"' + s19(K19, 2) + '/><circle cx="19" cy="-26" r="5" fill="#fff"' + s19(K19, 2) + '/><circle cx="8" cy="-30" r="2.4" fill="#1E2A4A"/><circle cx="20" cy="-26" r="2.4" fill="#1E2A4A"/>'); }
  /* the pictures of the sentences: 600 x 330, the ground at 300 */
  var P65 = {
    white: function () { return gdn65(gAt(300, 304, 1.3, shp65(1))); },
    black: function () { return std65("black"); },
    huge: function () { return std65("", 1) + '<svg x="262" y="86" width="182" height="142" viewBox="262 86 182 142">' + gAt(366, 246, 2.5, nap65("black")) + "</svg>"; },
    table: function () { return roof65(gAt(250, 300, 1.35, tab65(180, 92)) + gAt(262, 300, 1.05, nap65("black"))); },
    dogrun: function (k) { return prk63({}) + '<g class="run65">' + gAt(280, 306, k || 0.62, qud46("dog", { run: 1 })) + "</g>"; },
    ball: function (c) { return prk63({}) + gAt(280, 292, 1, '<g class="jmp65">' + bal65(c || "#E5324E") + "</g>"); },
    clown: function (n) { return stg64('<g class="' + (n === 0 ? "" : "dan65") + '">' + gAt(300, 284, 1.12, who22("clown")(n === 0 ? "" : "up", "")) + "</g>"); },
    frogbed: function () { return room65(gAt(270, 300, 1.2, bed65(260)) + '<g class="jmp65">' + gAt(310, 232, 1, frog20({})) + "</g>"); },
    pigbox: function () { return prk63({}) + gAt(270, 306, 1.4, box65(120, 60, gAt(0, -20, 1.05, pig65({ sing: 1 })))); },
    duckpond: function () { return prk63({}) + gAt(280, 274, 1.3, pnd65(300)) + '<g class="swm65"><svg x="210" y="150" width="140" height="122" viewBox="210 150 140 122">' + gAt(280, 290, 1.3, duck18({})) + "</svg></g>"; },
    dognight: function () { return nig65(gAt(74, 80, 1, mon65(30)) + yrd65(1) + gAt(260, 300, 1.35, '<g class="brk65">' + qud46("dog", { face: "o" }) + "</g>") + gAt(350, 200, 0.62, '<path d="M0 0 l26 -14 M4 20 h30 M0 40 l26 14"' + s19("#FFE14D", 9) + "/>")); },
    bearlunch: function () { return room65(gAt(130, 290, 1, tab65(150, 80) + '<ellipse cx="-24" cy="-92" rx="30" ry="8" fill="#fff"' + s19("#5B6B86", 4) + '/><path d="M20 -90 l16 -6 M26 -90 q12 8 18 0"' + s19("#E08A00", 5) + "/>") + gAt(470, 116, 0.6, clk65(13)) + '<g class="dan65">' + gAt(330, 302, 1.45, who22("bear")("up", "")) + "</g>"); },
    owl: function () { return nig65(gAt(74, 80, 1, mon65(30)) + yrd65(1) + '<path d="M0 214 Q180 196 330 216" fill="none"' + s19("#5A3410", 18) + "/>" + gAt(230, 206, 1.1, owl33({ awake: 1 })) + mus65(300, 120)); },
    catbed: function () { return room65(gAt(260, 300, 1.25, bed65(260)) + gAt(290, 230, 1.05, nap65("black")) + gAt(76, 110, 0.6, clk65(13))); }
  };
  function bal65(c) { return '<circle cy="-30" r="30" fill="' + c + '"' + s19(K19, 5) + '/><path d="M-26 -42 Q0 -30 26 -42 M-26 -18 Q0 -30 26 -18" fill="none"' + s19(c === "#fff" ? "#A9B4C6" : "#fff", 4) + "/>"; }
  /* two stems above the clouds; up: 0 lie, 1 stand; tie: the knot */
  function two65(A, B, up, tie) { var s = function (x, d, p) { return '<g transform="translate(' + x + ' 300) rotate(' + (up ? 0 : d * 48) + ')">' + stm65(118, 1) + gAt(0, -118, 1, p) + "</g>"; }; return s(196, -1, A) + s(374, 1, B) + (tie ? '<path d="M196 236 Q285 262 374 236" fill="none"' + s19("#7A3C00", 14) + '/><path d="M196 236 Q285 262 374 236" fill="none"' + s19("#FFB04D", 7) + "/>" + gAt(285, 250, 0.92, R30(-50, -22, 100, 44, 12, "#FFEEDA", "#D9720B", 5) + tt9(", and", 0, 10, 28, "#7A3C00", 800)) : ""); }
  function pad65(h) { return '<path d="M-66 0 Q0 26 66 0 Q50 -12 0 -12 Q-50 -12 -66 0Z" fill="#8AD66A"' + s19("#1F6B2A", 5) + "/>" + gAt(0, -4, 0.92, h); }
  function plyd65() { return '<g class="jmp65s">' + qud46("dog", { run: 1 }) + "</g>" + gAt(72, -20, 0.5, bal65("#E5324E")); }
  /* sunrise and the book */
  function sri65(h) { return R30(0, 0, 600, 330, 0, "#FFD9A8") + '<path d="M300 210 L-40 60 V-40 Z M300 210 L160 -40 H300Z M300 210 L460 -40 H600 V20Z M300 210 L660 130 V230Z" fill="#FFE7BC"/><circle cx="300" cy="214" r="70" fill="#FFE14D"' + s19("#E08A00", 6) + "/>" + cld65(90, 316, 1.5) + cld65(300, 330, 1.7) + cld65(510, 316, 1.5) + (h || ""); }
  /* ---------- the poster ---------- */
  function sheet33() { document.body.classList.add("posterMode"); TK33++; show('<div class="poster map9 tmap tmap17 tmap19 tmap20 tmap21 tmap22 tmap29 tmap30 tmap33 tmap35 tmap36 tmap37 tmap38 tmap39 tmap40 tmap44 tmap45 tmap47 tmap48 tmap50 tmap51 tmap54 tmap58 tmap59 tmap62 tmap63 tmap64 tmap65" id="poster"></div>'); pst65(); }
  function pst65() {
    function row(n, k, q, r, e) { return '<div class="prow r61 r65" id="pr_' + n + '" style="border-color:' + PR64[k][0] + ';background:#fff"><span class="q65" style="color:' + PR64[k][2] + '">' + q + "</span><span>" + r + '</span><span class="e65">' + e + "</span></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg viewBox="-70 -110 140 130">' + kill19(plt65(30, { f: "happy", leaf: 0 })) + "</svg>GROW IT!</div>" +
      row(1, "who", "Who? Does what?", "a whole sentence", "The cat naps.") +
      row(2, "kind", "What kind?", L65("adjective", "kind") + " before the noun", "The " + L65("black", "kind") + " cat naps.") +
      row(3, "where", "Where?", "at the end", "The cat naps " + L65("under the table", "where") + ".") +
      row(4, "when", "When?", "at the end", "The dog barks " + L65("at night", "when") + ".") +
      row(5, "and", "A whole new sentence?", L65("comma + and", "and"), "The cat naps" + L65(", and", "and") + " the dog plays.");
  }
  function hero20() { return '<svg viewBox="0 0 600 330">' + kill19(gdn65(gAt(300, 322, 1.1, pot65(1, 0)) + gAt(300, 246, 1, plt65(64, { f: "open", leaf: 1, k: 1.1, bud: bud65(5, {}) })) + mia64(120, 318, 1, { arm: "up" }) + blt64(204, 318, 0.7) + gAt(470, 316, 1.4, nap65("black")) + mo64(566, 318, 0.5))) + "</svg>"; }
  MUS46.gar65 = [[392, 0, 494, 0, 587, 0, 494, 0, 440, 0, 523, 0, 392, 0, 0, 0, 392, 0, 494, 0, 659, 0, 587, 0, 494, 0, 440, 0, 392, 0, 0, 0], [98, 147, 110, 147, 98, 147, 110, 98], 180, "sine"];
  MUS46.pnt65 = [[523, 659, 784, 0, 659, 784, 880, 0, 784, 659, 587, 0, 523, 0, 0, 0, 587, 698, 880, 0, 698, 587, 523, 0, 494, 587, 523, 0, 0, 0, 0, 0], [131, 196, 147, 220, 175, 196, 131, 131], 140, "triangle"];
  MUS46.flm65 = [[330, 0, 392, 0, 440, 392, 330, 0, 294, 0, 330, 0, 247, 0, 0, 0, 330, 0, 392, 0, 494, 440, 392, 0, 330, 294, 330, 0, 0, 0, 0, 0], [82, 123, 110, 123, 98, 123, 82, 82], 150, "square"];
  MUS46.clo65 = [[659, 0, 523, 0, 587, 0, 392, 0, 0, 0, 392, 0, 587, 0, 659, 0, 523, 0, 0, 0, 659, 0, 587, 0, 523, 0, 392, 0, 0, 0, 0, 0], [131, 0, 98, 0, 131, 0, 98, 0], 170, "sine"];
  MUS46.spo65 = [[523, 523, 659, 784, 0, 784, 659, 0, 698, 698, 587, 494, 0, 587, 494, 0, 523, 659, 784, 1047, 0, 784, 1047, 0, 880, 784, 698, 587, 523, 0, 0, 0], [131, 196, 175, 196, 131, 196, 175, 131], 120, "square"];
  MUS46.det65 = [[294, 0, 0, 349, 0, 0, 440, 0, 415, 0, 349, 0, 294, 0, 0, 0, 262, 0, 0, 311, 0, 0, 392, 0, 349, 0, 311, 0, 294, 0, 0, 0], [73, 0, 73, 110, 65, 0, 65, 98], 160, "triangle"];
