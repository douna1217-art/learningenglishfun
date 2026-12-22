  /* ===================== Bolt's Post Office: commas in addresses ===================== */
  var SPK9 = { a3: "v" };
  function act(h) { setG("act", h); }
  function moods(id, m) { setG(id + "b", com12(1, m)); }
  // addresses (street names are made up; every city is in its own state)
  var A1 = { st: "12 Hill Street", ci: "Austin", sa: "Texas" }, A2 = { st: "7 Lake Street", ci: "Denver", sa: "Colorado" };
  function zp(a, z) { return { st: a.st, ci: a.ci, sa: a.sa, zp: z }; }
  // watch: the address is on the road; Comma drops in when the voice says "comma"; then the truck drives and stops there
  function SEE(key, en, zh, a, o) {
    return [key, en, zh, function () { road(a, o); if (o.f) o.f(); var c = o.add || [], t0 = 900; if (c.length) { t0 = (wAt(key, "comma") || 2600) + 100; c.forEach(function (i, n) { later(function () { dropC(i); }, t0 + n * 500); }); t0 += c.length * 500 + 500; } else if (o.go) t0 = o.go; if (o.stay) { hold9((DUR[key] || 4000) + 900); return; } hold9(Math.max((DUR[key] || 4000), drive({ t0: t0 }) + 300) + 900); }];
  }
  // practice: put the Commas in; then the truck drives and stops at each one
  function PUT(key, en, zh, a, o, ok, okzh) {
    o.gaps = true; o.home = true;
    return [key, en, zh, function () { road(a, o); }, { act9: "gap", hint: o.hint, onOk: function () { colK(); pairs().forEach(function (i) { if (o.hold) holdH(i); }); hold9(drive({ t0: 700 }) + 1300); }, ok: [key + "ok", ok, okzh] }];
  }
  // practice on an envelope; then the stamp comes down
  function PUTE(key, en, zh, a, o, ok, okzh) {
    o.gaps = true; o.home = true;
    return [key, en, zh, function () { envl(a, o); }, { act9: "gap", onOk: function () { colK(); stampIt(); hold9((DUR[key + "ok"] || 4000) + 1500); }, ok: [key + "ok", ok, okzh] }];
  }
  // drag the right word into the box under the balloon
  function SORT(key, en, zh, ws, ans, box, k, ok, okzh, no, nozh) {
    var X = 170, Y = [66, 156, 246], n = { st: "street", ci: "city", sa: "state", zp: "ZIP code" };
    return [key, en, zh, function () {
      show(svg(land12({ sky: 1, g: 236 }) + '<g id="dip"></g><g class="bob12">' + air12("bl", 460, 222, 0.86, '<g transform="scale(.62)">' + moP(1) + "</g>") + '</g><rect x="320" y="236" width="276" height="84" rx="14" fill="#fff" stroke="#1E2A4A" stroke-width="4.5"/>' + tt9(n[box], 458, 312, 21, "#1E2A4A", 800) + '<g id="act">' + ws.map(function (t, i) { return itm("k" + i, sign12("w" + i, t, { x: X, y: Y[i], w: wid12(t, 30), fs: 30 }, "")); }).join("") + '</g><g id="ui"></g><g id="fx"></g>')); board(false);
    }, { act9: "car", items: ["k0", "k1", "k2"], ans: ans, at: Y.map(function (y) { return [458 - X, 264 - y]; }), r: 110,
      hint: "Drag it into the box, or tap it <small>拖进盒子里，也可以直接点</small>",
      good: function (i) { paint12("w" + i, ws[i], { w: wid12(ws[i], 30), fs: 30 }, k); sparkle(460, 262, true); return 600; }, onOk: function () { var b = $("bl"); b.classList.add("hopb"); hop("bl", true); SFX.chime(); hold9((DUR[key + "ok"] || 3000) + 700); },
      bad: function (i) { paint12("w" + i, ws[i], { w: wid12(ws[i], 30), fs: 30 }, "", "bad"); return 500; }, back: function (i) { paint12("w" + i, ws[i], { w: wid12(ws[i], 30), fs: 30 }, "", "", ""); }, ok: [key + "ok", ok, okzh], nos: ws.map(function (w, i) { return i === ans ? null : [key + "no" + i, no[i], nozh[i]]; }) }];
  }
  // three strips of paper (or envelopes): which one is right?
  function PICK(key, en, zh, ts, ans, ok, okzh, no, nozh) {
    var Y = [70, 165, 260];
    function strip(i, c) { var L = ts[i].split("|"), fs = L.length > 1 ? 23 : Math.min(28, 440 / (ts[i].length * 0.54)); c = c || ["#FFF9E6", "#C97A00"]; return '<rect x="-250" y="-41" width="500" height="82" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4"/><g transform="translate(218 0)">' + stamp12(0, 0, 0.9, "frog") + "</g>" + L.map(function (t, j) { return '<text x="-226" y="' + (L.length > 1 ? -6 + j * 31 : 10) + '" font-size="' + fs + '" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t.replace(/,/g, '<tspan font-size="' + fs * 1.35 + '" font-weight="800">,</tspan>') + "</text>"; }).join(""); }
    return [key, en, zh, function () { show(svg(land12({ sky: 1, g: 236 }) + '<g id="dip"></g><g id="act">' + ts.map(function (t, i) { return itm("k" + i, '<g transform="translate(300 ' + Y[i] + ')"><g id="s' + i + '">' + strip(i) + "</g></g>"); }).join("") + '</g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false); },
      { act9: "car", tp: true, items: ["k0", "k1", "k2"], ans: ans, hint: "Tap the right one <small>点出正确的一个</small>",
        good: function (i) { setG("s" + i, '<g class="grw12">' + strip(i, ["#DFF5E7", "#1F8F55"]) + "</g>"); sparkle(300, Y[i], true); return 700; }, bad: function (i) { setG("s" + i, '<g class="jit10">' + strip(i, ["#E3E8F0", "#8A97AD"]) + "</g>"); return 500; }, back: function (i) { setG("s" + i, strip(i)); },
        onOk: function () { SFX.chime(); hold9((DUR[key + "ok"] || 3000) + 700); }, ok: [key + "ok", ok, okzh], nos: ts.map(function (w, i) { return i === ans ? null : [key + "no" + i, no[i], nozh[i]]; }) }];
  }
  // the child pushes Comma between two friends: boing!
  function PUSH(key, en, zh, a, o, gap, ok, okzh) {
    o.home = true; o.tk = false;
    return [key, en, zh, function () { road(a, o); pairs().forEach(function (i) { if (o.hd.indexOf(i) >= 0) setG("dip", $("dip").innerHTML + hands(i)); }); setG("ui", arrowDn(CL.g[gap].x, CL.g[gap].y - 34)); },
      { act9: "car", items: ["cmd"], ans: 0, at0: function () { var h = hm12(); return [[CL.g[gap].x - h[0], CL.g[gap].y + 12 - h[1]]]; }, r: 60, hint: "Drag Comma there, or tap Comma <small>把 Comma 拖过去，也可以直接点</small>",
        good: function () { var h = hm12(); setG("ui", ""); later(function () { boing(CL.g[gap].x - h[0], CL.g[gap].y + 12 - h[1]); [gap, gap + 1].forEach(function (i) { paint12("w" + i, CA.ws[i], CL.p[i], CA.kd[i]); }); }, 250); return 1300; }, onOk: function () { $("cmd").classList.add("offP"); pairs().forEach(function (i) { if (o.hd.indexOf(i) >= 0) later(function () { sparkle(CL.g[i].x, CL.g[i].y - 12, true); }, 400); }); hold9((DUR[key + "ok"] || 4000) + 700); }, ok: [key + "ok", ok, okzh] }];
  }
  function CARD(key, en, zh, k, a, b, zc) { return [key, en, zh, function () { show(svg(land12({ g: 190 }) + '<g id="act">' + card12(k, a, b, zc) + "</g>" + comma12("cs", 90, 130, 2, "") + prof(540, 322, 0.72) + '<g id="ui"></g><g id="fx"></g>')); SFX.chime(); hop("cs", true); hold9((DUR[key] || 3000) + 900); }]; }

  var S = [
    { // 0 the pizza flies away
      start: function () { board(false); },
      steps: [
        ["a0", "Welcome to Bolt's Post Office! Mo drives the mail truck.", "欢迎来到 Bolt 的邮局！Mo 开邮车。", function () { show(svg(land12({ g: 170 }) + office12(140, 236, 1.15) + road12(276) + '<g id="trav">' + truck12("tk", -90, 276, 1.45) + "</g>" + prof(530, 322, 0.6) + '<g id="fx"></g>')); atW("a0", "Mo", function () { tkTo(330, 276, 1500); later(function () { brakeAt(); SFX.beep(); }, 1500); }); hold9((DUR.a0 || 4000) + 700); }],
        ["a1", "A pizza is in the truck. Look at the address. Tap the truck to go!", "车里有一个披萨。看看地址。点一下邮车，出发！", function () { road(A1, { who: "kim", num: "12" }); setG("dip", '<g class="pop"><g transform="translate(250 268)">' + pizza12(1.1) + "</g></g>"); }, { act9: "pull", sel: "tk", hint: "Tap the truck <small>点一下邮车</small>", doit: function () { setG("dip", ""); SFX.beep(); return drive({ stops: [], v: 0.6, end: false }) + 1150; },
          onOk: function () { CO.who = null; tkTo(-80, 205, 0); later(function () { drive({ stops: [], v: 0.5, x: -80 }); }, 300); atW("a1ok", "cannot", function () { tkTo(-80, 205, 0); later(function () { drive({ stops: [], v: 0.42, x: -80 }); setG("ui", '<g id="pz" style="transition:transform 1.5s ease-out;transform:translate(120px,150px)">' + pizza12(1.2) + "</g>"); later(function () { $("pz").style.transform = "translate(690px,-70px) rotate(300deg)"; SFX.whoosh(); }, 350); }, 120); }); hold9((DUR.a1ok || 4000) + 1200); }, ok: ["a1ok", "Oh no! There is no stop in this address. The truck cannot stop!", "糟糕！这个地址里没有停顿。邮车停不下来！"] }],
        ["a2", "Splash! The pizza lands on a frog!", "扑通！披萨掉到了青蛙头上！", function () { show(svg(land12({ g: 150 }) + pond12(300, 268, 2.5) + '<g id="fr">' + frog(300, 266, 2.6) + '</g><g id="pz" style="transition:transform .8s ease-in;transform:translate(300px,-60px)">' + pizza12(1.9) + '</g><g id="trav"><g transform="translate(96 232) rotate(16)">' + truck12("tk", 0, 0, 1.2) + '</g></g><g id="ui"></g><g id="fx"></g>')); SFX.splash(); later(function () { $("pz").style.transform = "translate(300px,160px)"; }, 700); later(function () { SFX.splat(); sparkle(300, 150, true); }, 1500); hold9((DUR.a2 || 3000) + 900); }],
        ["a3", "Hey! This is not my pizza!", "嘿！这不是我的披萨！", function () { setG("ui", say9(470, 110, "Not my pizza!")); hold9((DUR.a3 || 2500) + 500); }],
        ["a4", "We need Comma! Look, Comma has a little tail!", "我们需要 Comma！看，Comma 有一条小尾巴！", function () { show(svg(land12({ g: 190 }) + '<g id="act"></g>' + comma12("cs", 300, 120, 0.1, "") + prof(520, 322, 0.8) + '<g id="ui"></g><g id="fx"></g>')); setG("csb", '<g class="grw12">' + com12(3.4) + "</g>"); SFX.chime(); atW("a4", "tail", function () { $("csb").classList.add("hol12"); setG("ui", '<g transform="rotate(90 210 214)">' + arrowDn(210, 214) + "</g>"); SFX.pop(); }); hold9((DUR.a4 || 4000) + 700); }],
        ["a5", "The tail catches the truck. A comma is a stop! Then the truck goes on.", "小尾巴钩住邮车。逗号就是停一下！然后车接着开。", function () { show(svg(land12({ g: 170 }) + road12(250) + comma12("ci0", 330, 128, 2.6) + '<g id="trav">' + truck12("tk", -90, 250, 1.7) + "</g>" + '<g id="ui"></g><g id="fx"></g>')); tkTo(262, 250, 1500); later(function () { brakeAt(0); setG("ui", say9(440, 100, "Stop!")); }, 1500); atW("a5", "goes", function () { setG("ui", ""); tkTo(700, 250, 1900); SFX.beep(); }); hold9((DUR.a5 || 4500) + 900); }],
        ["a6", "Where does Comma go in an address? Let's find out!", "地址里，Comma 该站在哪里？一起去看看！", function () { road(A1, { tk: false }); setG("ui", comma12("cs", 80, 150, 1.5, "o", "")); var e = $("cs"); e.style.transition = "transform 2.6s ease-in-out"; later(function () { e.style.transform = "translate(520px,150px)"; }, 300); hop("cs", true); hold9((DUR.a6 || 3500) + 600); }]
      ]
    },
    { // 1 the balloon ride: street, city, state, ZIP code
      start: function () { board(false); },
      steps: [
        ["b0", "An address tells us where a house is. Let's find Kim!", "地址告诉我们房子在哪里。我们去找 Kim！", function () { ride("st", ""); setG("ui", say9(190, 40, "Which house?")); hold9((DUR.b0 || 4000) + 500); }],
        ["b1", "This is Hill Street. A <b>street</b> is a road with houses.", "这是 Hill Street。street 是街道，路边有很多房子。", function () { ride("st", ""); nameV("b1", "st", "Hill Street", "Hill"); hold9((DUR.b1 || 4000) + 700); }],
        ["b2", "Kim lives in number twelve. So we say <b>12 Hill Street</b>.", "Kim 住在 12 号，所以说 12 Hill Street。", function () { ride("st", ""); setG("v12bw", '<g transform="translate(13 0)">' + WHO12.kim() + "</g>"); atW("b2", "twelve", function () { open12("v12b"); SFX.ding(); sparkle(292, 160, true); }); nameV("b2", "st", "12 Hill Street", "Hill"); hold9((DUR.b2 || 4000) + 900); }],
        ["b3", "Let's go higher! Pull the ring!", "我们飞高一点！拉一下圆环！", function () { ride("st", "12 Hill Street"); }, { act9: "pull", sel: "rp", hint: "Pull the ring <small>拉一下圆环</small>", doit: function () { return rise("st", "12 Hill Street", "ci", "", 220, 157); }, onOk: function () { nameV("b3ok", "ci", "Austin", "Austin"); hold9((DUR.b3ok || 5000) + 900); }, ok: ["b3ok", "A <b>city</b> is a big place with many streets. This city is <b>Austin</b>.", "city 是城市，里面有很多街道。这座城市叫 Austin。"] }],
        ["b4", "Higher! Pull the ring again!", "再飞高一点！再拉一下！", function () { ride("ci", "Austin"); }, { act9: "pull", sel: "rp", hint: "Pull the ring <small>拉一下圆环</small>", doit: function () { return rise("ci", "Austin", "sa", "", 300, 158); }, onOk: function () { nameV("b4ok", "sa", "Texas", "Texas"); hold9((DUR.b4ok || 5000) + 900); }, ok: ["b4ok", "A <b>state</b> is bigger. It has many cities! This state is <b>Texas</b>.", "state 是州，比城市更大，里面有很多城市！这个州叫 Texas。"] }],
        ["b5", "The street is small. The city is bigger. The state is the biggest!", "街道小，城市大一些，州最大！", function () { nestV(["12 Hill Street", "Austin", "Texas"]); atW("b5", "street", function () { nestOn(0); }); atW("b5", "city", function () { nestOn(1); }); atW("b5", "state", function () { nestOn(2); }); hold9((DUR.b5 || 5000) + 1000); }],
        ["b6", "Here is one more: 7 Lake Street, the city Denver, and the state Colorado.", "再看一个：街道 7 Lake Street，城市 Denver，州 Colorado。", function () { nestV(["7 Lake Street", "Denver", "Colorado"]); atW("b6", "Lake", function () { nestOn(0); }); atW("b6", "Denver", function () { nestOn(1); }); atW("b6", "Colorado", function () { nestOn(2); }); hold9((DUR.b6 || 6000) + 1000); }],
        ["b7", "The state has a friend, the <b>ZIP code</b>. This number helps the mail find the place.", "州有一个好朋友，叫 ZIP code，就是邮编。这串数字帮信件找到地方。", function () { show(svg(land12({ g: 190 }) + road12(276) + '<g id="act"></g><g id="trav">' + truck12("tk", 110, 276, 1.2) + "</g>" + prof(540, 324, 0.62) + '<g id="ui"></g><g id="fx"></g>')); var p = { x: 190, y: 110, w: 150, fs: 42 }, z = { x: 400, y: 110, w: 170, fs: 42 }; act('<g class="pop">' + sign12("z1", "Texas", p, "sa") + "</g>"); atW("b7", "zip", function () { $("act").insertAdjacentHTML("afterbegin", '<path d="M262 110 H318" stroke="#8A5A20" stroke-width="16"/><path d="M262 110 H318" stroke="#F6C9A0" stroke-width="10"/><circle cx="284" cy="110" r="10" fill="#F6C9A0" stroke="#8A5A20" stroke-width="3"/><circle cx="296" cy="112" r="10" fill="#F6C9A0" stroke="#8A5A20" stroke-width="3"/>'); $("act").insertAdjacentHTML("beforeend", '<g class="pop">' + sign12("z2", "78701", z, "zp") + "</g>"); SFX.pop(); }); atW("b7", "mail", function () { tkTo(400, 276, 1500); later(function () { brakeAt(); sparkle(400, 90, true); }, 1500); }); hold9((DUR.b7 || 6000) + 900); }],
        SORT("bq1", "Which one is the city? Put it in the box!", "哪个是城市？放进盒子里！", ["Florida", "9 Rose Street", "Miami"], 2, "ci", "ci", "Yes! Miami is a city with many streets.", "对！Miami 是城市，里面有很多街道。", ["Florida has many cities. It is a state. Try again!", "This has a house number. It is a street. Try again!"], ["Florida 里面有很多城市，它是州。再试一次！", "这个有门牌号，它是街道。再试一次！"]),
        SORT("bq2", "Which one is the state? Put it in the box!", "哪个是州？放进盒子里！", ["Boston", "Massachusetts", "5 Park Street"], 1, "sa", "sa", "Yes! Massachusetts is a state with many cities.", "对！Massachusetts 是州，里面有很多城市。", ["Boston has many streets. It is a city. Try again!", "", "This has a house number. It is a street. Try again!"], ["Boston 里面有很多街道，它是城市。再试一次！", "", "这个有门牌号，它是街道。再试一次！"]),
        SORT("bq3", "Which one is the ZIP code? Put it in the box!", "哪个是邮编？放进盒子里！", ["97201", "3 Apple Street", "Oregon"], 0, "zp", "zp", "Yes! This number helps the mail.", "对！这串数字帮信件找到地方。", ["", "This has a street name. It is a street. Try again!", "Oregon has many cities. It is a state. Try again!"], ["", "这个有街道名，它是街道。再试一次！", "Oregon 里面有很多城市，它是州。再试一次！"])
      ]
    },
    { // 2 a comma between the city and the state
      start: function () { board(false); },
      steps: [
        ["c0", "From Austin to Texas, from city to state, the place gets bigger.", "从 Austin 到 Texas，从城市到州，地方变大了。", function () { nestV(["", "Austin", "Texas"]); rm("ns0"); atW("c0", "Austin", function () { nestOn(1); }); atW("c0", "Texas", function () { nestOn(2); }); hold9((DUR.c0 || 5000) + 800); }],
        SEE("c1", "The place gets bigger here. So a comma goes here!", "这里地方变大了，所以在这里加逗号！", { ci: "Austin", sa: "Texas" }, { col: 1, add: [0], who: "kim", num: "12", gift: "pink" }),
        SEE("c2", "Denver, Colorado. The truck stops after the city!", "Denver, Colorado。邮车在城市后面停一下！", { ci: "Denver", sa: "Colorado" }, { col: 1, cm: [0], who: "ben", num: "7", hc: "#CFE6FF", gift: "letter", go: 300 }),
        SEE("c3", "In a sentence too! Mia lives in Miami, Florida.", "句子里也一样！Mia 住在 Florida 的 Miami。", { pre: "Mia lives in", ci: "Miami", sa: "Florida", end: "." }, { col: 1, cm: [3], who: "mia", num: "9", hc: "#FFE9A8", gift: "blue", go: 1500 }),
        CARD("c4", "City, comma, state!", "城市，逗号，州！", "on", "city, state", "The place gets bigger: comma!", "地方变大，加逗号"),
        PUT("cq1", "The truck needs a stop. Where does Comma go?", "邮车需要停一下。Comma 该站在哪里？", { pre: "Ben lives in", ci: "Boston", sa: "Massachusetts", end: "." }, { who: "ben", num: "5", gift: "pizza" }, "Yes! Ben lives in Boston<b>,</b> Massachusetts.", "对！Ben 住在 Massachusetts 的 Boston。"),
        PUT("cq2", "Mo has a letter. Where does Comma go?", "Mo 有一封信。Comma 该站在哪里？", { pre: "The frog is in", ci: "Portland", sa: "Oregon", end: "." }, { who: "frog", num: "3", hc: "#CDF2DA", gift: "letter" }, "Yes! A letter for the frog in Portland<b>,</b> Oregon!", "对！给 Oregon 的 Portland 那只青蛙送信啦！"),
        PICK("cq3", "Three letters! Which one is right?", "三封信！哪一封写对了？", ["Denver Colorado", "Denver Colorado,", "Denver, Colorado"], 2, "Yes! The comma is between the city and the state.", "对！Comma 站在城市和州的中间。", ["There is no stop. The truck cannot stop! Try again!", "This comma is after the state. That is too late! Try again!"], ["这里没有停顿，邮车停不下来！再试一次！", "这个逗号在州的后面，太晚啦！再试一次！"])
      ]
    },
    { // 3 a comma between the street and the city
      start: function () { board(false); },
      steps: [
        ["d0", "From street to city, the place gets bigger too!", "从街道到城市，地方也变大了！", function () { nestV(["12 Hill Street", "Austin", ""]); rm("ns2"); atW("d0", "street", function () { nestOn(0); }); atW("d0", "city", function () { nestOn(1); }); hold9((DUR.d0 || 5000) + 800); }],
        SEE("d1", "So a comma goes here too!", "所以这里也要加逗号！", { st: "12 Hill Street", ci: "Austin" }, { col: 1, add: [2], who: "kim", num: "12", gift: "pizza" }),
        SEE("d2", "12 Hill Street, Austin, Texas. Two commas, two stops!", "12 Hill Street, Austin, Texas。两个逗号，停两次！", A1, { col: 1, cm: [2, 3], who: "kim", num: "12", gift: "pizza", go: 300 }),
        ["d4", "Mo lives at 7 Lake Street, Denver, Colorado. Beep at every stop!", "Mo 住在 Colorado 的 Denver，Lake Street 7 号。每停一次，就按一下喇叭！", function () { road({ pre: "Mo lives at", st: "7 Lake Street", ci: "Denver", sa: "Colorado", end: "." }, { two: 1, col: 1, cm: [5, 6], who: "mo", num: "7", gift: "letter", tx: 60 }); hornB(); var t1 = 1500, t = t1 + 60 + (stopX(5) + 70) / 0.2; tkTo(690, 106, t1); later(function () { tkTo(-70, 230, 0); }, t1); later(function () { tkTo(stopX(5), 230, t - t1 - 60); }, t1 + 60); later(function () { brakeAt(5); }, t); hold9(Math.max(t, DUR.d4 || 0) + 300); }, { act9: "pull", sel: "horn", hint: "Beep the horn <small>按一下喇叭</small>", doit: function () { beep9(); tkTo(stopX(6), 230, 900); later(function () { brakeAt(6); }, 900); return 1100; }, ok: ["d4ok", "Beep, beep! And stop again!", "嘀嘀！又停一下！"] }],
        ["d5", "Beep the horn one more time!", "再按一次喇叭！", function () { hornB(); }, { act9: "pull", sel: "horn", hint: "Beep the horn <small>按一下喇叭</small>", doit: function () { beep9(); tkTo(526, 230, 1100); later(function () { brakeAt(); arrive(); }, 1100); return 1300; }, onOk: function () { rm("horn"); hold9((DUR.d5ok || 3000) + 900); }, ok: ["d5ok", "Beep, beep! Mo is home!", "嘀嘀！Mo 到家啦！"] }],
        PUT("dq1", "Put in two commas!", "放进两个逗号！", { st: "9 Rose Street", ci: "Miami", sa: "Florida" }, { who: "mia", num: "9", hc: "#FFE9A8", gift: "blue" }, "Yes! 9 Rose Street<b>,</b> Miami<b>,</b> Florida!", "对！9 Rose Street, Miami, Florida！"),
        PUT("dq2", "Now put two commas in a sentence!", "现在给句子放进两个逗号！", { pre: "Ben lives at", st: "5 Park Street", ci: "Boston", sa: "Massachusetts", end: "." }, { two: 1, who: "ben", num: "5", gift: "pizza" }, "Yes! A stop after the street, and a stop after the city!", "对！街道后面停一下，城市后面停一下！"),
        PICK("dq3", "Three letters! Which one is right?", "三封信！哪一封写对了？", ["3 Apple Street, Portland, Oregon", "3 Apple Street Portland, Oregon", "3 Apple Street, Portland Oregon"], 0, "Yes! A comma after the street, and a comma after the city!", "对！街道后面一个逗号，城市后面一个逗号！", ["", "Look after the street. There is no stop! Try again!", "Look after the city. There is no stop! Try again!"], ["", "看看街道后面，没有停顿！再试一次！", "看看城市后面，没有停顿！再试一次！"])
      ]
    },
    { // 4 friends that hold hands: no comma; then a rest
      start: function () { board(false); },
      steps: [
        ["e0", "The number and the street name are friends. They hold hands!", "门牌号和街道名是好朋友。它们手拉手！", function () { road({ st: "12 Hill Street" }, { col: 1, tk: false, who: "kim", num: "12" }); atW("e0", "hands", function () { holdH(0); later(function () { holdH(1); }, 350); }); hold9((DUR.e0 || 5000) + 800); }],
        PUSH("e1", "Can Comma go in between? Try it!", "Comma 能挤进去吗？试一试！", { st: "12 Hill Street" }, { col: 1, hd: [0, 1], who: "kim", num: "12" }, 0, "Boing! No comma inside <b>12 Hill Street</b>!", "弹开啦！12 Hill Street 里面不加逗号！"),
        ["e2", "The state and the ZIP code are friends too. They hold hands!", "州和邮编也是好朋友。它们手拉手！", function () { road({ ci: "Austin", sa: "Texas", zp: "78701" }, { col: 1, cm: [0], tk: false }); atW("e2", "hands", function () { holdH(1); }); hold9((DUR.e2 || 4000) + 800); }],
        PUSH("e3", "Can Comma go in between? Try it!", "Comma 能挤进去吗？试一试！", { ci: "Austin", sa: "Texas", zp: "78701" }, { col: 1, cm: [0], hd: [1] }, 1, "Boing! No comma before the ZIP code!", "弹开啦！邮编前面不加逗号！"),
        SEE("e4", "Friends hold hands, so the truck stops only two times!", "好朋友手拉手，所以邮车只停两次！", zp(A2, "80202"), { col: 1, cm: [2, 3], who: "ben", num: "7", hc: "#CFE6FF", gift: "green", go: 300, f: function () { pairs().forEach(function (i) { setG("dip", $("dip").innerHTML + hands(i)); }); } }),
        CARD("e5", "Friends hold hands. No comma!", "好朋友手拉手，不加逗号！", "no", "12 Hill Street", "Texas 78701", "手拉手，不加逗号"),
        BADC("eq1", "One Comma is in the wrong place! Tap it!", "有一个 Comma 站错了地方！点出来！", { st: "9 Rose Street", ci: "Miami", sa: "Florida" }, [0, 2, 3], 0, "Yes! No comma inside 9 Rose Street!", "对！9 Rose Street 里面不加逗号！"),
        BADC("eq2", "One Comma is in the wrong place! Tap it!", "有一个 Comma 站错了地方！点出来！", { ci: "Boston", sa: "Massachusetts", zp: "02108" }, [0, 1], 1, "Yes! No comma before the ZIP code!", "对！邮编前面不加逗号！"),
        PUT("eq3", "Put the commas in the right places!", "把逗号放到正确的地方！", { st: "3 Apple Street", ci: "Portland", sa: "Oregon", zp: "97201" }, { who: "frog", num: "3", hc: "#CDF2DA", gift: "pizza", hold: 1 }, "Yes! Two stops, and all the friends hold hands!", "对！停两次，好朋友都手拉手！"),
        REST("er", "Comma is a little sleepy. You can rest now, or go on!", "Comma 有点困了。你可以休息一下，也可以继续！", "Great! Let's go on, boss!", "太好了！老板，我们继续吧！")
      ]
    },
    { // 5 the envelope: a new line needs no comma
      start: function () { board(false); },
      steps: [
        ["f0", "Oh no! This address is too long for the envelope!", "糟糕！这个地址太长，信封写不下！", function () { longE(); atW("f0", "long", function () { SFX.buzz(); $("en").classList.add("jit10"); setG("ui", arrowDn(556, 128)); }); hold9((DUR.f0 || 4500) + 800); }],
        ["f1", "Pull the city down to a new line!", "把城市拉到下面，换一行！", function () { longE(); setG("dip", '<path d="M126 230 H440" stroke="#C97A00" stroke-width="4"/>'); setG("ui", '<g id="arr9">' + arrowDn(150, 206) + "</g>"); }, { act9: "car", items: ["kd"], ans: 0, at0: function () { return [[126 - (CL.p[3].x - CL.p[3].w / 2), 56]]; }, r: 90, hint: "Drag it down, or tap it <small>往下拖，也可以直接点</small>", good: function () { setG("ui", ""); return 400; },
          onOk: function () { SFX.whoosh(); var c = $("cx2"); atW("f1ok", "comma", function () { c.style.transition = "transform .9s ease-in"; c.style.transform = "translate(330px,-190px)"; var b = $("cx2b"); b.classList.add("spn12"); SFX.boing(); }); hold9((DUR.f1ok || 5000) + 900); }, ok: ["f1ok", "The new line is a stop, so this comma can go!", "换行就是停顿，所以这个逗号可以走啦！"] }],
        ["f2", "The city and the state are on one line, so this comma stays!", "城市和州在同一行，所以这个逗号要留下！", function () { envl(zp(A1, "78701"), { col: 1, cm: [3], stamp: "sun" }); atW("f2", "comma", function () { var b = $("ci3b"); b.classList.add("hol12"); sparkle(CL.g[3].x, CL.g[3].y, true); SFX.ding(); }); hold9((DUR.f2 || 5000) + 900); }],
        ["f3", "7 Lake Street. New line! Denver, Colorado.", "7 Lake Street，换行！Denver, Colorado。", function () { envl(zp(A2, "80202"), { col: 1, cm: [3], stamp: "heart" }); [3, 4, 5].forEach(function (i) { vis("w" + i, false); }); vis("cc3", false); atW("f3", "new", function () { SFX.whoosh(); }); atW("f3", "Denver", function () { vis("w3", true); SFX.pop(); }); later(function () { vis("cc3", true); SFX.ding(); }, wAt("f3", "Denver") + 550); atW("f3", "Colorado", function () { vis("w4", true); vis("w5", true); SFX.pop(); }); later(stampIt, (DUR.f3 || 6000) - 200); hold9((DUR.f3 || 6000) + 1500); }],
        CARD("f4", "New line, no comma!", "换行，不加逗号！", "st", "new line: no comma", "city, state: comma", "换行不加，城市和州之间要加"),
        PUTE("fq1", "Where does Comma go on the envelope?", "信封上，Comma 该站在哪里？", { st: "9 Rose Street", ci: "Miami", sa: "Florida", zp: "33101" }, { stamp: "star" }, "Yes! Only one comma, in Miami<b>,</b> Florida!", "对！只要一个逗号，Miami, Florida！"),
        PICK("fq2", "Three envelopes! Which one is right?", "三个信封！哪一个写对了？", ["5 Park Street,|Boston Massachusetts 02108", "5 Park Street|Boston, Massachusetts 02108", "5 Park Street|Boston, Massachusetts, 02108"], 1, "Yes! The only comma is after the city!", "对！只有城市后面有逗号！", ["Look at the end of the first line. A new line needs no comma. Try again!", "", "Look at the ZIP code. The state and the ZIP code hold hands. Try again!"], ["看看第一行的最后。换行不用逗号。再试一次！", "", "看看邮编。州和邮编手拉手。再试一次！"])
      ]
    },
    { // 6 the big mail day and the map
      start: function () { board(false); },
      steps: [
        ["g0", "It is the big mail day! Help Mo with three deliveries!", "今天是送信大日子！帮 Mo 送三次！", function () { show(svg(land12({ g: 170 }) + office12(126, 240, 1.05) + road12(262) + '<g id="act"><g class="pop">' + parcel12("p1", 300, 244, 0.95, { col: "#FF9BB3" }) + '</g><g class="pop" style="animation-delay:.3s">' + parcel12("p2", 392, 244, 0.95, { col: "#7DBDF5", wrap: "stars" }) + '</g><g class="pop" style="animation-delay:.6s"><g transform="translate(476 226)">' + gift12("letter", 1.4) + '</g></g></g><g id="trav">' + truck12("tk", -90, 282, 1.3) + "</g>" + prof(560, 324, 0.6) + '<g id="fx"></g>')); tkTo(120, 282, 1300); later(function () { brakeAt(); SFX.beep(); }, 1300); hold9((DUR.g0 || 4500) + 700); }],
        PUT("gq1", "Put in the comma or commas!", "把需要的逗号放进去！", { pre: "Kim lives in", ci: "Austin", sa: "Texas", end: "." }, { who: "kim", num: "12", gift: "pink" }, "Yes! A parcel for Kim in Austin<b>,</b> Texas!", "对！Kim 在 Texas 的 Austin 收到包裹啦！"),
        PUT("gq2", "Put in the comma or commas!", "把需要的逗号放进去！", { pre: "The party is at", st: "4 Moon Street", ci: "Denver", sa: "Colorado", end: "." }, { two: 1, who: "mia", num: "4", gift: "blue" }, "Yes! Two stops! Now the party can start!", "对！停两次！派对可以开始啦！"),
        PUTE("gq3", "Put in the comma or commas!", "把需要的逗号放进去！", { st: "3 Apple Street", ci: "Portland", sa: "Oregon", zp: "97201" }, { stamp: "frog" }, "Yes! A letter for Portland<b>,</b> Oregon!", "对！一封寄往 Portland, Oregon 的信！"),
        ["g4", "All the mail is home, and the frog has a pizza! Thank you, boss!", "所有的邮件都送到啦，青蛙也有自己的披萨了！老板，谢谢你！", function () { show(svg(land12({ g: 170 }) + house12("h1", 92, 250, 1.05, { num: "12", who: WHO12.kim(), open: 1 }) + house12("h2", 508, 250, 1.05, { num: "4", col: "#CFE6FF", roof: "#8C5BC9", who: WHO12.mia(), open: 1 }) + office12(300, 236, 0.98) + '<g id="act"><g class="hopr"><g transform="translate(0 ' + (312 - GY) + ')">' + ben(170, null, 0.62) + '</g></g><g class="hopr">' + frog(300, 314, 1.4) + '<g transform="translate(300 256)">' + pizza12(1) + '</g></g></g><g id="trav"><g class="hopr"><g transform="translate(392 314)">' + moP(0.72) + '</g></g>' + comma12("cs", 240, 270, 1.3, "") + "</g>" + prof(456, 324, 0.5) + '<g id="ui"></g><g id="fx"></g>')); hop("cs", true); SFX.cheer(); SFX.clap(); confetti7(); later(function () { SFX.tune(); fireworks(); }, 1200); hold9((DUR.g4 || 4500) + 2000); }],
        ["z1", "Here is <b>Bolt's address map</b>!", "这是 Bolt 的地址地图！", function () { document.body.classList.add("posterMode"); show('<div class="poster map9 tmap" id="poster"></div>'); mapT(); }],
        ["z2", "A comma is a stop. The place gets bigger.", "逗号就是停一下，地方要变大了。", litT("cm")],
        ["z3", "Street, city. A comma goes after the street.", "街道，城市：街道后面加逗号。", litT("st")],
        ["z4", "City, state. A comma goes after the city.", "城市，州：城市后面加逗号。", litT("ci")],
        ["z5", "Friends hold hands, so no comma.", "好朋友手拉手，所以不加逗号。", litT("no")],
        ["z6", "A new line is a stop, so no comma at the end.", "换行就是停顿，所以行尾不加逗号。", litT("nl")],
        ["z7", "Now you can write any address, boss! Let's go play!", "老板，现在你会写地址了！我们去玩游戏吧！", function () { SFX.chime(); saveAt(0); }]
      ]
    }
  ];
  // the horn button
  function hornB() { rm("horn"); $("ui").insertAdjacentHTML("beforeend", '<g id="horn" class="mvT" style="transform:translate(0px,0px)"><g class="wig9"><g><g transform="translate(6 98)"><circle cx="66" cy="186" r="36" fill="#E5533D" stroke="#7A1F2C" stroke-width="5"/><path d="M44 178 H58 L78 166 V206 L58 194 H44Z" fill="#fff" stroke="#7A1F2C" stroke-width="3" stroke-linejoin="round"/><path d="M84 176 q8 10 0 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g></g></g></g>'); }
  function beep9() { SFX.beep(); var g = $("horn").firstChild; g.classList.remove("wig9"); g.classList.add("hol12"); }
  // find the Comma that stands in the wrong place
  function BADC(key, en, zh, a, at, bad, ok, okzh) {
    return [key, en, zh, function () { road(a, { cm: at, tk: false }); }, { act9: "car", tp: true, items: at.map(function (i) { return "cc" + i; }), ans: at.indexOf(bad), hint: "Tap the wrong Comma <small>点出站错的 Comma</small>",
      good: function () { var e = $("cc" + bad); e.style.transition = "transform .9s ease-in"; $("ci" + bad + "b").classList.add("spn12"); e.style.transform = "translate(160px,-260px)"; SFX.boing(); later(function () { pairs().forEach(holdH); }, 600); return 1000; }, bad: function (i) { var b = $("ci" + at[i] + "b"); if (b) { b.classList.remove("hol12"); void b.getBoundingClientRect(); b.classList.add("hol12"); } return 500; },
      onOk: function () { colK(); hold9((DUR[key + "ok"] || 4000) + 800); }, ok: [key + "ok", ok, okzh], no: [key + "no", "This comma is right. The place gets bigger here. Try again!", "这个逗号是对的，这里地方变大了。再试一次！"] }];
  }
  // the whole address on one line: it runs out of the envelope
  function longE() {
    CO = {}; CA = adr12(zp(A1, "78701")); CL = lay12(CA.ws, [152], 474, 24, 18, 122);
    var h = land12({ sky: 1, g: 250 }) + env12("en", 270, 160, 1.5, { stamp: "sun" }) + '<g id="dip"></g><g id="act">';
    function sg(i) { return sign12("w" + i, CA.ws[i], CL.p[i], CA.kd[i]); }
    function cm(i) { var g = CL.g[i]; return comma12("cx" + i, g.x, g.y + 12, 0.8); }
    h += [0, 1, 2].map(sg).join("") + cm(2) + itm("kd", [3, 4, 5].map(sg).join("") + cm(3));
    show(svg(h + '</g><g id="trav"></g><g id="ui"></g><g id="fx"></g>'));
  }
  function litT(k) { return function () { $("pr_" + k).classList.add("lit"); SFX.pop(); }; }
  function mapT() {
    function tl(t, x, k, fs) { var w = wid12(t, fs || 20); return sign12("mm", t, { x: x, y: -12, w: w, fs: fs || 20 }, k).replace(/ id="[^"]*"/g, ""); }
    function cma(x) { return '<g transform="translate(' + x + ' -8)">' + com12(0.55) + "</g>"; }
    var H = '<path d="M-12 -12 H12" stroke="#8A5A20" stroke-width="10"/><path d="M-12 -12 H12" stroke="#F6C9A0" stroke-width="6"/><circle cx="-3" cy="-12" r="6" fill="#F6C9A0" stroke="#8A5A20" stroke-width="2"/><circle cx="4" cy="-11" r="6" fill="#F6C9A0" stroke="#8A5A20" stroke-width="2"/>';
    function row(k, col, bg, name, zh, svgIn, mean, clue, ex) { return '<div class="prow" id="pr_' + k + '" style="border-color:' + col + ";background:" + bg + '"><div class="pn" style="color:' + col + '">' + name + '<small style="color:#4A5878">' + zh + '</small></div><svg class="ptr" viewBox="-52 -46 104 68">' + svgIn + '</svg><div class="pt"><span><b style="color:' + col + '">' + mean + "</b>" + (clue ? " · " + clue : "") + '</span><span class="tk">' + ex + "</span></div></div>"; }
    $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-52 -186 112 190">' + prof(0, 0, 1) + "</svg>Bolt's ADDRESS MAP</div>" +
      row("cm", "#1F5FC4", "#DCE9FF", "Comma", "逗号", '<g transform="translate(0 -16)">' + com12(1.25) + "</g>", "a stop", "the place gets bigger", "street<b>,</b> city<b>,</b> state") +
      row("st", "#C2540A", "#FFF1E0", "Street, city", "街道，城市", tl("street", -26, "st", 14) + cma(6) + tl("city", 32, "ci", 14), "street → city", "comma after the street", "12 Hill Street<b>,</b> Austin") +
      row("ci", "#1F8F55", "#DFF5E7", "City, state", "城市，州", tl("city", -32, "ci", 14) + cma(-5) + tl("state", 28, "sa", 14), "city → state", "comma after the city", "Austin<b>,</b> Texas") +
      row("no", "#C23A6B", "#FFE0EA", "Friends", "好朋友", H + tl("12", -28, "st") + tl("Hill", 30, "st"), "they hold hands", "no comma", "12 Hill Street · Texas 78701") +
      row("nl", "#6C4BD8", "#EFE8FF", "New line", "换行", '<rect x="-44" y="-42" width="88" height="58" rx="5" fill="#FFF9E6" stroke="#C97A00" stroke-width="3"/><path d="M-34 -22 H8 M-34 0 H28" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/>', "a new line is a stop", "no comma at the end", "12 Hill Street<br>Austin<b>,</b> Texas 78701"); SFX.ding();
  }
