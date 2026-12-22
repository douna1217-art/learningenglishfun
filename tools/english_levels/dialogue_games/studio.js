  /* ===================== Bolt's Comic Studio: shared by the lesson and the games =====================
     Dialogue = the words that somebody says. dlg13({sp, p, vb, who, f}) knows the rules:
     f = 0  “Speech,” said Mo.   (. becomes a comma inside the marks; ? and ! stay and there is no comma)
     f = 1  Mo said, “Speech.”   (comma after the talking word; the speech starts with a capital and keeps its own end mark)
     → { ws: [{ t, k: "sp"|"tg", a: mark after the word }], s0, s1: first and last word of the speech, full }.
     Before an answer the speech and the tag look the same. */
  function up13(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function dlg13(o) {
    var sp = up13(o.sp).split(" "), who = o.who, tg = o.f ? (up13(who) + " " + o.vb).split(" ") : (o.vb + " " + who).split(" "), W = [], m = o.p || ".";
    function put(a, k, end) { a.forEach(function (t, i) { W.push({ t: t, k: k, a: i === a.length - 1 ? end : "" }); }); }
    if (o.f) { put(tg, "tg", ","); put(sp, "sp", m); } else { put(sp, "sp", m === "." ? "," : m); put(tg, "tg", "."); }
    var s0 = o.f ? tg.length : 0; return { ws: W, s0: s0, s1: s0 + sp.length - 1, full: text13(W, s0, s0 + sp.length - 1) };
  }
  function text13(W, a, b) { return W.map(function (w, i) { return (i === a ? "“" : "") + w.t + w.a + (i === b ? "”" : ""); }).join(" "); }
  function wid13(t, fs) { var w = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charAt(i); w += /[mwMW]/.test(c) ? 0.86 : /[ilItf.,'r!]/.test(c) ? 0.38 : /[A-Z0-9]/.test(c) ? 0.66 : 0.55; } return w * fs; }
  // the sentence on one or two lines; every gap is equally wide, so nothing gives the answer away. returns [{x, y, w, l, r}] (middle, width, left and right edge), fs, rows
  function flow13(W, cx, y, maxW, fs, gap, lh) {
    gap = gap || 30; lh = lh || 58; var n = W.length, w, k, b, rows;
    function sum(a, c) { var t = 0; for (var i = a; i < c; i++) t += w[i] + (i > a ? gap : 0); return t; }
    for (;;) { w = W.map(function (q) { return wid13(q.t + (q.a || ""), fs); }); if (sum(0, n) <= maxW) { rows = [[0, n]]; break; } b = 1; for (k = 1; k < n; k++) if (Math.max(sum(0, k), sum(k, n)) < Math.max(sum(0, b), sum(b, n))) b = k; if (Math.max(sum(0, b), sum(b, n)) <= maxW) { rows = [[0, b], [b, n]]; break; } fs *= 0.96; }
    var P = []; rows.forEach(function (r, j) { var x = cx - sum(r[0], r[1]) / 2, yy = y + (j - (rows.length - 1) / 2) * lh; for (var i = r[0]; i < r[1]; i++) { P[i] = { x: x + w[i] / 2, y: yy, w: w[i], l: x, r: x + w[i], row: j }; x += w[i] + gap; } });
    return { p: P, fs: fs, rows: rows };
  }
  function txt13(id, t, p, fs, col, cl) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + p.x.toFixed(1) + "px," + p.y.toFixed(1) + 'px)"><g id="' + id + 'b">' + tt9(t, 0, fs * 0.35, fs.toFixed(1), col || "#1E2A4A", 700) + "</g></g>"; }
  // the paper strip that holds a sentence
  function strip13(y, h, x, w) { x = x == null ? 8 : x; w = w || 584; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>'; }
  // the rubber band: a yellow ribbon behind the words a..b, one piece per line
  function band13(id, F, a, b, col) { var h = "", j; F.rows.forEach(function (r) { var i0 = Math.max(a, r[0]), i1 = Math.min(b, r[1] - 1); if (i0 > i1) return; h += '<rect x="' + (F.p[i0].l - 7) + '" y="' + (F.p[i0].y - F.fs * 0.78) + '" width="' + (F.p[i1].r - F.p[i0].l + 14) + '" height="' + F.fs * 1.56 + '" rx="' + F.fs * 0.45 + '" fill="' + (col || "#FFE68A") + '" stroke="#F2A81D" stroke-width="3"/>'; }); return '<g id="' + id + '">' + h + "</g>"; }

  // the Quote Twins. side "l" = “ (stands before the first spoken word), "r" = ” (after the last one). (0, 0) = middle; about 34 wide and 34 high at s = 1. mood "" | "o" | "z"
  function twin13(side, s, mood) {
    var L = side === "l", b = "M10 -4 A10 10 0 1 0 1 6 Q2 13 -6 19 Q11 16 10 -4Z", c = L ? ["#FF8A3C", "#B8500A"] : ["#F2558A", "#A81F52"];
    function one(x) { return '<path transform="translate(' + x + ' 0)' + (L ? " rotate(180 0 4)" : "") + '" d="' + b + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.6" stroke-linejoin="round"/>'; }
    var ey = L ? 12 : -4;
    function eye(x) { return mood === "z" ? '<path d="M' + (x - 3) + " " + ey + ' h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' : '<circle cx="' + x + '" cy="' + ey + '" r="4.3" fill="#fff"/><circle cx="' + (x + (L ? 1 : -1)) + '" cy="' + (ey + 0.6) + '" r="2.1" fill="#1E2A4A"/>'; }
    return '<g transform="scale(' + (s || 1) + ')">' + one(-11) + one(11) + eye(-11) + eye(11) + (mood === "o" ? '<ellipse cy="' + (ey + 6) + '" rx="2.6" ry="3.4" fill="' + c[1] + '"/>' : '<path d="M-5 ' + (ey + 4) + ' q5 6 10 0" stroke="' + c[1] + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>') + "</g>";
  }
  function twinAt13(id, side, x, y, s, cl, mood) { return '<g id="' + id + '" class="mv ' + (cl || "") + '" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + twin13(side, s, mood) + '</g><rect x="-26" y="-32" width="52" height="72" fill="#fff" fill-opacity="0"/></g>'; }

  // the Mute Monster: a round purple fellow who swallows voices. feet at (0, 0), about 110 wide and 104 high at s = 1. o.open = big mouth, o.n = voices (notes) in the belly
  function gulp13(id, x, y, s, o) {
    o = o || {}; var n = o.n == null ? 3 : o.n, i, nt = ""; for (i = 0; i < n; i++) nt += '<g class="flt13" style="animation-delay:' + i * 0.35 + 's">' + tt9(["♪", "♫", "♪", "♫", "♪"][i % 5], [-16, 12, -2, -28, 26][i % 5], [-22, -26, -10, -12, -10][i % 5], 19, ["#FFD84D", "#7DE0F2", "#FF9BB3", "#B9F29A", "#fff"][i % 5], 800) + "</g>"; 
    return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><g transform="scale(' + (s || 1) + ')"><path d="M-30 -92 Q-40 -112 -50 -104 M30 -92 Q40 -112 50 -104" stroke="#5B2F9E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-51" cy="-103" r="6" fill="#FFD84D" stroke="#C97A00" stroke-width="2"/><circle cx="51" cy="-103" r="6" fill="#FFD84D" stroke="#C97A00" stroke-width="2"/><ellipse cx="-24" cy="-3" rx="16" ry="7" fill="#5B2F9E"/><ellipse cx="24" cy="-3" rx="16" ry="7" fill="#5B2F9E"/>' +
      '<path d="M0 -100 C46 -100 58 -62 54 -36 C50 -8 26 -3 0 -3 C-26 -3 -50 -8 -54 -36 C-58 -62 -46 -100 0 -100Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="4"/><ellipse cy="-22" rx="38" ry="19" fill="#4B2C9A"/>' + nt +
      '<circle cx="-15" cy="-74" r="12" fill="#fff"/><circle cx="15" cy="-74" r="12" fill="#fff"/><circle cx="-12" cy="-72" r="5.5" fill="#1E2A4A"/><circle cx="12" cy="-72" r="5.5" fill="#1E2A4A"/>' + (o.open ? '<ellipse cy="-50" rx="15" ry="11" fill="#2B1D52" stroke="#4B2C9A" stroke-width="3"/><path d="M-9 -44 q9 -7 18 0 q-9 7 -18 0Z" fill="#F2558A"/>' : '<path d="M-20 -52 H20" stroke="#2B1D52" stroke-width="5" stroke-linecap="round"/><path d="M-14 -57 v10 M-5 -57 v10 M5 -57 v10 M14 -57 v10" stroke="#C9D2DE" stroke-width="3" stroke-linecap="round"/>') + "</g></g></g>";
  }
  // the voice dial. v = "mouse" | "giant" | "robot" | "" ; (0, 0) = middle, 92 wide at s = 1
  var VO13 = { mouse: ["mouse", "小老鼠声", -52], giant: ["giant", "巨人声", 0], robot: ["robot", "机器人声", 52] };
  function dial13(id, x, y, s, v) {
    function pic(k, a) { var r = a * Math.PI / 180, X = Math.sin(r) * 46, Y = -Math.cos(r) * 46, on = v === k; return '<g transform="translate(' + X.toFixed(1) + " " + Y.toFixed(1) + ')"><circle r="15" fill="' + (on ? "#FFD84D" : "#fff") + '" stroke="' + (on ? "#C97A00" : "#5B6B86") + '" stroke-width="3"/>' + (k === "mouse" ? '<circle cx="-6" cy="-6" r="4.5" fill="#B9C0CC"/><circle cx="6" cy="-6" r="4.5" fill="#B9C0CC"/><circle cy="1" r="7" fill="#B9C0CC"/><circle cx="-2.5" r="1.3" fill="#1E2A4A"/><circle cx="2.5" r="1.3" fill="#1E2A4A"/><circle cy="4" r="1.6" fill="#F2558A"/>' : k === "giant" ? '<path d="M-10 9 L-2 -9 L3 1 L6 -4 L11 9Z" fill="#5DB56A" stroke="#2E7D3B" stroke-width="2" stroke-linejoin="round"/>' : '<rect x="-8" y="-5" width="16" height="13" rx="3" fill="#5FD0C5" stroke="#1D6F68" stroke-width="2"/><path d="M0 -5 V-10" stroke="#1D6F68" stroke-width="2"/><circle cx="-3" cy="1" r="1.8" fill="#1E2A4A"/><circle cx="3" cy="1" r="1.8" fill="#1E2A4A"/>') + "</g>"; }
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M-66 24 Q-70 -66 0 -68 Q70 -66 66 24 Q66 32 56 32 H-56 Q-66 32 -66 24Z" fill="#33437F" stroke="#1E2A4A" stroke-width="4"/>' + pic("mouse", -52) + pic("giant", 0) + pic("robot", 52) + '<circle r="22" cy="4" fill="#E5533D" stroke="#7A1F2C" stroke-width="4"/><g class="ndl13" style="transform:rotate(' + (v ? VO13[v][2] : 0) + 'deg)"><path d="M0 0 V-15" stroke="#fff" stroke-width="6" stroke-linecap="round" transform="translate(0 4)"/></g></g>';
  }
  // a speech bubble; (x, y) = top left; tx, ty = tip of the tail
  function bub13(id, x, y, w, h, tx, ty, inside, cl) { var c = Math.max(x + 26, Math.min(x + w - 26, tx)), dn = ty > y + h / 2; return '<g id="' + id + '" class="' + (cl || "") + '"><g id="' + id + 'b"><path d="M' + (c - 13) + " " + (dn ? y + h - 3 : y + 3) + " L" + tx + " " + ty + " L" + (c + 13) + " " + (dn ? y + h - 3 : y + 3) + '" fill="#fff" stroke="#1E2A4A" stroke-width="4" stroke-linejoin="round"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(26, h / 2) + '" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M' + (c - 11) + " " + (dn ? y + h - 4 : y + 4) + " H" + (c + 11) + '" stroke="#fff" stroke-width="7"/>' + (inside || "") + "</g></g>"; }
  // comic page behind everything: coloured rays and solid dots
  function page13(c) { c = c || ["#7DD3F5", "#5CC3EC", "#A6E3FA"]; var h = '<rect width="600" height="330" fill="' + c[0] + '"/>', i, a, b, j; for (i = 0; i < 18; i += 2) { a = i * Math.PI / 9; b = (i + 1) * Math.PI / 9; h += '<path d="M300 200 L' + (300 + Math.cos(a) * 600).toFixed(0) + " " + (200 + Math.sin(a) * 600).toFixed(0) + " L" + (300 + Math.cos(b) * 600).toFixed(0) + " " + (200 + Math.sin(b) * 600).toFixed(0) + 'Z" fill="' + c[1] + '"/>'; } for (i = 0; i < 9; i++) for (j = 0; j < 4; j++) h += '<circle cx="' + (12 + i * 17 + (j % 2) * 8) + '" cy="' + (318 - j * 14) + '" r="' + (5 - j) + '" fill="' + c[2] + '"/><circle cx="' + (588 - i * 17 - (j % 2) * 8) + '" cy="' + (318 - j * 14) + '" r="' + (5 - j) + '" fill="' + c[2] + '"/>'; return h; }
  // a comic panel; place = key of back9 ("park", "room", "night" ...). inside is drawn with the ground at y + h - 16
  function panel13(id, x, y, w, h, place, inside) { var k = Math.max(w / 198, h / 112); return '<g id="' + id + '"><clipPath id="' + id + 'k"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/></clipPath><g clip-path="url(#' + id + 'k)"><g transform="translate(' + (x + w / 2) + " " + (y + h - 16 * k) + ") scale(" + k + ')">' + back9(place || "park") + '</g><g id="' + id + 'i">' + (inside || "") + '</g></g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="none" stroke="#1E2A4A" stroke-width="5"/></g>'; }
  // the slingshot, posts at (-24, -60) and (24, -60), foot at (0, 0); the bands are drawn by bands13
  function sling13(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 0 V-26 Q-24 -32 -24 -58 M0 -26 Q24 -32 24 -58" stroke="#5B3A1E" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M0 0 V-26 Q-24 -32 -24 -58 M0 -26 Q24 -32 24 -58" stroke="#B9813F" stroke-width="10" fill="none" stroke-linecap="round"/></g>'; }
  function bands13(x, y, s, bx, by) { return '<path d="M' + (x - 24 * s) + " " + (y - 58 * s) + " L" + (bx - 12) + " " + by + " L" + (bx + 12) + " " + by + " L" + (x + 24 * s) + " " + (y - 58 * s) + '" stroke="#C23A4B" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'; }
  // a mark in a ball: , . ? ! (all balls look the same)
  function ball13(m, s) { return '<g transform="scale(' + (s || 1) + ')"><circle r="24" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' + (m === "," ? '<path d="M7 -2 A7.5 7.5 0 1 0 0 6 Q0 12 -6 17 Q9 14 7 -2Z" fill="#1E2A4A"/>' : m === "." ? '<circle cy="4" r="7.5" fill="#1E2A4A"/>' : tt9(m, 0, 14, 40, "#1E2A4A", 800)) + "</g>"; }
  function mic13(x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')"><path d="M0 0 V-56 M-20 0 H20" stroke="#5B6B86" stroke-width="6" stroke-linecap="round"/><rect x="-13" y="-94" width="26" height="42" rx="13" fill="#C9D2DE" stroke="#1E2A4A" stroke-width="3.5"/><path d="M-12 -80 H12 M-12 -70 H12" stroke="#1E2A4A" stroke-width="2.5"/></g>'; }
  // one mark (or letter) of a written sentence lights up: a yellow spot with a red ring behind it, the mark itself big and red. t = the <text>, i = which letter of it
  function lamp13(t, i) {
    var c = t.textContent.charAt(i), p, w, fs, a, b, up; try { p = t.getStartPositionOfChar(i); w = t.getEndPositionOfChar(i).x - p.x; } catch (e) { return null; }
    fs = parseFloat(t.getAttribute("font-size")) || 30; if (/[“”]/.test(c) && t.querySelector("tspan")) fs *= 1.3; up = /[?!]/.test(c) ? 0.34 : /[A-Za-z]/.test(c) ? 0.35 : /[“”]/.test(c) ? 0.55 : c === "." ? 0.09 : 0.02;
    var x = p.x + w / 2, low = c === "," || c === ".", y = p.y - fs * up + (low ? fs * 0.16 : 0), r = fs * (low ? 0.5 : /[“”]/.test(c) ? 0.46 : 0.6), k = low ? 2 : /[“”]/.test(c) ? 1.2 : 1.2;
    a = document.createElementNS("http://www.w3.org/2000/svg", "g"); a.setAttribute("class", "lamp13"); a.innerHTML = '<circle class="lmp13" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFEB3B" stroke="#E5533D" stroke-width="' + Math.max(2.5, fs * 0.1).toFixed(1) + '"/>';
    b = document.createElementNS("http://www.w3.org/2000/svg", "g"); b.setAttribute("class", "lamp13"); b.innerHTML = '<g class="lmp13">' + tt9(c, x, (y + fs * up * k).toFixed(1), (fs * k).toFixed(1), "#D3221B", 800) + "</g>";
    t.parentNode.insertBefore(a, t); t.parentNode.insertBefore(b, t.nextSibling); return [a, b];
  }
  function lampsOff13() { Array.prototype.slice.call(document.querySelectorAll(".lamp13")).forEach(function (e) { e.parentNode.removeChild(e); }); Array.prototype.forEach.call(document.querySelectorAll(".lmpT13,.lmpH13"), function (e) { e.classList.remove("lmpT13", "lmpH13"); }); }
