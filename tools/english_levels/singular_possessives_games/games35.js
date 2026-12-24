  D30.a = K33.a; D30.b = K33.b; D30.s = K33.p;
  function guess34(cb) {
    pick31({ t: ["🔎 The sixth bed", "第六张床是谁的？", "Five puppies, but <b>six beds</b>! Who sleeps in the sixth bed? <b>Guess!</b>", "五只小狗，却有六张床！第六张床上睡的是谁？猜一猜，点一点！"], k: "guess", w: 150, O: ["mo", "bolt", "bird"], bg: room35({ t: "night" }) + gAt(300, 158, 1.1, dbed35({ t: 1, bit: 1, lump: 1 })), y: 246, h: 146, pic: function (v) { return v === "bird" ? gAt(-6, 10, 1.4, bird16({ stand: 1 })) : v === "mo" ? gAt(0, 58, 1, mo28({ still: 1 })) : gAt(0, 60, 0.62, bolt32()); }, say: function (v) { return "g_" + v; }, cb: function (v) { my17.g = v; cb(); } });
  }
  function put35(id, x, y, ms) { var e = $(id); if (!e) return; if (!ms) { e.style.transition = "none"; moveTo(id, x, y, 0, 0); void e.getBoundingClientRect(); } else moveTo(id, x, y, 0, ms); }
  function gone35(id) { in28(id, ""); }

  /* ================= game 1: Runaway Bone. Throw the tag 's to the owner ================= */
  function snd35() { return '<path d="M-40 14 L0 -34 L40 14Z" fill="#F6D9A0"' + s19("#8A5A20", 5) + '/><path d="M-38 16 Q-20 28 0 18 Q20 28 38 16" fill="none"' + s19("#5CB35C", 8) + '/><path d="M-40 26 H40 L34 38 H-34Z" fill="#F6D9A0"' + s19("#8A5A20", 5) + "/>"; }
  var TH35 = { // the thing, middle at (0, 0)
    dog: function () { return gAt(0, 0, 1.15, bone35()); }, ben: snd35, bun: function () { return gAt(0, 2, 2.1, carr22()); }, dad: function () { return gAt(-8, 32, 1.25, boot23(1, "#C9742F")); }
  }, EY35 = { dog: [16, -4], ben: [0, 2], bun: [2, -2], dad: [0, -6] };
  function legs35(id) { function lg(x, b) { return '<g transform="translate(' + x + ' -26)"><g class="lg21r' + (b ? " b" : "") + '"><path d="M0 0 V20 H9" fill="none"' + s19(K19, 6) + "/></g></g>"; } var e = EY35[id]; return lg(-13, 1) + lg(13) + gAt(0, -48, 1, TH35[id]() + gAt(e[0], e[1], 1, '<circle cx="-8" r="7" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="9" r="7" fill="#fff"' + s19(K19, 2.6) + '/><circle cx="-6" r="3.4" fill="#1E2A4A"/><circle cx="11" r="3.4" fill="#1E2A4A"/><path d="M-7 11 Q1 20 9 11Z" fill="#8E2415"' + s19(K19, 2.4) + "/>")); }
  function own35(id, o) { o = o || {}; if (o.run) return id === "dog" ? gAt(0, 0, 1.2, side21("dog", { run: 1 })) : id === "ben" ? gAt(0, 0, 1.12, side21("Ben", { run: 1 })) : id === "dad" ? sdad34({ run: 1 }) : '<g class="jmp19">' + bun22({}) + "</g>"; return id === "dog" ? gAt(0, 0, 1.12, pup35("Lucky", o)) : id === "ben" ? gAt(0, 0, 1.12, person17("Ben", o)) : id === "dad" ? dad34(o) : bun22(o); }
  function wp35(t, k, x, y, w) { return '<g transform="translate(' + x + " " + y + ')">' + R30(-w / 2, -24, w, 48, 13, "#fff", K33[k][0], 5) + tt9(t, 0, 10, 28, K33[k][1], 800) + "</g>"; }
  function playG1(r, done, first) {
    if (first && !my17.g) return guess34(function () { playG1(r, done, first); });
    run++; var my = run, S = { busy: true }, it, miss = false, OX, TX, GY = 262, T0 = [300, 214];
    world(yard35() + '<g id="sg"></g><g id="big"></g><g id="wd"></g><g id="ow" class="mv"></g><g id="th" class="mv"></g><g id="tg" transform="translate(300 214)" pointer-events="none"></g><g id="tp"></g><g id="fx" pointer-events="none"></g>');
    function shelf(n) { in28("sg", R1.map(function (z, i) { return gAt(80 + i * 146.7, 26, 1, i < n ? lab35(z.a, z.b, { fs: 14.5, w: 140 }) : R30(-70, -14, 140, 28, 10, "#EAF4FF", "#5B6B86", 3)); }).join("")); }
    function words(on) { in28("wd", on ? wp35(it.a, "a", OX, 298, 158) + wp35(it.b, "b", TX, 298, 158) : ""); }
    function stand() { in28("ow", own35(it.id)); in28("th", gAt(0, -40, 1.05, TH35[it.id]())); put35("ow", OX, GY); put35("th", TX, GY); in28("tg", tag35(1.15)); $("tg").setAttribute("transform", "translate(300 214)"); words(1); }
    function item() { it = R1[r]; miss = false; S.over = false; S.busy = false; OX = it.sw ? 460 : 140; TX = it.sw ? 140 : 460; title(GAMES[0], (r + 1) + " / " + R1.length); note(""); shelf(r); gone35("big"); stand(); sayAll((first && !S.told ? ["i1"] : []).concat([it.p])); S.told = 1; }
    function taps() { in28("tp", ['<g id="tl" class="tapc"><rect x="20" y="130" width="240" height="196" fill="#fff" fill-opacity="0"/></g>', '<g id="tr" class="tapc"><rect x="340" y="130" width="240" height="196" fill="#fff" fill-opacity="0"/></g>'].join("")); $("tl").addEventListener("click", function () { go(0); }); $("tr").addEventListener("click", function () { go(1); }); }
    function go(side) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.whoosh(); var x = side ? 460 : 140, dir = it.sw ? -1 : 1;
      if (x === OX) { S.over = true; mark(!miss, rcq31(it, "rb-")); arc34("tg", T0, [OX, 168], 40, T(420), function () {
        SFX.ding(); in28("ow", '<g class="jmp31">' + own35(it.id, { arm: "up" }) + "</g>"); gone35("tg"); words(0); in28("big", '<g class="pop28">' + gAt(300, 88, 1, lab35(it.a, it.b, { fs: 40 })) + "</g>"); ok31("<b>" + it.w + "</b>"); say(it.f);
        put35("th", OX - dir * -78, GY, T(600)); later(function () { SFX.tune(); sparkle(OX, 200, true); in28("ow", own35(it.id, { arm: "up" })); shelf(r + 1); }, T(620));
        later(function () { r++; if (r >= R1.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(2300)); }); return; }
      // the thing thinks it is the owner: the tag bounces off, the thing runs away, the owner runs behind
      miss = true; arc34("tg", T0, [TX, 150], 40, T(420), function () {
        SFX.boing(); arc34("tg", [TX, 150], [TX + (it.sw ? 90 : -90), 262], 60, T(420)); words(0); in28("th", '<g transform="scale(' + dir + ' 1)">' + legs35(it.id) + "</g>"); in28("fx", '<g class="pop28">' + R30(TX - 62, 104, 124, 40, 14, "#fff", "#B5431B", 4) + tt9("Me! Me!", TX, 132, 23, "#D6321E", 800) + "</g>"); if (it.id === "dog") SFX.bark35();
        later(function () { in28("fx", ""); put35("th", dir > 0 ? 700 : -100, GY, T(1500)); in28("ow", '<g transform="scale(' + dir + ' 1)">' + own35(it.id, { run: 1 }) + "</g>"); put35("ow", dir > 0 ? 600 : 0, GY, T(1500)); [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2].forEach(function (t) { beepX(300 + t * 250, t, 0.08, "square"); }); }, T(900));
        later(function () { stand(); say(wrong33("g1" + it.id), function () { S.busy = false; say(it.p); }); }, T(2550)); });
    }
    pn31("<b>Throw the tag <span style=\"color:#7A35D8\">'s</span> to the owner!</b>", "谁是主人？点一点，把 's 的牌子扔给它！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__a = function () { return { can: can28(my, S), X: [140, 460], Y: 250, w: it.sw ? 1 : 0, r: r, over: S.over, id: it.id }; };
    taps(); item();
  }
  SFX.bark35 = function () { [0, 0.22].forEach(function (t) { beepX(330, t, 0.07, "sawtooth"); beepX(210, t + 0.06, 0.08, "sawtooth"); }); };
  SFX.meow35 = function () { [520, 640, 740, 700, 600, 500].forEach(function (f, i) { beepX(f, i * 0.07, 0.09, "triangle"); }); };

  /* ================= game 2: Bubble Bath. The picture decides: dogs or dog's ================= */
  function foam35(x, y, s) { return gAt(x, y, s || 1, '<g fill="#fff"' + s19("#8FB9DD", 3) + '><circle cx="-13" cy="0" r="10"/><circle cx="13" cy="1" r="10"/><circle cx="0" cy="-6" r="13"/></g><circle cy="-3" r="10" fill="#fff"/>'); }
  function towl35() { return '<path d="M-24 -66 Q0 -50 24 -66 L34 -18 Q16 -8 14 -12 L10 -44 Q0 -40 -10 -44 L-14 -12 Q-18 -8 -34 -18Z" fill="#E5533D"' + s19("#8E2415", 4) + '/><path d="M-30 -28 L-15 -21 M30 -28 L15 -21"' + s19("#fff", 5) + "/>"; }
  function dogt35(n, x, o, hair) { return gAt(x, 292, 1.08, '<g class="' + (o.c || "") + '" style="animation-delay:-' + (o.d || 0) + 's">' + pup35(n, { arm: o.arm, face: o.face, bare: 1 }) + (hair ? gAt(0, -97, 1, hair35(hair)) : "") + (o.x || "") + "</g>"); }
  var BA35 = { // h: foam hair after the right answer
    play: function (h) { return dogt35("Coco", 160, { c: "bob28", arm: "up" }, h) + dogt35("Lucky", 252, { c: "bob28", arm: "up", d: 0.4 }, h) + dogt35("Daisy", 344, { c: "bob28", arm: "up", d: 0.8 }, h) + (h ? "" : '<g class="tos35">' + gAt(206, 180, 0.8, ball35()) + "</g>") + tub35x() + foam35(110, 226) + foam35(398, 226); },
    nose: function (h) { return dogt35("Peanut", 252, { x: foam35(0, -76, 0.62) }, h) + tub35x() + foam35(140, 224); },
    jump: function (h) { return (h ? dogt35("Lucky", 200, { arm: "up" }, h) + dogt35("Pepper", 306, { arm: "up" }, h) : gAt(196, 262, 1, '<g class="jin35">' + pup35("Lucky", { arm: "up", bare: 1 }) + "</g>") + gAt(306, 262, 1, '<g class="jin35" style="animation-delay:-.5s">' + pup35("Pepper", { arm: "up", bare: 1 }) + "</g>")) + tub35x() + (h ? foam35(252, 224) : ""); },
    towel: function (h) { return tub35x() + foam35(180, 224) + foam35(320, 224) + gAt(252, 322, 1.24, pup35("Daisy", { bare: 1 }) + towl35() + (h ? gAt(0, -97, 0.85, hair35(3)) : "")); },
    sing: function (h) { return dogt35("Coco", 160, { c: "sng19", arm: "out", face: "o" }, h ? 4 : 0) + dogt35("Peanut", 252, { c: "sng19", arm: "out", face: "o", d: 0.3 }, h ? 4 : 0) + dogt35("Pepper", 344, { c: "sng19", arm: "out", face: "o", d: 0.6 }, h ? 4 : 0) + tub35x() + note19(110, 176, "#E5533D") + note19(300, 160, "#2F6FD6") + note19(396, 176, "#8C5BD9") + foam35(206, 226, 0.8); }
  };
  function tub35x() { return gAt(252, 318, 1.08, tub35()); }
  function bubw35(id, t, x, y) { return '<g id="' + id + '" class="tapc"><g transform="translate(' + x + " " + y + ')"><g id="' + id + 'b"><circle r="44" fill="#DDF3FF"' + s19("#3E93CC", 5) + '/><path d="M-32 -16 Q-26 -32 -10 -36" fill="none"' + s19("#fff", 6) + "/>" + tt9(t, 0, 10, 31, K33.a[1], 800) + "</g></g></g>"; }
  function playG2(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, O = ["dogs", "dog's"], BX = [456, 549], BY = 132;
    world(room35({ t: "day" }) + '<g id="pc"></g><g id="dd"></g><g id="bs"></g><g id="sn"></g><g id="fx" pointer-events="none"></g>');
    function sent(w) { in28("sn", line30(it.pre.split(" ").map(function (z) { return [z, ""]; }).concat([[w ? it.w : "☐", w ? (it.w === "dogs" ? "a" : "s") : ""]], it.post.split(" ").map(function (z) { return [z, ""]; })), 300, 34, 33, 580).h); }
    function dad(wet) { in28("dd", gAt(510, 320, 1.02, '<g class="' + (wet ? "shk34" : "") + '">' + dad34(wet ? { wet: 1, face: "o", arm: "up" } : {}) + (wet ? wet17(120) : "") + "</g>")); }
    function btn(on) { in28("bs", on ? O.map(function (w, i) { return bubw35("bw" + i, w, BX[i], BY); }).join("") : ""); if (on) O.forEach(function (w, i) { $("bw" + i).addEventListener("click", function () { go(i); }); }); }
    function item() { it = R2[r]; miss = false; S.over = false; S.busy = false; if (r % 2) O = ["dog's", "dogs"]; else O = ["dogs", "dog's"]; title(GAMES[1], (r + 1) + " / " + R2.length); note(""); in28("pc", BA35[it.id](0)); sent(); dad(); btn(1); sayAll((first && !S.told ? ["i2"] : []).concat([it.p])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); SFX.pop(); kick6("bw" + i + "b", "hit31", T(240));
      if (O[i] === it.w) { S.over = true; mark(!miss, rcq31(it, "bb-")); sent(1); SFX.ding(); ok31("<b>" + it.vt + "</b>"); say(it.p); btn(0); later(function () { in28("pc", BA35[it.id](Math.min(4, r + 2))); [392, 494, 587, 784].forEach(function (f, z) { beepX(f, z * 0.1, 0.14, "triangle"); }); sparkle(252, 130, true); in28("fx", ""); }, T(500)); later(function () { r++; if (r >= R2.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(3000)); return; }
      miss = true; btn(0); in28("pc", '<g class="shk34">' + BA35[it.id](0) + "</g>"); SFX.spl34(); in28("fx", [0, 1, 2, 3, 4, 5].map(function (k) { return '<g class="drp35" style="animation-delay:' + k * 0.07 + 's"><circle cx="' + (330 + k * 8) + '" cy="' + (200 - k % 3 * 26) + '" r="9" fill="#8FD3F7"' + s19("#1D6FB0", 3) + "/></g>"; }).join(""));
      later(function () { SFX.spl34(); in28("fx", splash17(510, 236)); dad(1); }, T(520));
      later(function () { in28("fx", ""); in28("pc", BA35[it.id](0)); var x = wrong33("g2" + it.id); sayAll((S.dad ? [] : ["dad1"]).concat([x]), function () { S.dad = 1; dad(); btn(1); S.busy = false; say(it.p); }); }, T(1300));
    }
    pn31("<b>Look at the picture. Tap the right word!</b>", "看看画面，空格里用哪个词？点一点泡泡！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__b = function () { return { can: can28(my, S), X: BX, Y: BY, w: O.indexOf(it.w), r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 3: Tug-of-War against somebody behind the curtain ================= */
  var PT35 = { Coco: ["bone", PU35.Coco[1]], Lucky: ["star", PU35.Lucky[1]], Daisy: ["heart", PU35.Daisy[1]], Mia: ["stripe", ["#8C5BD9", "#4E2A94"]], Ben: ["heart", ["#1B9AAA", "#0B545E"]], Dad: ["star", ["#1F9D55", "#0E5A2E"]] };
  function who35(n) { return PU35[n] ? pup35(n, { bare: 1 }) : n === "Dad" ? dad34() : person17(n, {}); }
  function sid35(n) { var o = { grab: 1 }; return n === "Dad" ? sdad34(o) : n === "Coco" ? side21("dog", o).split("#FFF6E8").join("#B9794A").split("#4A3426").join("#5A3216").split("#FFFFFF").join("#F6DDBE") : n === "Lucky" ? side21("dog", o).split("#FFF6E8").join("#FFFFFF") : side21(n, o); }
  function photo35(n, x) { var p = PT35[n]; return '<g transform="translate(' + x + ' 106)">' + R30(-52, -44, 104, 104, 6, "#FFF7E3", "#7A4A12", 6) + tt9(n, 0, 55, 17, "#1E2A4A", 800) + '<svg x="-46" y="-38" width="92" height="76" viewBox="-66 -114 132 109">' + '<rect x="-60" y="-118" width="120" height="120" fill="#CDEBFF"/>' + (n === "Dad" ? gAt(0, -8, 0.86, who35(n)) : who35(n)) + gAt(0, -27, 1, blan35(92, 32, p[1], p[0])) + "</svg></g>"; }
  function thing35(it, w) { var p = PT35[it.own]; return blan35(w || 250, it.id === "dad" ? 26 : it.id === "mia" ? 32 : 46, p[1], p[0]); }
  function playG3(r, done, first) {
    run++; var my = run, S = { busy: true }, it, miss = false, O = [], BX = [82, 214, 346], BY = 194, team = ["Kim"].concat(R3.slice(0, r).map(function (z) { return z.own; }));
    world(room35({ t: "day", nowin: 1 }) + '<g id="ph"></g><g id="cl" class="mv"></g><g id="cu">' + gAt(450, 34, 1.02, curt35()) + '</g><g id="tm" class="mv"></g><g id="bs"></g><g id="sn"></g><g id="fx" pointer-events="none"></g>');
    function sent(w) { in28("sn", line30([["It", ""], ["is", ""], [w ? it.w : "☐", w ? "s" : ""], [it.thing + "!", "b"]], 222, 30, 28, 430).h); }
    function row(c) { in28("tm", team.map(function (n, i) { return gAt(216 - i * 45, 324, 0.78, '<g class="' + (c || "tug35") + '" style="animation-delay:-' + i * 0.1 + 's">' + sid35(n) + "</g>"); }).reverse().join("")); }
    function cloth(x, ms, c) { in28("cl", '<g class="' + (c === undefined ? "tugb35" : c) + '">' + thing35(it) + "</g>"); put35("cl", x, 268, ms); }
    function btn(on) { in28("bs", on ? O.map(function (w, i) { return word34("bt" + i, w, BX[i], BY, 27, 122); }).join("") : ""); if (on) O.forEach(function (w, i) { $("bt" + i).addEventListener("click", function () { go(i); }); }); }
    function item() { it = R3[r]; miss = false; S.over = false; S.busy = false; O = shuffle(it.o.slice()); title(GAMES[2], (r + 1) + " / " + R3.length); note(""); in28("fx", ""); $("cu").setAttribute("class", ""); in28("cu", gAt(450, 34, 1.02, curt35())); var a = shuffle([it.own, it.other]); in28("ph", photo35(a[0], 100) + photo35(a[1], 226)); sent(); row(); put35("tm", 0, 0); cloth(374); btn(1); sayAll((first && !S.told ? ["i3"] : []).concat([it.p])); S.told = 1; }
    function go(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); kick6("bt" + i + "b", "hit31", T(240));
      if (O[i] === it.w) { S.over = true; mark(!miss, rcq31(it, "tw-")); sent(1); SFX.ding(); ok31("<b>" + it.vt + "</b>"); btn(0); say(it.f); in28("fx", '<g class="in34">' + gAt(216 - team.length * 45, 324, 0.78, sid35(it.own)) + "</g>");
        later(function () { team.push(it.own); in28("fx", ""); row(); SFX.whoosh(); say("pull"); }, T(1050));
        later(function () { if (r === R3.length - 1) $("cu").setAttribute("class", "shk34"); SFX.zap20(); $("tm").style.transition = "none"; put35("cl", 330, 268, T(300)); confetti(14); row("hop35"); SFX.tune(); $("cu").innerHTML = '<g class="wig34">' + gAt(450, 34, 1.02, curt35()) + "</g>"; }, T(2300));
        later(function () { r++; if (r >= R3.length) { SFX.cheer(); confetti(40); return later(done, T(1200)); } item(); }, T(3900)); return; }
      miss = true; btn(0); SFX.boing(); put35("cl", 640, 268, T(380)); later(function () { SFX.boom19(); row("fal35"); in28("fx", [90, 150, 210].map(function (x, k) { return '<g class="pop28">' + star31(x, 222 - k % 2 * 18, 14, "#FFD84D", "#9C5E00") + "</g>"; }).join("")); }, T(300));
      later(function () { say(wrong33((O[i] === it.own ? "g3n" : "g3") + it.id), function () { in28("fx", ""); row(); cloth(374); btn(1); S.busy = false; say(it.p); }); }, T(1500));
    }
    pn31("<b>Whose is it? Look at the pictures, then tap!</b>", "帘子后面有人在拉！看看照片，这是谁的？点一点，请主人来帮忙！", listen17()); hear17(function () { return can28(my, S); }, function () { say(it.p); });
    window.__c = function () { return { can: can28(my, S), X: BX, Y: BY, O: O, w: it.w, r: r, over: S.over, id: it.id }; };
    item();
  }

  /* ================= game 4: My Puppy House. The child's own puppy, name and house ================= */
  var NM35 = ["Biscuit", "Noodle", "Waffle"];
  function my35() { return { g: my17.g || "mo", p: my17.p || "Coco", n: my17.n || "Noodle" }; }
  function fhat35() { return '<path d="M-26 4 L-18 -56 H18 L26 4Z" fill="#FFD84D"' + s19("#9C5E00", 4) + '/><path d="M-24 -10 H24 M-21 -28 H21 M-19 -46 H19"' + s19("#E5533D", 8) + '/><path d="M0 -56 q-10 -8 0 -14 q10 -6 0 -14" fill="none"' + s19("#5B6B86", 4) + "/>" + star31(0, -94, 14, "#F2558A", "#A81F52") + '<ellipse cy="5" rx="38" ry="8" fill="#FFD84D"' + s19("#9C5E00", 4) + "/>"; }
  function tagn35(t) { return '<path d="M0 -44 V-32"' + s19("#5B6B86", 5) + '/><circle cy="-50" r="8" fill="none"' + s19("#5B6B86", 4) + "/>" + R30(-62, -32, 124, 64, 20, "#FFD84D", "#9C5E00", 5) + tt9(t, 0, 10, 27, "#5A3410", 800); }
  function house35(n, o) { // n: rounds already done; the bed, the hat and the ball stay in the house
    o = o || {}; var m = my35(), c = PU35[m.p][1], h = room35({ t: o.t || "day" }) + '<ellipse cx="318" cy="300" rx="250" ry="24" fill="#8FD0C2"' + s19("#2A7F70", 4) + "/>";
    if (n > 0 && !o.nobed) h += gAt(150, 300, 1.15, dbed35({ c: c })); if (n > 1 && !o.nohat) h += gAt(520, 172, 0.7, '<path d="M-40 10 H40"' + s19("#7A4A12", 9) + "/>" + fhat35()); return h;
  }
  function playG4(r, done, first) {
    var it = R4[r], id = it.id, tl = function (e, z) { return ["4. My Puppy House", "我的小狗屋", e, z]; };
    if (!my17.p) return pick31({ t: tl("Pick <b>your puppy</b>!", "选一只小狗，陪你到最后！"), k: "ppup", w: 100, O: ["Coco", "Lucky", "Daisy", "Peanut", "Pepper"], bg: room35({ t: "day" }), y: 224, h: 158, pic: function (v) { return gAt(0, 56, 0.98, pup35(v)); }, cb: function (v) { my17.p = v; playG4(r, done, first); } });
    if (!my17.n) return pick31({ t: tl("Pick <b>a name</b>!", "给你的小狗取个名字！"), k: "pname", w: 150, O: NM35, bg: room35({ t: "day" }) + gAt(300, 176, 1.2, pup35(my17.p, { arm: "up" })), y: 254, h: 124, pic: function (v) { return gAt(0, 8, 1, tagn35(v)); }, say: function (v) { return "n_" + v.toLowerCase(); }, cb: function (v) { my17.n = v; playG4(r, done, first); } });
    run++; var m = my35(), k = m.n.toLowerCase(), my = run, S = { busy: false }, miss = false, own = m.n + "'s", w = it.own ? own : m.n, O = shuffle([m.n, own]), BX = [206, 394], BY = 100, q = "q4_" + id + "_" + k, f = "f4_" + id + "_" + k, c = PU35[m.p][1];
    var card = { id: id + k, tag: it.tag, q: "☐ " + it.post, ans: w, opts: [m.n, own], vt: w + " " + it.post };
    world('<g id="bg"></g><g id="pp" class="mv"></g><g id="ex" class="mv"></g><g id="bs"></g><g id="sn"></g><g id="fx" pointer-events="none"></g>'); title(GAMES[3], (r + 1) + " / 4");
    function sent(z) { in28("sn", line30([[z || "☐", z ? (it.own ? "s" : "a") : ""]].concat(it.post.split(" ").map(function (t, i) { return [t, !i && it.own ? "b" : ""]; })), 300, 34, 34, 560).h); }
    function btns(on) { in28("bs", on ? O.map(function (t, i) { return word34("bq" + i, t, BX[i], BY, 29, 164); }).join("") : ""); if (on) O.forEach(function (t, i) { $("bq" + i).addEventListener("click", function () { hit(i); }); }); }
    function pup(o) { return pup35(m.p, o || {}); }
    function pic(z) { // z: 0 before, 1 after the right answer
      put35("pp", 0, 0); put35("ex", 0, 0); in28("ex", "");
      if (id === "bed") { in28("bg", house35(0)); in28("ex", z ? "" : gAt(200, 306, 1.6, dbed35({ c: c }))); in28("pp", z ? gAt(200, 270, 1, '<g class="hop35">' + pup({ arm: "up" }) + "</g>") + gAt(200, 306, 1.6, front35(c)) : gAt(420, 308, 1.25, pup())); }
      if (id === "hat") { in28("bg", house35(1)); in28("pp", gAt(370, 312, 1, z ? act20(function (a, e) { return pup({ arm: a, face: e }) + gAt(0, -96, 0.84, fhat35()); }, "dance") : pup() + gAt(0, -96, 0.84, fhat35()))); }
      if (id === "sleep") { in28("bg", house35(2, { t: "night", nobed: 1 })); in28("pp", gAt(230, 262, 1.1, '<g class="slp35">' + pup({ face: "sleep" }) + "</g>") + gAt(230, 306, 1.6, front35(c)) + tt9("z", 300, 196, 24, "#fff", 800) + tt9("z", 322, 182, 28, "#fff", 800) + tt9("z", 348, 166, 32, "#fff", 800)); }
      if (id === "gone") { in28("bg", house35(2)); in28("pp", gAt(300, 308, 1.2, pup({ face: "o" })) + gAt(412, 306, 1, '<ellipse rx="44" ry="13" fill="#FFF1CF"' + s19("#B8863B", 4) + '/>')); if (z) in28("ex", gAt(520, 300, 1, paw35x())); }
    }
    pic(0); sent(); btns(1);
    if (id === "gone") { S.busy = true; in28("ex", '<g class="rol35">' + gAt(412, 304, 1, ball35(["#F2A93B", "#8A4B08"])) + "</g>"); SFX.whoosh(); later(function () { in28("ex", ""); S.busy = false; }, T(1300)); }
    pn31("<b>This is your house!</b> Tap the right word!", "空格里用哪个词？点一点！", listen17()); hear17(function () { return can28(my, S); }, function () { say(q); });
    function hit(i) {
      if (!can28(my, S)) return; S.busy = true; hush(); kick6("bq" + i + "b", "hit31", T(240));
      if (O[i] === w) { S.over = true; mark(!miss, rcq31(card, "ph-")); SFX.ding(); sent(w); ok31("<b>" + w + " " + it.post + "</b>"); later(function () { btns(0); pic(1); SFX.tune(); sparkle(300, 180, true); }, T(300)); return say(f, function () { later(function () { if (r + 1 >= R4.length) { SFX.cheer(); return clue4(done); } playG4(r + 1, done, false); }, T(1000)); }); }
      miss = true; btns(0); SFX.boing();
      if (id === "bed") { in28("ex", '<g class="rn35">' + gAt(200, 306, 1.6, '<g transform="translate(0 -18)">' + dbed35({ c: c }) + '<path d="M-34 0 V16 H-22 M34 0 V16 H46" fill="none"' + s19(K19, 7) + '/><circle cx="-12" cy="-16" r="6" fill="#fff"' + s19(K19, 2.4) + '/><circle cx="12" cy="-16" r="6" fill="#fff"' + s19(K19, 2.4) + '/><circle cx="-10" cy="-16" r="3" fill="#1E2A4A"/><circle cx="14" cy="-16" r="3" fill="#1E2A4A"/></g>') + "</g>"); }
      else if (id === "hat") { in28("pp", gAt(370, 312, 1, pup({ face: "o" }))); in28("ex", '<g class="rn35">' + gAt(370, 216, 0.84, fhat35()) + "</g>"); }
      else if (id === "gone") in28("pp", gAt(300, 262, 1.1, '<g class="spin34"><g transform="translate(0 52)">' + pup({ face: "o" }) + "</g></g>") + gAt(412, 306, 1, '<ellipse rx="44" ry="13" fill="#FFF1CF"' + s19("#B8863B", 4) + "/>"));
      else { SFX.boom19(); in28("ex", '<g class="dro35">' + gAt(196, 170, 1.1, bone35()) + gAt(266, 188, 1, ball35()) + gAt(236, 142, 0.9, sock35()) + gAt(300, 150, 1, bowl35()) + "</g>"); }
      later(function () { say(wrong33((it.own ? "own_" : "what_") + k), function () { pic(0); btns(1); S.busy = false; say(q); }); }, T(1500));
    }
    window.__d = function () { return { can: can28(my, S), id: id, O: O, w: w, X: BX, Y: BY, r: r, over: S.over, n: k }; };
    sayAll((first && !my17.told ? ["i4"] : []).concat([q])); my17.told = 1;
  }
  function front35(c) { return dbed35({ c: c }).replace(/^<path[^>]*>/, "").replace(/^<ellipse[^>]*>/, ""); }
  function paw35x() { return '<path d="M-20 -6 h20 M8 -6 h12"' + s19("#8A6A3A", 4) + "/>"; }

  /* ---------- the clues ---------- */
  function clue1(cb) { // a bowl that smells of fish
    run++; var my = run, n = 0, open = false; cT31("Clue 1", "线索一");
    world(room35({ t: "day" }) + gAt(150, 300, 1.4, dbed35({ t: 1, bit: 1 })) + '<g id="tp" class="tapc pk10"><g id="lf"><g class="bob28">' + gAt(400, 304, 1.7, bowl35(["#8FA4C4", "#33476A"], "", { food: 1 })) + '</g></g><rect x="290" y="190" width="220" height="130" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Look, a bowl!</b> Tap it and smell!", "第六张床旁边有一只碗！点一点，闻一闻！"); say("c1");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.hic(); in28("lf", gAt(400, 304, 1.7, bowl35(["#8FA4C4", "#33476A"])) + '<g class="pop28">' + gAt(400, 190, 1.7, '<path d="M-34 0 H24"' + s19("#5B6B86", 6) + '/><path d="M-22 -14 V14 M-8 -18 V18 M6 -14 V14"' + s19("#5B6B86", 5) + '/><path d="M22 -17 Q50 -10 52 0 Q50 10 22 17Z" fill="#fff"' + s19("#5B6B86", 5) + '/><circle cx="34" cy="-4" r="3.6" fill="#1E2A4A"/><path d="M-34 0 L-52 -14 V14Z" fill="#fff"' + s19("#5B6B86", 5) + "/>") + "</g>" + [340, 460].map(function (x) { return '<path d="M' + x + ' 236 q-12 -12 0 -24 t0 -24" fill="none"' + s19("#5CC48A", 6) + "/>"; }).join("")); later(function () { say("c1b", function () { open = true; nx32(cb); }); }, T(500)); });
    window.__q = function () { return { can: my === run && !n, P: [400, 260], open: open }; };
  }
  function clue2(cb) { // steps on top of the wall: three taps
    run++; var my = run, n = 0, open = false, PT = [[90, 114], [268, 114], [446, 114]]; cT31("Clue 2", "线索二");
    world(sky34("night") + R30(-10, 120, 620, 220, 0, "#C77B57", "#6B3016", 7) + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M0 ' + (160 + i * 40) + ' H600"' + s19("#6B3016", 4) + "/>" + [0, 1, 2, 3, 4, 5, 6].map(function (j) { return '<path d="M' + (j * 100 + i % 2 * 50) + " " + (120 + i * 40) + ' v40"' + s19("#6B3016", 4) + "/>"; }).join(""); }).join("") + R30(-10, 92, 620, 44, 0, "#F3CDA9", "#6B3016", 5) + '<g id="th"></g><g id="fx" pointer-events="none"></g>');
    function draw() { in28("th", PT.map(function (p, i) { return i < n ? paws35(p[0] - 62, 118, p[0] + 62, 118, 6, "#1E2A4A") : i === n ? '<g id="t' + i + '" class="tapc"><circle class="pls34" cx="' + p[0] + '" cy="' + p[1] + '" r="30" fill="#FFF3B0"' + s19("#E0B63A", 4) + "/>" + paws35(p[0] - 30, 118, p[0] + 30, 118, 3, "#1E2A4A") + '<rect x="' + (p[0] - 70) + '" y="40" width="140" height="120" fill="#fff" fill-opacity="0"/></g>' : ""; }).join("")); if (n < 3) $("t" + n).addEventListener("click", tap); }
    function tap() { if (my !== run || locked() || n > 2) return; n++; [0, 0.1, 0.2, 0.3].forEach(function (t) { beepX(500 + n * 60, t, 0.05, "sine"); }); draw(); if (n < 3) return; say("c2b", function () { open = true; nx32(cb); }); }
    pn31("<b>Little steps on the wall!</b> Follow them! Tap, tap, tap!", "高高的墙头上有一串小脚印！点一点，跟着走！"); draw(); say("c2");
    window.__q = function () { return { can: my === run && n < 3, P: PT[Math.min(n, 2)], open: open }; };
  }
  function clue3(cb) { // nobody behind the curtain, only yarn
    run++; var my = run, n = 0, open = false; cT31("Clue 3", "线索三");
    world(room35({ t: "day" }) + '<g id="bd"></g><g id="tp" class="tapc pk10"><g id="lf">' + gAt(176, 34, 1.7, curt35()).replace("scale(1.7)", "scale(1.7 1.02)") + '</g><rect x="170" y="30" width="260" height="280" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("Now the curtain is still. <b>Tap it!</b>", "帘子不动了！点一点，拉开看看！"); say("c3");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; SFX.whoosh(); in28("bd", gAt(270, 300, 2, yarn35())); $("lf").innerHTML = '<g class="dro35x">' + gAt(176, 34, 1.7, '<path d="M-6 -10 H150"' + s19("#5A3410", 12) + "/>") + "</g>"; sparkle(300, 220, true); SFX.chime(); say("c3b", function () { open = true; nx32(cb); }); });
    window.__q = function () { return { can: my === run && !n, P: [300, 180], open: open }; };
  }
  function clue4(done) { // a strange bark at night
    run++; var my = run, n = 0; cT31("Clue 4", "线索四");
    world(beds35({ t: "night", pups: 1, six: { t: 1, bit: 1, lump: 2 } }) + '<g id="tp" class="tapc pk10"><circle class="pls34" cx="566" cy="232" r="20" fill="#FFF3B0"' + s19("#E0B63A", 4) + "/>" + tt9("♪", 566, 241, 26, "#8A5A08", 800) + '<rect x="410" y="160" width="170" height="170" fill="#fff" fill-opacity="0"/></g><g id="fx" pointer-events="none"></g>');
    pn31("<b>Listen!</b> Tap the sixth bed!", "半夜里有声音！点一点第六张床，听一听！"); say("c4");
    $("tp").addEventListener("click", function () { if (my !== run || locked() || n) return; n = 1; $("tp").innerHTML = ""; in28("fx", '<g class="pop28">' + R30(230, 118, 330, 54, 16, "#fff", "#5B6B86", 5) + tt9("Woof! Woof! Meow?", 395, 154, 29, "#1E2A4A", 800) + "</g>"); sayAll(["bark", "c4b"], function () { end31(done); }); });
    window.__q = function () { return { can: my === run && !n, P: [490, 260], open: !!n, id: "band" }; };
  }
  function end31(done) { // three taps: the light, the ears, the kitten
    run++; var my = run, n = 0, open = false, wt = false, tag = false; gtitle.innerHTML = "<b>💡 Who is it?</b><span>第六张床到底是谁的？</span>";
    var SB = ["#C98A45", "#5A3410"], fr = gAt(300, 318, 2.1, front35(SB)), cov = '<path d="M-54 -32 Q-50 -74 2 -74 Q50 -74 54 -32Z" fill="#6CC3E8"' + s19("#1D5F8A", 5) + "/>";
    world('<g id="bg">' + room35({ t: "night" }) + '</g><g id="bf"></g><g id="tp" class="tapc pk10"><rect x="130" y="100" width="340" height="226" fill="#fff" fill-opacity="0"/></g><g id="ex"></g><g id="fx" pointer-events="none"></g>');
    function show(h) { in28("bf", h + fr); } show('<g class="brt35">' + gAt(300, 318, 2.1, cov) + "</g>");
    pn31("<b>Turn on the light! Tap, tap, tap!</b>", "点三下，看看被子里是谁！"); say("end");
    $("tp").addEventListener("click", function () {
      if (my !== run || locked() || wt || n > 2) return; wt = true; hush(); n++; beepX(900, 0, 0.12, "square"); if (n === 1) { in28("bg", room35({ t: "day" })); SFX.ding(); }
      if (n === 1) show(gAt(300, 318, 2.1, cov) + gAt(300, 160, 1.5, '<g class="bob28">' + band35() + "</g>"));
      if (n === 2) { SFX.boing(); show(gAt(300, 318, 2.1, cov)); in28("ex", '<g class="efl35">' + gAt(300, 160, 1.5, band35()) + "</g>"); }
      if (n < 3) return say("e" + n, function () { wt = false; });
      SFX.meow35(); confetti(50); $("tp").style.pointerEvents = "none"; in28("ex", gAt(500, 296, 1.3, band35())); show('<g class="rise34">' + gAt(300, 300, 1.9, kit35({ arm: "up" })) + "</g>"); panel.querySelector(".task").innerHTML = "<b>It is a kitten!</b><small>原来是一只小猫！</small>";
      say("e3", function () { // long ago, in gray: the kitten looks at the puppies
        in28("ex", ""); in28("bf", ""); in28("bg", '<g class="old34">' + yard35() + gAt(330, 312, 1.1, pup35("Coco", { arm: "up" })) + gAt(430, 312, 1.1, pup35("Lucky", { arm: "up" })) + gAt(530, 312, 1.1, pup35("Daisy", { arm: "up" })) + gAt(480, 170, 0.9, ball35()) + gAt(90, 312, 1.1, kit35({ ears: 1 })) + "</g>"); panel.querySelector(".task").innerHTML = "<b>I want to be friends!</b><small>从前，小猫好想和小狗们做朋友，就做了一对狗耳朵。</small>";
        say("e4", function () {
          in28("bg", room35({ t: "day" }) + gAt(200, 312, 1.6, dbed35({ c: SB, nest: 1 })) + gAt(420, 312, 1.5, kit35({}))); panel.querySelector(".task").innerHTML = "<b>I am sorry!</b><small>小猫怕冷，拿大家的东西做了一个窝。对不起！</small>";
          say("e5", function () { // the last name plate: the child throws the tag
            tag = true; in28("bg", room35({ t: "day" }) + gAt(300, 86, 1, lab35("the kitten", "bed", { hole: "s", fs: 42 })) + gAt(130, 312, 1.4, kit35({ arm: "up" }))); in28("ex", '<g id="lt" class="tapc"><circle class="pls34" cx="380" cy="230" r="58" fill="#FFF3B0"' + s19("#E0B63A", 5) + "/>" + gAt(380, 234, 1.7, tag35()) + '<rect x="300" y="150" width="160" height="160" fill="#fff" fill-opacity="0"/></g>'); panel.querySelector(".task").innerHTML = "<b>Tap the tag!</b><small>最后一块名牌，你来补好！点一点！</small>"; say("e6");
            $("lt").addEventListener("click", function () { if (my !== run || locked() || !tag) return; tag = false; hush(); SFX.zap20(); $("ex").innerHTML = ""; confetti(40);
              in28("bg", room35({ t: "day" }) + '<g class="pop28">' + gAt(300, 76, 1, lab35("the kitten", "bed", { fs: 42 })) + "</g>" + ["Pepper", "Coco", "Lucky", "Daisy", "Peanut"].reverse().map(function (z, q) { var i = 4 - q; return gAt([42, 122, 472, 552, 420][i], i === 4 ? 246 : 316, i === 4 ? 0.95 : 1, '<g class="hop35" style="animation-delay:-' + i * 0.2 + 's">' + pup35(z, { arm: "up" }) + "</g>"); }).join("") + gAt(300, 298, 1.4, kit35({ arm: "up" })) + gAt(300, 316, 1.5, front35(SB))); panel.querySelector(".task").innerHTML = "<b>Six beds, six friends!</b><small>六张床，六个朋友！欢迎小猫！</small>";
              sayAll(["e7", "e8"], function () { if (my !== run) return; open = true; nextBtn(function () { song31(done); }, "Sing and dance ▶ <small>一起唱歌跳舞</small>", true); }); });
          });
        });
      });
    });
    window.__p = function () { return { can: my === run && !wt && n < 3, open: open, S: [300, 230], n: n, tag: tag, m: my35() }; };
  }
