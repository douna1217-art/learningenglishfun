  /* ===================== The Midnight Accordion. Four games, one night, one secret player =====================
     A game is one mission without a stop. Nothing is explained before the child has tried; a mistake first does something funny,
     then one sentence explains it, then the voice reads again and the child tries again. */
  function can28(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  function in28(id, h) { var e = $(id); if (e) e.innerHTML = h; }
  function rcq31(it, pre) { return rc(pre + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.vt); }
  function pn31(en, zh, x) { panel.innerHTML = taskHTML(en, zh, x || ""); }
  function ok31(t) { note('<span class="ok">✓</span> ' + (t || "")); }
  function hush() { SAYN++; try { player.pause(); } catch (e) {} }
  function kim32() { return kid("k" + Math.floor(Math.random() * 1e6), 0, 0, 1, KIM); }
  function bolt32() { return prof(0, 0, 1).replace(/ id="[^"]*"/g, "").replace('class="pop"', ""); }
  function cap33(k) { var w = C33[k][3]; return w.charAt(0).toUpperCase() + w.slice(1); }
  function wrong33(k) { var x = D.X[k]; bad(x[1], x[2]); return x[0]; }
  SFX.gong33 = function () { [98, 196, 271, 390].forEach(function (f, i) { beepX(f, 0, 0.3 - i * 0.06, "sine"); }); };
  SFX.acc33 = function (a) { (a || [330, 392]).forEach(function (f) { beepX(f, 0, 0.1, "sawtooth"); }); };
  SFX.chirp33 = function () { [0, 0.09, 0.18, 0.42, 0.51, 0.6].forEach(function (t) { beepX(4100, t, 0.05, "triangle"); }); };
  SFX.clap33 = function () { var c = ac(); if (c) [0, 0.012].forEach(function (d) { hit4(c, c.destination, c.currentTime + d, "bandpass", 1500, 0.09, 0.5); }); };
  SFX.scr33 = function () { [900, 500, 1100, 300].forEach(function (f, i) { beepX(f, i * 0.07, 0.07, "sawtooth"); }); };
  // a card with a choice: O = values, pic(v), tapped once
  function pick31(o) {
    run++; var my = run, done = false; gtitle.innerHTML = "<b>" + o.t[0] + "</b><span>" + o.t[1] + "</span>";
    var n = o.O.length, w = o.w || Math.min(136, 560 / n - 12), H = o.h || 168;
    world(o.bg + o.O.map(function (v, i) { return '<g class="tapc pk10" data-i="' + i + '" transform="translate(' + (300 + (i - (n - 1) / 2) * (w + 14)) + " " + (o.y || 214) + ')"><rect x="' + -w / 2 + '" y="' + -H / 2 + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff"' + s19("#FFB020", 5) + "/>" + o.pic(v) + "</g>"; }).join("") + '<g id="fx"></g>');
    pn31(o.t[2], o.t[3]); say(o.k);
    each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked() || done) return; done = true; SFX.chime(); var v = o.O[+e.getAttribute("data-i")]; e.querySelector("rect").setAttribute("stroke", "#1F9E5A"); if (o.say) say(o.say(v), function () { o.cb(v); }); else later(function () { o.cb(v); }, T(450)); }); });
    window.__k = function () { return { can: my === run && !done, X: o.O.map(function (_, i) { return 300 + (i - (n - 1) / 2) * (w + 14); }), Y: o.y || 214, k: o.k }; };
  }
  function ghost33() { return '<path d="M-34 0 V-66 Q-34 -104 0 -104 Q34 -104 34 -66 V0 L20 -12 L8 0 L-6 -12 L-20 0Z" fill="#F4F7FF"' + s19("#5B6B86", 4) + '/><circle cx="-11" cy="-68" r="6" fill="#1E2A4A"/><circle cx="13" cy="-68" r="6" fill="#1E2A4A"/><ellipse cx="1" cy="-48" rx="6" ry="8" fill="#1E2A4A"/>'; }
  function guess33(cb) {
    pick31({ t: ["🔎 The midnight player", "半夜是谁在拉手风琴？", "Who plays the accordion at midnight? <b>Guess!</b>", "半夜是谁在拉手风琴？猜一猜，点一点！"], k: "guess", w: 150, O: ["cat", "owl", "gho"], bg: hall33({}) + gAt(300, 92, 0.72, acc33(110, { eyes: 1 })), y: 236, h: 150, pic: function (v) { return v === "cat" ? gAt(0, 62, 0.95, cat21({})) : v === "owl" ? gAt(0, 54, 1.25, owl33({ awake: 1 })) : gAt(0, 56, 1.05, ghost33()); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }
  // the bellows glide from one width to the other
  function glide33(id, a, b, ms, o, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / ms); in28(id, acc33(a + (b - a) * q, o)); if (q < 1) window.requestAnimationFrame(f); else cb(); } window.requestAnimationFrame(f); }
  function fly33(id, a, b, hgt, ms, cb) { var my = run, t0 = 0; function f(t) { if (my !== run) return; t0 = t0 || t; var q = Math.min(1, (t - t0) / ms), e = $(id); if (!e) return; e.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * q).toFixed(1) + " " + (a[1] + (b[1] - a[1]) * q - hgt * 4 * q * (1 - q)).toFixed(1) + ") rotate(" + (q * 360).toFixed(0) + ")"); if (q < 1) window.requestAnimationFrame(f); else if (cb) cb(); } window.requestAnimationFrame(f); }

  /* ================= game 1: Chain Reaction. Pop the letter out; it drives the machine ================= */
  function playG1(r, done, first) {
    if (first && !my17.g) return guess33(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, q, AY = 240, TG = [[96, 92], [280, 104], [340, 116], [500, 96]];
    world(hall33({ bare: 1 }) + R30(24, 152, 552, 14, 4, "#C98A4B", "#6E3A0C", 4) + '<g id="gg"></g><g id="ow"></g><g id="dr"></g><g id="ky"></g><g id="ac" transform="translate(300 ' + AY + ')"></g><g id="lt" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function chain(n, o) { // n steps have happened
      o = o || {}; in28("gg", gAt(96, 152, 0.86, gong33({ hit: o.hit }))); in28("ow", gAt(280, 152, 1.05, owl33({ awake: n > 1 || o.wake, key: n < 3 })));
      in28("dr", gAt(500, 152, 0.74, door33({ id: "d1", c: ["#8C5BD9", "#46208A"], open: n > 3, inn: '<rect x="-54" y="-172" width="108" height="172" fill="#1E1440"/>' + feet33(-34, -10, 30, -60, 6, "#FFE98A") }))); in28("ky", n === 3 ? gAt(462, 100, 0.8, gkey33()) : "");
    }
    function draw(st, o) { q = squ33(it.id, st, o || { tap: 1, id: "sq", eyes: 1 }); in28("ac", q.h); if (st === 0) Object.keys(q.at).forEach(function (i) { $("sq" + i).addEventListener("click", function () { go(+i); }); }); }
    function item() { it = R1[r]; miss = false; S.over = false; S.busy = false; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); in28("fs", it.zh); in28("lt", ""); chain(r); draw(0); sayAll((first && !S.told ? ["i1"] : []).concat(["l_" + it.id])); S.told = 1; }
    function tl(i) { return tile33(C33[it.id][1].charAt(i), "b"); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var a = q.at[i], p = [300 + a[0], AY + a[1]], cut = C33[it.id][1].indexOf(C33[it.id][2]); SFX.pop(); in28("lt", '<g id="fl" transform="translate(' + p.join(" ") + ')">' + tl(i) + "</g>");
      if (i !== cut) { // out, against the owl's head, and back again
        miss = true; $("sq" + i).style.visibility = "hidden"; SFX.acc33([196, 208]); fly33("fl", p, [280, 58], 20, T(480), function () { SFX.boing(); in28("ow", gAt(280, 156, 1.05, owl33({ awake: 1, key: r < 3 }))); fly33("fl", [280, 58], p, 40, T(620), function () { in28("lt", ""); chain(r); draw(0); say(wrong33(C33[it.id][1]), function () { S.busy = false; say("l_" + it.id); }); }); }); return;
      }
      S.over = true; var w0 = q.w; draw(1, { eyes: 1, face: "o" }); mark(!miss, rcq31(it, "cr-"));
      fly33("fl", p, TG[r], 46, T(560), function () { in28("lt", ""); sparkle(TG[r][0], TG[r][1], true); hitf(r); });
      later(function () { SFX.acc33(); var z = squ33(it.id, 2, { eyes: 1 }); glide33("ac", w0, z.w, T(300), { eyes: 1, face: "o" }, function () { draw(2, { eyes: 1, pop: 1 }); SFX.ding(); ok31("<b>" + C33[it.id][3] + "</b>"); say("s_" + it.id, function () { later(function () { r++; if (r >= R1.length) return whole(); item(); }, T(700)); }); }); }, T(420));
    }
    function hitf(k) { if (k === 0) { chain(1, { hit: 1 }); SFX.gong33(); } else if (k === 1) { chain(2); SFX.boing(); kick6("ow", "hit31", T(240)); } else if (k === 2) { chain(3); in28("ky", '<g id="kf">' + gkey33() + "</g>"); fly33("kf", [280, 120], [462, 100], 40, T(600), SFX.ding); } else { chain(3); in28("ky", ""); $("d1").setAttribute("class", "dor33 op"); SFX.chime(); } }
    function whole() { // the whole machine once more, from the first push to the open door
      in28("ac", acc33(120, { eyes: 1 })); chain(0); say("all"); var t = T(1500);
      [0, 1, 2, 3].forEach(function (k) { later(function () { SFX.acc33([262 + k * 60, 330 + k * 60]); hitf(k); if (k === 3) { SFX.cheer(); confetti(40); } }, t + k * T(900)); }); later(done, t + T(5000));
    }
    pn31("<b>Pop out the right letter!</b> Start the machine!", "两个词要压成一个短词。点一点该弹出去的字母，发动机关！", listen17()); hear17(function () { return can28(my, S); }, function () { say("l_" + it.id); });
    window.__a = function () { var P = {}; if (q) Object.keys(q.at).forEach(function (i) { P[i] = [300 + q.at[i][0], AY]; }); return { can: can28(my, S), P: P, w: C33[it.id][1].indexOf(C33[it.id][2]), r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 2: Piano Stairs. The apostrophe jumps between the keys ================= */
  // somebody small in the dark: only a round shadow, two eyes and two feelers
  function dark33(s) { return gAt(0, 0, s || 1, '<g class="shd33"><path d="M-10 -44 Q-16 -62 -30 -62 M10 -44 Q16 -62 30 -62" fill="none"' + s19("#14183A", 5) + '/><path d="M-32 0 Q-36 -46 0 -48 Q36 -46 32 0Z" fill="#14183A"' + s19("#14183A", 4) + '/><circle cx="-10" cy="-28" r="6" fill="#FFF3B0"/><circle cx="10" cy="-28" r="6" fill="#FFF3B0"/></g>'); }
  function team33() { return gAt(-13, 0, 0.5, kim32()) + gAt(13, 0, 0.5, mo28({ still: 1 })); }
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, G = [], KY = 168, B = [300, 304], SX = [44, 128, 242, 356, 470], SY = [142, 126, 108, 90, 72], TN = [[392, 523, 659], [523, 494, 587], [440, 523, 698], [523, 659, 784]];
    world(hall33({ bare: 1 }) + '<g id="st"></g><g id="sh" class="mv"></g><g id="tm" class="mv"><g id="tmb">' + team33() + '</g></g><g id="ks"></g><g id="ap" class="mv drag6" style="transform:translate(300px,304px)"><g id="apb">' + apo33(1.05, { up: 1 }) + "</g>" + hit20(70, 60) + '</g><g id="fx" pointer-events="none"></g>');
    function stairs(n, slide) {
      var h = "", i; if (slide) h = '<path d="M' + (SX[4] + 54) + " " + SY[4] + " L" + (SX[0] + 20) + " " + SY[0] + " V" + (SY[0] + 14) + " H" + (SX[4] + 54) + 'Z" fill="#FFC23A"' + s19("#8A5A08", 5) + "/>"; else for (i = 1; i <= 4; i++) h += R30(SX[i] - 55, SY[i], 110, 156 - SY[i], 5, i <= n ? "#fff" : "#8A7FC0", i <= n ? K33.p[0] : "#46407E", 4) + (i <= n ? tt9(C33[R2[i - 1].id][3], SX[i], SY[i] + 25, 25, K33.p[1], 800) : ""); in28("st", h);
    }
    function place(n, ms) { moveTo("tm", SX[n], SY[n], 0, ms || 0); moveTo("sh", n < 4 ? SX[n + 1] + 18 : 660, n < 4 ? SY[n + 1] : 40, 0.62, ms || 0); }
    function keys(full) { // full: with the letter that is about to leave
      var c = C33[it.id], A = c[0].split(""), b = c[1].split(""), cut = c[1].indexOf(c[2]), L = A.map(function (z) { return [z, "a"]; }).concat(b.map(function (z, i) { return [z, "b", i === cut]; })); if (!full) L = L.filter(function (z) { return !z[2]; });
      var n = L.length, gp = 34, w = Math.min(62, (560 - n * gp) / n), x = 288 - (n * (w + gp) - gp) / 2, h = ""; G = [];
      L.forEach(function (z, i) { h += '<g transform="translate(' + (x + i * (w + gp)).toFixed(1) + " " + KY + ')"><g ' + (z[2] ? 'id="out"' : "") + ">" + pkey33(z[0], { c: z[1], w: w, h: 96 }) + "</g></g>"; G.push([i, x + i * (w + gp) + w + gp / 2, KY + 48]); });
      if (!full) h += G.map(function (g) { return '<g class="tapc gp33" data-i="' + g[0] + '"><g transform="translate(' + g[1].toFixed(1) + " " + g[2] + ')"><circle r="10" fill="#FFC23A"' + s19("#8A5A08", 4) + "/>" + hit20(40, 110) + "</g></g>"; }).join("");
      in28("ks", h); if (!full) each(document.querySelectorAll(".gp33"), function (e) { e.addEventListener("click", function () { go(+e.getAttribute("data-i")); }); });
    }
    function home(ms) { in28("apb", apo33(1.05, { up: 1 })); moveTo("ap", B[0], B[1], 0, ms); }
    function item() { it = R2[r]; miss = false; S.over = false; S.busy = true; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("fs", it.zh); stairs(r); place(r, r ? T(500) : 0); home(0); keys(1); sayAll((first && !S.told ? ["i2"] : []).concat(["l_" + it.id])); S.told = 1; later(function () { SFX.whoosh(); $("out").setAttribute("class", "away33"); }, T(1200)); later(function () { keys(); S.busy = false; }, T(1750)); }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); var g = G[i], right = i === C33[it.id][0].length - 1; SFX.whoosh(); moveTo("ap", g[1], g[2] - 18, 0, T(340));
      later(function () {
        if (right) { S.over = true; mark(!miss, rcq31(it, "ps-")); in28("ks", '<g class="pop28">' + gAt(300, KY + 48, 1, short33(it.id, { fs: 54, on: 1 })) + "</g>"); moveTo("ap", -80, 304, 0, 0); TN[r].forEach(function (f, z) { beepX(f, z * 0.17, 0.22, "triangle"); }); sparkle(300, KY + 40, true); ok31("<b>" + C33[it.id][3] + "</b>"); say("s_" + it.id, function () { stairs(r + 1); SFX.tick && SFX.tick(); place(r + 1, T(650)); kick6("tmb", "run33", T(650)); later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(900)); } item(); }, T(950)); }); return; }
        miss = true; SFX.boing(); in28("apb", apo33(1.05, { face: "sad" })); stairs(r, 1); moveTo("tm", SX[0], SY[0], 0, T(900)); kick6("tmb", "whee33", T(900)); SFX.whoosh(); [600, 480, 380, 300].forEach(function (f, z) { beepX(f, 0.1 + z * 0.12, 0.12, "sine"); });
        later(function () { say(wrong33(i < C33[it.id][0].length - 1 ? "in" : "en"), function () { stairs(r); place(r, T(450)); home(T(300)); later(function () { S.busy = false; say("l_" + it.id); }, T(460)); }); }, T(950));
      }, T(380));
    }
    in28("sh", dark33(1)); pn31("<b>Jump, little apostrophe!</b> Find your place!", "帮撇号跳到对的空隙里！点一点空隙，或者拖着撇号过去。", listen17()); hear17(function () { return can28(my, S); }, function () { say("l_" + it.id); });
    drag12("ap", function () { return B; }, function () { return can28(my, S); }, function () { kick6("apb", "jmp31", T(300)); }, function (x, y) { var b = null, d = 90; G.forEach(function (g) { var z = Math.abs(g[1] - x) + Math.abs(g[2] - y) * 0.3; if (z < d) { d = z; b = g; } }); if (b) go(b[0]); else home(T(250)); });
    window.__b = function () { return { can: can28(my, S), G: G, B: B, w: C33[it.id][0].length - 1, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Knock, Knock! Who is behind the door? ================= */
  function bear33(o) { return who22("bear")(o || "", ""); }
  var IN33 = {
    dad: function () { return person17("Dad", {}); }, mom: function () { return person17("Mom", {}); }, drum: function () { return drum31({ c: "blue" }); }, fri: function (o) { return o ? gAt(-32, 0, 1, kim32()) + gAt(32, 0, 1, bear33()) : gAt(-17, 0, 0.74, kim32()) + gAt(18, 0, 0.7, bear33()); }, mo: function () { return mo28({ still: 1 }); }
  };
  var LF33 = { dad: [-4, 1], mom: [-4, 1], drum: [-68, 0.62], fri: [-64, 1], mo: [-58, 1] }; // how high they stand behind the window, how big
  var OUT33 = { hes: function () { return person17("Ben", { arm: "wave" }); }, shes: function () { return person17("Mia", { arm: "wave" }); }, its: function () { return gong33({ hit: 1 }); }, theyre: function () { return [0, 1, 2, 3, 4].map(function (i) { return duck(-90 + i * 44, i % 2 ? -4 : 6, 1.1); }).join(""); }, youre: function () { return gAt(0, -70, 1.5, '<path d="M-20 34 V6 Q-22 -6 -10 -6 V-10 Q-6 -16 0 -10 Q6 -16 10 -8 Q22 -8 20 8 V34Z" fill="#FFD9B8"' + s19("#8A4B2A", 4) + '/><circle cy="8" r="11" fill="#FFC79C"' + s19("#8A4B2A", 4) + "/>"); } };
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, O = [], line = [], BX = [284, 402, 520];
    world(hall33({ bare: 1 }) + '<g id="ln"></g><g id="dr"></g><g id="sn"></g><g id="bs"></g><g id="ot" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    function row() { in28("ln", line.map(function (k, i) { return gAt(240 + i * 70 + (line.indexOf("fri") < 0 || i < line.indexOf("fri") ? 0 : i === line.indexOf("fri") ? 18 : 34), 318, k === "drum" ? 0.72 : 0.86, (k === "drum" ? "" : "<g>") + (k === "fri" ? IN33.fri(1).replace(/^/, "") : IN33[k]()) + (k === "drum" ? "" : "</g>")); }).join("")); }
    function door(open) { var l = LF33[it.id]; in28("dr", gAt(108, 316, 1.36, door33({ id: "d3", lit: 1, open: open, inn: open === 2 ? "" : gAt(0, l[0], l[1], IN33[it.id]()) }))); }
    function sent(w) { var q = line30([[w ? cap33(it.w) : "☐", w ? "pro" : ""]].concat(it.rest.split(" ").map(function (z) { return [z, ""]; })), it.id === "mo" ? 320 : 402, 62, 38, 372), x = 320 - q.w / 2; in28("sn", q.h + (it.id === "mo" ? '<path d="M' + (x + 3) + " 58 L" + (x - 34) + " 98 L" + (x + 3) + ' 82" fill="#fff"' + s19("#5B6B86", 4) + '/><path d="M' + (x + 4) + ' 59 V81"' + s19("#fff", 6) + "/>" : "")); }
    function btns() { O = shuffle(it.o.slice()); in28("bs", O.map(function (k, i) { return '<g id="bq' + i + '" class="tapc"><g transform="translate(' + BX[i] + ' 146)"><g id="bqb' + i + '">' + R30(-54, -30, 108, 60, 14, "#fff", K33.p[0], 5) + tt9(cap33(k), 0, 9, 25, K33.p[1], 800) + "</g></g></g>"; }).join("")); O.forEach(function (k, i) { $("bq" + i).addEventListener("click", function () { hit(i); }); }); }
    function item() { it = R3[r]; miss = false; S.over = false; S.busy = false; title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fs", it.zh); in28("ot", ""); row(); door(0); sent(); btns(); [0, 0.18, 0.36].forEach(function (t) { beepX(170, t, 0.07, "square"); }); sayAll((first && !S.told ? ["i3"] : []).concat([it.p])); S.told = 1; }
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); kick6("bqb" + i, "hit31", T(240)); var k = O[i];
      if (k === it.w) { S.over = true; mark(!miss, rcq31(it, "kk-")); SFX.ding(); sent(1); in28("bs", ""); $("d3").setAttribute("class", "dor33 op"); ok31("<b>" + cap33(k) + "</b> " + it.rest); confetti(12); say(it.f, function () { door(2); line.push(it.id); row(); SFX.tune(); later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1000)); } item(); }, T(1000)); }); return; }
      miss = true; $("d3").setAttribute("class", "dor33 op"); SFX.whoosh(); k === "theyre" ? [0, 0.2, 0.4, 0.8].forEach(function (t) { beepX(520, t, 0.09, "sawtooth"); beepX(400, t + 0.08, 0.07, "sawtooth"); }) : k === "its" ? SFX.gong33() : SFX.boing();
      in28("ot", '<g class="out33">' + gAt(400, 318, 0.95, "<g>" + OUT33[k]() + "</g>") + "</g>"); $("ln").style.visibility = "hidden";
      later(function () { in28("ot", ""); $("ln").style.visibility = ""; door(0); say(wrong33(it.w === "im" && k === "youre" ? "youre" : k), function () { S.busy = false; say(it.p); }); }, T(2100));
    }
    pn31("<b>Who is behind the door?</b> Tap the right word!", "看看门后是谁，点一点对的词，门就开了！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__c = function () { return { can: can28(my, S), X: BX, Y: 146, O: O, w: it.w, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Midnight Band. The child chooses the players, then the word ================= */
  var PL33 = { Dad: ["hes", function () { return person17("Dad", {}); }], Mom: ["shes", function () { return person17("Mom", {}); }], Ben: ["hes", function () { return person17("Ben", {}); }], Mia: ["shes", function () { return person17("Mia", {}); }] };
  var DU33 = { km: [function () { return kim32(); }, function () { return mo28({ still: 1 }); }], bb: [function () { return gAt(0, 0, 0.66, bolt32()); }, function () { return bear33(); }] };
  function sign33(k, s) { return gAt(0, 0, s || 1, k === "star" ? star31(0, 0, 26, "#FFD84D", "#9C5E00") : k === "heart" ? '<path d="M0 24 Q-38 -4 -22 -22 Q-7 -31 0 -11 Q7 -31 22 -22 Q38 -4 0 24Z" fill="#F2558A"' + s19("#A81F52", 4) + "/>" : '<path d="M8 -26 L-14 4 H0 L-8 28 L18 -8 H3Z" fill="#6CE0C8"' + s19("#10584A", 4) + "/>"); }
  function my33() { return { g: my17.g || "cat", d: my17.d || "Dad", b: my17.b || "Mom", h: my17.h || "km", s: my17.s || "star" }; }
  // two bars of the band: n = how many layers play (drums, bass, horns, accordion)
  function groove33(n) { var i, m; for (i = 0; i < 8; i++) { beepX(i % 2 ? 210 : 82, i * 0.24, i % 2 ? 0.05 : 0.12, i % 2 ? "square" : "sine"); if (n > 1) beepX([131, 98, 131, 98, 87, 131, 98, 131][i], i * 0.24, 0.2, "triangle"); if (n > 2 && i % 2) { beepX(523, i * 0.24, 0.12, "sawtooth"); beepX(659, i * 0.24, 0.12, "sawtooth"); } if (n > 3) { m = [659, 784, 659, 523, 698, 784, 880, 1047][i]; beepX(m, i * 0.24, 0.16, "square"); } } }
  // the band on its stage; n = how many places are filled; o.quiet = {drm: 1 ..}: stands still; o.go: everybody dances; o.x: letters of the accordion place
  function stage33(n, o) {
    o = o || {}; var m = my33(), q = o.quiet || {}; function dn(k, h, d) { return '<g id="pl' + k + '" class="' + (o.tap ? "tapc" : "") + '"><g class="' + (o.go && !q[k] ? "pol33" : "") + '" style="animation-delay:-' + (d || 0) + 's">' + h + "</g>" + (o.tap ? gAt({ drm: 98, bas: 232, hrn: 390, you: 530 }[k], 220, 1, hit20({ drm: 130, bas: 120, hrn: 150, you: 120 }[k], 190)) : "") + "</g>"; }
    var h = band33({ on: n });
    if (n > 0) h += dn("drm", gAt(96, 280, 1.02, PL33[m.d][1]()) + gAt(66, 306, 0.56, drum31({ c: "blue" })) + gAt(130, 306, 0.56, drum31({ c: "red" })), 0);
    if (n > 1) h += dn("bas", gAt(222, 284, 1.02, PL33[m.b][1]()) + gAt(252, 304, 0.7, bass33()), 0.25);
    if (n > 2) h += dn("hrn", gAt(350, 288, 0.94, DU33[m.h][0]()) + gAt(424, 288, 0.94, DU33[m.h][1]()) + gAt(364, 240, 0.44, horn33()) + gAt(438, 240, 0.44, horn33()), 0.1);
    if (n > 3) h += dn("you", gAt(530, 306, 0.8, stand33()) + gAt(530, 226, 0.5, "<g>" + acc33(o.w || 80, { eyes: 1 }) + "</g>") + gAt(530, 150, 1.1, sign33(m.s)), 0.35); return h;
  }
  function playG4(r, done, first) {
    var it = R4[r], id = it.id, key = { drm: "d", bas: "b", hrn: "h", you: "s" }[id], nx = function (v) { my17[key] = v; playG4(r, done, first); }, tl = function (e, z) { return ["4. My Midnight Band", "我的午夜乐队 · " + (r + 1) + " / 4", e, z]; }, bg = stage33(r);
    if (!my17[key]) {
      if (id === "drm" || id === "bas") return pick31({ t: tl("Who plays the <b>" + (id === "drm" ? "drums" : "bass") + "</b>?", id === "drm" ? "你想请谁来打鼓？" : "你想请谁来拉低音提琴？"), k: id === "drm" ? "pdr" : "pba", O: ["Dad", "Mom", "Ben", "Mia"].filter(function (v) { return v !== my17.d; }), bg: band33({ on: r }), y: 180, pic: function (v) { return gAt(0, 52, 1, PL33[v][1]()) + tt9(v, 0, 76, 21, K19, 800); }, cb: nx });
      if (id === "hrn") return pick31({ t: tl("Who plays the <b>horns</b>?", "你想请哪两位来吹号？"), k: "phr", w: 220, y: 180, O: ["km", "bb"], bg: band33({ on: r }), pic: function (v) { return gAt(-46, 52, 1, DU33[v][0]()) + gAt(46, 52, 1, DU33[v][1]()) + tt9(v === "km" ? "Kim and Mo" : "Bolt and Bear", 0, 76, 21, K19, 800); }, cb: nx });
      return pick31({ t: tl("The star of the band is <b>you</b>! Choose your sign!", "乐队的明星就是你！给自己选一个标志！"), k: "pst", y: 180, O: ["star", "heart", "bolt"], bg: band33({ on: r }), pic: function (v) { return sign33(v, 1.9); }, cb: nx });
    }
    run++; var my = run, S = { busy: false }, miss = false, m = my33(), w = id === "drm" ? PL33[m.d][0] : id === "bas" ? PL33[m.b][0] : id === "hrn" ? "theyre" : "youre", rest = { drm: "on the drums!", bas: "on the bass!", hrn: "on the horns!", you: "the star!" }[id], qk = "q_" + id, fk = "b_" + id + "_" + w, OP = shuffle(id === "you" ? ["youre", "theyre", "its"] : id === "hrn" ? ["theyre", "shes", "its"] : ["hes", "shes", "theyre"]), BX = [182, 300, 418];
    var who = id === "drm" ? m.d + " has the sticks." : id === "bas" ? m.b + " has the bass." : id === "hrn" ? "Kim and Mo have the horns." : ""; if (m.h === "bb" && id === "hrn") who = "Bolt and Bear have the horns.";
    var card = { id: id, tag: it.tag, q: (who || "Grandma talks to you.") + " “☐ " + rest + "”", ans: cap33(w), opts: OP.map(cap33), vt: C33[w][0] + " " + C33[w][1] + " → " + C33[w][3] };
    function scene(o) { in28("bg", stage33(r + 1, o) + (id === "you" ? gAt(298, 326, 0.78, gma30({ arm: "wave" })) : "")); }
    function sent(on) { in28("sn", line30([[on ? cap33(w) : "☐", on ? "pro" : ""]].concat(rest.split(" ").map(function (z) { return [z, ""]; })), 300, 38, 34, 420).h); }
    world('<g id="bg"></g><g id="sn"></g><g id="bs"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4"); scene(); sent();
    in28("bs", OP.map(function (k, i) { return '<g id="bq' + i + '" class="tapc"><g transform="translate(' + BX[i] + ' 110)"><g id="bqb' + i + '">' + R30(-54, -26, 108, 52, 14, "#fff", K33.p[0], 5) + tt9(cap33(k), 0, 9, 25, K33.p[1], 800) + "</g></g></g>"; }).join("")); OP.forEach(function (k, i) { $("bq" + i).addEventListener("click", function () { hit(i); }); });
    pn31("<b>Build your band!</b> Tap the right word!", { drm: "……在打鼓！", bas: "……在拉低音提琴！", hrn: "……在吹号！", you: "奶奶对你说：……是明星！" }[id], listen17()); hear17(function () { return can28(my, S); }, function () { say(qk); });
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); kick6("bqb" + i, "hit31", T(240)); var k = OP[i];
      if (k === w) { S.over = true; mark(!miss, rcq31(card, "mb-")); SFX.ding(); sent(1); in28("bs", ""); scene({ go: 1 }); confetti(14); ok31("<b>" + cap33(w) + "</b> " + rest); say(fk, function () { groove33(r + 1); later(function () { if (r + 1 >= R4.length) { SFX.cheer(); return clue4(done); } playG4(r + 1, done, false); }, T(2300)); }); return; }
      miss = true; SFX.scr33(); in28("fx", '<g class="pop28"><path d="M300 0 L180 316 H420Z" fill="#FFF3B0"' + s19("#E0B63A", 3) + "/>" + gAt(300, 312, 1.5, '<g class="yawn33">' + cat21({ face: "o" }) + "</g>") + "</g>"); beepX(240, 0.5, 0.2, "sine"); beepX(170, 0.75, 0.2, "sine");
      later(function () { in28("fx", ""); say(wrong33(id === "you" ? "w4you" : id === "hrn" ? "w4they" : "w4he"), function () { S.busy = false; say(qk); }); }, T(1500));
    }
    window.__d = function () { return { can: can28(my, S), id: id, O: OP, w: w, X: BX, Y: 110, r: r, over: S.over }; };
    sayAll((first && !my17.told ? ["i4"] : []).concat([qk])); my17.told = 1;
  }

  /* ---------- the clues between the games ---------- */
  function clue31(i, cb) { return [clue1, clue2, clue3][i](cb); }
  function cT31(t, zh) { gtitle.innerHTML = "<b>🔍 " + t + "</b><span>" + zh + "</span>"; }
  function nx32(cb) { nextBtn(cb, "Next game ▶ <small>下一个游戏</small>", true); }
  function clue1(cb) { // tiny footprints: from the door, over the floor, to the accordion
    run++; var my = run, n = 0, open = false, FT = [[150, 262, 226, 284], [262, 290, 338, 276], [370, 262, 436, 232]]; cT31("Clue 1", "线索一");
    world(hall33({ bare: 1 }) + gAt(74, 262, 1.05, door33({ open: 1, c: ["#8C5BD9", "#46208A"] })) + gAt(500, 286, 1.1, stand33()) + gAt(500, 170, 0.8, '<g id="ac">' + acc33(70, { eyes: 1 }) + "</g>") + '<g id="ft"></g><g id="fx" pointer-events="none"></g>');
    function draw() { in28("ft", FT.map(function (f, i) { return i > n || (i === n && n > 2) ? "" : '<g class="' + (i === n ? "tapc pk10" : "") + '" id="fo' + i + '">' + (i === n ? '<g class="bob28"><ellipse cx="' + (f[0] + f[2]) / 2 + '" cy="' + (f[1] + f[3]) / 2 + '" rx="58" ry="30" fill="#FFF3B0"' + s19("#E0B63A", 4) + "/></g>" : "") + feet33(f[0], f[1], f[2], f[3], 7, i === n ? "#4A2A6E" : "#FFE98A") + "</g>"; }).join("")); if (n < 3) $("fo" + n).addEventListener("click", tap); }
    function tap() { if (my !== run || locked() || n > 2) return; n++; [0, 0.07, 0.14, 0.21].forEach(function (t) { beepX(900 + n * 120, t, 0.03, "square"); }); draw(); if (n < 3) return; SFX.acc33(); in28("ac", acc33(120, { eyes: 1, face: "o" })); say("c1b", function () { open = true; nx32(cb); }); }
    pn31("<b>Look, footprints!</b> Tap them!", "看，地上有脚印！点一点，跟着走！"); draw(); say("c1");
    window.__q = function () { var f = FT[Math.min(n, 2)]; return { can: my === run && n < 3, P: [(f[0] + f[2]) / 2, (f[1] + f[3]) / 2], open: open }; };
  }
  function clue2(cb) { // one jump over the whole piano
    run++; var my = run, n = 0, open = false; cT31("Clue 2", "线索二"); var h = ""; for (var i = 0; i < 9; i++) h += '<g transform="translate(' + (48 + i * 56) + ' 200)">' + pkey33("", { w: 56, h: 110 }) + "</g>"; for (i = 0; i < 8; i++) if (i !== 2 && i !== 6) h += R30(90 + i * 56, 200, 28, 64, 4, "#1E2A4A", "#0E1630", 3);
    world(hall33({ bare: 1 }) + h + '<g id="tp" class="tapc pk10"><g id="js" transform="translate(84 198)">' + dark33(1) + '</g><rect x="30" y="110" width="120" height="110" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("Something is on the piano! <b>Tap it!</b>", "钢琴上有个黑影！点一点它！"); say("c2");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); [523, 587, 659, 784, 880, 1047].forEach(function (f, z) { beepX(f, z * 0.13, 0.14, "triangle"); }); var t0 = 0; (function f(t) { if (my !== run) return; if (t) t0 = t0 || t; var q = t ? Math.min(1, (t - t0) / T(1100)) : 0, e = $("js"); if (!e) return; e.setAttribute("transform", "translate(" + (84 + 430 * q).toFixed(1) + " " + (198 - 440 * q * (1 - q)).toFixed(1) + ")"); if (q < 1) return window.requestAnimationFrame(f); SFX.boing(); in28("fx", '<path class="pop28" d="M84 160 Q300 -40 514 160" fill="none"' + s19("#FFD84D", 7) + "/>"); say("c2b", function () { open = true; nx32(cb); }); })(0); });
    window.__q = function () { return { can: my === run && !n, P: [84, 170], open: open }; };
  }
  function clue3(cb) { // nobody behind the last door, only the accordion
    run++; var my = run, n = 0, open = false; cT31("Clue 3", "线索三");
    world(hall33({ bare: 1 }) + gAt(150, 312, 1.4, door33({ open: 1, lit: 1 })) + '<g id="tp" class="tapc pk10">' + gAt(400, 306, 1.3, stand33()) + gAt(400, 164, 1, '<g id="acw"><g class="brth33" id="ac">' + acc33(70, { eyes: 1 }) + "</g></g>") + '</g><g id="fx" pointer-events="none"></g>');
    pn31("Nobody is here. But the accordion moves! <b>Tap it!</b>", "门后没有人，可是手风琴在动！点一点它！"); say("c3");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.chirp33(); in28("ac", acc33(110, { eyes: 1, face: "o" })); in28("fx", '<g class="pop28">' + R30(420, 30, 160, 46, 14, "#fff", "#2B5F17", 4) + tt9("Chirp, chirp!", 500, 61, 23, "#2B5F17", 800) + "</g>"); later(SFX.chirp33, T(700)); later(function () { say("c3b", function () { open = true; nx32(cb); }); }, T(1200)); });
    window.__q = function () { return { can: my === run && !n, P: [400, 164], open: open }; };
  }
  function clue4(done) { // the four players stop one after the other; somebody still makes music
    run++; var my = run, q = {}, left = 4, K = ["drm", "bas", "hrn", "you"], P = { drm: [96, 250], bas: [222, 250], hrn: [390, 250], you: [530, 240] }; cT31("Clue 4", "线索四"); pn31("Four players, but <b>five</b> sounds! Tap the players!", "四组乐手，却有五种声音！点一点乐手，请他们停一停，听听还有谁！");
    world('<g id="bg"></g><g id="fx" pointer-events="none"></g>'); say("c4");
    function draw() { in28("bg", stage33(4, { tap: 1, go: 1, quiet: q }) + (left < 4 ? gAt(500, 178, 1, note19(0, 0, "#6CE0C8", 1.2)) : "")); K.forEach(function (k) { $("pl" + k).addEventListener("click", function () { if (my !== run || locked() || q[k]) return; q[k] = 1; left--; draw(); SFX.pop(); if (left) return groove33(left); SFX.chirp33(); in28("fx", '<g class="pop28">' + R30(390, 40, 160, 46, 14, "#fff", "#2B5F17", 4) + tt9("Chirp, chirp!", 470, 71, 23, "#2B5F17", 800) + "</g>"); later(SFX.chirp33, T(700)); later(function () { say("c4b", function () { end31(done); }); }, T(1100)); }); }); }
    draw(); groove33(4); window.__q = function () { var k = K.filter(function (z) { return !q[z]; })[0]; return { can: my === run && left > 0, P: P[k || "you"], open: !left, id: "band" }; };
  }
  function end31(done) { // open the accordion: something small, something that jumps, crickets!
    run++; var my = run, n = 0, open = false, wt = false, W = [40, 120, 200, 260], CC = ["green", "teal", "gold", "pink", "green"]; gtitle.innerHTML = "<b>💡 Who is it?</b><span>半夜的琴手到底是谁？</span>";
    world(hall33({}) + gAt(300, 322, 1.6, stand33()) + '<g id="cb"></g><g id="tp" class="tapc pk10"><g id="ac" transform="translate(300 160)"></g></g><g id="cr"></g><g id="fx" pointer-events="none"></g>');
    function draw() {
      in28("ac", acc33(W[n], { eyes: 1, face: n ? "o" : "" })); in28("cb", n === 1 ? '<g class="pop28"><path d="M286 100 Q276 60 254 54 M310 100 Q318 58 342 52" fill="none"' + s19("#6CC04A", 5) + "/></g>" : "");
      in28("cr", n === 2 ? '<g class="hopa33">' + gAt(300, 92, 1.1, cric33({ c: "green" })) + "</g>" : n === 3 ? CC.map(function (c, i) { var x = [54, 178, 300, 430, 536][i], y = [312, 322, 92, 322, 312][i]; return '<g class="hopb33" style="animation-delay:' + i * 0.14 + 's">' + gAt(x, y, i === 2 ? 1.1 : 1.15, cric33({ c: c, d: i * 0.1, t: ["drum", "", "acc", "horn", ""][i] })) + "</g>"; }).join("") : "");
    }
    draw(); pn31("It comes from the accordion! <b>Open it! Tap, tap, tap!</b>", "声音是从手风琴里来的！点三下，把它拉开！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; SFX.acc33([262 + n * 66, 330 + n * 66]); draw(); if (n > 1) SFX.chirp33();
      if (n < 3) return say("e" + n, function () { wt = false; });
      SFX.cheer(); confetti(50); panel.querySelector(".task").innerHTML = "<b>They're crickets!</b><small>原来是蟋蟀！</small>";
      sayAll(["e3", "e4"], function () { if (my !== run) return; panel.querySelector(".task").innerHTML = "<b>Tiny feet, big jumps, and a song at night!</b><small>小小的脚印，高高的跳跃，还有夜里的歌声，全对上了！</small>"; sayAll(["e5", "e6"], function () { if (my !== run) return; open = true; SFX.chirp33(); nextBtn(function () { song31(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [300, 160], n: n, m: my33() }; };
  }
