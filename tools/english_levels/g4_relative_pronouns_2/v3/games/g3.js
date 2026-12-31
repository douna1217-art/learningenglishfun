  /* ================= game 3: Tie the Kites. Tap a verb, then the noun that it goes with; the string between them holds, or it breaks ================= */
  function playG3(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open3g4(function () { playG3(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, st = 0, C = [], P = null, T1 = 0, W1 = 0, F1 = 0, now = 0, vb = -1, NC = ["#2F6FD6", "#2F6FD6"], tied = [];
    world('<g pointer-events="none"><g id="pc"></g>' + R30(0, 190, 600, 140, 0, "#FFFDF4") + '<path d="M0 190 H600"' + s19("#C98A45", 6) + "/>" + lay59(["cl", "ra", "rb", "fx"]) + '</g><g id="ta"></g>');
    mov4(function (u) { now = u; if (it) in28("pc", pic32(it.n, T1, W1, now, F1)); });
    // both rows, always with the same letters; the active words are lit
    function rows() {
      function one(a, b, y, id) { var L = it.P.slice(a, b).map(function (p, i) { return [p[0] + (a + i === it.P.length - 1 ? "." : ""), p[1]]; }), q = row4(L, 300, y, 32, 540); in28(id, q.h); L.forEach(function (p, i) { C[a + i] = [q.C[i][0], y, Math.max(q.C[i][1] + 14, 84), q.C[i][1] + 10]; }); }
      one(0, it.R0, 226, "ra"); one(it.R0, it.P.length, 294, "rb");
    }
    function idx(k, n) { for (var i = 0; i < it.P.length; i++) if (it.P[i][1] === k && it.P[i][2] === n) return i; }
    function rope(a, b, u, c) { var A = C[a], Z = C[b], x = mix47(A[0], Z[0], u), y = mix47(A[1], Z[1], u); if (A[1] === Z[1]) { var d = A[1] === 226 ? -1 : 1; return '<path d="M' + A[0] + " " + (A[1] + 26 * d) + " Q" + (A[0] + x) / 2 + " " + (A[1] + 44 * d) + " " + x + " " + (A[1] + 26 * d) + '" fill="none"' + s19(c, 6) + "/>"; } return '<path d="M' + A[0].toFixed(1) + " " + A[1] + " L" + x.toFixed(1) + " " + y.toFixed(1) + '"' + s19(c, 7) + "/>"; }
    function strings(x) { in28("cl", tied.map(function (k) { return rope(idx("v", k), idx("n", k), 1, k ? "#2F6FD6" : "#1F9D55"); }).join("") + (x || "")); }
    function ring(i, c) { var q = C[i]; return R30(q[0] - q[3] / 2, q[1] - 31, q[3], 62, 14, "none", c, 6); }
    function hits() { var L = act(); $("ta").innerHTML = L.map(function (i) { var q = C[i]; return '<rect id="h' + i + '" class="tapc" x="' + (q[0] - q[2] / 2) + '" y="' + (q[1] - 33) + '" width="' + q[2] + '" height="66" fill="#fff" fill-opacity="0"/>'; }).join(""); L.forEach(function (i) { $("h" + i).addEventListener("click", function () { tap(i); }); }); }
    function act() { return it.P.map(function (p, i) { return i; }).filter(function (i) { return st ? it.P[i][1] === "n" : it.P[i][1] === "v" && tied.indexOf(it.P[i][2]) < 0; }); }
    function task() { $("panel").querySelector(".task").innerHTML = st ? "<b>Now tap the noun it goes with!</b><small>这个动词说的是哪个名词？点一点！</small>" : tied.length ? "<b>Now tap the other verb!</b><small>还有一个动词！点它，再点它跟着的名词！</small>" : "<b>Tap a verb first!</b><small>先点一个动词（棕色），再点它跟着的名词！</small>"; }
    function item() { it = R3[r]; it.R0 = it.R; miss = false; st = 0; T1 = W1 = F1 = 0; tied = []; title(GAMES[2], (r + 1) + " / 5"); note(""); rows(); strings(); in28("fx", ""); st = 0; task(); hits(); ask4(my, S, "q3_" + it.n); }
    function tap(i) {
      if (!can28(my, S)) return; hush(); S.tk++; note(""); SFX.tap(); if (!st) { vb = i; st = 1; in28("fx", ring(i, "#E08A00")); task(); hits(); return; }
      S.busy = true; $("ta").innerHTML = ""; var k = it.P[vb][2], ok = it.P[i][2] === k; SFX.rop59(); run106(T(450), function (u) { strings(rope(vb, i, u, ok ? k ? "#2F6FD6" : "#1F9D55" : "#E5533D")); }, function () { ok ? right(k) : wrong(i, k); });
    }
    function num(k) { return /s$/.test(it.P[idx("n", k)][0]) ? 2 : 1; }
    function wrong(i, k) {
      miss = true; SFX.boing(); in28("fx", ring(i, "#E5533D")); var bad = 3 - num(1 - k); if (k) T1 = bad; else W1 = bad; // the verb k claims the other number
      no4("n3_" + it.n + k); run106(T(500), function (u) { strings(Math.floor(u * 8) % 2 ? "" : rope(vb, i, 1, "#E5533D")); }, function () { strings(); });
      say("n3_" + it.n + k, function () { state(); in28("fx", ""); SFX.pop(); st = 0; task(); hits(); ask4(my, S, tied.length ? "q3_x" : "q3_" + it.n); });
    }
    // what the picture shows: only what is tied already
    function state() { W1 = tied.indexOf(1) >= 0 ? num(1) : 0; T1 = tied.indexOf(0) >= 0 ? num(0) : 0; }
    // the child ties both pairs
    function right(k) {
      in28("fx", ""); tied.push(k); state(); strings(); st = 0; note('<span class="ok">✓</span>'); SFX.ding(); confetti(10);
      if (tied.length < 2) return later(function () { task(); hits(); ask4(my, S, "q3_x"); }, T(500));
      var a = it.P[idx("n", 1)][0], b = it.P[idx("n", 0)][0]; mark(!miss, rc4(it.id, "c", it.f.replace(" " + it.P[idx("v", 1)][0] + " " + it.P[it.P.length - 1][0], " ___ " + it.P[it.P.length - 1][0]), ["is", "are"], it.P[idx("v", 1)][0], (it.P[idx("v", 1)][0] === "is" ? "One " + a + ", so we use is." : "More than one: " + a + ". So we use are."))); confetti(18); SFX.chime();
      // first the sentence with its picture, then the kites come free
      say("q3_" + it.n, function () { if (it.n !== 3) SFX.whoosh(); run106(T(1800), function (u) { F1 = u; }, function () { later(function () { r++; r < 5 ? item() : last(); }, T(900)); }); });
    }
    function last() { S.over = true; H4 = null; SFX.fanfare(); confetti(40); later(done, T(1200)); }
    pnl4("<b>Tap a verb first!</b>", "先点一个动词（棕色），再点它跟着的名词！", "", my, S); $("hear").classList.add("sm4");
    H4 = function () { return it ? hk4(3, r, my, S, it.id, (tied.length ? 4 : 0) + (st ? 1 + it.P[vb][2] : 0), act().map(function (i) { return [it.P[i][0], st ? it.P[i][2] === it.P[vb][2] : true, [C[i][0], C[i][1]]]; })) : null; };
    item();
  }
  var open3g4 = opn4("i3", 2, function () { return gdn2(230) + tre2(300, 316, 1.7); }, function (u) { in28("o0", wnd2(u, [60, 210]) + at4(250, 120, prs2("Mo"), 1, 10 * sn4(u, 0.6)) + at4(352, 112, prs2("Dino"), 1, -10 * sn4(u, 0.6)) + at4(90, 318, fr4("Ben", { face: "o", R: [40, -92] }), 1.15) + at4(510, 318, bolt4({ face: "lost" }), 0.95)); });
