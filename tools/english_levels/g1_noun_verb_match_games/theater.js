  /* ===================== One Chair or Ten?, shared by the lesson and the games (Grade 1, level 5; needs everything up to id/shop.js; styles: ie/theater.css) =====================
     One: orange, the verb has s. More than one: green, the verb has no s. The letter S is always red (S is snake27). All places are 600 x 330, the floor at y = 300. */
  var SR45 = "#D92B1C";
  // a sentence as ONE text. n: "The frog", ns: 1 = plural s; v: "hop", vs: 1 = s on the verb; gap: "n" | "v" | "" hides the s place (a yellow box); vh: 1 hides the verb, nh: 1 hides the noun (yellow box)
  function txt45(q, fs, o) {
    o = o || {}; var x = 0, h = "", F = 'font-size="' + fs + '" font-weight="800" style="font-family:Fredoka,sans-serif"', w;
    function put(t, c) { h += '<text x="' + x + '" y="0" ' + F + ' fill="' + (c || K19) + '">' + t + "</text>"; x += wd20(t, fs); }
    function box(W) { h += R30(x, -fs * 0.92, W, fs * 1.2, 8, "#FFF3B0", "#E08A00", 4); x += W; }
    if (q.nh) { var p = q.n.split(" "); if (p[1]) { put(p[0]); x += fs * 0.28; } box(fs * 2.4); } else { q.n.split(" ").forEach(function (t, i) { if (i) x += fs * 0.28; put(t); }); if (o.gap && o.gap.indexOf("n") >= 0) { x += 3; box(fs * 0.9); } else if (q.ns) put("s", SR45); }
    x += fs * 0.3; if (q.vh) box(fs * 2.4); else { put(q.v); if (o.gap && o.gap.indexOf("v") >= 0) { x += 3; box(fs * 0.9); } else if (q.vs) put("s", SR45); }
    if (!o.nodot) put(q.end || "."); return { w: x, h: h };
  }
  // the sentence on a card, the middle at (0, 0); o.plain: gray frame (before the answer)
  function snt45(q, o) { o = o || {}; var fs = o.fs || 40, T = txt45(q, fs, o), one = q.ns ? 0 : !/^(We|They)$/.test(q.n), c = o.plain || q.vh || q.nh || o.gap ? ["#5B6B86", "#fff"] : one ? [K44.one[0], K44.one[2]] : [K44.more[0], K44.more[2]], W = o.w || T.w + fs * 0.9, H = fs * 1.6; return R30(-W / 2, -H / 2, W, H, 13, c[1], c[0], 5) + gAt(-T.w / 2, fs * 0.35, 1, T.h); }
  /* ---------- who does what: w = frog pig duck dog cat monkey Dad Kim Mia Ben; v = hop dig swim bark jump run; o.still: stands still; o.i: a little later than the others ---------- */
  function act45(w, v, o) {
    o = o || {}; var d = o.i ? ' style="animation-delay:-' + (o.i * 0.17).toFixed(2) + 's"' : "", c = function (k, h) { return o.still ? h : '<g class="' + k + '"' + d + ">" + h + "</g>"; }, up = !o.still, m = /^(Dad|Kim|Mia|Ben)$/.test(w) ? person17(w, { arm: up && v !== "run" ? "up" : "" }) : null;
    if (v === "dig") return '<path d="M20 0 Q34 -26 62 -20 Q86 -22 92 0Z" fill="#8A5A2E"' + s19("#4A2A10", 4) + "/>" + (m || pic38(w, {})) + c("dig45", '<path d="M22 -44 L54 -14"' + s19("#5A3410", 9) + '/><path d="M22 -44 L54 -14"' + s19("#D9A25F", 4) + '/><path d="M46 -18 L60 -26 L70 0 L52 2Z" fill="#B9C2D0"' + s19("#33425E", 4) + "/>") + (o.still ? "" : [[62, -30], [76, -44], [50, -50]].map(function (p, i) { return '<circle class="drt45" style="animation-delay:-' + i * 0.2 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#8A5A2E"' + s19("#4A2A10", 3) + "/>"; }).join(""));
    if (v === "swim") return c("swm45", m || side21(w, { run: 0 })) + '<path d="M-52 -10 q13 -14 26 0 t26 0 t26 0 t26 0 V8 H-52Z" fill="#5FB4EE"/><path d="M-52 -10 q13 -14 26 0 t26 0 t26 0 t26 0" fill="none"' + s19("#2F7FC0", 5) + "/>";
    if (v === "bark") return c("brk45", side21(w, o.still ? {} : { face: "o" })) + (o.still ? "" : '<g class="wof45"' + d + '><path d="M76 -72 l14 -10 M80 -58 h18 M76 -44 l14 9"' + s19("#1E2A4A", 5) + "/></g>");
    if (v === "run") return m ? c("jmp45", m) : c("run45", side21(w, { run: up ? 1 : 0 }));
    return c(v === "hop" ? "hop45" : "jmp45", m || pic38(w, { arm: up ? "up" : "" }));
  }
  var AW45 = { frog: 92, pig: 100, duck: 100, dog: 128, cat: 128, monkey: 92, Dad: 88, Kim: 74, Mia: 74, Ben: 74 };
  // n of them in a row, the middle at (0, 0)
  function grp45(w, v, n, o) { o = o || {}; var g = (v === "dig" ? 150 : v === "bark" ? 150 : AW45[w]) * (o.gap || 1), h = "", i; for (i = 0; i < n; i++) h += gAt((i - (n - 1) / 2) * g, 0, 1, act45(w, v, { i: i, still: o.still })); return h; }
  /* ---------- the theatre ---------- */
  function bri45(x, y, w, h, c, k) { var s = R30(x, y, w, h, 0, c), r, i; for (r = 0; r * 22 < h; r++) for (i = 0; 14 + i * 74 + (r % 2) * 30 + 22 < w - 4; i++) s += '<path d="M' + (x + 14 + i * 74 + (r % 2) * 30) + " " + (y + 12 + r * 22) + ' h22"' + s19(k, 3) + "/>"; return s; }
  // the poster: the name of the animal is torn off; o.word: the full word ("monkey")
  function pst45(o) {
    o = o || {}; return R30(-92, -74, 184, 148, 4, "#FFF6E0", "#8A5A08", 5) + tt9("The", -62, -24, 27, K19, 800) +
      (o.word ? R30(-34, -50, 118, 38, 6, "#FFE98A", "#E08A00", 4) + tt9(o.word, 25, -23, 27, K19, 800) : '<path transform="translate(0 -28)" d="M-36 -24 L-24 -30 L-8 -22 L8 -31 L26 -23 L42 -30 L60 -22 L78 -29 L88 -20 L82 -6 L90 8 L78 18 L62 12 L46 20 L28 12 L10 20 L-8 13 L-24 19 L-38 10 L-30 -4Z" fill="#5B3A5E"' + s19("#8A5A08", 4) + "/>") +
      '<text x="0" y="20" text-anchor="middle" font-size="34" font-weight="800" style="font-family:Fredoka,sans-serif" fill="' + K19 + '">play<tspan fill="' + SR45 + '">s</tspan></text>' + tt9("tonight!", 0, 56, 30, "#8E2415", 800);
  }
  function tht45(o) { // the theatre from outside at night; o.t hour, o.word on the poster, o.open the door, o.nopost
    o = o || {}; var i, b = ""; for (i = 0; i < 13; i++) b += '<circle class="blk45' + (i % 2 ? " b" : "") + '" cx="' + (118 + i * 30.3) + '" cy="72" r="6" fill="#FFE98A"' + s19("#8A5A08", 2) + "/>";
    return R30(0, 0, 600, 330, 0, "#1E2A5A") + [[40, 40], [84, 100], [540, 36], [570, 110], [30, 170]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3" fill="#FFF3B0"/>'; }).join("") + '<path d="M0 292 H600 V330 H0Z" fill="#54618C"/>' + bri45(92, 30, 416, 264, "#A8483F", "#7A2A24") + R30(92, 30, 416, 264, 4, "none", "#4A1612", 5) + '<path d="M80 30 H520 L500 4 H100Z" fill="#D9A62A"' + s19("#7A5208", 5) + "/>" + R30(104, 40, 392, 46, 8, "#5B1E5E", "#2A0C2C", 5) + tt9("THEATER", 300, 70, 25, "#FFE98A", 800) + b.replace(/cy="72"/g, 'cy="86"') +
      R30(388, 128, 92, 166, 4, o.open ? "#FFE9A8" : "#5B1E5E", "#2A0C2C", 5) + (o.open ? "" : '<path d="M434 130 V292"' + s19("#2A0C2C", 5) + '/><circle cx="424" cy="214" r="5" fill="#FFD84D"/><circle cx="444" cy="214" r="5" fill="#FFD84D"/>') + (o.nopost ? "" : gAt(224, 188, 1, pst45({ word: o.word }))) + gAt(352, 122, 0.62, clk44(o.t == null ? 7 : o.t));
  }
  // the stage: o.open 0 (closed) ... 1 (open), o.on: what stands on the stage, o.sh: the shadow on a white screen instead of the curtain
  function stg45(o) {
    o = o || {}; var u = o.open || 0, W = 300 * (1 - u * 0.82), i, c = function (x, d) { var h = ""; for (i = 0; i < 6; i++) h += '<path d="M' + (x + d * i * W / 6) + " 34 h" + d * W / 6 + " V286 q" + -d * W / 12 + " 14 " + -d * W / 6 + ' 0Z" fill="' + (i % 2 ? "#C7302B" : "#E0463C") + '"' + s19("#7A1210", 3) + "/>"; return h; };
    return R30(0, 0, 600, 330, 0, "#3A1E5C") + '<path d="M0 278 H600 V330 H0Z" fill="#B9783F"/><path d="M0 278 H600"' + s19("#6E3F1A", 5) + "/>" + (o.on || "") + (o.sh ? R30(96, 44, 480, 226, 6, "#FFF6D8", "#8A5A08", 6) + o.sh : c(0, 1) + c(600, -1)) + '<path d="M0 0 H600 V34 ' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return "q-30 26 -60 0"; }).join(" ") + 'Z" fill="#E0463C"' + s19("#7A1210", 4) + '/><path d="M0 8 H600"' + s19("#FFD84D", 7) + "/>";
  }
  function bks45(h) { return bri45(0, 0, 600, 270, "#8C97B8", "#6C789C") + '<path d="M0 270 H600 V330 H0Z" fill="#A9764A"/><path d="M0 270 H600"' + s19("#5A3410", 5) + '/><path d="M228 0 V66 M560 0 V84"' + s19("#5A3410", 5) + "/>" + R30(214, 62, 28, 22, 5, "#D9A25F", "#5A3410", 4) + R30(546, 80, 28, 22, 5, "#D9A25F", "#5A3410", 4) + (h || ""); }
  function chr45() { return '<path d="M-22 -34 V0 M22 -34 V0 M-22 -86 V-34 M22 -86 V-34"' + s19("#5A3410", 8) + "/>" + R30(-26, -92, 52, 34, 8, "#E0463C", "#7A1210", 4) + R30(-30, -42, 60, 14, 6, "#E0463C", "#7A1210", 4); }
  function chn45(n) { var h = "", i; for (i = 0; i < n; i++) { var r = Math.floor(i / 5), c = i % 5, m = Math.min(5, n - r * 5); h = gAt((c - (m - 1) / 2) * 70, -r * 66, n > 1 ? 0.8 : 1, chr45()) + h; } return h; }
  /* ---------- the star and the instruments ---------- */
  function ins45(k) {
    if (k === "drum") return '<circle cy="-40" r="40" fill="#E5533D"' + s19("#7A1D10", 5) + '/><circle cy="-40" r="29" fill="#FFF6E0"' + s19("#7A1D10", 4) + "/>";
    if (k === "horn") return '<path d="M-44 -26 H16 L42 -48 V8 L16 -14 H-44Z" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M-26 -14 V2 H6 V-14 M-18 -26 V-36 M-6 -26 V-36 M6 -26 V-36" fill="none"' + s19("#8A5A08", 5) + "/>";
    if (k === "guitar") return '<path d="M18 -26 L70 -50"' + s19("#5A3410", 13) + '/><path d="M18 -26 L70 -50"' + s19("#D9A25F", 6) + '/><path d="M24 -20 Q18 -44 0 -34 Q-14 -46 -32 -30 Q-46 -8 -24 4 Q-6 14 4 -2 Q22 0 24 -20Z" fill="#E8902E"' + s19("#7A3008", 4) + '/><circle cx="-6" cy="-16" r="9" fill="#5A3410"/>';
    return '<path d="M-34 -26 Q0 -6 34 -26" fill="none"' + s19("#1D3F8A", 6) + "/>" + [-26, 0, 26].map(function (x) { return '<circle cx="' + x + '" cy="' + (x ? -14 : -8) + '" r="11" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><path d="M' + (x - 5) + " " + (x ? -11 : -5) + ' h10"' + s19("#8A5A08", 3) + "/>"; }).join("");
  }
  // the monkey who plays everything, about 130 high; o.play: moves; o.bare: only the monkey
  function mky45(o) { o = o || {}; var c = function (k, h) { return o.play ? '<g class="' + k + '">' + h + "</g>" : h; }; if (o.bare) return pic38("monkey", o); return c("bmp45", gAt(-34, -18, 1, ins45("drum")) + '<path d="M-74 -98 L-46 -66"' + s19("#5A3410", 7) + '/><circle cx="-46" cy="-64" r="8" fill="#fff"' + s19("#5A3410", 4) + "/>" + pic38("monkey", {}) + gAt(6, -22, 0.8, ins45("guitar")) + gAt(44, -66, 0.72, ins45("horn")) + gAt(-12, 6, 0.42, ins45("bells")) + gAt(14, 6, 0.42, ins45("bells"))); }
  // any drawing as a shadow in one colour
  function sha45(h, c) { c = c || "#4A3A5E"; return h.replace(/(fill|stroke)="(#[0-9A-Fa-f]{3,6}|white|black)"/g, '$1="' + c + '"'); }
  /* ---------- the cheeky goose with a car horn; o.honk ---------- */
  function gos45(o) { o = o || {}; return goose18({}) + gAt(40, -44, 0.8, '<circle cx="-14" r="13" fill="#E5533D"' + s19("#7A1D10", 4) + '/><path d="M-2 -5 H18 L36 -18 V18 L18 5 H-2Z" fill="#FFD84D"' + s19("#8A5A08", 4) + "/>") + (o.honk ? '<g class="wof45">' + gAt(118, -76, 1, R30(-48, -22, 96, 44, 14, "#fff", "#1E2A4A", 4) + tt9("HONK!", 0, 9, 26, "#D92B1C", 800)) + "</g>" : ""); }
  function sgn45(h, w) { return '<path d="M0 20 V70"' + s19("#5A3410", 9) + "/>" + R30(-(w || 130) / 2, -26, w || 130, 50, 8, "#FFF6E0", "#8A5A08", 5) + h; } // a sign on a post; h: snt45 / tt9 around (0, 0)
