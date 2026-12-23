  /* ===================== Bolt's Lost and Found, the lesson: stage, tasks and lights (Hook, Whoosh, the things and the owners come from lf/lost.js) ===================== */
  HM = [545, 150];
  function bowl14(s, c) { return '<g transform="scale(' + (s || 1) + ')"><ellipse cy="-20" rx="25" ry="7" fill="#C98F4B" stroke="#8A5A20" stroke-width="2.5"/><path d="M-28 -20 Q0 -10 28 -20 L21 0 H-21Z" fill="' + (c || "#4FA3E8") + '" stroke="#1D3F86" stroke-width="3.5" stroke-linejoin="round"/></g>'; }
  // Hook's little bed
  function hbed14(x, y) { return '<g transform="translate(' + x + " " + y + ')"><rect x="-46" y="-34" width="10" height="56" rx="4" fill="#8A5A20"/><rect x="38" y="-16" width="10" height="38" rx="4" fill="#8A5A20"/><rect x="-38" y="-6" width="78" height="20" rx="6" fill="#fff" stroke="#5B6B86" stroke-width="3"/><rect x="-34" y="-17" width="26" height="14" rx="6" fill="#DCE9FF" stroke="#5B6B86" stroke-width="2.5"/>' + tt9("Z", 14, -20, 22, "#4B2C9A", 800) + tt9("z", 32, -32, 16, "#4B2C9A", 800) + "</g>"; }
  function pl14(id, x, y, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + h + "</g></g>"; }

  // the real width of a word
  var CV14 = null; function w14(t, fs) { try { CV14 = CV14 || document.createElement("canvas").getContext("2d"); CV14.font = "700 100px Fredoka, sans-serif"; return CV14.measureText(t).width * fs / 100; } catch (e) { return wid13(t, fs); } }
  /* ---------- a phrase on the tag: "the dog^s^ bowls", ^ = a place where Hook can hang ----------
     at = the place where Hook hangs now (-1: none), open = the free places are shown */
  var PH = { t: "", at: -1, open: false, G: [] };
  function lay14(t, at, open, cx, maxW, fs) {
    var P = [], g = 0; t.split(" ").forEach(function (w) { w.split(/(\^)/).filter(Boolean).forEach(function (x, i) { P.push(x === "^" ? { k: g === at ? "h" : open ? "g" : "n", n: g++, j: i } : { k: "w", t: x, j: i }); }); });
    for (;;) { var W = 0; P.forEach(function (p, i) { p.w = p.k === "w" ? w14(p.t, fs) + 2 : p.k === "h" ? fs * 0.64 : p.k === "g" ? fs * 0.95 : 0; W += p.w + (i && !p.j ? fs * 0.34 : 0); }); if (W <= maxW) break; fs *= 0.97; }
    var x = cx - W / 2; P.forEach(function (p, i) { if (i && !p.j) x += fs * 0.34; p.x = x + p.w / 2; x += p.w; }); return { P: P, W: W, fs: fs };
  }
  function phrase14(t, at, open, mood) {
    var L = lay14(t, at, open, 0, 400, 39), fs = L.fs, cx = 280, cy = 46, h = ""; PH = { t: t, at: at, open: open, G: [] };
    L.P.forEach(function (p, i) { var x = p.x + 8;
      if (p.k === "w") h += '<g class="' + (p.t === "s" && p.j ? "ess14" : "") + '">' + tt9(p.t, x, fs * 0.35, fs.toFixed(1), "#1E2A4A", 700) + "</g>";
      else if (p.k === "h") h += '<g class="hkp14"><g transform="translate(' + x + " " + (-fs * 0.22) + ')"><g class="clk14">' + hook14(fs / 52, mood) + "</g></g></g>";
      else if (p.k === "g") h += '<g id="g' + p.n + '" class="grabT"><rect x="' + (x - 26) + '" y="-36" width="52" height="76" fill="#fff" fill-opacity="0"/><circle cx="' + x + '" cy="' + (-fs * 0.1) + '" r="13" fill="#fff" stroke="#8A97AD" stroke-width="3.5"/></g>';
      if (p.k !== "w") PH.G[p.n] = [cx + x, cy - fs * (p.k === "h" ? 0.22 : 0.1)];
    });
    setG("tgw", tag14("tag", cx, cy, Math.max(200, L.W + 76), 72, '<g class="w14">' + h + "</g>"));
  }
  /* ---------- the stage: the tag on top, the picture below ---------- d = { ph, pic(state), park } */
  var D14 = null;
  function stage14(d, o) {
    o = o || {}; LM.sc = null; D14 = d;
    show(svg((d.park ? park14({ g: 214 }) : room14({ g: 230 })) + '<g id="act">' + (d.pic ? d.pic(o.st == null ? "q" : o.st) : "") + "</g>" + (o.noP ? "" : prof(562, 322, 0.46)) + '<g id="tgw"></g><g id="hmg"></g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
    if (d.ph && !o.noT) phrase14(d.ph, o.at == null ? -1 : o.at, !!o.open);
  }
  // owners on the left (x), feet on the floor
  function owners(w, n, x, s, gap) { return '<g transform="translate(' + (x || 170) + ' 306)">' + gang14("ow", w, n, s || 1.3, gap) + "</g>"; }
  function hopAll(p, n) { for (var i = 0; i < n; i++) { var b = $(p + i + "b"); if (b) b.classList.add("hopr"); } }
  // Whoosh holds the thing; when Hook is right, it flies back to its owner. at = [x, y] of the thing at home
  function heldBy(th, s) { return whoosh14("wh", 420, 156, 0.72, "happy") + pl14("tm", 420, 250, thing14(th, s || 1.1)); }
  function flyHome(x, y, n) { rm("wh"); add(whoosh14("wh2", 420, 156, 0.72, "sad")); SFX.whoosh(); later(function () { moveTo("wh2", 760, 90, 0, 700); moveTo("tm", x, y, 0, 650); }, 60); later(function () { SFX.chime(); sparkle(x, y - 30, true); hopAll("ow", n || 1); }, 740); return 1250; }
  // Hook flies back to the start, with a gust of wind
  function blow14(d) { SFX.whoosh(); $("fx").insertAdjacentHTML("beforeend", '<g id="gs14">' + gust14(110, d || 1) + "</g>"); later(function () { rm("gs14"); }, 1300); }

  /* ---------- hang Hook on a place, or put Hook to bed ----------
     q = { act9:"hook", d, need, bed, from, ok, nos, hint, good(i) → ms, onOk } */
  function hook14Task(q, cb) {
    var my = run, busy = false, off = {}, d = q.d, B = q.from == null ? HM : null, T, ids, N;
    phrase14(d.ph, -1, true); if (q.from != null) B = PH.G[q.from]; N = PH.G.slice(); if (q.bed) { N.push([480, 270]); setG("ui", ""); }
    if (q.bed && !$("g" + (N.length - 1))) $("hmg").insertAdjacentHTML("beforebegin", '<g id="g' + (N.length - 1) + '" class="grabT">' + hbed14(480, 280) + '<rect x="428" y="232" width="104" height="78" fill="#fff" fill-opacity="0"/></g>');
    ids = N.map(function (x, i) { return i; }).filter(function (i) { return i !== q.from; }); T = window.__t = { kind: "hook", ready: true, ids: ids, need: [q.need] };
    function hint(again) { chEl.innerHTML = '<div class="taphint">👆 ' + (again ? "Try again! <small>再试一次</small>" : q.hint || "Drag the apostrophe to its place, or tap a circle <small>把撇号拖过去，也可以直接点圆圈</small>") + "</div>"; }
    setG("hmg", '<g id="cmd" class="mvT grabT wig9" style="transform:translate(0px,0px)"><g>' + (q.from == null ? '<circle cx="' + B[0] + '" cy="' + B[1] + '" r="36" fill="#fff" stroke="#1E2A4A" stroke-width="4"/>' : "") + '<g transform="translate(' + B[0] + " " + B[1] + ')"><g id="cmhb">' + hook14(q.from == null ? 1.15 : 0.85) + '</g></g><rect x="' + (B[0] - 24) + '" y="' + (B[1] - 34) + '" width="48" height="68" fill="#fff" fill-opacity="0"/></g></g>');
    hint();
    function to(i) { return [N[i][0] - B[0], N[i][1] - B[1]]; }
    function bind() { ids.forEach(function (i) { var g = $("g" + i); if (!g) return; if (off[i]) { g.classList.add("offT"); return; } g.addEventListener("pointerdown", function (ev) { if (busy || paused || off[i] || my !== run) return; ev.preventDefault(); put(i, false); }); }); }
    function put(i, near) {
      busy = true; T.ready = false; var e = $("cmd"), p = to(i), c = e.querySelector("circle"), bed = q.bed && i === N.length - 1; e.classList.remove("wig9"); if (c && q.from == null) c.setAttribute("visibility", "hidden"); chEl.innerHTML = ""; cmdTo(p[0], p[1], near ? 140 : 420);
      later(function () {
        e.style.visibility = "hidden"; phrase14(d.ph, bed ? -1 : i, false); if (bed) setG("trav", '<g id="hz14" transform="translate(478 258) rotate(-70)">' + hook14(0.85, "z") + "</g>"); SFX.click(); $("act").setAttribute("data-st", i);
        if (i === q.need) { var ms = 300; setG("hmg", ""); SFX.ding(); if (bed) SFX.snore(); else sparkle(N[i][0], N[i][1], true); if (q.good) ms = q.good(i) || 0; else setG("act", d.pic(i)); LM.sc = null; finish9(q, my, ms, cb); return; }
        var no = q.nos[i]; SFX.buzz(); if (!q.still) setG("act", d.pic(i)); if (q.bad) q.bad(i); caption(no[1], no[2]);
        wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; off[i] = 1; blow14(); setG("trav", ""); var h = $("cmhb"); e.style.visibility = ""; h.classList.add("spn14"); cmdTo(0, 0, 620, "ease-in");
          later(function () { h.classList.remove("spn14"); if (c) c.removeAttribute("visibility"); setG("act", d.pic("q")); phrase14(d.ph, -1, true); bind(); caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; e.classList.add("wig9"); hint(true); }, 700); }); }, 700);
      }, near ? 170 : 440);
    }
    bind();
    drag13($("cmd"), function () { return !(busy || paused || my !== run); }, function (dx, dy) { cmdTo(dx, dy, 0); }, function (dx, dy) {
      if (my !== run || busy) return; var best = -1, bd = 62; ids.forEach(function (i) { if (off[i]) return; var p = to(i), z = Math.sqrt((dx - p[0]) * (dx - p[0]) + (dy - p[1]) * (dy - p[1])); if (z < Math.min(bd, Math.sqrt(p[0] * p[0] + p[1] * p[1]) * 0.6)) { bd = z; best = i; } });
      if (best >= 0) put(best, true); else { cmdTo(0, 0, 300); SFX.whoosh(); $("cmd").classList.add("wig9"); }
    });
  }

  /* ---------- bring every thing back to its owner: drag it there, or tap the thing and then the owner ----------
     q = { act9:"home", th:[ids], own:[owner index], ow:[ids], tg:[[x,y] where the thing goes, per thing], no:[line per owner], done(i) } */
  function homeTask(q, cb) {
    var my = run, busy = false, left = q.th.length, sel = -1, got = {}, T = window.__t = { kind: "home", ready: true, th: q.th, own: q.own, ow: q.ow };
    function hint(h) { chEl.innerHTML = '<div class="taphint">👆 ' + h + "</div>"; }
    var H0 = "Drag each thing to its owner <small>把东西拖给它的主人</small>"; hint(H0);
    var P = q.th.map(function (id) { var m = /translate\(([-\d.]+)px, ?([-\d.]+)px\)/.exec($(id).style.transform); return [+m[1], +m[2]]; }), O = q.at;
    function put(i, x, y, ms) { moveTo(q.th[i], x, y, 0, ms); if (!ms) $(q.th[i]).style.transition = "none"; }
    function mark(i) { sel = i; q.th.forEach(function (t, j) { $(t).classList.toggle("wig9", !got[j] && (i < 0 || j === i)); }); }
    function give(i, o) {
      busy = true; T.ready = false; mark(-2); chEl.innerHTML = "";
      if (q.own[i] === o) { put(i, q.tg[i][0], q.tg[i][1], 260); got[i] = 1; left--; $(q.th[i]).classList.remove("grabT"); later(function () { SFX.ding(); sparkle(q.tg[i][0], q.tg[i][1] - 10, true); hop(q.ow[o], true); }, 270);
        later(function () { if (!left) return finish9(q, my, 500, cb); busy = false; T.ready = true; mark(-1); hint(H0); }, 700); return; }
      put(i, O[o][0], O[o][1] - 40, 220); SFX.buzz(); $(q.ow[o]).firstChild.classList.add("no14"); var no = q.nw[o]; caption(no[1], no[2]);
      wait(function () { if (my !== run) return; say(no[0], function () { if (my !== run) return; $(q.ow[o]).firstChild.classList.remove("no14"); blow14(); put(i, P[i][0], P[i][1], 600); wait(function () { if (my !== run) return; caption(q.ask[1], q.ask[2]); busy = false; T.ready = true; mark(-1); hint(H0); }, 700); }); }, 500);
    }
    mark(-1);
    q.th.forEach(function (id, i) { var e = $(id); e.classList.add("grabT"); var mvd = false;
      drag13(e, function () { mvd = false; return !(busy || paused || my !== run || got[i]); }, function (dx, dy) { if (Math.abs(dx) + Math.abs(dy) > 7) mvd = true; if (mvd) put(i, P[i][0] + dx, P[i][1] + dy, 0); }, function (dx, dy) {
        if (my !== run || busy) return; if (!mvd) { SFX.tap(); mark(i); hint("Now tap the owner <small>再点它的主人</small>"); return; }
        var x = P[i][0] + dx, y = P[i][1] + dy, best = -1, bd = 78; O.forEach(function (p, o) { var z = Math.abs(x - p[0]); if (z < bd && y > 90) { bd = z; best = o; } });
        if (best >= 0 && Math.abs(dx) + Math.abs(dy) > 40) give(i, best); else { put(i, P[i][0], P[i][1], 300); mark(-1); }
      }); });
    q.ow.forEach(function (id, o) { $(id).addEventListener("pointerdown", function (ev) { if (busy || paused || my !== run || sel < 0) return; ev.preventDefault(); give(sel, o); }); });
  }
  function act9Task(q, cb) { return q.act9 === "pull" ? pullTask(q, cb) : q.act9 === "hook" ? hook14Task(q, cb) : q.act9 === "home" ? homeTask(q, cb) : carTask(q, cb); }

  /* ---------- the rest ---------- */
  function REST(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { show(svg(park14({ g: 214 }) + whoosh14("wh", 410, 96, 0.8, "") + '<ellipse cx="236" cy="300" rx="150" ry="18" fill="#7DBDF2" stroke="#2F6FD6" stroke-width="4"/>' + '<g transform="translate(150 298)">' + fig14("rd", "dog", 1.25) + "</g>" + '<g transform="translate(236 280) scale(1.7)"><g id="hk">' + hook14(1, "z") + "</g></g>" + '<g transform="translate(320 298)">' + fig14("rf", "frog", 1.25) + "</g>" + prof(490, 318, 0.9) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 262, 216, 32, "#4B2C9A", 800) + tt9("z", 290, 188, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); setG("hk", hook14(1)); SFX.chime(); return 700; } }];
  }

  /* ---------- the voice says "Hook" or "apostrophe": Hook lights up; "Hook and s", "Hook, then s": both light up; "no hook": nothing ---------- */
  function name13(L, n) {
    function w(i) { return L[i] ? L[i][0].toLowerCase().replace(/[^a-z]/g, "") : ""; }
    if (w(n) !== "hook" && w(n) !== "apostrophe" || w(n - 1) === "no" && w(n - 2) !== "oh") return "";
    return /^(and|then)$/.test(w(n + 1)) && w(n + 2) === "s" ? "’s" : "’";
  }
  function halo14(e, r, two) { var h = '<g class="lamp13 hk14" data-lamp="' + (two ? "hook+s" : "hook") + '">' + r + "</g>", w = e.closest("#tagb"); if (w) w.querySelector(".w14").insertAdjacentHTML("afterbegin", h); else e.insertAdjacentHTML("afterbegin", h); return e; } // on the tag the light is behind all the letters
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], T, i, j, e, two = c === "’s", b, s;
    if (row) { T = row.querySelectorAll(".tk b"); for (i = 0; i < T.length; i++) if (T[i].textContent.charAt(0) === "’") { T[i].classList.add("lmpH13"); return T[i]; } return null; }
    if (LM.sc && !document.body.contains(LM.sc)) LM.sc = null;
    if (LM.sc) { T = LM.sc.querySelectorAll("text"); for (j = 0; j < T.length; j++) { i = T[j].textContent.indexOf("’"); if (i >= 0) { if (two) lamp13(T[j], i + 1); return lampAt13(T[j], i); } } return null; }
    e = document.querySelector("#tgw .hkp14");
    if (e) { b = e.getBBox(); s = document.querySelector("#tgw .ess14"); if (two && s) { var z = s.getBBox(), x0 = Math.min(b.x, z.x) - 7, x1 = Math.max(b.x + b.width, z.x + z.width) + 7; return halo14(e, '<rect class="lmp13" x="' + x0 + '" y="-31" width="' + (x1 - x0) + '" height="58" rx="14" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>', true); } return halo14(e, '<circle class="lmp13" cx="' + (b.x + b.width / 2) + '" cy="' + (b.y + b.height / 2) + '" r="23" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>'); }
    e = $("hk") || $("cmhb"); if (!e || e.closest && e.closest("#cmd") && $("cmd").style.visibility === "hidden") return null; return halo14(e, '<circle class="lmp13" r="33" fill="#FFEB3B" stroke="#E5533D" stroke-width="3.5"/>');
  }
