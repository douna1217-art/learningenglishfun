  /* ===================== Bolt's Tail Shop: shared by the lesson and the games =====================
     A word is a little animal; every letter is a piece of its body; a suffix is its tail.
     how15(word, suffix) knows the spelling: k = "add" just add, "e" the quiet e leaves, "two" the last letter gets a twin, "y" y changes to i. */
  var W15 = {
    jump: "add", play: "add", help: "add", paint: "add", fish: "add", kind: "add", cry: "y", fly: "y", happy: "y", carry: "y", try: "y", silly: "y", study: "y",
    smile: "e", dance: "e", bake: "e", ride: "e", hope: "e", tape: "e", wave: "e", skate: "e", sit: "two", hop: "two", run: "two", tap: "two", stop: "two", swim: "two", clap: "two", hug: "two", skip: "two"
  };
  // y stays before -ing: cry + ing = crying
  function how15(w, s) { var k = W15[w]; if (k === "y" && s === "ing") k = "add"; var b = k === "e" ? w.slice(0, -1) : k === "two" ? w + w.slice(-1) : k === "y" ? w.slice(0, -1) + "i" : w; return { k: k, b: b, t: b + s }; }
  var COL15 = { ed: ["#FF8A5C", "#A8431B"], ing: ["#6DC1F5", "#1D4F8F"], es: ["#F27BB0", "#A81F52"], ness: ["#8FD16A", "#3C7A1E"] }, TW15 = 40;
  // one letter piece of the body, centre at (0, 0). m: "" | "e" (quiet e: a finger on the lips) | "twin" | "y" (in a coat) | "i" (y dressed up as i) | "bad"
  function tile15(c, m, col) {
    var f = { e: ["#D9CCFF", "#6B4BC4"], twin: ["#FFE07A", "#C97A00"], y: ["#BDF0D8", "#1F8A5B"], i: ["#BDF0D8", "#1F8A5B"], bad: ["#FFD0C8", "#C0392B"] }[m] || col || ["#FFF1CF", "#B8863B"];
    return '<rect x="-19" y="-24" width="38" height="48" rx="9" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="3.5"/>' + tt9(c, 0, 11, 34, "#1E2A4A", 700) +
      (m === "e" ? '<path d="M-7 24 v8 M7 24 v8 M-12 33 h7 M4 33 h7" stroke="#6B4BC4" stroke-width="4" stroke-linecap="round"/><circle cx="-7" cy="-31" r="6" fill="#fff" stroke="#6B4BC4" stroke-width="2.5"/><circle cx="7" cy="-31" r="6" fill="#fff" stroke="#6B4BC4" stroke-width="2.5"/><circle cx="-7" cy="-30" r="2.4" fill="#1E2A4A"/><circle cx="7" cy="-30" r="2.4" fill="#1E2A4A"/>' : "") +
      (m === "twin" ? '<circle cx="-7" cy="-30" r="6" fill="#fff" stroke="#C97A00" stroke-width="2.5"/><circle cx="7" cy="-30" r="6" fill="#fff" stroke="#C97A00" stroke-width="2.5"/><circle cx="-6" cy="-30" r="2.4" fill="#1E2A4A"/><circle cx="8" cy="-30" r="2.4" fill="#1E2A4A"/>' : "") +
      (m === "i" ? '<path d="M-15 -25 H15 M-9 -25 V-41 H9 V-25Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 -30 H9" stroke="#FFD84D" stroke-width="4"/>' : "");
  }
  // where the pieces are: the animal's middle at x = 0; l = letters, t = the tail joint
  function at15(n, tail) { var w = n * TW15 + 56 + (tail ? tail * TW15 * 0.82 + 34 : 0), x = -w / 2 + 56; return { w: w, h: -w / 2 + 28, l: Array.apply(null, Array(n)).map(function (_, i) { return x + i * TW15 + TW15 / 2; }), t: x + n * TW15 }; }
  // the head looks left; four kinds of ears
  function head15(v, md) {
    var c = [["#FFB56B", "#A85A12"], ["#A9D8F7", "#2A6FA8"], ["#F7B7CF", "#A83E69"], ["#C9E68A", "#5B8A1E"]][v || 0], ears = ['<path d="M-20 -18 L-22 -42 L-3 -27Z M20 -18 L22 -42 L3 -27Z"', '<ellipse cx="-11" cy="-42" rx="7.5" ry="21"', '<path d="M-22 -16 Q-42 -22 -32 6 Q-22 6 -18 -6Z M22 -16 Q42 -22 32 6 Q22 6 18 -6Z"', '<circle cx="-19" cy="-24" r="10"'][v || 0], st = ' fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3.5" stroke-linejoin="round"/>';
    return ears + st + (v === 1 ? '<ellipse cx="11" cy="-42" rx="7.5" ry="21"' + st : v === 3 ? '<circle cx="19" cy="-24" r="10"' + st : "") + '<circle r="27"' + st + '<circle cx="-10" cy="-4" r="7" fill="#fff"/><circle cx="9" cy="-4" r="7" fill="#fff"/><circle cx="-11" cy="-3" r="3.6" fill="#1E2A4A"/><circle cx="8" cy="-3" r="3.6" fill="#1E2A4A"/><circle cx="-16" cy="8" r="4.5" fill="#FF9BB3"/><circle cx="15" cy="8" r="4.5" fill="#FF9BB3"/>' +
      (md === "sad" ? '<path d="M-7 15 Q-1 8 5 15" stroke="#1E2A4A" stroke-width="3.2" fill="none" stroke-linecap="round"/>' : md === "o" ? '<ellipse cx="-1" cy="13" rx="4.5" ry="5.5" fill="#1E2A4A"/>' : '<path d="M-9 9 Q-1 19 7 9Z" fill="#7A1F2C" stroke="#1E2A4A" stroke-width="2.6" stroke-linejoin="round"/>');
  }
  function legs15(x0, x1, col) { return [x0 + 10, x0 + 30, x1 - 30, x1 - 10].map(function (x) { return '<path d="M' + x + ' -22 V-3 h-7" stroke="' + (col || "#B8863B") + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }).join(""); }
  // a tail with the letters of the suffix; its joint at (0, 0). st: tip 0 curl | 1 fluff | 2 star
  function tail15(s, col, st) {
    var c = col || COL15[s] || COL15.ed, w = TW15 * 0.82, L = s.length * w, x = L + 4, tip = st === 2 ? '<path d="M' + (x + 14) + ' -34 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2Z" fill="#FFD84D" stroke="#C97A00" stroke-width="3" stroke-linejoin="round"/>' : st === 1 ? '<g fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3"><circle cx="' + (x + 6) + '" cy="-14" r="12"/><circle cx="' + (x + 20) + '" cy="-24" r="13"/><circle cx="' + (x + 24) + '" cy="-6" r="11"/></g>' : '<path d="M' + (x - 2) + " 2 q24 0 22 -20 q-2 -14 -14 -12 q-9 3 -5 11" + '" stroke="' + c[1] + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M' + (x - 2) + " 2 q24 0 22 -20 q-2 -14 -14 -12 q-9 3 -5 11" + '" stroke="' + c[0] + '" stroke-width="8.5" fill="none" stroke-linecap="round"/>';
    return tip + '<path d="M0 -20 H' + (L - 8) + " Q" + (L + 6) + " -18 " + (L + 6) + " 0 Q" + (L + 6) + " 18 " + (L - 8) + ' 20 H0 Q-8 0 0 -20Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="3.5" stroke-linejoin="round"/>' + s.split("").map(function (ch, i) { return tt9(ch, w * i + w / 2 + 1, 10, 31, "#1E2A4A", 700); }).join("");
  }
  // the word animal, feet at (0, 0): #id moves, #idb jumps; pieces #idL0 #idL1 ... (each with an inner b), tail #idT (inner #idTb), head #idH.
  // o: v ears, tail suffix, m map of letter number → mood, tc tail colours, st tail tip, md mood of the face, room letters of free place for the tail
  function pet15(id, w, x, y, s, o) {
    o = o || {}; var p = at15(w.length, o.tail ? o.tail.length : o.room || 0), Y = -46; return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px)" + (s && s !== 1 ? " scale(" + s + ")" : "") + '"><g id="' + id + 'b">' + legs15(p.l[0] - 20, p.l[w.length - 1] + 20) +
      (o.tail ? '<g id="' + id + 'T" class="mv" style="transform:translate(' + (p.t + 3) + "px," + Y + 'px)"><g id="' + id + 'Tb">' + tail15(o.tail, o.tc, o.st) + "</g></g>" : "") +
      w.split("").map(function (c, i) { return '<g id="' + id + "L" + i + '" class="mv" style="transform:translate(' + p.l[i] + "px," + Y + 'px)"><g id="' + id + "L" + i + 'b">' + tile15(c, o.m && o.m[i]) + "</g></g>"; }).join("") + '<g id="' + id + 'H" class="mv" style="transform:translate(' + (p.h + 6) + 'px,-62px)"><g id="' + id + 'Hb">' + head15(o.v, o.md) + "</g></g></g></g>";
  }
  // the picture of the four ways (for buttons, wagons and the poster), about 90 wide
  function way15(k, s) {
    return '<g transform="scale(' + (s || 1) + ')">' + (k === "add" ? gAt(-24, 0, 0.8, tile15("p")) + '<g transform="translate(-4 0) scale(.8)">' + tail15("ed") + "</g>" : k === "e" ? gAt(-26, 0, 0.8, tile15("l")) + gAt(16, 0, 0.8, tile15("e", "e")) + '<path d="M36 0 h16 m-7 -7 l7 7 -7 7" stroke="#6B4BC4" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : k === "two" ? gAt(-17, 0, 0.8, tile15("t", "twin")) + gAt(17, 0, 0.8, tile15("t", "twin")) : gAt(-30, 0, 0.8, tile15("y", "y")) + '<path d="M-10 0 h18 m-7 -7 l7 7 -7 7" stroke="#1F8A5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + gAt(30, 4, 0.8, tile15("i", "i"))) + "</g>";
  }
  // the four ways, each shown on one whole word: jump+ed, bak(e)+ed with the e crossed out, hop+p+ed, fl+i+es. About 100 wide
  function wword15(k, s) {
    var W = { add: ["jump", "", "ed", 16], e: ["bak", "e", "ed", 5], two: ["hop", "p", "ed", 5], y: ["fl", "i", "es", -10] }[k], C = { e: ["#D9CCFF", "#6B4BC4"], two: ["#FFE08A", "#B87400"], y: ["#C8F0DC", "#1F8A5B"] }[k], x = W[3], m = W[1] ? 11 : 1;
    function t(w, x, an, c) { return '<text x="' + x + '" y="9" text-anchor="' + an + '" font-size="26" font-weight="800" fill="' + c + '">' + w + "</text>"; }
    return '<g transform="scale(' + (s || 1) + ')">' + t(W[0], x - m, "end", "#1E2A4A") + (W[1] ? '<rect x="' + (x - 9.5) + '" y="-14" width="19" height="29" rx="5" fill="' + C[0] + '" stroke="' + C[1] + '" stroke-width="2.5"/>' + t(W[1], x, "middle", "#1E2A4A") + (k === "e" ? '<path d="M' + (x - 11) + " 14 L" + (x + 11) + ' -13" stroke="#E5533D" stroke-width="4" stroke-linecap="round"/>' : "") : "") + t(W[2], x + m, "start", "#D2491B") + "</g>";
  }
  /* ---------- actors: a rabbit that hops or hopes, the secret guest ---------- */
  // m: "hop" (in the air, legs back) | "hope" (sits and looks at a dream carrot) | "" sits
  function rabbit15(s, m) {
    var hop = m === "hop", b = 'fill="#F3F0EA" stroke="#7D7468" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    return '<g transform="scale(' + (s || 1) + ')">' + (hop ? '<ellipse cy="0" rx="34" ry="5" fill="#6FA35C"/><g transform="translate(0 -26)"><path d="M-22 -14 Q-52 -8 -46 10 Q-30 8 -12 -6Z" ' + b + '/><path d="M18 -10 Q38 -2 34 12 Q24 12 10 0Z" ' + b + '/>' : "<g>") +
      '<circle cx="' + (hop ? -34 : -30) + '" cy="' + (hop ? -26 : -14) + '" r="9" fill="#fff" stroke="#7D7468" stroke-width="3"/><ellipse cx="-4" cy="-22" rx="' + (hop ? 30 : 26) + '" ry="22" ' + b + "/>" + (hop ? "" : '<ellipse cx="-10" cy="-3" rx="19" ry="7" ' + b + '/><ellipse cx="14" cy="-3" rx="9" ry="5" ' + b + "/>") +
      '<ellipse cx="14" cy="-78" rx="7" ry="20" transform="rotate(' + (hop ? -38 : -8) + ' 14 -58)" ' + b + '/><ellipse cx="28" cy="-78" rx="7" ry="20" transform="rotate(' + (hop ? -28 : 8) + ' 28 -58)" ' + b + '/><circle cx="22" cy="-50" r="20" ' + b + '/><circle cx="29" cy="-53" r="4" fill="#1E2A4A"/><circle cx="30.4" cy="-54.4" r="1.4" fill="#fff"/><circle cx="24" cy="-43" r="4.5" fill="#FFB3C7"/><path d="M40 -49 l4 3 -5 2" fill="#F2789F"/><path d="M30 -40 q5 3 9 -1" stroke="#1E2A4A" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' +
      (m === "hope" ? '<circle cx="50" cy="-78" r="4" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><circle cx="60" cy="-92" r="6" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><path d="M66 -112 q-8 -26 18 -26 q12 -18 32 -6 q26 -4 22 20 q8 20 -16 22 q-22 12 -34 2 q-20 2 -22 -12Z" fill="#fff" stroke="#8FA3C0" stroke-width="3.5"/><g transform="translate(103 -119) rotate(35)"><path d="M-7 -12 Q0 -17 7 -12 L0 20Z" fill="#F28A1D" stroke="#B85A0A" stroke-width="2.5" stroke-linejoin="round"/><path d="M-5 -14 l-4 -9 M0 -15 v-11 M5 -14 l4 -9" stroke="#3FA05A" stroke-width="4" stroke-linecap="round"/></g>' : "") + "</g>";
  }
  // the secret guest: a snail that hopes for a tail. dark: only a shadow; suf: its new tail
  function snail15(s, dark, suf, col, st) {
    var f = dark ? ["#33437F", "#1E2A5A", "#33437F", "#1E2A5A"] : ["#FFD9A0", "#A8681B", "#C58BE8", "#6B2F9A"];
    return '<g transform="scale(' + (s || 1) + ')">' + (suf ? '<g transform="translate(48 -12) scale(.62)">' + tail15(suf, col, st) + "</g>" : "") + '<path d="M-44 -34 Q-50 0 -26 0 H46 Q56 -2 48 -10 Q20 -22 -18 -20 V-34Z" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="3.5" stroke-linejoin="round"/>' + (dark ? "" : '<path d="M-44 -56 L-50 -76 M-28 -58 L-24 -78" stroke="#A8681B" stroke-width="4" stroke-linecap="round"/><circle cx="-51" cy="-79" r="7" fill="#fff" stroke="#A8681B" stroke-width="3"/><circle cx="-23" cy="-81" r="7" fill="#fff" stroke="#A8681B" stroke-width="3"/><circle cx="-52" cy="-79" r="3" fill="#1E2A4A"/><circle cx="-24" cy="-81" r="3" fill="#1E2A4A"/>') + '<circle cx="-35" cy="-44" r="17" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="3.5"/>' + (dark ? "" : '<path d="M-44 -41 q7 7 14 0" stroke="#7A1F2C" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-24" cy="-42" r="4" fill="#FF9BB3"/>') +
      '<circle cx="12" cy="-38" r="31" fill="' + f[2] + '" stroke="' + f[3] + '" stroke-width="4"/>' + (dark ? tt9("?", 12, -25, 38, "#FFD84D", 800) : '<path d="M12 -38 q9 -4 9 6 q-2 12 -16 9 q-15 -6 -9 -22 q10 -15 26 -6 q13 12 5 28" stroke="#6B2F9A" stroke-width="4.5" fill="none" stroke-linecap="round"/>') + "</g>";
  }
  /* ---------- places ---------- */
  // the shop: tails on a rail, a mirror. o.g floor, o.rail tails, o.sign
  function shop15(o) {
    o = o || {}; var g = o.g || 238, i, h = '<rect width="600" height="330" fill="#FFE3EC"/>'; for (i = 0; i < 10; i++) h += '<circle cx="' + (30 + i * 60) + '" cy="' + (i % 2 ? 62 : 26) + '" r="7" fill="#FFD0DE"/><circle cx="' + (30 + i * 60) + '" cy="' + (i % 2 ? 134 : 98) + '" r="7" fill="#FFD0DE"/><circle cx="' + (30 + i * 60) + '" cy="' + (i % 2 ? 206 : 170) + '" r="7" fill="#FFD0DE"/>';
    h += '<rect y="' + g + '" width="600" height="' + (330 - g) + '" fill="#D7E6F5"/><path d="M0 ' + g + ' H600" stroke="#8FA3C0" stroke-width="5"/>';
    if (o.rail) h += '<path d="M20 26 H' + (o.railx || 250) + '" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/>' + ["ed", "ing", "es", "ness"].slice(0, o.rail === true ? 3 : o.rail).map(function (s, i) { return '<path d="M' + (42 + i * 74) + ' 28 v14" stroke="#8A5A20" stroke-width="4"/><g transform="translate(' + (42 + i * 74) + ' 44) rotate(90) scale(.62)">' + tail15(s, null, i % 3) + "</g>"; }).join("");
    if (o.sign) h += '<path d="M' + (300 - 90) + " 0 V20 M390 0 V20" + '" stroke="#8A5A20" stroke-width="4"/><rect x="190" y="16" width="220" height="46" rx="12" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4.5"/>' + tt9("TAIL SHOP", 300, 49, 28, "#fff", 800); return h;
  }
  // the stage of the tail show. o.shut = the curtain is closed in the middle
  function stage15(o) {
    o = o || {}; var i, h = '<rect width="600" height="330" fill="#3A2A6B"/>'; for (i = 0; i < 18; i++) h += '<circle cx="' + (18 + i * 34) + '" cy="' + (30 + (i * 47) % 130) + '" r="' + (2 + i % 3) + '" fill="#FFD84D"/>';
    h += '<path d="M0 252 H600 V330 H0Z" fill="#D9925A"/><path d="M0 252 H600 M0 290 H600" stroke="#8A4E22" stroke-width="4"/><path d="M0 0 H84 Q92 130 58 262 H0Z" fill="#E5447A" stroke="#8E1C46" stroke-width="4"/><path d="M600 0 H516 Q508 130 542 262 H600Z" fill="#E5447A" stroke="#8E1C46" stroke-width="4"/><path d="M28 0 Q36 130 18 260 M572 0 Q564 130 582 260" stroke="#B82A5C" stroke-width="6" fill="none"/>';
    if (o.shut) h += '<rect x="196" y="24" width="208" height="232" fill="#E5447A" stroke="#8E1C46" stroke-width="4"/><path d="M300 24 V256 M236 24 V256 M364 24 V256" stroke="#B82A5C" stroke-width="6"/>';
    h += '<path d="M0 0 H600 V18 Q570 44 540 18 Q510 44 480 18 Q450 44 420 18 Q390 44 360 18 Q330 44 300 18 Q270 44 240 18 Q210 44 180 18 Q150 44 120 18 Q90 44 60 18 Q30 44 0 18Z" fill="#C92F63" stroke="#8E1C46" stroke-width="4"/>'; return h;
  }
  // the name card of the secret guest: "I am ____ for a tail!"
  function card15(id, x, y, w, h, inside) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + inside + "</g></g>"; }
