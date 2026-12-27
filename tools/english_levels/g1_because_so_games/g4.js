  /* ================= game 4: The Barn Cinema. The child puts the little word between two pictures, and the film plays at once: the film of the sentence, or a mixed-up film ================= */
  var FX62 = [112, 488], WX62 = [222, 378], WY62 = 258, SC62 = [300, 146, 308];
  function aud62(o) { o = o || {}; return [[58, 318, 0.62, goat62({ f: o.f || "" })], [122, 322, 0.62, dck62({ laugh: o.f === "happy" })], [502, 320, 0.64, pig62({ f: o.f || "o" })], [564, 318, 0.56, shp62()]].map(function (q, i) { return gAt(q[0], q[1], 1, '<g class="' + (o.jump ? "hpy57" + (i % 2 ? " b" : "") : "") + '"><g transform="scale(' + (i > 1 ? -q[2] : q[2]) + " " + q[2] + ')">' + q[3] + "</g></g>"); }).join("") + [[90, 326], [530, 326]].map(function (p) { return gAt(p[0], p[1], 0.8, bag62()); }).join(""); }
  function cin62() { return ins62({ dark: 1 }) + R30(6, 46, 588, 172, 10, "#FDFDF7", "#1E0E10", 8); }
  function crt62() { return [0, 1, 2, 3, 4].map(function (i) { return [12 + i * 24, 468 + i * 24].map(function (x) { return R30(x, 50, 24, 188, 8, i % 2 ? "#C92A3E" : "#E5405A", "#7A1020", 4); }).join(""); }).join(""); }
  function wrd62(w) { return plt61(w === "so" ? ", so" : w, { fs: 34, w: 148, h: 62 }); }
  function playG4(r, done, first, seen) {
    run++; window.__o = 0; if (r === 0 && !seen) return open4g62(function () { playG4(0, done, 0, 1); });
    var my = run, S = { busy: true }, it, miss = false, O = [], hold = -1, hx = 0, hy = 0;
    world(cin62() + lay59(["fr", "gp", "au"]) + '<g id="p0" class="tapc" style="touch-action:none;cursor:pointer"></g><g id="p1" class="tapc" style="touch-action:none;cursor:pointer"></g>' + lay59(["fl", "se", "fx"]));
    function item() { it = R4[r]; miss = false; O = r % 2 ? ["so", "because"] : ["because", "so"]; title(GAMES[3], (r + 1) + " / " + R4.length); note(""); ask(); }
    function sent(o) { in28("se", gcd61(it.su + " ☐ " + it.en, 300, 27, 32, o)); }
    function put(i) { in28("p" + i, wrd62(O[i]) + hitAt(0, 0, 154, 78)); pos40("p" + i, WX62[i], WY62, 1); }
    function ask() { S.over = false; hold = -1; var F = FLM62[it.id]; in28("fx", ""); in28("fl", ""); in28("fr", frm62(FX62[0], 132, 190, F.L()) + frm62(FX62[1], 132, 190, F.R())); in28("gp", R30(218, 100, 164, 64, 12, "#FFF3B0", "#E08A00", 5)); in28("au", aud62()); put(0); put(1); sent(); S.busy = false; say("q4_" + it.id); }
    [0, 1].forEach(function (i) { drag60("p" + i, function (x, y) { if (!can28(my, S) || hold >= 0) return false; hold = i; hx = WX62[i] - x; hy = WY62 - y; SFX.pop39(); return true; }, function (x, y) { if (hold === i) pos40("p" + i, x + hx, y + hy, 1.05); }, function (x, y, c) { if (hold !== i) return; hold = -1; if (S.busy) return; if (c) return put(i); pick(i, x + hx, y + hy); }); });
    function pick(i, x0, y0) {
      S.busy = true; hush(); note(""); var w = O[i], ok = w === it.ans; SFX.whoosh(); in28("p" + (1 - i), "");
      run37(T(380), function (v) { pos40("p" + i, mix47(x0, 300, v), mix47(y0, 132, v), 1); }, function () {
        in28("p" + i, ""); in28("gp", gAt(300, 132, 1, wrd62(w))); in28("se", gcd61(it.su + (w === "so" ? ", so " : " because ") + it.en, 300, 27, 32, { pop: 1 })); w === "so" ? SFX.dom62() : SFX.zzz62();
        if (ok) { S.over = true; mark(!miss, rcq55(it, "bc-")); ok31("<b>" + it.vt + "</b>"); } else miss = true;
        later(function () {
          in28("fr", ""); in28("gp", ""); var e = wait60(ok ? 2 : 1, function () { ok ? yes() : no(); }); if (ok) say("a4_" + it.id, e); film(it.id, ok, 3000, e);
        }, T(650));
      });
    }
    function yes() { SFX.cheer(); SFX.clap && SFX.clap(); confetti(18); in28("au", aud62({ f: "happy", jump: 1 })); later(function () { r++; r < R4.length ? item() : last(); }, T(1100)); }
    // the audience throws popcorn at the mixed-up film
    function no() {
      in28("au", aud62({ jump: 1 })); SFX.pcn62(12); var Q = []; for (var i = 0; i < 16; i++) Q.push([[70, 140, 470, 540][i % 4], 280, 170 + (i * 67) % 260, 80 + (i * 43) % 130, (i % 8) * 0.07]);
      run37(T(1500), function (v) { in28("fx", Q.map(function (q) { var u = Math.max(0, Math.min(1, (v - q[4]) / 0.45)), d = Math.max(0, (v - q[4] - 0.45) / 0.5); return u ? pcn62(mix47(q[0], q[2], u), mix47(q[1], q[3], u) - 50 * Math.sin(u * 3.14) + 220 * d * d, 1.5) : ""; }).join("")); }, function () { in28("fx", ""); say(wrong33("e4_" + it.id), ask); });
    }
    function film(id, ok, ms, cb) { in28("fl", R30(6, 46, 588, 200, 10, "#1E0E10", "#1E0E10", 8) + crt62() + frm62(SC62[0], SC62[1], SC62[2], '<g id="pl"></g>', "#fff")); fsn62(id, ok, my); run37(T(ms), function (v) { in28("pl", FLM62[id][ok ? "ok" : "no"](v)); }, cb); }
    // all mixed-up films once more, one after the other
    function last() {
      in28("se", gcd61("The mixed-up films!", 300, 27, 32, { plain: 1 })); in28("p0", ""); in28("p1", ""); in28("fr", ""); in28("gp", ""); in28("au", aud62()); var L = ["snow", "ball", "ice", "pop"], k = 0; note("");
      in28("fl", R30(6, 46, 588, 200, 10, "#1E0E10", "#1E0E10", 8) + crt62() + frm62(SC62[0], SC62[1], SC62[2], FLM62.snow.no(0), "#fff")); say("fin4", function go() { if (k === 4) { SFX.cheer(); confetti(40); in28("au", aud62({ f: "happy", jump: 1 })); return later(function () { end62(done); }, T(1300)); } film(L[k], 0, 2300, function () { k++; SFX.gig55(); later(go, T(350)); }); });
    }
    pn31("<b>Put in the little word, and the film starts!</b>", "把连词放进空格，电影马上开始！", listen17()); hear17(function () { return can28(my, S); }, function () { hush(); say("q4_" + it.id); });
    window.__d = function () { return { can: can28(my, S), X: WX62, Y: [WY62, WY62], O: O, w: it.ans, r: r, over: S.over, id: it.id, n: "q4_" + it.id, M: [300, 132] }; };
    item();
  }
  // the sounds of a film
  function fsn62(id, ok, my) {
    var L = { snow1: [[1100, SFX.sld57]], snow0: [[200, SFX.sld57], [1400, SFX.pou61], [2300, SFX.ach61]], ball1: [[100, SFX.whoosh], [1250, SFX.crs62], [2000, SFX.boing]], ball0: [[500, SFX.crs62], [1900, SFX.boing], [2300, SFX.boing]], ice1: [[200, SFX.fall47], [1050, SFX.plop34], [2100, SFX.krr47]], ice0: [[200, SFX.krr47], [1700, SFX.fall47], [2100, SFX.plop34]], pop1: [[740, SFX.bang40], [1300, SFX.cry61]], pop0: [[100, SFX.cry61], [1000, SFX.cry61], [1800, SFX.bang40]] }[id + (ok ? 1 : 0)] || [];
    L.forEach(function (q) { later(function () { q[1] && q[1](); }, T(q[0])); });
  }
  function open4g62(cb) {
    world(cin62() + frm62(FX62[0], 132, 190, FLM62.snow.L()) + frm62(FX62[1], 132, 190, FLM62.snow.R()) + '<g id="gw">' + gAt(300, 132, 1, R30(-80, -31, 160, 62, 14, "#8C96C0", "#33425E", 6)) + "</g>" + aud62() + lay59(["fx", "hd"]));
    opn60("i4", 3, [[1500, function () { SFX.boing(); run37(T(900), function (v) { pos40("gw", 40 * v, 200 * v * v, 1, 14 * v); }, function () { SFX.clo55(); in28("gw", ""); in28("fx", R30(218, 100, 164, 64, 12, "#FFF3B0", "#E08A00", 5) + tt9("?", 300, 149, 48, "#8A4B0C", 800)); }); }], [3900, function () { hnd60(300, 146); }]], cb);
  }
