  /* ===================== Bolt's Movie House: shared by the lesson and the games =====================
     A title is a list of words. want10(words, i) knows the rule: first and last word big; stars (nouns, verbs, adjectives, pronouns ...) big; little words small in the middle.
     Before an answer every word looks the same (plain tile). After it: "star" (sunglasses, gold), "help" (a small blue helper with hands), "bad" (a smoking bulb). */
  var LIT10 = ["a", "an", "the", "and", "but", "or", "of", "in", "on", "at", "to", "for"];
  function bare10(w) { return w.replace(/[^A-Za-z']/g, ""); }
  function low10(w) { return w.toLowerCase(); }
  function cap10(w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }
  function isLit10(w) { return LIT10.indexOf(bare10(w).toLowerCase()) >= 0; }
  function want10(ws, i) { var y = i === 0 ? "first" : i === ws.length - 1 ? "last" : isLit10(ws[i]) ? "little" : "star"; return { big: y !== "little", why: y, t: y === "little" ? low10(ws[i]) : cap10(ws[i]) }; }
  function title10(ws) { return ws.map(function (w, i) { return want10(ws, i).t; }).join(" "); }
  function wid10(t, fs) { return Math.max(fs * 1.5, t.length * fs * 0.6 + fs * 0.75); }
  // places for the words: one line, or two when they do not fit; returns [{x, y, w, fs}] (middle of each tile)
  function lay10(ws, cx, cy, maxW, fs, gap, lh) {   // lh = line height in letters; give 2.7 when the words will wear sunglasses
    gap = gap == null ? 10 : gap; var W, n = ws.length, lines, k, best;
    function sum(a, b) { var t = 0; for (var i = a; i < b; i++) t += W[i] + (i > a ? gap : 0); return t; }
    for (;;) { W = ws.map(function (w) { return wid10(w, fs); }); if (sum(0, n) <= maxW) { lines = [[0, n]]; break; } best = 0; for (k = 1; k < n; k++) if (!best || Math.max(sum(0, k), sum(k, n)) < Math.max(sum(0, best), sum(best, n))) best = k; if (best && Math.max(sum(0, best), sum(best, n)) <= maxW) { lines = [[0, best], [best, n]]; break; } fs *= 0.93; }
    var out = [], H = fs * (lh || 2.05); lines.forEach(function (l, j) { var x = cx - sum(l[0], l[1]) / 2, y = cy + (j - (lines.length - 1) / 2) * H; for (var i = l[0]; i < l[1]; i++) { out[i] = { x: x + W[i] / 2, y: y, w: W[i], fs: fs, line: j }; x += W[i] + gap; } });
    return out;
  }
  // the inside of one word tile. st: "" plain | "on" lit | "star" | "help" | "bad" | "ask" (the word in question)
  function face10(t, p, st) {
    var w = p.w, h = p.fs * 1.55, C = { "": ["#FFF9E6", "#1E2A4A", "#1E2A4A"], on: ["#FFE68A", "#C97A00", "#1E2A4A"], star: ["#FFD84D", "#C97A00", "#1E2A4A"], help: ["#BFE0FF", "#2F6FD6", "#1D3F86"], bad: ["#C9D2DE", "#5B6B86", "#4A5878"], ask: ["#fff", "#7A4FD8", "#4B2C9A"] }[st || ""], a = "", b = "";
    if (st === "star") {
      a = '<path d="M' + -w * 0.22 + " " + h / 2 + " v13 h-7 M" + w * 0.22 + " " + h / 2 + ' v13 h7" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      b = '<g transform="translate(0 ' + (-h / 2 - 5) + ')"><g class="shd10"><path d="M-22 -6 H22" stroke="#1E2A4A" stroke-width="4"/><path d="M-20 -7 H-2 V1 Q-4 8 -11 8 Q-19 8 -20 1Z M2 -7 H20 V1 Q19 8 11 8 Q4 8 2 1Z" fill="#1E2A4A"/><path d="M-16 -3 l5 0 M6 -3 l5 0" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g></g>';
    } else if (st === "help") {
      a = '<path d="M' + -w * 0.2 + " " + h / 2 + " v9 M" + w * 0.2 + " " + h / 2 + ' v9" stroke="#1D3F86" stroke-width="4" stroke-linecap="round"/><path d="M' + -w / 2 + " 5 h-7 M" + w / 2 + ' 5 h7" stroke="#1D3F86" stroke-width="5" stroke-linecap="round"/>';
      b = '<g transform="translate(0 ' + (-h / 2 - 1) + ')"><circle cx="-7" r="5" fill="#fff" stroke="#1D3F86" stroke-width="2"/><circle cx="7" r="5" fill="#fff" stroke="#1D3F86" stroke-width="2"/><circle cx="-7" cy="1" r="2" fill="#1E2A4A"/><circle cx="7" cy="1" r="2" fill="#1E2A4A"/></g>';
    } else if (st === "bad") b = '<g fill="#8A97AD" stroke="#5B6B86" stroke-width="2"><circle class="flt" cx="-6" cy="' + (-h / 2 - 8) + '" r="7"/><circle class="flt" style="animation-delay:.4s" cx="7" cy="' + (-h / 2 - 18) + '" r="9"/></g>';
    return a + '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="' + p.fs * 0.32 + '" fill="' + C[0] + '" stroke="' + C[1] + '" stroke-width="3.5"/>' + tt9(t, 0, p.fs * 0.35, p.fs.toFixed(1), C[2], 700) + b;
  }
  function word10(id, t, p, st, cl) { return '<g id="' + id + '" class="mv tw10 ' + (cl || "") + '" data-w="' + t + '" style="transform:translate(' + p.x.toFixed(1) + "px," + p.y.toFixed(1) + 'px)"><g id="' + id + 'b">' + face10(t, p, st) + "</g></g>"; }
  function row10(pre, ws, L, st, cl) { return ws.map(function (t, i) { return word10(pre + i, t, L[i], st, cl); }).join(""); }
  function wset10(id, t, p, st, anim) { var e = tel9(id + "b"); if (!e) return; e.innerHTML = '<g class="' + (anim || (st === "star" || st === "on" ? "grw10" : st === "help" ? "shk10" : st === "bad" ? "jit10" : "")) + '">' + face10(t, p, st) + "</g>"; }
  // the sign with bulbs all round; on = lit
  function bulbs10(x, y, w, h, on) { var o = "", n = Math.round(w / 26), m = Math.max(1, Math.round(h / 26)), i, c = 0; function b(a, d) { o += '<circle class="blb" cx="' + a.toFixed(1) + '" cy="' + d.toFixed(1) + '" r="5" style="animation-delay:' + (c++ % 2 ? 0.4 : 0) + 's"/>'; } for (i = 0; i <= n; i++) { b(x + w * i / n, y); b(x + w * i / n, y + h); } for (i = 1; i < m; i++) { b(x, y + h * i / m); b(x + w, y + h * i / m); } return o; }
  function marq10(id, x, y, w, h, on) { return '<g id="' + id + '" class="mrq10' + (on ? " lit" : "") + '"><rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="16" fill="#C23A4B" stroke="#7A1F2C" stroke-width="4"/><rect class="mrf" x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="9"/>' + bulbs10(x, y, w, h) + "</g>"; }
  // the street at night with the Movie House. The sign hangs at y 34-150; the ground is y = 300. o.sign: words area drawn by marq10("mq", ...)
  function street10(o) {
    o = o || {}; var h = '<rect width="600" height="330" fill="#26346B"/>', i;
    for (i = 0; i < 12; i++) h += '<circle cx="' + (14 + i * 52) + '" cy="' + (12 + (i * 29) % 40) + '" r="2.4" fill="#FFE68A"/>';
    h += '<path d="M0 140 H54 V96 H92 V300 H0Z M600 120 H560 V84 H512 V300 H600Z" fill="#33437F"/><g fill="#FFD84D">' + [[14, 160], [38, 160], [64, 122], [14, 196], [64, 160], [530, 106], [566, 142], [530, 142], [580, 178]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="12" height="15"/>'; }).join("") + "</g>";
    h += '<rect x="72" y="120" width="456" height="180" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4"/><path d="M72 158 H528" stroke="#4B2C9A" stroke-width="4"/><rect x="0" y="298" width="600" height="32" fill="#4A5578"/><rect x="0" y="296" width="600" height="5" fill="#8A97AD"/>';
    // two poster frames and the door
    h += '<g id="door10"><rect x="246" y="196" width="108" height="102" fill="#3A2A6B" stroke="#FFD84D" stroke-width="5"/><path d="M300 198 V298" stroke="#FFD84D" stroke-width="4"/><circle cx="290" cy="250" r="4" fill="#FFD84D"/><circle cx="310" cy="250" r="4" fill="#FFD84D"/></g><path d="M252 298 H348 L372 330 H228Z" fill="#E5533D"/>';
    return h;
  }
  // inside: curtains left and right, wooden stage with the red carpet; ground y = 296
  function hall10() { return '<rect width="600" height="330" fill="#3A2A6B"/><rect y="262" width="600" height="68" fill="#C98F4B"/><path d="M0 262 H600" stroke="#8A5A20" stroke-width="4"/><path d="M0 0 H72 Q60 130 0 262Z M600 0 H528 Q540 130 600 262Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M22 0 Q22 120 0 210 M48 0 Q42 120 8 240 M578 0 Q578 120 600 210 M552 0 Q558 120 592 240" stroke="#7A1F2C" stroke-width="3" fill="none"/><path d="M0 0 H600 V18 ' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return "q-30 22 -60 0"; }).join(" ") + 'Z" fill="#E5533D" stroke="#7A1F2C" stroke-width="3"/>'; }
  // the screen: curtains that open. x = middle, y = top; open10(id) opens them. The frame is 230 x 150 at s = 1
  function screen10(id, x, y, s, k, open) { return '<g id="' + id + '" class="scn10' + (open ? " opn" : "") + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-116" y="-2" width="232" height="154" rx="8" fill="#1E2A4A" stroke="#FFD84D" stroke-width="5"/><g id="' + id + 'p">' + (k ? pic9(id + "q", 0, 131, 1.12, k) : "") + '</g><clipPath id="' + id + 'k"><rect x="-109" y="5" width="218" height="140"/></clipPath><g clip-path="url(#' + id + 'k)"><g class="cul"><path d="M-110 4 H1 V146 H-110Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M-84 4 V146 M-56 4 V146 M-28 4 V146" stroke="#7A1F2C" stroke-width="3"/></g><g class="cur"><path d="M-1 4 H110 V146 H-1Z" fill="#C23A4B" stroke="#7A1F2C" stroke-width="3"/><path d="M84 4 V146 M56 4 V146 M28 4 V146" stroke="#7A1F2C" stroke-width="3"/></g></g></g>'; }
  function open10(id, on) { var e = tel9(id); if (e) e.classList.toggle("opn", on !== false); }
  function film10(id, k) { var e = tel9(id + "p"); if (e) e.innerHTML = k ? pic9(id + "q", 0, 131, 1.12, k) : ""; }
  // a paper poster; x = middle, y = top, 190 x 236 at s = 1; the title words are drawn by the page (row10) in the strip y 14-76
  function poster10(id, x, y, s, k) { return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><rect x="-122" y="0" width="244" height="232" rx="8" fill="#FFF1C7" stroke="#8A5A20" stroke-width="4"/><circle cy="9" r="5" fill="#E5533D"/>' + (k ? pic9(id + "q", 0, 206, 1.08, k) : "") + "</g>"; }
  // the electric lever; class "dwn" pulls it
  function lever10(id, x, y) { return '<g id="' + id + '" class="lvr10" transform="translate(' + x + " " + y + ')"><rect x="-24" y="-46" width="48" height="62" rx="9" fill="#5B6B86" stroke="#1E2A4A" stroke-width="3.5"/><rect x="-5" y="-36" width="10" height="42" rx="5" fill="#1E2A4A"/><g class="arm"><path d="M0 -14 L0 -46" stroke="#C9D2DE" stroke-width="8" stroke-linecap="round"/><circle cy="-52" r="13" fill="#E5533D" stroke="#A32A18" stroke-width="3"/></g><path d="M-3 8 L-8 16 H0 L-3 24" stroke="#FFD84D" stroke-width="3" fill="none"/></g>'; }
  // the magic step at both ends of the line: whoever stands on it grows
  function step10(id, x, y, w) { w = w || 76; return '<g id="' + id + '" class="stp10" transform="translate(' + x + " " + y + ')"><rect x="' + -w / 2 + '" y="0" width="' + w + '" height="24" rx="6" fill="#2FB36B" stroke="#16733F" stroke-width="3.5"/><path d="M-9 17 L0 7 L9 17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
  // a ray of light (solid pale yellow, drawn behind the word)
  function spot10(id, x, y, w, c) { return '<g id="' + id + '" class="pop"><path d="M' + (x - 9) + " 0 H" + (x + 9) + " L" + (x + w / 2) + " " + y + " H" + (x - w / 2) + 'Z" fill="' + (c || "#6B5A9E") + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="9" fill="#FFE68A"/></g>'; }
  function usher10(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-16" y="-17" width="32" height="17" rx="4" fill="#E5533D" stroke="#7A1F2C" stroke-width="2.5"/><path d="M-16 -5 H16" stroke="#FFD84D" stroke-width="4"/><circle cy="-19" r="3.5" fill="#FFD84D" stroke="#C99A00" stroke-width="1.5"/></g>'; }
  // Mo in the usher's hat; feet at (0, 0)
  function mou10(s) { return '<g transform="scale(' + (s || 1) + ')">' + mo(0, 0, 1) + usher10(0, -88, 1.1) + "</g>"; }
  // the clapperboard; class "clp" snaps it
  function clap10(id, x, y, s, t) { return '<g id="' + id + '" class="cpb10" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><rect x="-46" y="-26" width="92" height="56" rx="5" fill="#1E2A4A" stroke="#fff" stroke-width="3"/>' + tt9(t || "Action!", 0, 10, 20, "#FFD84D", 800) + '<g class="arm"><path d="M-46 -28 H46 V-42 H-46Z" fill="#fff" stroke="#1E2A4A" stroke-width="3"/><path d="M-40 -28 l10 -14 h14 l-10 14Z M-10 -28 l10 -14 h14 l-10 14Z M20 -28 l10 -14 h12 l-8 14Z" fill="#1E2A4A"/></g></g>'; }
  function popcorn10(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><g fill="#FFF1C7" stroke="#C99A00" stroke-width="2"><circle cx="-13" cy="-42" r="9"/><circle cx="0" cy="-49" r="10"/><circle cx="13" cy="-42" r="9"/></g><path d="M-22 -38 H22 L15 0 H-15Z" fill="#fff" stroke="#A32A18" stroke-width="3" stroke-linejoin="round"/><path d="M-13 -37 l3 36 M0 -37 V-1 M13 -37 l-3 36" stroke="#E5533D" stroke-width="6"/></g>'; }
