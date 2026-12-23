  /* ===================== The Snow Globe: irregular past tense, a new vowel ===================== */
  function off15(id, sel) { var e = $(id); if (e) e.style.display = sel ? "" : "none"; }
  function win17(it, k) { var G = D.GEN[k]; SFX.ding(); confetti(16); good(G[1], G[2] + " " + it.zh); }
  function listen17(en) { return '<button class="hear15" id="hear">🔊 Listen <small>再听一遍</small></button>' + paper12(en || ""); }
  function hear17(can, f) { $("hear").addEventListener("click", function () { if (can()) f(); }); }
  SFX.hic = function () { beepX(260, 0, 0.12); beepX(620, 0.09, 0.14); };
  SFX.zap20 = function () { [880, 1174, 1568].forEach(function (f, i) { beepX(f, i * 0.07, 0.16, "triangle"); }); };
  SFX.boom19 = function () { beepX(90, 0, 0.35, "sawtooth"); beepX(60, 0.05, 0.5, "square"); };
  function hit20(w, h) { return '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity="0"/>'; }
  // a sentence on a white card; P: [text, kind]: "" plain, kind / where / when coloured, "gap" a red ?, the middle at (x, y)
  var WX23 = null, WC23 = {};
  function wd20(t, fs) { if (WC23[t] === undefined) { try { WX23 = WX23 || document.createElement("canvas").getContext("2d"); WX23.font = "700 100px " + getComputedStyle(document.body).fontFamily; WC23[t] = Math.max(WX23.measureText(t).width / 100 * 1.03, t.length * 0.4); } catch (e) { WC23[t] = t.length * 0.535; } } return WC23[t] * fs; }
  function sent20(P, x, y, fs, max) {
    // plain words side by side are one piece; . and ! stand close to the word before
    P = P.reduce(function (a, p) { var z = a[a.length - 1]; if (z && !z[1] && !p[1]) a[a.length - 1] = [z[0] + (/^[.!]$/.test(p[0]) ? "" : " ") + p[0], ""]; else a.push(p); return a; }, []); function gp(i, f) { return i >= P.length - 1 ? 0 : /^[.!]$/.test(P[i + 1][0]) ? f * 0.02 : f * 0.3; }
    function ws(f) { return P.map(function (p) { return p[1] === "gap" ? f * 2 : wd20(p[0], f) + (p[1] ? f * 0.5 : 0); }); }
    function sum(f) { return ws(f).reduce(function (a, b, i) { return a + b + gp(i, f); }, 0) + 34; }
    while (sum(fs) > (max || 580)) fs *= 0.97; var W = ws(fs), w = Math.max(sum(fs), 120), h = fs * 1.75, X = -w / 2 + 17 + (w - sum(fs)) / 2, o = '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>";
    P.forEach(function (p, i) { var c = D20[p[1]], m = X + W[i] / 2; if (c) o += '<rect x="' + X + '" y="' + -fs * 0.68 + '" width="' + W[i] + '" height="' + fs * 1.36 + '" rx="9" fill="' + c[2] + '"' + s19(c[1], 3) + "/>"; if (p[1] === "gap") o += '<rect x="' + (X + 2) + '" y="' + -fs * 0.62 + '" width="' + (W[i] - 4) + '" height="' + fs * 1.24 + '" rx="9" fill="#FFF1F0"' + s19("#D6321E", 3) + "/>"; o += tt9(p[1] === "gap" ? "?" : p[0], m, fs * 0.35, fs, p[1] === "gap" ? "#D6321E" : c ? c[1] : "#1E2A4A", 700); X += W[i] + gp(i, fs); });
    return '<g transform="translate(' + x + " " + y + ')">' + o + "</g>";
  }
  function chip20(id, t, x, y, fs, w) { w = w || Math.max(84, wd20(t, fs) + 32); return '<g id="' + id + '" class="mv drag6" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b"><rect x="' + -w / 2 + '" y="' + -fs * 0.95 + '" width="' + w + '" height="' + fs * 1.9 + '" rx="14" fill="#fff"' + s19("#5A2A9E", 4) + "/>" + tt9(t, 0, fs * 0.35, fs, "#1E2A4A", 700) + "</g>" + hit20(w + 8, Math.max(48, fs * 1.9)) + "</g>"; }
  function act20(f, v) {
    var m = function (c, x) { return '<g class="' + c + '">' + x + "</g>"; };
    return v === "jump" || v === "hop" ? m("jmp19", f("up")) : v === "dance" ? note19(-50, -92, "#E5533D") + note19(48, -98, "#2F6FD6") + m("dnc19", f("up")) : v === "sing" ? m("sng19", f("out", "o")) + gAt(36, 2, 1, mic19()) + note19(-46, -96, "#8C5BD9") + note19(56, -96, "#E5533D") : v === "sleep" ? m("slp19", f("", "sleep")) + zz19(30, -98) : v === "wave" ? f("wave") : f("");
  }
  function mor20() { return scene20("garden").replace("#BFE8FF", "#FFD7A6").replace('cx="528" cy="58" r="28"', 'cx="300" cy="172" r="46"'); }
  function frame20(x, y, w, h, inn, bg, id) { return '<g transform="translate(' + x + " " + y + ')"' + (id ? ' id="' + id + '"' : "") + '><rect x="' + (-w / 2 - 7) + '" y="' + (-h / 2 - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12" fill="#FFD84D"' + s19("#8A5A08", 4) + '/><svg x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" viewBox="' + -w / 2 + " " + (-h + 14) + " " + w + " " + h + '"><rect x="-200" y="-300" width="400" height="400" fill="' + (bg || "#E4F6FF") + '"/><rect x="-200" y="-6" width="400" height="60" fill="' + (bg ? "#2F7A55" : "#9BDB7A") + '"/>' + inn + "</svg></g>"; }

  D20.night = D23.night; D20.day = D23.day;
  function up1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function can23(my, S) { return !S.busy && !S.over && !locked() && my === run; }
  // the globe comes in and plays the sentence; past: the verb in purple
  function play23(html, s, a) {
    var i = s.indexOf(" " + a + " "), P = i < 0 ? [[s, ""]] : [[s.slice(0, i), ""], [a, "night"], [s.slice(i + a.length + 2), ""]];
    ["out", "man", "fx"].forEach(function (q) { var e = $(q); if (e) e.parentNode.appendChild(e); }); // above everything the child has dragged
    $("out").innerHTML = '<g class="pop23"><rect width="600" height="330" fill="#DDF1FF"/>' + gAt(300, 328, 0.94, globe23("gb", snow23({ night: 1, bare: 1 }) + html)) + sent20(P, 300, 28, 29) + "</g>"; $("fs").innerHTML = '<b class="fixed">' + s + "</b>";
  }
  function big23(x) { return gAt(300, 290, 1.45, x); }
  SFX.shake23 = function () { [0, 0.1, 0.2, 0.3, 0.4].forEach(function (d, i) { beepX(1400 + i * 260, d, 0.1, "triangle"); }); };
  SFX.splash = function () { var c = ac(); if (!c) return; [0, 0.08, 0.17].forEach(function (d, i) { hit4(c, c.destination, c.currentTime + d, "bandpass", [900, 1500, 2300][i], 0.2, 0.32); }); };
  function man3() { return gAt(0, 0, 1, man23()); }
  function meetM23(w) { return '<g class="mta23">' + gAt(-78, 0, 1, who22(w)("wave", "")) + "</g>" + gAt(66, 0, 0.92, man23()); }
  // a big boot; h: who looks out of it
  function inboot23(w, trav) { var h = '<g class="' + (trav ? "" : "pek23") + '">' + gAt(-2, -78, 0.94, who22(w)(trav ? "up" : "", trav ? "o" : "")) + "</g>" + gAt(0, 0, 2.3, boot23()); return trav ? '<g class="rid23"><g class="jog23">' + h + "</g></g>" : h; }

  /* ================= game 1: Pull the Sky ================= */
  var ACT1 = { sat: ["cat", function () { return sit23("cat", "ball"); }], ride: ["monkey", function () { return ride23("monkey", "sled"); }], hid: ["frog", function () { return hid23("frog", "box"); }], met: ["Kim", function () { return meet23("Kim", "Mia"); }], give: ["Ben", function () { return give23("Ben", "dog", "bone"); }], write: ["Mia", function () { return write23("Mia", "card"); }] };
  function pair1(it, a, f) { return it.id === "met" ? gAt(-34, 0, 1, who22("Kim")(a, f)) + gAt(38, 0, 1, who22("Mia")(a, f)) : who22(ACT1[it.id][0])(a, f); }
  function tag23(k, x, y) { var c = D23[k]; return '<g transform="translate(' + x + " " + y + ')"><rect x="-74" y="-27" width="148" height="54" rx="14" fill="' + c[2] + '"' + s19(c[1], 4) + "/>" + tt9(k === "day" ? "every day" : "last night", 0, -3, 24, c[1], 800) + tt9(k === "day" ? "每天" : "昨晚", 0, 19, 18, c[1], 700) + "</g>"; }
  function playG1(r, done, first) {
    if (r >= R1.length) return done();
    title(GAMES[0], (r + 1) + " / " + R1.length);
    var it = R1[r], my = run, S = { busy: true }, missed = false, mvd = false, two = it.id === "met";
    function place(n) { return snow23({ night: n, nosky: 1, bare: 1, grass: 0, lake: two }); }
    function sky(x, ms) { var e = $("sky"); e.style.transition = ms ? "transform " + ms + "ms ease-out" : "none"; e.style.transform = "translate(" + x + "px,0px)"; }
    function who(a, f) { $("me").innerHTML = pair1(it, a || "", f || ""); }
    world('<g><g id="sky" class="drag6" style="transform:translate(-300px,0px)">' + place(0) + gAt(430, 112, 1.1, sun23(0, 0)) + tag23("day", 430, 186) + '<g transform="translate(600 0)">' + place(1) + gAt(170, 112, 1.1, moon23(0, 0)) + tag23("night", 170, 186) + '</g></g></g><g id="sman" transform="translate(212 312) scale(.8)" pointer-events="none">' + man23() + '</g><g id="me" pointer-events="none" transform="translate(' + (two ? 330 : 318) + ' 312) scale(1.3)">' + pair1(it, "wave", "") + '</g><g pointer-events="none"><path d="M306 58 L318 92 L334 58Z" fill="#fff"' + s19("#43208A", 4) + "/>" + sent20([[it.s, ""]], 300, 36, 32) + '<path d="M309 60 H331" stroke="#fff" stroke-width="6"/></g><g id="act" pointer-events="none"></g><g id="fx" pointer-events="none"></g>');
    panel.innerHTML = taskHTML("Every day, or last night? Pull the sky!", "是每天，还是昨晚？把天空拉过来，也可以点太阳或月亮！", listen17());
    function can() { return can23(my, S); }
    function ask() { sayAll([it.p, "q1"]); }
    function pick(n) {
      S.busy = true; try { player.pause(); } catch (e) {} SFX.whoosh(); sky(n ? -600 : 0, T(550));
      later(function () {
        if (my !== run) return; var ok = n === it.night;
        if (ok) {
          S.over = true; $("me").innerHTML = ""; $("sman").style.display = "none"; $("act").innerHTML = gAt(n ? 392 : 196, 312, it.id === "hid" || it.id === "sat" ? 1.4 : 1.25, ACT1[it.id][1]()); sparkle(n ? 392 : 196, 200, true); $("fs").innerHTML = '<b class="fixed">' + it.full + "</b>"; win17(it, n ? "ok1n" : "ok1d");
          mark(!missed, rc("sk-" + it.id, it.tag, it.q, it.opts, it.ans, n ? "The verb is in the past tense. It already happened." : "The verb tells what happens every day.")); sayAll([n ? "ok1n" : "ok1d", it.v]); nextBtn(function () { playG1(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); if (it.night) { $("sman").innerHTML = man23({ melt: 1 }); who("", "o"); } else { who("", "sleep"); $("act").innerHTML = zz19(two ? 380 : 352, 196); }
        bad(it.x[1], it.x[2]); say(it.x[0], function () { if (my !== run) return; sky(-300, T(550)); $("sman").innerHTML = man23(); $("act").innerHTML = ""; who("wave"); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(580)); });
      }, T(580));
    }
    var e = $("sky"); e.addEventListener("pointerdown", function () { mvd = false; }, true);
    drag12("sky", function () { return [-300, 0]; }, can, null, function (x) { if (x > -240) pick(0); else if (x < -360) pick(1); else sky(-300, T(250)); }, function (x) { mvd = true; e.style.transform = "translate(" + Math.max(-600, Math.min(0, x)) + "px,0px)"; });
    e.addEventListener("click", function (v) { if (mvd || !can()) return; var q = $("sv").getBoundingClientRect(), x = (v.clientX - q.left) / q.width * 600; if (Math.abs(x - 300) > 70) pick(x < 300 ? 0 : 1); });
    hear17(can, ask); window.__a = function () { return { can: can(), want: it.night, X: [130, 470], Y: 130, over: S.over, p: it.p }; };
    sayAll((first ? ["i1"] : []).concat([it.p, "q1"]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 2: Ice Fishing ================= */
  var ACT2 = { sit: function () { return sit23("lion", "log"); }, hide: function () { return hid23("Mia", "tree"); }, find: function () { return find23("cat", "ball"); }, tell: function () { return tell23("bear", ["cat", "Kim"], "story"); }, give: function () { return give23("monkey", "Ben", "gift"); }, meet: function () { return meet23("duck", "lion"); }, ride: function () { return ride23("dog", "sled"); }, write: function () { return write23("bunny", "song"); } };
  var FC23 = [["#7CC7F2", "#1D5F92"], ["#FFB38A", "#A8480A"], ["#B8E08A", "#3E7A1C"]];
  function playG2(r, done, first) {
    if (r >= R2.length) return done();
    title(GAMES[1], (r + 1) + " / " + R2.length);
    var it = R2[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), FX = [112, 312, 500], FY = [214, 278, 208], H = [322, 158], pos = H.slice();
    function line(x, y) { pos = [x, y]; $("hk").style.transform = "translate(" + x + "px," + y + "px)"; $("ln").setAttribute("d", "M392 34 L322 " + Math.min(96, y - 20) + " L" + x + " " + (y - 20)); }
    function glide(x, y, ms, cb) { var a = pos.slice(), t0 = Date.now(); ms = T(ms); (function st() { if (my !== run) return; var k = Math.min(1, (Date.now() - t0) / ms); line(a[0] + (x - a[0]) * k, a[1] + (y - a[1]) * k); if (k < 1) window.requestAnimationFrame(st); else if (cb) cb(); })(); }
    world('<rect width="600" height="330" fill="#BFE8FF"/><path d="M0 92 Q110 34 240 78 Q380 24 600 84 V120 H0Z" fill="#E4F0FC"' + s19("#A9C6E8") + "/>" + pine23(560, 96, 0.7) + '<rect y="112" width="600" height="220" fill="#58AEE0"/><path d="M0 170 q30 12 60 0 t60 0 M440 300 q30 12 60 0 t60 0"' + s19("#8FD0F5", 4) + ' fill="none"/><path d="M0 92 H262 L250 124 H0Z M382 92 H600 V124 H394Z" fill="#fff"' + s19("#7FA5CF", 4) + '/><g transform="translate(84 96)">' + bucket23(it.b) + '</g><g id="ang" transform="translate(452 96) scale(.8)">' + who22("bear")("out", "") + '</g><path d="M424 66 L392 34"' + s19("#8A5A20", 7) + '/><path id="ln" d="" fill="none"' + s19(K19, 2.6) + "/>" + O.map(function (j, i) { return '<g id="fi' + i + '" class="mv tapc" style="transform:translate(' + FX[i] + "px," + FY[i] + 'px)">' + hit20(176, 84) + '<g id="fi' + i + 'b">' + wfish23(it.opts[j], FC23[i][0], FC23[i][1]) + "</g></g>"; }).join("") + '<g id="hk" class="drag6"><circle r="34" fill="#fff" fill-opacity="0"/><circle cy="-14" r="7" fill="#E5533D"' + s19("#8E2415") + '/><path d="M0 -8 V6 Q0 20 -12 16 Q-18 12 -14 4"' + s19(K19, 5) + ' fill="none"/></g><g id="spl"></g><g id="out"></g><g id="fx"></g>');
    line(H[0], H[1]);
    panel.innerHTML = taskHTML("Catch the past tense of <b>" + it.b + "</b>!", it.b + " 的过去式是哪条鱼？把鱼钩拖过去，也可以点鱼！", listen17());
    function can() { return can23(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.whoosh();
      glide(FX[i] - 62, FY[i] + 6, 420, function () {
        SFX.pop();
        if (j === 0) {
          S.over = true; $("fi" + i).parentNode.appendChild($("fi" + i)); $("fi" + i + "b").innerHTML = wfish23(it.ok, FC23[i][0], FC23[i][1]) + gAt(-80, 12, 1.1, thing23(it.joke)); $("fi" + i).style.transition = "none"; SFX.splash();
          glide(322, 60, 560, function () { SFX.cheer(); glide(150, 40, 520, function () { SFX.ding(); later(function () { if (my !== run) return; $("fi" + i).style.display = "none"; play23(it.id === "tell" ? gAt(290, 290, 1.12, ACT2.tell()) : big23(ACT2[it.id]()), it.s, it.ok); sparkle(300, 180, true); }, T(700)); }); });
          (function fol() { if (my !== run || $("out").innerHTML) return; $("fi" + i).style.transform = "translate(" + (pos[0] + 62) + "px," + (pos[1] - 6) + "px)"; window.requestAnimationFrame(fol); })();
          win17(it, "ok2"); mark(!missed, rc("if-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ok + " is the past tense of " + it.b + ".")); sayAll(["ok2", it.v]); nextBtn(function () { playG2(r + 1, done); }); return;
        }
        missed = true; var N = it.x[j - 1]; SFX.splash(); kick6("fi" + i + "b", "shake12", T(600)); $("ang").innerHTML = who22("bear")("up", "o"); $("spl").innerHTML = '<g class="sqt23"><path d="M' + (FX[i] - 60) + " " + (FY[i] - 24) + " Q" + (FX[i] < 400 ? 330 : 470) + ' 90 446 34" fill="none"' + s19("#fff", 15) + '/><path d="M' + (FX[i] - 60) + " " + (FY[i] - 24) + " Q" + (FX[i] < 400 ? 330 : 470) + ' 90 446 34" fill="none"' + s19("#8FD0F5", 9) + "/></g>" + [[430, 24], [470, 20], [448, 6]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#8FD0F5"' + s19("#1D5F92", 2.4) + "/>"; }).join("");
        bad(N[1], N[2]); say(N[0], function () { if (my !== run) return; $("spl").innerHTML = ""; $("ang").innerHTML = who22("bear")("out", ""); glide(H[0], H[1], 420, function () { S.busy = false; ask(); }); });
      });
    }
    O.forEach(function (_, i) { $("fi" + i).addEventListener("click", function () { if (can()) pick(i); }); });
    drag12("hk", function () { return pos; }, can, null, function (x, y) { var b = -1, m = 110; FX.forEach(function (f, i) { var d = Math.sqrt(Math.pow(f - 20 - x, 2) + Math.pow((FY[i] - y) * 1.6, 2)); if (d < m) { m = d; b = i; } }); pos = [x, y]; if (b >= 0) pick(b); else glide(H[0], H[1], 250); }, function (x, y) { line(Math.max(10, Math.min(590, x)), Math.max(60, Math.min(322, y))); });
    hear17(can, ask); window.__b = function () { return { can: can(), O: O, X: FX, Y: FY, H: H, over: S.over, p: it.p }; };
    sayAll((first ? ["i2"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 3: Roll the Vowel ================= */
  var ACT3 = { sit: function () { return sit23(["bear", "bear"], "bench"); }, ride: function (st) { return ride23(["Kim", "Ben"], "sled", { still: st }); }, give: function () { return gAt(-150, 0, 1, who22("Ben")("up", "")) + give23("Kim", "cat", "hat"); }, write: function () { return write23("Mia", "note"); }, meet: function () { return gAt(22, 0, 0.86, '<g class="mta23">' + gAt(-132, 0, 1, who22("Ben")("wave", "")) + "</g>" + meet23("Kim", ["crab", "crab"])); } };
  function grow23(n) { return gAt(546, 318, 1, ball23(22 + n * 7)); }
  // the sentence with an open vowel; returns { h, x, y }
  function open23(it, y) {
    var fs = 31, A = it.pre + " ", B = " " + it.post, r, W; for (;;) { r = fs * 0.74; W = [wd20(A, fs) + fs * 0.12, wd20(it.P[0], fs * 1.1) + fs * 0.3, r * 2 + 4, wd20(it.P[2], fs * 1.1) + fs * 0.3, wd20(B, fs) + fs * 0.12]; if (W.reduce(function (a, b) { return a + b; }, 34) <= 584) break; fs *= 0.98; }
    var S = W.reduce(function (a, b) { return a + b; }, 0), x = 300 - S / 2, h = '<rect x="' + (x - 16) + '" y="' + (y - 34) + '" width="' + (S + 32) + '" height="68" rx="16" fill="#fff"' + s19("#43208A", 4) + "/>", X = [], t = [A, it.P[0], "", it.P[2], B];
    W.forEach(function (w, i) { X.push(x + w / 2); if (t[i]) h += tt9(t[i].trim(), x + w / 2 + (i === 0 ? -fs * 0.13 : i === 4 ? fs * 0.13 : 0), y + fs * 0.35, i === 1 || i === 3 ? fs * 1.06 : fs, i === 1 || i === 3 ? "#43208A" : K19, i === 1 || i === 3 ? 800 : 700); x += w; });
    return { h: h + '<circle cx="' + X[2] + '" cy="' + y + '" r="' + r + '" fill="#EDE4FF"' + s19("#43208A", 4) + "/>", x: X[2], y: y, r: r };
  }
  function vball23(t) { return '<circle r="42" fill="#fff"' + sn23("#7FA5CF", 4) + '/><path d="M-26 -20 Q-18 -32 -4 -34" fill="none"' + s19("#DCEBFA", 6) + "/>" + tt9(t, 0, 16, 46, "#43208A", 800); }
  function playG3(r, done, first) {
    if (r >= R3.length) return done();
    title(GAMES[2], (r + 1) + " / " + R3.length);
    var it = R3[r], my = run, S = { busy: true }, missed = false, V = shuffle([it.P[1], it.bad]), BX = [150, 390], BY = 262, G = open23(it, 44), last = r === R3.length - 1;
    function bg(n) { return n ? snow23({ night: 1 }) : snow23({ grass: 1 }); }
    world('<g id="bg">' + bg(1) + '</g><g id="mel"></g><g id="gb2">' + grow23(r) + "</g>" + G.h + '<g id="bas" transform="translate(270 138)"><rect x="-86" y="-30" width="172" height="60" rx="15" fill="' + D23.day[2] + '"' + s19(D23.day[1], 4) + '/><g transform="translate(-54 0) scale(.42)">' + sun23(0, 0) + "</g>" + tt9(it.b, 20, 12, 36, D23.day[1], 800) + "</g>" + V.map(function (v, i) { return '<g id="vb' + i + '" class="mv drag6" style="transform:translate(' + BX[i] + "px," + BY + 'px)">' + hit20(110, 110) + '<g id="vb' + i + 'b" class="rol23">' + vball23(v) + "</g></g>"; }).join("") + '<g id="out"></g><g id="man"></g><g id="fx"></g>');
    panel.innerHTML = taskHTML("Make the past tense of <b>" + it.b + "</b>! Which vowel?", "把 " + it.b + " 变成过去式，滚哪个元音进去？点一下，也可以拖进去！", listen17());
    function can() { return can23(my, S); }
    function ask() { say(it.p); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} SFX.whir(); cls("vb" + i + "b", "on"); moveTo("vb" + i, G.x, G.y, G.r / 44, T(560));
      later(function () {
        if (my !== run) return; SFX.pop(); cls("vb" + i + "b", "on", false);
        if (V[i] === it.P[1]) {
          S.over = true; SFX.shake23(); sparkle(G.x, G.y, true); win17(it, "ok3"); mark(!missed, rc("vo-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ans + " is the past tense of " + it.b + ".")); $("fs").innerHTML = '<b class="fixed">' + it.s + "</b>";
          later(function () { if (my !== run) return; play23(big23(ACT3[it.id]()), it.s, it.ans); $("man").innerHTML = '<g class="pop23">' + (last ? gAt(546, 322, 0.86, man23()) : grow23(r + 1)) + "</g>"; if (last) SFX.cheer(); }, T(900));
          sayAll(["ok3", it.v]); nextBtn(function () { playG3(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); $("bg").innerHTML = bg(0); $("mel").innerHTML = gAt(270, 300, 0.92, ACT3[it.id](1)); $("gb2").innerHTML = '<ellipse cx="546" cy="312" rx="40" ry="9" fill="#8FD0F5"' + s19("#4E9CCB") + "/>"; cls("vb" + (1 - i), "gone23"); cls("bas", "gone23"); bad(it.x[1], it.x[2]);
        say(it.x[0], function () { if (my !== run) return; $("bg").innerHTML = bg(1); $("mel").innerHTML = ""; $("gb2").innerHTML = grow23(r); cls("vb" + (1 - i), "gone23", false); cls("bas", "gone23", false); moveTo("vb" + i, BX[i], BY, 1, T(420)); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(450)); });
      }, T(600));
    }
    V.forEach(function (_, i) { drag12("vb" + i, function () { return [BX[i], BY]; }, can, function () { pick(i); }, function (x, y) { if (y < 130) pick(i); else moveTo("vb" + i, BX[i], BY, 1, T(240)); }); });
    hear17(can, ask); window.__c = function () { return { can: can(), V: V, want: V.indexOf(it.P[1]), X: BX, Y: BY, S: [G.x, G.y], over: S.over, p: it.p }; };
    sayAll((first ? ["i3"] : []).concat([it.p]), done9(my, function () { S.busy = false; }));
  }

  /* ================= game 4: Thaw the Band ================= */
  var ACT4 = {
    letter: [function () { return write23("monkey", "letter"); }, function () { return ride23("monkey", "letter"); }],
    sled: [function (st) { return ride23("lion", "sled", { still: st }); }, function () { return who22("lion")("", "") + gAt(0, -34, 1, '<rect x="-42" y="-22" width="84" height="44" rx="6" fill="#fff"' + s19("#1D3F8A") + "/>" + tt9("sled", -4, 10, 30, K19, 800)) + gAt(34, -40, 1.2, pen22()); }],
    hat: [function () { return find23("crab", "hat"); }, function () { return gAt(-46, 0, 1, who22("crab")("wave", "")) + '<g class="bob23">' + gAt(56, -8, 1.3, hat23("#2F6FD6")) + "</g>" + '<g transform="translate(-20 -112)"><rect x="-40" y="-18" width="80" height="36" rx="12" fill="#fff"' + s19(K19) + "/>" + tt9("Hello!", 0, 8, 23, K19, 800) + "</g>"; }],
    snow: [function () { return meetM23("Mia"); }, function () { return '<g class="rid23"><g class="jog23">' + gAt(0, 0, 0.8, man23()) + gAt(-6, -78, 0.8, who22("Mia")("up", "o")) + "</g></g>"; }],
    boot: [function () { return inboot23("Kim"); }, function () { return inboot23("Kim", 1); }]
  };
  // the instruments; the middle of the foot of the player at (0, 0)
  function plays23(w, i) {
    var M = [function () { return who22(w)("drum", "") + gAt(0, 2, 0.86, drum19()); },
      function () { return who22(w)("out", "o") + '<path d="M16 -52 L60 -70 L66 -46Z" fill="#FFD84D"' + s19("#8A5A08") + '/><path d="M-2 -56 L20 -52"' + s19("#8A5A08", 8) + '/><path d="M-2 -56 L20 -52"' + s19("#FFD84D", 4) + "/>"; },
      function () { return who22(w)("up", "") + [-40, 40].map(function (x) { return '<g transform="translate(' + x + ' -96)"><path d="M0 8 V28"' + s19("#8A5A20", 6) + '/><ellipse rx="11" ry="14" fill="#E5533D"' + s19("#8E2415") + '/><path d="M-10 0 H10"' + s19("#FFD84D", 4) + "/></g>"; }).join(""); },
      function () { return who22(w)("", "") + '<g transform="translate(0 -36) rotate(-24)"><path d="M20 -5 H64 V5 H20Z" fill="#8A5A20"' + s19("#5A3410") + '/><ellipse cx="6" rx="24" ry="19" fill="#F09455"' + s19("#8A3A10") + '/><circle cx="8" r="7" fill="#5A3410"/><path d="M-10 0 H60"' + s19("#fff", 2) + "/></g>"; },
      function () { return who22(w)("up", "") + [-40, 40].map(function (x) { return '<g transform="translate(' + x + ' -92)"><path d="M-14 12 Q-14 -12 0 -14 Q14 -12 14 12Z" fill="#FFD84D"' + s19("#8A5A08") + '/><circle cy="15" r="5" fill="#F5A623"' + s19("#8A5A08", 2.4) + "/></g>"; }).join(""); }];
    return M[i]();
  }
  function playG4(r, done, first) {
    if (r >= R4.length) return done();
    title(GAMES[3], (r + 1) + " / " + R4.length);
    var it = R4[r], my = run, S = { busy: true }, missed = false, O = shuffle([0, 1, 2]), last = r === R4.length - 1, W = O.map(function (j) { return Math.max(74, it.opts[j].length * 17 + 26); }), IX = [], x = 420 - (W[0] + W[1] + W[2] + 20) / 2, IY = 72, C = [126, 312], A = ACT4[it.id];
    W.forEach(function (w) { IX.push(x + w / 2); x += w + 10; });
    function sen(a) { return sent20([[it.pre, ""], a ? [a, "night"] : ["", "gap"], [it.post, ""]], 300, 32, 30); }
    function ice(html, on) { return on ? '<rect x="-120" y="-196" width="240" height="202" rx="16" fill="#BFE6F8"' + s19("#3E8FC4", 5) + '/><g class="frz23">' + gAt(0, 0, 0.92, html) + '</g><path d="M-104 -150 L-70 -184 M-104 -124 L-44 -184 M84 -8 L106 -30"' + s19("#fff", 7) + '/><path d="M-120 -190 q14 -14 30 -8 q20 -12 40 -2 q24 -10 44 0 q26 -10 46 0 q22 -10 40 0 q26 -8 40 10" fill="none"' + s19("#fff", 9) + "/>" : html; }
    function crew(n) { return R4.slice(0, n).map(function (q, i) { return '<g transform="translate(' + (286 + i * 66) + ' 314) scale(.78)"><g id="bq' + i + '">' + plays23(q.who, i) + "</g></g>"; }).join(""); }
    function frozen() { $("ic").innerHTML = ice(A[0](1), 1); }
    world('<g id="bg">' + snow23({ night: 1, nosky: 1, bare: 1 }) + '</g><g id="crw">' + crew(r) + '</g><g id="wrm"></g><g id="ic" transform="translate(' + C[0] + " " + C[1] + ')"></g><path d="M244 62 H600"' + s19("#5A3410", 20) + '/><path d="M244 62 H600"' + s19("#A8672F", 13) + "/>" + O.map(function (j, i) { return '<g id="ii' + i + '" class="mv drag6" style="transform:translate(' + IX[i] + "px," + IY + 'px)">' + '<rect x="' + (-W[i] / 2 - 4) + '" y="0" width="' + (W[i] + 8) + '" height="112" fill="#fff" fill-opacity="0"/>' + icic23(it.opts[j]) + "</g>"; }).join("") + '<g id="sn">' + sen() + '</g><g id="out"></g><g id="fx"></g>'); frozen();
    panel.innerHTML = taskHTML("Look at the picture! Which word is right?", "看图，哪个词对？点一下冰柱，也可以拖到冰上！", listen17());
    function can() { return can23(my, S); }
    function ask() { sayAll([it.p, "q4"]); }
    function pick(i) {
      S.busy = true; try { player.pause(); } catch (e) {} var j = O[i]; SFX.pop(); moveTo("ii" + i, C[0], 128, 0.9, T(420));
      later(function () {
        if (my !== run) return;
        if (j === 0) {
          S.over = true; SFX.crash(); $("ii" + i).style.display = "none"; $("ic").innerHTML = [[-90, -170, 40], [70, -180, 34], [-30, -120, 46], [90, -70, 38], [-100, -40, 32], [20, -20, 30]].map(function (p, k) { return '<path class="shr23" style="--dx:' + p[0] * 1.3 + "px;--dy:" + (40 + k * 12) + 'px" d="M' + (p[0] - p[2]) + " " + p[1] + " l" + p[2] + " " + -p[2] * 0.8 + " l" + p[2] * 0.9 + " " + p[2] + 'Z" fill="#BFE6F8"' + s19("#3E8FC4", 4) + "/>"; }).join(""); $("sn").innerHTML = sen(it.ans); win17(it, "ok4"); mark(!missed, rc("ic-" + it.id, it.tag, it.q, shuffle(it.opts.slice()), it.ans, it.ans + " is the past tense of " + it.b + "."));
          later(function () { if (my !== run) return; play23(big23(A[0]()), it.s, it.ans); }, T(620));
          sayAll(["ok4", it.v], function () { if (my !== run) return; $("out").innerHTML = ""; $("ic").innerHTML = ""; O.forEach(function (_, k) { $("ii" + k).style.display = "none"; }); $("crw").innerHTML = R4.slice(0, r + 1).map(function (q, k) { return '<g transform="translate(' + (300 + (k - r / 2) * 112) + ' 312) scale(1.12)"><g id="bq' + k + '" class="ply23">' + plays23(q.who, k) + "</g></g>"; }).join(""); sparkle(300, 190, true); if (last) confetti(40); music9({ n: r + 1, end: last ? 24 : 12 }); });
          nextBtn(function () { if (last) bagScreen(3, function () { show23(done); }); else playG4(r + 1, done); }); return;
        }
        missed = true; SFX.boing(); var N = it.x[j - 1]; $("ii" + i).style.display = "none"; bad(N[1], N[2]);
        if (j === 1) { $("bg").innerHTML = snow23({ nosky: 1, bare: 1 }); $("wrm").innerHTML = gAt(50, 96, 0.8, sun23(0, 0)); } else { $("ic").innerHTML = gAt(0, 0, 0.92, A[1]()); }
        say(N[0], function () { if (my !== run) return; $("bg").innerHTML = snow23({ night: 1, nosky: 1, bare: 1 }); $("wrm").innerHTML = ""; frozen(); var e = $("ii" + i); e.style.display = ""; moveTo("ii" + i, IX[i], IY, 1, T(350)); later(function () { if (my !== run) return; S.busy = false; ask(); }, T(380)); });
      }, T(460));
    }
    O.forEach(function (_, i) { drag12("ii" + i, function () { return [IX[i], IY]; }, can, function () { pick(i); }, function (x) { if (x < 262) pick(i); else moveTo("ii" + i, IX[i], IY, 0, T(240)); }); });
    hear17(can, ask); window.__d = function () { return { can: can(), O: O, X: IX, Y: IY + 26, S: [C[0], 150], over: S.over, p: it.p }; };
    sayAll((first ? ["i4"] : []).concat([it.p, "q4"]), done9(my, function () { S.busy = false; }));
  }

  /* ---------- my snow globe: two friends, two things that happened last night ---------- */
  var PICK17 = [["w", "Who is in your <b>snow globe</b>?", "你的雪花球里是谁？"], ["v", "What happened <b>last night</b>?", "昨晚发生了什么？"], ["b", "Who is your <b>second friend</b>?", "第二位朋友是谁？"], ["c", "What did your <b>second friend</b> do?", "第二位朋友做了什么？"]];
  function mine17() { return { w: my17.w || "bear", v: my17.v || "", b: my17.b || "", c: my17.c || "", k: my17.k || 0 }; }
  function full23() { var m = mine17(); return { w: m.w, v: m.v || "fish", b: m.b || "lion", c: m.c || "sock", k: m.k }; }
  function own22(k, x) { return D.OWN[k].filter(function (q) { return q[0] === x; })[0][1]; }
  function doA(w, v, st) { return v === "fish" ? ride23(w, "fish", { still: st }) : v === "cake" ? sit23(w, "cake") : v === "boot" ? inboot23(w) : v === "man" ? meetM23(w) : who22(w)("wave", ""); }
  function doB(w, c, l) { return c === "sock" ? find23(w, "sock") : c === "joke" ? tell23(w, [l || "bear"], "joke") : c === "song" ? write23(w, "song") : c === "hat" ? give23(w, "Mia", "hat") : who22(w)("wave", ""); }
  function in23(m, k) { return snow23({ night: 1, bare: 1, snow: 1 }) + (!k && m.v === "fish" ? gAt(300, 290, 1.05, doA(m.w, "fish")) : k && m.c === "joke" ? gAt(290, 290, 1.15, doB(m.b || "lion", "joke", m.w)) : big23(k ? doB(m.b || "lion", m.c, m.w) : m.v ? doA(m.w, m.v) : who22(m.w)("wave", ""))); }
  function photo17(id, m) { return '<g id="' + id + '">' + gAt(0, 150, 1, globe23(id + "g", in23(m, m.k && m.c ? 1 : 0))) + "</g>"; }
  function bagScreen(i, cb) {
    run++; var my = run, K = PICK17[i], O = D.OWN[K[0]], chosen = false; bag.push(i); gtitle.innerHTML = "<b>⭐ My snow globe</b><span>我的雪花球</span>"; my17.k = i > 1 ? 1 : 0;
    function art(v) { var m = mine17(), q = K[0]; return q === "w" || q === "b" ? gAt(0, 26, v === "bunny" ? 0.52 : 0.66, who22(v)("wave", "")) : q === "v" ? gAt(v === "man" ? 2 : v === "boot" ? -8 : 0, 26, v === "fish" ? 0.27 : v === "boot" ? 0.4 : v === "cake" ? 0.44 : 0.3, v === "man" ? gAt(-78, 0, 1, who22(m.w)("wave", "")) + gAt(72, 0, 0.92, man23()) : doA(m.w, v, 1)) : gAt(c23(v), 24, v === "joke" ? 0.34 : v === "hat" ? 0.36 : 0.44, doB(m.b || "lion", v, m.w)); }
    function c23(v) { return v === "sock" ? -4 : 0; }
    function draw() {
      var m = mine17(), g = m; if (i === 2) g = { w: m.b || "lion", v: "", b: "", c: "", k: 0 }; if (i === 3 && !m.c) g = { w: m.b || "lion", v: "", k: 0 };
      world('<rect width="600" height="330" fill="#DDF1FF"/><g transform="translate(178 170) scale(.76)">' + photo17("mp", g) + "</g>" + O.map(function (q, j) { var on = my17[K[0]] === q[0] && chosen; return '<g class="tapc pk10" data-i="' + j + '" transform="translate(' + (422 + (j % 2) * 118) + " " + (88 + Math.floor(j / 2) * 146) + ')"><rect x="-56" y="-64" width="112" height="130" rx="13" fill="#fff" stroke="' + (on ? "#1F9E5A" : "#FFB020") + '" stroke-width="' + (on ? 8 : 4) + '"/>' + art(q[0]) + two23(q[1]) + "</g>"; }).join("") + '<g id="fx"></g>');
      each(document.querySelectorAll(".pk10"), function (e) { e.addEventListener("click", function () { if (my !== run || locked()) return; my17[K[0]] = O[+e.getAttribute("data-i")][0]; chosen = true; draw(); SFX.chime(); sparkle(180, 200, true); var z = full23(); if (i === 1) say("oa_" + z.w + "_" + z.v); if (i === 3) sayAll(["oa_" + z.w + "_" + z.v, "ob_" + z.b + "_" + z.c]); if (!$("nextq")) nextBtn(cb, i === 3 ? "Shake my globe ▶ <small>摇我的雪花球</small>" : "Next game ▶ <small>下一个游戏</small>", true); }); });
    }
    function two23(t) { var w = t.split(" "), a; if (t.length < 11) return tt9(t, 0, 52, 19, "#1E2A4A", 800); a = [w[0], w.slice(1).join(" ")]; return tt9(a[0], 0, 42, 18, D23.night[1], 800) + tt9(a[1], 0, 59, a[1].length > 11 ? 14 : 17, "#1E2A4A", 800); }
    draw(); SFX.ding(); later(SFX.tune, 300); panel.innerHTML = '<div class="q"><div class="task">' + K[1] + "<small>" + K[2] + '</small></div><div class="note" id="note">⭐ ' + bag.length + " / 4</div></div>"; say("bag" + i);
  }
  function show23(done) {
    run++; var my = run, k, m = full23(), n = 0, busy = false; for (k in m) my17[k] = m[k]; gtitle.innerHTML = "<b>⭐ My snow globe</b><span>我的雪花球</span>";
    world('<rect width="600" height="330" fill="#DDF1FF"/><g id="gw" class="drag6"><g transform="translate(300 328) scale(.96)">' + globe23("mg", snow23({ night: 1, snow: 1 }) + gAt(200, 296, 1.3, who22(m.w)("wave", "")) + gAt(400, 296, 1.3, who22(m.b)("wave", ""))) + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task"><b>Shake</b> your snow globe!<small>摇一摇你的雪花球！点它，或者左右拖一拖！</small></div><div class="note" id="note"></div></div>';
    function shake() {
      if (my !== run || locked() || busy) return; busy = true; try { player.pause(); } catch (e) {} var b = n % 2; n++; SFX.shake23(); $("sgn").innerHTML = ""; shake23("mg", in23(m, b), function (ms, f) { later(f, T(ms)); });
      later(function () { if (my !== run) return; busy = false; var t = b ? [["And " + own22("b", m.b), ""], [own22("c", m.c).split(" ")[0], "night"], [own22("c", m.c).split(" ").slice(1).join(" ") + "!", ""]] : [["Last night, " + own22("w", m.w), ""], [own22("v", m.v).split(" ")[0], "night"], [own22("v", m.v).split(" ").slice(1).join(" ") + "!", ""]]; $("sgn").innerHTML = sent20(t, 300, 27, 29); SFX.cheer(); confetti(16); say(b ? "ob_" + m.b + "_" + m.c : "oa_" + m.w + "_" + m.v, function () { if (my === run && n === 1) say("mov2"); }); my17.k = b; if (n > 1 && !$("nextq")) nextBtn(function () { song23(done); }, "Sing and shake ▶ <small>一起唱歌</small>", true); }, T(1050));
    }
    drag12("gw", function () { return [0, 0]; }, function () { return my === run && !locked() && !busy; }, shake, function () { moveTo("gw", 0, 0, 0, T(200)); shake(); }, function (x) { $("gw").style.transform = "translate(" + Math.max(-60, Math.min(60, x)) + "px,0px)"; });
    window.__p = function () { return { can: my === run && !busy, n: n, S: [300, 190], m: m }; }; SFX.cheer(); say("mov");
  }
  /* the snow globe song: song_globe.mp3, 2 beats a second, 4 beats before the first word. The sun shines on the verb, the moon on its past tense. It plays through to the end */
  var LY23 = [["sit", "sat", "give", "gave"], ["hide", "hid", "meet", "met"], ["find", "found", "tell", "told"], ["ride", "rode", "write", "wrote"]], AC23 = { sit: function () { return sit23("bear", "drum"); }, give: function () { return give23("Kim", "dog", "gift"); }, hide: function () { return hid23("frog", "box"); }, meet: function () { return meet23("Ben", "frog"); }, find: function () { return find23("dog", "bone"); }, tell: function () { return tell23("parrot", ["Ben"], "joke"); }, ride: function () { return ride23("duck", "sled"); }, write: function () { return write23("Mia", "card"); } };
  function song23(done) {
    run++; var my = run, open = false, tok = "", pl = "", pa = "", WH = "🎵 No E-D! A new vowel! 不加 ed，换一个新元音！";
    gtitle.innerHTML = "<b>🎵 The snow globe song</b><span>雪花球之歌</span>";
    world('<g class="tapc" id="swt"><g id="bg"></g><g id="ac" transform="translate(300 312) scale(1.3)"></g><g id="dl"></g><g id="snw" class="gfl23">' + Array.apply(null, Array(40)).map(function (_, i) { return '<circle cx="' + (i * 83) % 600 + '" cy="' + (70 + (i * 59) % 250) + '" r="' + (7 + i % 4 * 3) + '" fill="#fff"' + sn23("#A9C6E8", 2.4) + "/>"; }).join("") + '</g></g><g id="sgn"></g><g id="fx"></g>');
    panel.innerHTML = '<div class="q"><div class="task">🎵 <b>Sing!</b> Tap the snow when you hear <b>Shake, shake!</b><small>一起唱！听到 Shake, shake，就点一点雪花！</small></div><div class="note" id="note">' + WH + "</div></div>";
    nextBtn(function () { player.pause(); player.ontimeupdate = null; playG4(R4.length, done); }, "Finish ▶ <small>完成</small>", true);
    function lyr(P, j) { var h = "", fs = 32, W, t; for (;;) { W = P.map(function (p) { return wd20(p[0], fs) + 18; }); t = W.reduce(function (a, b) { return a + b + 8; }, 24); if (t <= 580) break; fs *= 0.97; } var x = 300 - t / 2 + 16; h = '<rect x="' + (300 - t / 2) + '" y="6" width="' + t + '" height="54" rx="14" fill="#fff"' + s19("#43208A", 4) + "/>"; P.forEach(function (p, i) { var c = D23[p[1]]; if (i === j) h += '<rect x="' + x + '" y="12" width="' + W[i] + '" height="42" rx="9" fill="' + (c ? c[2] : "#FFEE58") + '"' + s19(c ? c[1] : "#8A5A08", 3) + "/>"; h += tt9(p[0], x + W[i] / 2, 44, fs, c ? c[1] : K19, 800); x += W[i] + 8; }); return h; }
    function words(b) {
      var q = Math.max(0, Math.min(5, Math.floor((b + 0.3) / 8))), P, j = -1, at;
      if (q < 4) { var l = LY23[q]; P = [[l[0], "day"], [l[1], "night"], [l[2], "day"], [l[3], "night"], ["shake, shake!", ""]]; at = [0, 1, 3, 4, 6]; } else if (b < 35.7) { q = 4; P = [["No E-D!", ""]]; at = [32]; } else if (b < 39.7) { q = 5; P = [["A new vowel!", ""]]; at = [36]; } else { q = 6; P = [["Hey!", ""]]; at = [40]; }
      at.forEach(function (a, i) { if (b >= (q < 4 ? q * 8 : 0) + a - 0.12) j = i; }); var k = q + "/" + j; if (k === tok) return; tok = k; if (q < 4 && j === 4) shk(); if (q === 6 && j === 0) { SFX.cheer(); confetti(40); } $("sgn").innerHTML = lyr(P, j);
    }
    function shk() { cls("snw", "on"); kick6("dl", "shk23", 900); later(function () { cls("snw", "on", false); }, 700); }
    function pose(b) {
      var L = ((b % 8) + 8) % 8, q = b < 0 ? -1 : Math.floor((b + 0.1) / 8), i = q >= 0 && q < 4 ? (L < 2.9 ? 0 : L < 5.9 ? 2 : -1) : -1, n = i === 0 ? L >= 0.95 : i === 2 ? L >= 3.95 : (q >= 4 || q < 0 || true), up = b >= 0 && b - Math.floor(b) < 0.5, key = q + "/" + i + (n ? "n" : "d");
      if (key !== pl) { pl = key; $("bg").innerHTML = snow23({ night: n, bare: 1 }); var a = i < 0 ? "" : LY23[q][i]; if (a !== pa) { pa = a; $("ac").innerHTML = a ? AC23[a]() : ""; } }
      var row = i < 0, d = row + "/" + up; if (d !== $("dl").getAttribute("data-k")) { $("dl").setAttribute("data-k", d); $("dl").innerHTML = row ? ["Kim", "bear", "duck", "bunny", "Ben", "monkey"].map(function (w, j) { return gAt(60 + j * 96, 314 - (up === (j % 2 === 0) ? 12 : 0), 1.05, who22(w)(up === (j % 2 === 0) ? "up" : "wave", up ? "o" : "")); }).join("") : gAt(44, 314 - (up ? 6 : 0), 0.92, who22("lion")("wave", up ? "o" : "")) + gAt(556, 314 - (up ? 0 : 6), 0.92, who22("bunny")("wave", up ? "o" : "")); }
    }
    function frame() { if (my !== run) return; var t = FAST ? 0 : player.currentTime || 0, b = open ? (Date.now() % 100000) / 500 % 4 + 40 : t * 2 - 4; pose(b); if (!open) words(b); window.__sb = b; window.requestAnimationFrame(frame); }
    function sing() { open = false; tok = ""; pl = ""; say("song_globe", function () { if (my !== run) return; open = true; SFX.cheer(); note("👏 Tap the snow to sing again! 点一点雪地，再唱一遍！"); }); }
    $("swt").addEventListener("click", function () { if (my !== run || locked()) return; if (open) sing(); else { SFX.shake23(); shk(); } });
    window.__e = function () { return { can: my === run, open: open }; }; sing(); frame();
  }
  window.__party = function (w, v, b, c) { my17 = { w: w, v: v, b: b, c: c }; show23(function () { __lefTest.startGame(3, 5); }); };
