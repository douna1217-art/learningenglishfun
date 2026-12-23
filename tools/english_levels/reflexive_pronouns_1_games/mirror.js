  /* ===================== The Boomerang Fun House: shared by the lesson and the games (needs herd.js) =====================
     A reflexive pronoun: the action comes back to the one who does it. WHO17[key]: self the reflexive pronoun, obj the word for another one, zh, zs Chinese of the reflexive */
  var WHO17 = {
    Kim: { self: "herself", obj: "her", zh: "Kim", zs: "她自己" }, Mia: { self: "herself", obj: "her", zh: "Mia", zs: "她自己" }, Mom: { self: "herself", obj: "her", zh: "妈妈", zs: "她自己" },
    Ben: { self: "himself", obj: "him", zh: "Ben", zs: "他自己" }, Dad: { self: "himself", obj: "him", zh: "爸爸", zs: "他自己" },
    cat: { self: "itself", obj: "it", zh: "小猫", zs: "它自己" }, dog: { self: "itself", obj: "it", zh: "小狗", zs: "它自己" }
  };
  // the five words, each with its own mirror colour (always the same colour)
  var SELF17 = { myself: ["#E5533D", "#8E2415", "我自己"], yourself: ["#F5A623", "#A8620A", "你自己"], himself: ["#2F6FD6", "#1D3F8A", "他自己"], herself: ["#C2489B", "#7E1F60", "她自己"], itself: ["#1F9E5A", "#0F5C33", "它自己"] };
  var K17 = "#1E2A4A";
  /* ---------- the characters; feet at (0, 0), a grown-up about 112 high, a child about 100, the cat and the dog about 80 ---------- */
  // o: arm "up" | "wave", wet, foam, face "o" (surprised) | "silly", flip (looks the other way), tidy 0 = messy hair
  function drop17(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 -9 Q7 1 0 6 Q-7 1 0 -9Z" fill="#4FB4F2" stroke="#1D6FB0" stroke-width="2"/></g>'; }
  function wet17(h) { return '<g class="drip17">' + drop17(-20, -h * 0.72, 1.1) + drop17(21, -h * 0.6, 1.1) + drop17(-13, -h * 0.3, 1) + drop17(14, -h * 0.22, 1) + drop17(2, -h * 0.42, 0.9) + '</g><path d="M-32 1 Q0 -8 32 1 Q0 9 -32 1Z" fill="#8FD3F7" stroke="#3E93CC" stroke-width="2"/>'; }
  function foam17(A) { return '<g class="foam17" fill="#fff" stroke="#8FB9DC" stroke-width="2.4">' + A.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join("") + "</g>"; }
  function cat17(o) {
    o = o || {}; var c = "#F7A23B", k = "#8A4B0C";
    return '<path class="tl17" d="M30 -10 Q58 -14 52 -44" stroke="' + k + '" stroke-width="14" fill="none" stroke-linecap="round"/><path class="tl17" d="M30 -10 Q58 -14 52 -44" stroke="' + c + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-26 -2 Q-34 -46 2 -48 Q38 -46 34 -2Z" fill="' + c + '" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -2 Q-14 -30 3 -32 Q20 -30 16 -2Z" fill="#FFE6C2"/><path d="M-14 -1 v-10 M20 -1 v-10" stroke="' + k + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-26 -62 L-28 -90 L-7 -78Z M26 -62 L30 -90 L9 -78Z" fill="' + c + '" stroke="' + k + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="-58" rx="29" ry="24" fill="' + c + '" stroke="' + k + '" stroke-width="3"/><path d="M-7 -81 v9 M0 -82 v11 M7 -81 v9" stroke="' + k + '" stroke-width="3" stroke-linecap="round"/><g class="cblink">' + eye16(-11, -60, 4.4) + eye16(11, -60, 4.4) + '</g><path d="M-3.500 -52 h7 l-3.500 4Z" fill="#E5533D"/>' +
      (o.face === "o" ? '<ellipse cx="0" cy="-43" rx="5" ry="5" fill="#8E2415"/>' : o.face === "silly" ? tong16(0, -47) : '<path d="M-7 -46 Q-3 -42 0 -47 Q3 -42 7 -46" stroke="' + k + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>') + '<path d="M-20 -52 L-38 -55 M-20 -48 L-37 -45 M20 -52 L38 -55 M20 -48 L37 -45" stroke="' + k + '" stroke-width="2.2" stroke-linecap="round"/>' +
      (o.foam ? foam17([[-16, -80, 10], [0, -86, 12], [15, -80, 10], [-28, -30, 9], [30, -28, 9]]) : "") + (o.wet ? wet17(80) : "");
  }
  function person17(w, o) {
    o = o || {}; var g = w === "Kim" || w === "Mia" || w === "Mom", A = { Kim: { hair: "#6B4423", shirt: "#FF7A9C", pants: "#F6C9A0" }, Mia: { hair: "#241A16", shirt: "#8C5BD9", pants: "#F6C9A0" }, Mom: { hair: "#8E3B1F", shirt: "#F5A623", pants: "#F6C9A0" }, Ben: { hair: "#241A16", shirt: "#2F6FD6", pants: "#33437F" }, Dad: { hair: "#5A3A1E", shirt: "#2FA36B", pants: "#6E4E0C" } }[w], big = w === "Dad" || w === "Mom", q = { hair: A.hair, shirt: A.shirt, pants: A.pants, arm: o.arm, face: o.face === "silly" ? 1 : 0, girl: w === "Mom" };
    return '<g transform="scale(' + (big ? 1.12 : 0.98) + ')">' + (g && w !== "Mom" ? '<path class="tl17" d="M-15 -97 Q-36 -104 -36 -82 Q-36 -68 -29 -62 Q-24 -74 -20 -84Z" fill="' + A.hair + '" stroke="' + K17 + '" stroke-width="2.4" stroke-linejoin="round"/>' : "") + man16(q) + (g ? '<path d="M-17 -42 H17 L24 -17 Q0 -10 -24 -17Z" fill="' + A.shirt + '" stroke="' + K17 + '" stroke-width="2.6" stroke-linejoin="round"/><rect x="-15.500" y="-46" width="31" height="8" fill="' + A.shirt + '"/>' : "") +
      (w === "Dad" ? '<path d="M-10 -78 Q0 -85 10 -78 Q0 -75 -10 -78Z" fill="' + A.hair + '"/>' : "") + (o.face === "o" ? '<ellipse cx="0" cy="-73.500" rx="9" ry="5.500" fill="#F6C9A0"/><ellipse cx="0" cy="-73" rx="5" ry="5.500" fill="#8E2415" stroke="' + K17 + '" stroke-width="2"/>' : "") +
      (o.mess ? '<path d="M-14 -102 L-20 -118 L-8 -106 L-4 -122 L4 -107 L12 -120 L14 -103 Q0 -110 -14 -102Z" fill="' + A.hair + '" stroke="' + K17 + '" stroke-width="2.4" stroke-linejoin="round"/>' : "") +
      (o.foam ? foam17([[-17, -100, 10], [-4, -108, 12], [11, -104, 11], [21, -94, 8], [-23, -58, 8], [23, -56, 8], [6, -48, 7]]) : "") + (o.wet ? wet17(104) : "") + "</g>";
  }
  function who17(w, o) { var h = w === "cat" ? cat17(o) : w === "dog" ? dog16() + (o && o.face === "o" ? '<ellipse cx="35" cy="-42" rx="5" ry="5" fill="#8E2415"/>' : "") + (o && o.foam ? foam17([[22, -78, 10], [36, -82, 11], [48, -74, 9], [-16, -46, 10], [2, -48, 9]]) : "") + (o && o.wet ? wet17(76) : "") : person17(w, o); return o && o.flip ? '<g transform="scale(-1 1)">' + h + "</g>" : h; }
  // a character that can move: #id moves (class mv), #idb takes the hop classes, #idi holds the drawing (change it with setWho17)
  function put17(id, w, x, y, s, o) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + "px) scale(" + (s || 1) + ')"><g id="' + id + 'b"><g id="' + id + 'i">' + who17(w, o) + "</g></g></g>"; }
  function setWho17(id, w, o) { var e = document.getElementById(id + "i"); if (e) e.innerHTML = who17(w, o); }
  function name17(w, x, y) { var t = w === "cat" ? "the cat" : w === "dog" ? "the dog" : w, wd = t.length * 11 + 22; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="-14" width="' + wd + '" height="28" rx="10" fill="#fff" stroke="' + K17 + '" stroke-width="3"/>' + tt9(t, 0, 7, 20, K17, 800) + "</g>"; }
  /* ---------- the things for washing, drying and brushing; middle at (0, 0) ---------- */
  function prop17(k) {
    if (k === "sponge") return '<rect x="-24" y="-15" width="48" height="30" rx="9" fill="#FFD84D" stroke="#A8770A" stroke-width="3.5"/><circle cx="-10" cy="-3" r="3.500" fill="#D9A414"/><circle cx="6" cy="5" r="3" fill="#D9A414"/><circle cx="13" cy="-6" r="2.500" fill="#D9A414"/><g fill="#fff" stroke="#8FB9DC" stroke-width="2.4"><circle cx="-18" cy="-17" r="8"/><circle cx="-4" cy="-21" r="9"/><circle cx="11" cy="-18" r="8"/></g>';
    if (k === "towel") return '<path d="M-24 -24 Q0 -30 24 -24 L20 24 Q0 18 -20 24Z" fill="#7FD3F2" stroke="#1D6FB0" stroke-width="3.5" stroke-linejoin="round"/><path d="M-23 -12 Q0 -18 23 -12 M-21 12 Q0 6 21 12" stroke="#fff" stroke-width="5" fill="none"/>';
    if (k === "brush") return '<path d="M8 4 L34 20" stroke="#8E2415" stroke-width="12" stroke-linecap="round"/><path d="M8 4 L34 20" stroke="#E5533D" stroke-width="7" stroke-linecap="round"/><rect x="-30" y="-14" width="42" height="17" rx="8" fill="#E5533D" stroke="#8E2415" stroke-width="3.5"/><path d="M-24 4 v13 M-16 4 v14 M-8 4 v14 M0 4 v13" stroke="#5B4A3A" stroke-width="4" stroke-linecap="round"/>';
    if (k === "boom") return '<path d="M-26 14 Q-20 -22 14 -26 Q24 -26 24 -17 Q24 -10 14 -10 Q-6 -8 -10 14 Q-12 24 -20 23 Q-27 22 -26 14Z" fill="#F5A623" stroke="#8E4A0A" stroke-width="4" stroke-linejoin="round"/><path d="M-19 6 h9 M-2 -18 v9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    if (k === "bucket") return '<path d="M-26 -20 Q0 -58 26 -20" stroke="#5B6B86" stroke-width="5" fill="none"/><path d="M-28 -20 H28 L20 26 H-20Z" fill="#E5533D" stroke="#8E2415" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="-20" rx="28" ry="8" fill="#6DC1F5" stroke="#8E2415" stroke-width="4"/>';
    return "";
  }
  // water that falls and bursts; the middle of the burst at (0, 0)
  function splash17(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="spl17">' + [[-46, -26], [-30, -50], [-8, -60], [16, -56], [36, -40], [50, -18], [-54, 2], [56, 4]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#6DC1F5" stroke="#1D6FB0" stroke-width="2.6"/>'; }).join("") + '<path d="M-44 10 Q-30 -34 0 -38 Q30 -34 44 10 Q0 22 -44 10Z" fill="#9ADCFA" stroke="#1D6FB0" stroke-width="3" stroke-linejoin="round"/></g></g>'; }
  /* ---------- the magic mirror; the middle of its foot at (0, 0) ----------
     o: w, h of the glass (default 110 × 140), word (its plate), col [light, dark], lit (bulbs on), in (what the glass shows: drawn with the feet at (w / 2, h - 8)), id */
  function mirror17(id, o) {
    o = o || {}; var w = o.w || 110, h = o.h || 140, c = o.col || (SELF17[o.word] || ["#D9A441", "#8A5A20"]), B = [], n = 5, i;
    for (i = 0; i < n; i++) B.push('<circle cx="' + (-w / 2 + (i + 0.5) * w / n) + '" cy="' + (-h - 38) + '" r="6.500" fill="' + (o.lit ? "#FFE45C" : "#7C86A0") + '" stroke="' + c[1] + '" stroke-width="2.500"' + (o.lit ? ' class="blb17" style="animation-delay:' + i * 0.14 + 's"' : "") + "/>");
    return '<g id="' + id + '"><path d="M' + (-w / 2 + 6) + " 0 L" + (-w / 2 + 14) + " -26 H" + (w / 2 - 14) + " L" + (w / 2 - 6) + ' 0Z" fill="' + c[1] + '"/><rect x="' + (-w / 2 - 13) + '" y="' + (-h - 50) + '" width="' + (w + 26) + '" height="' + (h + 34) + '" rx="24" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/>' + B.join("") + '<svg x="' + -w / 2 + '" y="' + (-h - 26) + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '"><rect width="' + w + '" height="' + h + '" fill="' + (o.lit ? "#DDF5FF" : "#8FA3BF") + '"/><path d="M' + w * 0.1 + " " + h * 0.4 + " L" + w * 0.42 + " " + h * 0.06 + " M" + w * 0.1 + " " + h * 0.62 + " L" + w * 0.6 + " " + h * 0.08 + '" stroke="' + (o.lit ? "#fff" : "#A6B8D0") + '" stroke-width="7" stroke-linecap="round"/><g id="' + id + 'g">' + (o["in"] || "") + '</g></svg><rect x="' + -w / 2 + '" y="' + (-h - 26) + '" width="' + w + '" height="' + h + '" rx="6" fill="none" stroke="' + c[1] + '" stroke-width="4"/>' + (o.word ? plate17(o.word, 0, -4) : "") + "</g>";
  }
  function plate17(t, x, y, fs) { fs = fs || 24; var wd = t.length * fs * 0.56 + 24; return '<g transform="translate(' + x + " " + y + ')"><rect x="' + -wd / 2 + '" y="' + -fs * 0.76 + '" width="' + wd + '" height="' + fs * 1.52 + '" rx="10" fill="#fff" stroke="' + (SELF17[t] ? SELF17[t][1] : K17) + '" stroke-width="4"/>' + tt9(t, 0, fs * 0.35, fs, K17, 800) + "</g>"; }
  // the reflection of w for a glass gw × gh (looks back at the one in front)
  function refl17(w, gw, gh, s, o) { var q = { flip: 1 }, z; for (z in o || {}) q[z] = o[z]; return '<g transform="translate(' + gw / 2 + " " + (gh - 6) + ") scale(" + (s || 1) + ')">' + who17(w, q) + "</g>"; }
  /* ---------- the fun house: 600 × 330, the floor starts at o.g (default 236) ---------- */
  function house17(o) {
    o = o || {}; var g = o.g || 236, h = "", i;
    for (i = 0; i < 10; i++) h += '<rect x="' + i * 60 + '" width="60" height="' + g + '" fill="' + (i % 2 ? "#FFE9F1" : "#FFD6E4") + '"/>';
    return h + '<rect y="' + (g - 12) + '" width="600" height="12" fill="#C98E52" stroke="#8A5A20" stroke-width="3"/><rect y="' + g + '" width="600" height="' + (330 - g) + '" fill="#F2C48B"/><path d="M0 ' + (g + 34) + " H600 M0 " + (g + 70) + " H600 M90 " + g + " V" + (g + 34) + " M280 " + g + " V" + (g + 34) + " M470 " + g + " V" + (g + 34) + " M180 " + (g + 34) + " V" + (g + 70) + " M390 " + (g + 34) + " V" + (g + 70) + '" stroke="#DDA566" stroke-width="3"/>' +
      (o.plain ? "" : '<path d="M0 0 H600 V14 Q575 34 550 14 Q525 34 500 14 Q475 34 450 14 Q425 34 400 14 Q375 34 350 14 Q325 34 300 14 Q275 34 250 14 Q225 34 200 14 Q175 34 150 14 Q125 34 100 14 Q75 34 50 14 Q25 34 0 14Z" fill="#7A4FD8" stroke="#4B2C9A" stroke-width="3"/>');
  }
  // all five mirrors in a row; L: the words that are lit; F: { word: who } shows a reflection
  function row17(L, F, y) { return Object.keys(SELF17).map(function (w, i) { return '<g transform="translate(' + (62 + i * 119) + " " + (y || 300) + ') scale(.84)">' + mirror17("mr_" + w, { word: w, lit: L.indexOf(w) >= 0, w: 96, h: 124, "in": F && F[w] ? refl17(F[w], 96, 124, 0.95) : "" }) + "</g>"; }).join(""); }
  // moves #id along a curve: A start, C control, B end; turns while it flies when spin. alive() false stops it. ms is real time.
  function fly17(id, A, C, B, ms, spin, alive, cb) {
    var t0 = null; function f(t) { var e = document.getElementById(id); if (!e || (alive && !alive())) return; if (t0 == null) t0 = t; var q = Math.min(1, (t - t0) / Math.max(1, ms)), u = 1 - q, x = u * u * A[0] + 2 * u * q * C[0] + q * q * B[0], y = u * u * A[1] + 2 * u * q * C[1] + q * q * B[1]; e.style.transition = "none"; e.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (spin ? q * spin : 0).toFixed(0) + "deg)"; if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); }
    window.requestAnimationFrame(f);
  }
