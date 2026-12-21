  /* ===================== Level 6 pictures ===================== */
  var MIA = { girl: 1, shirt: "#7A4FD8", hair: "#2B1B0E" }, BEN = { shirt: "#2F6FD6", hair: "#2B1B0E", pants: "#3E5C99" };
  var KID6 = { Kim: KIM, Mia: MIA, Ben: BEN };
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function txt(x, y, fs, col, t, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" font-size="' + fs + '" font-weight="700" fill="' + col + '" ' + F + ">" + t + "</text>"; }
  function sleepCat() { return '<ellipse cx="0" cy="-13" rx="27" ry="14" fill="#F4A340"/><path d="M24 -10 Q34 4 4 -1" stroke="#E08A2E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-32 -22 L-30 -38 L-20 -30Z M-14 -31 L-6 -39 L-5 -24Z" fill="#E08A2E"/><circle cx="-19" cy="-18" r="14" fill="#F9B75E"/><path d="M-28 -18 q3 3 6 0 M-17 -18 q3 3 6 0" stroke="#1E2A4A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-20 -13 l-2 3 h4Z" fill="#E5533D"/>'; }
  function apple6() { return '<circle cy="-12" r="12" fill="#E5533D"/><path d="M0 -22 q2 -7 6 -7" stroke="#5B3A1E" stroke-width="2.5" fill="none"/><ellipse cx="7" cy="-26" rx="5" ry="2.5" fill="#4FBF7A"/>'; }
  function cake6() { return '<rect x="-34" y="-5" width="68" height="6" rx="3" fill="#8FA3C0"/><rect x="-30" y="-36" width="60" height="31" rx="5" fill="#F7B6C8"/><rect x="-21" y="-62" width="42" height="26" rx="5" fill="#FF8FB1"/><path d="M-30 -27 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="-2.5" y="-76" width="5" height="14" fill="#4FA3E8"/><path d="M0 -86 q5 6 0 10 q-5 -4 0 -10Z" fill="#FFB020"/>'; }
  function kite6(hx, hy, x, y, c, d) { return '<path d="M' + hx + " " + hy + " Q" + (hx + 16) + " " + ((hy + y) / 2 + 14) + " " + x + " " + (y + 20) + '" stroke="#5B6B86" stroke-width="1.8" fill="none"/><path d="M' + x + " " + (y - 20) + " l16 18 -16 22 -16 -22Z" + '" fill="' + (c || "#E5533D") + '" stroke="' + (d || "#A32A18") + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + x + " " + (y - 20) + " v40 M" + (x - 16) + " " + (y - 2) + ' h32" stroke="' + (d || "#A32A18") + '" stroke-width="1.8"/>'; }
  function school6() { return '<rect x="-30" y="-52" width="60" height="52" fill="#FFE7B0" stroke="#C97A00" stroke-width="2.5"/><path d="M-37 -50 L0 -78 L37 -50Z" fill="#E5533D" stroke="#A32A18" stroke-width="2.5" stroke-linejoin="round"/><rect x="-8" y="-22" width="16" height="22" fill="#A86F36"/><rect x="-24" y="-42" width="12" height="11" fill="#CFEFFF"/><rect x="12" y="-42" width="12" height="11" fill="#CFEFFF"/>' + txt(0, -54, 9, "#fff", "SCHOOL"); }
  function slide6() { return '<path d="M-18 0 V-58 M-4 0 V-58" stroke="#5B6B86" stroke-width="4"/><path d="M-18 -14 h14 M-18 -28 h14 M-18 -42 h14" stroke="#5B6B86" stroke-width="3"/><path d="M-6 -58 Q14 -50 22 -22 Q26 -6 42 -5" stroke="#FFB020" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="-62" width="22" height="7" rx="3" fill="#E5533D"/>'; }
  function hat6() { return '<ellipse cx="0" cy="0" rx="20" ry="5" fill="#7A4FD8"/><path d="M-12 0 q0 -20 12 -20 q12 0 12 20Z" fill="#7A4FD8"/><rect x="-12" y="-7" width="24" height="4" fill="#FFD84D"/>'; }
  function bub6(x, y, t) { return '<g class="pop"><path d="M' + (x - 6) + " " + (y + 9) + " l5 13 7 -13Z" + '" fill="#fff" stroke="#1E2A4A" stroke-width="2.5" stroke-linejoin="round"/><rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="25" rx="11" fill="#fff" stroke="#1E2A4A" stroke-width="2.5"/><rect x="' + (x - 4.5) + '" y="' + (y + 6) + '" width="8.5" height="3.4" fill="#fff"/>' + txt(x, y + 5, 16, "#1E2A4A", t) + "</g>"; }
  function mud6() { return '<g fill="#7A4A1A"><circle cx="-16" cy="-24" r="6"/><circle cx="2" cy="-18" r="7"/><circle cx="12" cy="-29" r="5"/><circle cx="30" cy="-38" r="4.5"/><circle cx="18" cy="-5" r="4"/></g>'; }
  // who is in the picture: [{k, n}] one entry for every person or animal
  function crowd(it) { var out = []; it.who.split("+").forEach(function (p) { var a = p.split(":"), n = +(a[1] || 1); for (var i = 0; i < n; i++) out.push(a[0]); }); return out; }
  var ACT6 = { jump: "jump6", dance: "dnc", hop: "jump6", run: "run6", walk: "walk6", bob: "walk6" };
  function animal6(k, it, i) {
    if (k === "dog") return gAt(0, 0, it.who === "dog:3" ? 0.61 : 0.72, dog("an" + i, 0, 0, 1) + (it.act === "mud" ? mud6() : ""));
    if (k === "cat") return it.act === "sleep" ? sleepCat() : gAt(0, 0, 0.9, kitten("an" + i, 0, 0, 1));
    if (k === "bird") return gAt(0, -14, 1.15, bird("an" + i, 0, 0)) + '<path d="M-3 -2 v3 M4 -2 v3" stroke="#FFB020" stroke-width="3"/>';
    if (k === "frog") return frog(0, 0, 1, false) + (it.act === "hat" ? gAt(0, -37, 0.95, hat6()) : "");
    if (k === "duck") return duck(0, 0, 1);
    if (k === "apple") return apple6();
    if (k === "cake") return gAt(0, 0, 1.25, cake6());
    return "";
  }
  function top6(k, it) { return KID6[k] ? 80 : k === "dog" ? 42 : k === "bird" ? 38 : k === "cake" ? 105 : k === "frog" ? (it.act === "hat" ? 62 : 44) : k === "duck" ? 44 : k === "cat" ? (it.act === "sleep" ? 40 : 54) : 34; }
  // the people and animals of an item, standing on y = 0 around x = 0
  function figs(it) {
    var c = crowd(it), n = c.length, side = it.prop === "school" || it.prop === "slide", h = "", X = [];
    c.forEach(function (k, i) {
      var gap = KID6[k] ? 50 : k === "apple" ? 30 : 56, x = (i - (n - 1) / 2) * gap - (side ? 26 : it.prop === "kite" || it.prop === "ball" ? 18 : it.act === "kick" ? 30 : 0), g = "";
      X.push(x);
      if (k === "kite") { h += kite6(x, 0, x, -50, "#E5533D", "#A32A18").replace(/^<path[^>]*>/, '<path d="M' + x + ' -30 q10 14 0 26 q-8 10 2 18" stroke="#5B6B86" stroke-width="2.5" fill="none"/>'); return; }
      if (KID6[k]) { var o = {}, p; for (p in KID6[k]) o[p] = KID6[k][p]; if (it.act === "sad") o.sad = 1; g = kid("fk" + i, 0, 0, 0.66, o); if (it.act === "walk") g = g.replace('class="kid"', 'class="kid walking"'); if (it.act === "kick") g = g.replace('class="kid"', 'class="kid kickl"'); }
      else g = animal6(k, it, i);
      var m = ACT6[it.act]; if (KID6[k] && it.act === "walk") m = "";
      h += '<g class="fig6" data-i="' + i + '" transform="translate(' + x.toFixed(1) + " " + (it.act === "swim" ? 24 : 0) + ')"><g class="fg6 ' + (m || "") + '" style="animation-delay:' + (i * -0.22) + 's">' + g + "</g></g>";
    });
    var last = X[n - 1];
    if (it.act === "kick") h += '<g class="ballk"><circle cx="' + (last + 34) + '" cy="-10" r="10" fill="#E5533D"/><path d="M' + (last + 24) + ' -10 h20" stroke="#fff" stroke-width="3"/></g>';
    if (it.act === "sing") c.forEach(function (k, i) { h += '<text class="flt" x="' + (X[i] + 20) + '" y="-46" font-size="20" fill="#7A4FD8" style="animation-delay:' + i * 0.5 + 's">♪</text>'; });
    if (it.act === "sleep") c.forEach(function (k, i) { h += '<text class="flt" x="' + (X[i] - 6) + '" y="-46" font-size="19" font-weight="700" fill="#7A4FD8" style="animation-delay:' + i * 0.5 + 's">z</text>'; });
    if (it.prop === "kite") h += kite6(last + 14, -32, last + 46, -76);
    if (it.prop === "ball") h += '<circle cx="' + (last + 24) + '" cy="-32" r="12" fill="#E5533D"/><path d="M' + (last + 12) + ' -32 h24" stroke="#fff" stroke-width="3.5"/>';
    if (it.prop === "rain") [-74, -46, -16, 14, 44, 72].forEach(function (x, i) { h += '<path class="rain6" style="animation-delay:' + (i * -0.13) + 's" d="M' + x + " " + (-84 + (i % 2) * 14) + ' l-3 11" stroke="#2F6FD6" stroke-width="3.5" stroke-linecap="round"/>'; });
    if (it.bub) { h += n > 1 ? bub6(X[0] - 14, -84, it.bub) : bub6(X[0] - 38, -72, it.bub); }
    return h;
  }
  function back6(it) {
    var bg = it.bg || "park", h = "";
    if (bg === "room") h = '<rect x="-100" y="-112" width="200" height="134" fill="#FFE9D6"/><rect x="-100" y="0" width="200" height="24" fill="#D9A066"/><rect x="-86" y="-88" width="36" height="32" fill="#CFEFFF" stroke="#fff" stroke-width="4"/>';
    else if (bg === "pool") h = '<rect x="-100" y="-112" width="200" height="134" fill="#DCEFFF"/><circle cx="72" cy="-86" r="12" fill="#FFD84D"/>';
    else h = '<rect x="-100" y="-112" width="200" height="134" fill="' + (it.prop === "rain" ? "#C3D3E6" : "#CFEFFF") + '"/>' + (it.prop === "rain" ? '<ellipse cx="-30" cy="-98" rx="40" ry="13" fill="#8A97AD"/><ellipse cx="36" cy="-98" rx="44" ry="14" fill="#8A97AD"/>' : '<circle cx="76" cy="-90" r="11" fill="#FFD84D"/>') + '<path d="M-100 -4 Q-40 -16 20 -5 T100 -8 V24 H-100Z" fill="#8FD07A"/>';
    if (it.prop === "school") h += gAt(60, 2, 0.95, school6());
    if (it.prop === "slide") h += gAt(52, 2, 1, slide6());
    return h;
  }
  // a framed picture; the ground of the picture is at (x, y). The sign on top says TODAY or YESTERDAY when sign is set.
  function pic6(id, x, y, s, it, sign) {
    var yes = it.past, lab = yes ? "YESTERDAY" : "TODAY", lw = yes ? 116 : 80;
    return '<g id="' + id + '" transform="translate(' + x + " " + y + ") scale(" + s + ')"><defs><clipPath id="' + id + 'c"><rect x="-95" y="-110" width="190" height="126" rx="12"/></clipPath></defs><g class="pb6"><g clip-path="url(#' + id + 'c)">' + back6(it) + figs(it) +
      (it.act === "swim" ? '<g class="wv"><path d="M-110 -14 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V30 H-110Z" fill="#4FA3E8"/></g>' : "") + '</g><rect x="-95" y="-110" width="190" height="126" rx="12" fill="none" stroke="' + (yes ? "#4E2FA8" : "#5B6B86") + '" stroke-width="5"/>' +
      (sign ? '<rect x="' + -lw / 2 + '" y="-124" width="' + lw + '" height="25" rx="9" fill="' + (yes ? "#7A4FD8" : "#FFD84D") + '" stroke="' + (yes ? "#4E2FA8" : "#C99A00") + '" stroke-width="2.5"/>' + txt(0, -106, 15, yes ? "#fff" : "#6B4E00", lab) : "") + "</g></g>";
  }
  // numbers pop up over everyone in the picture, one by one, as Bolt counts (key = the line he says)
  function count6(it, key, my) {
    var c = crowd(it), gs = document.querySelectorAll("#stage .fig6"), t = D.CNT[key] || [];
    each(gs, function (g, i) {
      wait(function () {
        if (my !== run) return;
        var e = document.createElementNS(NS, "g"); e.setAttribute("class", "num6");
        e.innerHTML = '<g class="pop"><circle cy="' + (-top6(c[i], it) - 15) + '" r="13" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/>' + txt(0, -top6(c[i], it) - 9, 17, "#1E2A4A", i + 1) + "</g>";
        g.appendChild(e); SFX.pop();
      }, FAST ? 40 * i : (t[i] || i * 500));
    });
  }
  function confetti(n) {
    var h = "", C = ["#E5533D", "#FFD84D", "#2FB36B", "#4FA3E8", "#FF8FB1", "#7A4FD8"];
    for (var i = 0; i < (n || 36); i++) h += '<rect class="conf6" x="' + rnd(600) + '" y="-14" width="8" height="12" rx="2" fill="' + C[i % 6] + '" style="animation-delay:' + (rnd(16) / 10) + "s;animation-duration:" + (1.8 + rnd(12) / 10) + 's"/>';
    add('<g id="conf6">' + h + "</g>"); later(function () { rm("conf6"); }, 4600);
  }
  // grab something on the stage: tap it, or drag it and let go near the target. It starts at (x, y).
  function grab6(id, x, y, target, can, onPick) {
    var g = $(id), my = run; if (!g) return;
    g.addEventListener("pointerdown", function (e) {
      if (!can() || g.getAttribute("data-off")) return;
      e.preventDefault();
      var r = $("sv").getBoundingClientRect(), k = 600 / r.width, sx = e.clientX, sy = e.clientY, nx = x, ny = y, moved = false, pid = e.pointerId;
      function mv(ev) {
        if (ev.pointerId !== pid) return;
        var dx = (ev.clientX - sx) * k, dy = (ev.clientY - sy) * k;
        if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 8) return;
        if (!moved) { moved = true; var sv = $("sv"); if (g.parentNode === sv) sv.appendChild(g); }
        nx = x + dx; ny = y + dy; g.style.transition = "none"; g.style.transform = "translate(" + nx + "px," + ny + "px)";
      }
      function up(ev) {
        if (ev.pointerId !== pid) return;
        window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
        if (my !== run) return;
        if (!moved && ev.type === "pointerup") { if (can()) onPick(); return; }
        if (target(nx, ny) && ev.type === "pointerup" && can()) onPick(); else moveTo(id, x, y, 0, T(300));
      }
      window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
    });
  }
  function near(x, y, d) { return function (a, b) { return Math.abs(a - x) < d && Math.abs(b - y) < d; }; }
  function kick6(id, c, ms) { cls(id, c, false); var e = $(id); if (e) void e.getBoundingClientRect(); cls(id, c); later(function () { cls(id, c, false); }, ms); }
  // the words under the picture work too: tap a card, or drag it onto the stage
  function tray6(opts, choose) {
    var tray = $("tray");
    opts.forEach(function (w, i) { var c = cardEl(w); c.style.animationDelay = (i * 0.12) + "s"; tray.appendChild(c); pickable(c, function () { return $("stage"); }, function () { choose(w); }); });
    return function (w, st) { each(tray.querySelectorAll(".card"), function (x) { if (st === "ok") x.classList.add(x.getAttribute("data-w") === w ? "pulse" : "used"); else if (x.getAttribute("data-w") === w) x.classList.add("gone"); }); };
  }
  var GAPS = '<tspan fill="#E5533D">____</tspan>';
  function sent6(it, w) { return it.s.replace("___", w ? '<tspan fill="#1F9E5A">' + w + "</tspan>" : GAPS); }
  function sentP(it, w) { $("fs").innerHTML = it.s.replace("___", w ? '<b class="fixed">' + w + "</b>" : '<b class="gap">____</b>'); }
  function body6() { return '<div class="sent" id="fs"></div><div class="tray" id="tray"></div>'; }
  // one question: shared rules. hooks: right(w, after), wrong(w, after), end(next) for the last one
  function ask6(it, r, last, my, q) {
    var S = { busy: true, over: false, missed: false, gone: {} };
    var card = rc(q.pre + "-" + it.id, it.tag, 'Which fits? "' + it.s + '"', it.opts.slice(), it.ans, strip(it.ok[1])), paint;
    S.can = function () { return !S.busy && !S.over && !locked() && my === run; };
    S.pick = function (w) {
      if (!S.can() || S.gone[w]) return;
      S.busy = true;
      if (w === it.ans) {
        S.over = true; SFX.ding(); paint(w, "ok"); sentP(it, w); good(it.ok[1], it.ok[2]); mark(!S.missed, card);
        q.right(w, function () { if (my !== run) return; if (last && q.end) say(it.ok[0], function () { if (my === run) q.end(); }); else { say(it.ok[0]); nextBtn(q.next); } });
      } else {
        S.missed = true; S.gone[w] = 1; paint(w, "no");
        q.wrong(w, function () { if (my !== run) return; SFX.buzz(); var n = it.no[w]; bad(n[1], n[2]); if (q.count) q.count(n[0]); say(n[0], function () { if (my === run) S.busy = false; }); });
      }
    };
    S.open = function () { S.busy = false; };
    paint = tray6(q.opts, S.pick); sentP(it);
    return S;
  }
