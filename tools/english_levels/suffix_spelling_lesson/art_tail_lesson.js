  /* ===================== Bolt's Tail Shop, the lesson: stage, tasks, pictures and lights (the word animals come from ts/tail.js) ===================== */
  var PX15 = 232, PY15 = 306, TL15 = [[46, 70], [46, 140]], TO15 = [322, 98], MK = {}; // MK: which pieces can light up now
  function gAt(x, y, s, h) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s || 1) + ')">' + h + "</g>"; }
  function pl15(id, x, y, h) { return '<g id="' + id + '" class="mv" style="transform:translate(' + x + "px," + y + 'px)"><g id="' + id + 'b">' + h + "</g></g>"; }
  function hat15(s) { return '<g transform="scale(' + (s || 1) + ')"><path d="M-15 8 H15 M-9 8 V-8 H9 V8Z" fill="#8C5BC9" stroke="#4B2C9A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 3 H9" stroke="#FFD84D" stroke-width="4"/></g>'; }
  function door15(open) { return '<g transform="translate(520 306)"><path d="M-40 0 V-92 Q-40 -122 0 -122 Q40 -122 40 -92 V0Z" fill="' + (open ? "#BFE6FF" : "#C97A3A") + '" stroke="#6E3B10" stroke-width="6" stroke-linejoin="round"/>' + (open ? '<path d="M-37 0 V-30 Q0 -44 37 -30 V0Z" fill="#8FD16A"/><circle cx="16" cy="-84" r="11" fill="#FFD84D" stroke="#F2A81D" stroke-width="3"/><path d="M-40 0 V-92 Q-40 -122 0 -122 Q40 -122 40 -92 V0" fill="none" stroke="#6E3B10" stroke-width="6"/>' : '<circle cx="24" cy="-54" r="5" fill="#FFD84D"/>') + "</g>"; }

  /* ---------- the picture of a word: floor at y = 0, about 180 wide. on = the word has its tail, now it happens ---------- */
  function heart15(x, y, s) { return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0 12 C-18 0 -14 -14 -5 -13 Q0 -12 0 -6 Q0 -12 5 -13 C14 -14 18 0 0 12Z" fill="#F2558A" stroke="#A81F52" stroke-width="2.5"/>'; }
  function gt(x, y, h, c) { return '<g transform="translate(' + x + " " + y + ')"><g class="' + (c || "") + '">' + h + "</g></g>"; }
  var PIC15 = {
    jump: function (o) { return gt(0, 0, fig14("pc", "frog", 1.5), o ? "hop15" : ""); },
    help: function (o) { return gt(-44, 4, fig14("pc", "Mia", 1.05)) + gt(38, 4, fig14("pd", "duck", 1.05), o ? "hopr" : "") + gt(o ? 40 : -12, o ? -48 : -34, thing14("umbrella", o ? 1.15 : 0.9)) + (o ? "" : '<path d="M22 -98 l-5 14 M44 -90 l-5 14 M66 -100 l-5 14 M32 -72 l-4 12 M58 -70 l-4 12" stroke="#3C8BD9" stroke-width="4.5" stroke-linecap="round"/>'); },
    play: function (o) { return gt(-28, 2, fig14("pc", "dog", 1.2), o ? "hopr" : "") + gt(58, 2, thing14("ball", 0.95), o ? "hop15" : ""); },
    paint: function (o) { return gt(-44, 4, fig14("pc", "Ben", 1.1)) + '<path d="M20 6 L34 -78 M76 6 L62 -78" stroke="#8A5A20" stroke-width="6" stroke-linecap="round"/><rect x="8" y="-84" width="78" height="58" rx="5" fill="#fff" stroke="#8A5A20" stroke-width="4"/>' + (o ? '<circle cx="70" cy="-68" r="8" fill="#FFD84D"/><path d="M12 -32 q18 -26 34 -8 q14 -20 36 6 v2 H12Z" fill="#5BBF6A"/><path d="M26 -58 h20 v16 h-20Z M22 -58 l14 -13 14 13Z" fill="#E5533D"/>' : "") + gt(-14, -40, '<path d="M-6 6 L16 -10" stroke="#8A5A20" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="-12" r="6" fill="#E5533D"/>', o ? "sway7" : ""); },
    smile: function (o) { return gt(0, -48, '<circle r="46" fill="#F6C9A4" stroke="#8A5A3A" stroke-width="4"/><path d="M-47 -6 Q-52 -52 0 -54 Q52 -52 47 -6 Q34 -30 8 -30 Q-24 -30 -47 -6Z" fill="#6B3E1E"/><circle cx="-16" cy="-4" r="5" fill="#1E2A4A"/><circle cx="16" cy="-4" r="5" fill="#1E2A4A"/><circle cx="-28" cy="12" r="7" fill="#FF9BB3"/><circle cx="28" cy="12" r="7" fill="#FF9BB3"/><path d="M-20 12 Q0 38 20 12Z" fill="#7A1F2C" stroke="#1E2A4A" stroke-width="3.5" stroke-linejoin="round"/>', o ? "tip15" : "") + (o ? star15(-70, -90) + star15(70, -90) : ""); },
    dance: function (o) { return gt(0, 4, fig14("pc", "Kim", 1.25), o ? "sway7" : "") + '<g class="' + (o ? "bncT" : "") + '">' + tt9("♪", -58, -58, 38, "#6C4BD8", 800) + tt9("♫", 60, -76, 38, "#E5533D", 800) + "</g>"; },
    bake: function (o) { return gt(-44, 6, mo(0, 0, 0.62)) + '<rect x="-2" y="-34" width="84" height="38" rx="5" fill="#C9D2DE" stroke="#5B6B86" stroke-width="4"/>' + gt(40, -36, thing14("cake", 1.05), o ? "tip15" : "") + (o ? star15(80, -92) : ""); },
    wave: function (o) { return gt(0, 6, '<path d="M-24 0 V-46 L-32 -78 q3 -10 12 -4 L-12 -56 L-14 -96 q6 -10 13 0 L2 -58 L10 -96 q8 -8 13 2 L18 -54 L30 -80 q10 -5 12 5 L30 -36 Q28 -8 22 0Z" fill="#F6C9A4" stroke="#8A5A3A" stroke-width="4" stroke-linejoin="round"/>', o ? "sway7" : "") + (o ? '<path d="M-58 -84 q-14 16 -8 36 M-72 -92 q-18 24 -10 50 M58 -84 q14 16 8 36 M72 -92 q18 24 10 50" stroke="#3C8BD9" stroke-width="4.5" fill="none" stroke-linecap="round"/>' : ""); },
    sit: function (o) { return '<path d="M-38 6 V-34 M38 6 V-90 M-42 -34 H42" stroke="#8A5A20" stroke-width="9" stroke-linecap="round"/>' + gt(-4, -38, fig14("pc", "cat", 1.1), o ? "tip15" : ""); },
    stop: function (o) { return gt(-40, 4, fig14("pc", "Ben", 1.15)) + '<path d="M44 6 V-60" stroke="#8A97AD" stroke-width="7"/><g class="' + (o ? "tip15" : "") + '"><path d="M30 -116 H58 L78 -96 V-68 L58 -48 H30 L10 -68 V-96Z" fill="#E5533D" stroke="#fff" stroke-width="4"/><path d="M29 -118.500 H59 L80.500 -97 V-67 L59 -45.500 H29 L7.500 -67 V-97Z" fill="none" stroke="#8E1C12" stroke-width="3"/>' + tt9("STOP", 44, -74, 23, "#fff", 800) + "</g>"; },
    run: function (o) { return gt(14, 2, fig14("pc", "dog", 1.4), o ? "tip15" : "") + (o ? '<path d="M-86 -58 h30 M-92 -36 h28 M-84 -14 h26" stroke="#5B6B86" stroke-width="5" stroke-linecap="round"/>' : ""); },
    swim: function (o) { return gt(0, -8, fig14("pc", "duck", 1.35), o ? "sway7" : "") + '<path d="M-100 -16 q12 -10 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V40 H-100Z" fill="#6DC1F5" stroke="#2F6FD6" stroke-width="4"/>'; },
    cry: function (o) { return gt(0, 0, fig14("pc", "frog", 1.5)) + '<rect x="-22" y="-37" width="44" height="26" rx="10" fill="#4CB77A"/><path d="M-12 -18 Q0 -32 12 -18" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/><g class="' + (o ? "drp14" : "") + '"><path d="M-30 -46 q-9 14 0 17 q9 -3 0 -17Z M30 -46 q-9 14 0 17 q9 -3 0 -17Z" fill="#6DC1F5" stroke="#2F6FD6" stroke-width="2.5"/></g>'; },
    happy: function (o) { return gt(0, 2, fig14("pc", "dog", 1.35), o ? "hopr" : "") + '<g class="' + (o ? "bncT" : "") + '">' + heart15(-54, -84, 1.2) + heart15(2, -100, 0.9) + heart15(60, -84, 1.1) + "</g>"; },
    carry: function (o) { return gt(0, 4, fig14("pc", "Ben", 1.1) + '<g transform="translate(0 -96)"><rect x="-34" y="-28" width="68" height="30" rx="4" fill="#E0A45A" stroke="#8A5A20" stroke-width="4"/><path d="M0 -28 V2" stroke="#FFF1CF" stroke-width="8"/></g>', o ? "tip15" : ""); },
    fly: function (o) { return '<path d="M-86 -84 q4 -16 20 -12 q10 -12 22 0 q14 -2 12 12Z M40 -100 q4 -12 16 -9 q8 -9 17 0 q11 -2 9 9Z" fill="#fff"/>' + gt(8, -34, '<path d="M-16 -36 Q-40 -72 -58 -56 Q-50 -34 -18 -22Z M16 -36 Q40 -72 58 -56 Q50 -34 18 -22Z" fill="#3C8BD9" stroke="#1D4F8F" stroke-width="3.5" stroke-linejoin="round"/>' + bird14(1.1), o ? "sway7" : ""); },
    hope: function () { return gt(-48, 4, rabbit15(0.74, "hope")); }, hop: function () { return gt(-6, 2, rabbit15(0.8, "hop"), "hop15"); }
  };
  function star15(x, y) { return '<path transform="translate(' + x + " " + y + ')" d="M0 -14 L4 -4 14 -4 6 3 9 13 0 7 -9 13 -6 3 -14 -4 -4 -4Z" fill="#FFD84D" stroke="#C97A00" stroke-width="2.5" stroke-linejoin="round"/>'; }
  // the picture in its frame, top right (or x, y, s)
  function frame15(w, on, x, y, s) { return '<g transform="translate(' + (x == null ? 398 : x) + " " + (y == null ? 10 : y) + ") scale(" + (s || 1) + ')"><clipPath id="fc15"><rect width="190" height="152" rx="14"/></clipPath><g clip-path="url(#fc15)"><rect width="190" height="152" fill="#CDEBFF"/><rect y="118" width="190" height="34" fill="#8FD16A"/><g transform="translate(95 134)">' + PIC15[w](on) + '</g></g><rect width="190" height="152" rx="14" fill="none" stroke="#8C5BC9" stroke-width="6"/></g>'; }

  /* ---------- the stage: the word animal, its tail on a peg, a tool, the picture ----------
     d = { w, s, v, tool: "e" | "twin" | "hat" | "", tails: [two suffixes] or none, st } */
  function mood15(w, k) { var m = {}, n = w.length - 1; if (k === "e") m[n] = "e"; if (k === "y") m[n] = "y"; if (k === "two") m[n] = m[n - 1] = "twin"; if (k === "i") m[n] = "i"; return m; }
  function where15(n, s) { var p = at15(n, s.length); return { t: [PX15 + p.t + 3, PY15 - 46], last: [PX15 + p.l[n - 1], PY15 - 46], nx: [PX15 + p.l[n - 1] + TW15, PY15 - 46], p: p }; }
  function end15(w) { return /e$/.test(w) ? "e" : /y$/.test(w) ? "y" : ""; }
  // the animal without (or with) its tail; the pieces that can light up are remembered
  function body15(t, k, s, d, on, md) {
    var n = t.length - 1; MK = { tail: on ? ["ptTb"] : ["iT0b", "iT1b"], v: [], c: [] };
    if (k === "e") MK.e = ["ptL" + n + "b"]; if (k === "y") MK.y = ["ptL" + n + "b"]; if (k === "i") MK.i = ["ptL" + n + "b"]; if (k === "two") MK.tw = ["ptL" + (n - 1) + "b", "ptL" + n + "b"]; if (d.tool === "e" && !on && k === "e") MK.e = ["iEb"]; if (d.tool === "twin" && !on && k !== "two") MK.tw = ["iWb"];
    return pet15("pt", t, PX15, PY15, 1, { v: d.v, m: mood15(t, k), tail: on ? s : "", room: s.length, md: md, st: d.st });
  }
  function base15(d, on) { return shop15({ g: 238 }) + '<path d="M24 34 H' + (d.tails ? 230 : 216) + '" stroke="#8A5A20" stroke-width="7" stroke-linecap="round"/><g id="frm">' + (d.noF ? "" : frame15(d.pic || d.w, on)) + "</g>" + (d.tool === "e" ? '<g id="door">' + door15(false) + "</g>" : d.noP ? "" : prof(562, 322, 0.46)); }
  function peg15(s, i) { var T = TL15[i]; return itm("iT" + i, '<g transform="translate(' + T[0] + " " + T[1] + ')"><g id="iT' + i + 'b">' + tail15(s, null, 0) + '</g><rect x="-14" y="-34" width="' + (s.length * 33 + 54) + '" height="66" fill="#fff" fill-opacity="0"/></g>'); }
  function put15(d) {
    LM.sc = null; var e = end15(d.w), w = where15(d.w.length, d.s), h = d.tails || [d.s];
    show(svg(base15(d, false) + '<path d="M' + TL15.slice(0, h.length).map(function (t) { return (t[0] + 20) + " 36 V" + (t[1] - 20); }).join(" M") + '" stroke="#8A5A20" stroke-width="4"/><g id="act">' + body15(d.w, e, d.s, d, false) + '</g><g id="its">' + h.map(peg15).join("") +
      (d.tool === "e" ? itm("iE", '<g transform="translate(' + w.last.join(" ") + ')"><g id="iEb">' + tile15("e", "e") + '</g><rect x="-22" y="-44" width="44" height="82" fill="#fff" fill-opacity="0"/></g>') : "") +
      (d.tool === "twin" ? itm("iW", '<g transform="translate(' + TO15.join(" ") + ')"><circle r="42" fill="#fff" stroke="#C97A00" stroke-width="4"/><g id="iWb">' + tile15(d.w.slice(-1), "twin") + "</g></g>") : "") +
      (d.tool === "hat" ? itm("iH", '<g transform="translate(' + TO15.join(" ") + ')"><circle r="38" fill="#fff" stroke="#4B2C9A" stroke-width="4"/><g id="iHb">' + hat15(1.6) + "</g></g>") : "") + '</g><g id="trav"></g><g id="ui"></g><g id="fx"></g>')); board(false);
    if (d.tool === "e") $("ptL" + (d.w.length - 1)).style.visibility = "hidden";
  }
  function hide15(id) { var e = $(id); if (e) e.style.visibility = "hidden"; }
  // the finished word: the tail flies on and the picture starts to move. from = the tail is already there
  function done15(d, k, t, there) {
    var w = where15(t.length, d.s), i = d.tails ? d.tails.indexOf(d.s) : 0, T = TL15[i], ms = 0;
    if (!there) { setG("act", body15(t, k, d.s, d, false)); var e = $("iT" + i); e.style.transition = "transform .45s ease-out"; e.style.transform = "translate(" + (w.t[0] - T[0]) + "px," + (w.t[1] - T[1]) + "px)"; ms = 480; SFX.whoosh(); }
    later(function () { ["iT0", "iT1", "iE", "iW", "iH"].forEach(function (x) { if (x === "iT" + i || x !== "iT0" && x !== "iT1") hide15(x); }); setG("act", body15(t, k, d.s, d, true)); $("ptTb").classList.add("wag15"); SFX.click(); sparkle(w.t[0], w.t[1], true); $("ptb").classList.add("hopr"); setG("frm", frame15(d.pic || d.w, true)); SFX.chime(); }, ms);
    later(function () { var b = $("ptb"), z = $("ptTb"); if (b) b.classList.remove("hopr"); if (z) z.classList.remove("wag15"); }, ms + 1300); return ms + 500;
  }
  // the tail (item i) will not stay: it trembles and falls
  function fall15(id) { var b = $(id + "b"); b.classList.add("trm14"); $("ptb").classList.add("trm14"); later(function () { b.classList.remove("trm14"); b.classList.add("fal15"); SFX.oops ? SFX.oops() : SFX.buzz(); }, 650); return 900; }

  /* ---------- one word gets its tail ----------
     o.one: only one thing to do. Else the child decides: the tool, or the tail right away */
  function TAIL(key, en, zh, d, ok, okzh, no, nozh, o) {
    o = o || {}; var h = how15(d.w, d.s), tid = d.tool === "e" ? "iE" : d.tool === "twin" ? "iW" : "iH", items = d.tails ? ["iT0", "iT1"] : o.one ? [h.k === "add" || o.tailOnly ? "iT0" : tid] : [tid, "iT0"], ans = d.tails ? d.tails.indexOf(d.s) : o.one ? 0 : h.k === "add" ? 1 : 0;
    var w = where15(d.w.length, d.s);
    function to(id) { return id === "iE" ? [520 - w.last[0], 252 - w.last[1]] : id === "iW" ? [w.nx[0] - TO15[0], w.nx[1] - TO15[1]] : id === "iH" ? [w.last[0] - TO15[0], w.last[1] - 34 - TO15[1]] : [w.t[0] - TL15[+id.slice(2)][0], w.t[1] - TL15[+id.slice(2)][1]]; }
    return [key, en, zh, function () { put15(d); if (o.start) o.start(); }, { act9: "car", items: items, ans: ans, at: items.map(to), r: 105, hint: o.hint || (d.tails ? "Drag the right suffix on, or tap it <small>把对的后缀拖过去，也可以直接点</small>" : o.one ? "Drag it, or tap it <small>拖过去，也可以直接点</small>" : { e: "Take the e to the door, or add the suffix right away <small>把 e 拖到门口，或者直接加后缀</small>", twin: "Double the last letter, or add the suffix right away <small>双写最后一个字母，或者直接加后缀</small>", hat: "Give the y a hat, or add the suffix right away <small>给 y 戴帽子，或者直接加后缀</small>" }[d.tool]),
      good: function (i) { return o.good ? o.good(i) : good15(d, h); },
      bad: function (i) { var id = items[i]; if (id.slice(0, 2) === "iT") return fall15(id); if (id === "iH") { hide15("iH"); setG("act", body15(d.w.slice(0, -1) + "i", "i", d.s, d, d.s === "ing", "o")); if (d.s === "ing") hide15("iT0"); $("ptL" + (d.w.length - 1) + "b").classList.add("trn15"); } $("ptb").classList.add("trm14"); return 700; },
      back: function (i) { var b = $(items[i] + "b"), e = $(items[i]); b.classList.remove("fal15"); b.classList.remove("trm14"); e.style.visibility = ""; if ($("iT0")) $("iT0").style.visibility = ""; setG("act", body15(d.w, end15(d.w), d.s, d, false)); if (d.tool === "e") $("ptL" + (d.w.length - 1)).style.visibility = "hidden"; },
      onOk: function () { H9(key + "ok", 800); if (o.onOk) o.onOk(); }, ok: [key + "ok", ok, okzh], nos: items.map(function (x, i) { return i === ans ? null : no; }) }];
  }
  function good15(d, h) {
    if (h.k === "add") return done15(d, end15(h.b), h.b, true);
    if (h.k === "e") { if ($("iE")) setG("door", door15(true)); else setG("act", body15(d.w, "e", d.s, d, false)); var e = $("iE") ? $("iE").firstChild : $("ptL" + (d.w.length - 1) + "b"); e.classList.add("out15"); SFX.whoosh(); later(function () { if ($("iE")) setG("door", door15(false)); hide15("iE"); SFX.click(); }, 650); later(function () { done15(d, "", h.b, false); }, 700); return 1700; }
    if (h.k === "two") { hide15("iW"); setG("act", body15(h.b, "two", d.s, d, false)); $("ptL" + (h.b.length - 1) + "b").classList.add("pop15"); $("ptL" + (h.b.length - 2) + "b").classList.add("pop15"); SFX.boing(); later(function () { done15(d, "two", h.b, false); }, 600); return 1600; }
    hide15("iH"); setG("act", body15(h.b, "i", d.s, d, false)); $("ptL" + (h.b.length - 1) + "b").classList.add("trn15"); SFX.pop(); later(function () { done15(d, "i", h.b, false); }, 650); return 1650;
  }
  // a finished word with its tail, and its picture
  function SHOW15(d, k, md) { var h = how15(d.w, d.s); LM.sc = null; show(svg(base15({ w: d.w, pic: d.pic }, true) + '<g id="act">' + body15(h.b, k == null ? h.k === "two" ? "two" : h.k === "y" ? "i" : end15(h.b) : k, d.s, d, true, md) + '</g><g id="ui"></g><g id="fx"></g>')); board(false); }

  /* ---------- four ways: tap how the word changes ---------- */
  var WX15 = [["add", "Just add", "the suffix", "#FFD9BF", "#A8431B"], ["e", "Drop the", "silent e", "#E0D6FF", "#5A3FA8"], ["two", "Double the", "last consonant", "#FFE9A6", "#A86400"], ["y", "Change", "y to i", "#CDF1DF", "#1F8A5B"]];
  function WAYS(key, en, zh, d, ok, okzh, nos) {
    var h = how15(d.w, d.s), ans = [0, 1, 2, 3].filter(function (i) { return WX15[i][0] === h.k; })[0]; d.noP = 1;
    return [key, en, zh, function () { put15(d); $("trav").insertAdjacentHTML("beforebegin", ""); PETUP15(d); },
      { act9: "car", tp: true, items: ["w0", "w1", "w2", "w3"], ans: ans, hint: "Tap: how does it change? <small>点一点：怎么变？</small>", good: function (i) { setG("wys", ""); setG("act2", ""); return good15(d, h); },
        bad: function (i) { $("w" + i).firstChild.classList.add("trm14"); return 500; }, back: function (i) { $("w" + i).firstChild.classList.remove("trm14"); }, onOk: function () { H9(key + "ok", 800); }, ok: [key + "ok", ok, okzh], nos: nos }];
  }
  // the four buttons stand on the floor; the animal stands above them until the answer is right
  function PETUP15(d) {
    PY15 = 226; setG("act", body15(d.w, end15(d.w), d.s, { tool: "", v: d.v }, false)); PY15 = 306;
    $("its").insertAdjacentHTML("afterend", '<g id="wys">' + WX15.map(function (w, i) { return itm("w" + i, '<g transform="translate(' + (77 + i * 149) + ' 280)"><rect x="-70" y="-46" width="140" height="92" rx="15" fill="' + w[3] + '" stroke="' + w[4] + '" stroke-width="4.5"/>' + tt9(w[1], 0, -8, 18.5, "#1E2A4A", 800) + tt9(w[2], 0, 20, 18.5, "#1E2A4A", 800) + "</g>"); }).join("") + "</g>");
  }

  /* ---------- hopping / hoping: letters on a shelf; one p can go away and come back ---------- */
  function word15(two) { var t = two ? "hopp" : "hop", x0 = 300 - (t.length * 42 + 116) / 2 + 20, y = 82; return '<g id="hw">' + t.split("").map(function (c, i) { return '<g transform="translate(' + (x0 + i * 42) + " " + y + ')"><g id="hw' + i + '">' + tile15(c, c === "p" && two ? "twin" : "") + "</g></g>"; }).join("") + '<g transform="translate(' + (x0 + t.length * 42 - 18) + " " + y + ')"><g id="hwT">' + tail15("ing", null, 0) + "</g></g></g>"; }
  var PP15 = [300 - (4 * 42 + 116) / 2 + 20 + 3 * 42, 82], BX15 = [520, 250];
  function basket15() { return '<g transform="translate(' + BX15.join(" ") + ')"><path d="M-46 6 H46 L36 60 H-36Z" fill="#D9925A" stroke="#7A4A1E" stroke-width="4.5" stroke-linejoin="round"/><path d="M-40 26 H40 M-38 44 H38" stroke="#7A4A1E" stroke-width="3.5"/></g>'; }
  function hopStage15(two, m, item) { LM.sc = null; MK = { tail: ["hwT"], tw: two ? ["hw2", "hw3"] : [] }; show(svg(park14({ g: 206 }) + '<rect x="112" y="24" width="376" height="112" rx="18" fill="#fff" stroke="#8C5BC9" stroke-width="5"/><g id="act">' + word15(two) + '</g><g id="rab">' + rab15(m) + "</g>" + basket15() + '<g id="its">' + (item === "out" ? itm("ip", '<g transform="translate(' + PP15.join(" ") + ')"><g id="ipb">' + tile15("p", "twin") + "</g></g>") : item === "in" ? itm("ip", '<g transform="translate(' + BX15[0] + " " + (BX15[1] - 10) + ')"><g id="ipb">' + tile15("p", "twin") + "</g></g>") : "") + '</g><g id="ui"></g><g id="fx"></g>')); board(false); if (item === "out") $("hw3").style.visibility = "hidden"; }
  function rab15(m) { return '<g transform="translate(' + (m === "hop" ? 250 : 210) + ' 312)"><g class="' + (m === "hop" ? "hop15" : "pop") + '">' + rabbit15(1.35, m) + "</g></g>"; }

  /* ---------- a rule on one whole word: "smil|e*|ed". Each letter: base, or marked * (e crossed out, twin, y, i); after | the suffix. ids: marked letters can light up ---------- */
  function ww15(k, s, ids) {
    var W = { add: "help|ed", e: "smile*|ed", two: "sit*t*|ing", y: "cry*>cri*|es", i: "cri*|es", keep: "play*|ed" }[k], C = { e: ["#D9CCFF", "#6B4BC4"], two: ["#FFE08A", "#B87400"], y: ["#C8F0DC", "#1F8A5B"], i: ["#C8F0DC", "#1F8A5B"], keep: ["#C8F0DC", "#1F8A5B"] }[k], L = W.match(/>|\||[a-z]\*?/g), w = function (c) { return c === "|" ? 0 : c === ">" ? 24 : c.length > 1 ? 22 : /[ijl]/.test(c) ? 9 : /[tr]/.test(c) ? 12 : /[mw]/.test(c) ? 24 : 16; }, x = -L.reduce(function (a, c) { return a + w(c); }, 0) / 2, suf = false, m = 0, h = "";
    L.forEach(function (c) {
      var W0 = w(c); x += W0 / 2;
      if (c === "|") { suf = true; return; }
      if (c === ">") { h += '<path d="M' + (x - 7) + " 0 H" + (x + 6) + " M" + (x + 1) + " -5 L" + (x + 7) + " 0 L" + (x + 1) + ' 5" stroke="#1F8A5B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; suf = false; x += W0 / 2; return; }
      if (c.length > 1) h += '<g ' + (ids ? 'id="wh' + m++ + '"' : "") + ' transform="translate(' + x + ' 3) scale(0.42)"></g><rect x="' + (x - 8.5) + '" y="-14" width="17" height="29" rx="5" fill="' + C[0] + '" stroke="' + C[1] + '" stroke-width="2"/>';
      h += '<text x="' + x + '" y="9" text-anchor="middle" font-size="26" font-weight="800" fill="' + (suf ? "#D2491B" : "#1E2A4A") + '">' + c.charAt(0) + "</text>" + (k === "e" && c.length > 1 ? '<path d="M' + (x - 10) + " 14 L" + (x + 10) + ' -13" stroke="#E5533D" stroke-width="3.5" stroke-linecap="round"/>' : ""); x += W0 / 2;
    }); return '<g transform="scale(' + (s || 1) + ')">' + h + "</g>";
  }

  /* ---------- a card with the rule: the way, the words, two finished animals ---------- */
  function RULE15(key, en, zh, k, line, zl, ex) { return [key, en, zh, function () {
    LM.sc = null; show(svg(shop15({ g: 238 }) + '<g class="pop"><rect x="28" y="18" width="544" height="134" rx="20" fill="#fff" stroke="#8C5BC9" stroke-width="5"/>' + '<g transform="translate(140 86)">' + ww15(k, k === "y" ? 1.24 : 1.45, true) + "</g>" + tt9(line, 408, 80, Math.min(32, 304 / (line.length * 0.52)), "#6C2FB0", 800) + tt9(zl, 408, 118, 22, "#4A5878") + '</g><g id="act">' + ex.map(function (e, i) { var h = how15(e[0], e[1]); return pet15("ex" + i, h.b, (ex[1][0].length > 4 ? 142 : 160) + i * 284, 300, 0.72, { v: (e[2] || 0), tail: e[1], m: mood15(h.b, h.k === "two" ? "two" : h.k === "y" ? "i" : end15(h.b)), st: i }); }).join("") + '</g><g id="ui"></g><g id="fx"></g>'));
    MK = { e: k === "e" ? ["wh0"] : [], tw: k === "two" ? ["wh0", "wh1"] : [], y: k === "y" ? ["wh0"] : [], i: k === "y" ? ["wh1"] : [], tail: ["ex0Tb", "ex1Tb"] }; SFX.chime(); H9(key, 1100); }]; }

  // two or three word cards: tap the right one
  function PK15(key, en, zh, w, on, ts, ans, ok, okzh, nos) { var Y = ts.length === 2 ? [96, 206] : [66, 156, 246];
    function tg(i, c) { return '<rect x="40" y="' + (Y[i] - 38) + '" width="250" height="76" rx="18" fill="' + (c ? c[0] : "#fff") + '" stroke="' + (c ? c[1] : "#8C5BC9") + '" stroke-width="5"/>' + tt9(ts[i], 165, Y[i] + 14, 40, "#1E2A4A", 700); }
    return [key, en, zh, function () { LM.sc = null; MK = {}; show(svg(shop15({ g: 262 }) + '<g id="frm">' + frame15(w, on, 316, 34, 1.4) + "</g>" + ts.map(function (t, i) { return itm("k" + i, '<g id="s' + i + '">' + tg(i) + "</g>"); }).join("") + '<g id="ui"></g><g id="fx"></g>')); board(false); },
      { act9: "car", tp: true, items: ts.map(function (t, i) { return "k" + i; }), ans: ans, hint: "Tap the right word <small>点出正确的单词</small>", good: function (i) { setG("s" + i, '<g class="grw12">' + tg(i, ["#DFF5E7", "#1F8F55"]) + "</g>"); SFX.click(); sparkle(165, Y[i], true); setG("frm", frame15(w, true, 316, 34, 1.4)); return 600; },
        bad: function (i) { setG("s" + i, '<g class="trm14">' + tg(i, ["#E3E8F0", "#8A97AD"]) + "</g>"); return 500; }, back: function (i) { setG("s" + i, tg(i)); }, onOk: function () { H9(key + "ok", 700); }, ok: [key + "ok", ok, okzh], nos: nos }]; }

  /* ---------- the rest ---------- */
  function REST15(key, en, zh, okEn, okZh) {
    return [key, en, zh, function () { MK = {}; show(svg(shop15({ rail: 4, railx: 330 }) + pet15("r0", "smil", 128, 200, 0.62, { v: 0, tail: "ed", st: 1 }) + pet15("r1", "sitt", 300, 308, 0.85, { v: 0, tail: "ing", m: { 2: "twin", 3: "twin" } }) + prof(520, 318, 0.9) + '<g id="act"></g><g id="ui"></g><g id="fx"></g>')); saveAt(scene + 1); SFX.chime(); var my = run; later(function () { if (my !== run || window.__key !== key) return; add('<g id="zz9">' + tt9("Z", 196, 292, 32, "#4B2C9A", 800) + tt9("z", 176, 266, 25, "#4B2C9A", 800) + "</g>"); SFX.snore(); }, 2600); }, { opts: ["I am ready! Go on! 继续"], free: true, now: true, ans: 0, oks: [[key + "g", okEn, okZh]], after: function () { rm("zz9"); ["r0b", "r1b"].forEach(function (i) { $(i).classList.add("hopr"); }); SFX.chime(); return 700; } }];
  }

  /* ---------- the voice names a piece: it lights up. "silent e", "double", "y", "i" (in "change y to i"), "suffix" ---------- */
  function name13(L, n) {
    function w(i) { return L[i] ? L[i][0].toLowerCase().replace(/[^a-z']/g, "") : ""; } var x = w(n), b = w(n - 1);
    return x === "e" ? (w(n - 2) === "no" ? "" : "e") : x === "double" ? (b === "not" ? "" : "tw") : x === "y" ? "y" : x === "i" && b === "to" || x === "i's" ? "i" : x === "p's" || x === "t's" ? "tw" : x === "suffix" && (b !== "a" || document.querySelector(".prow.lit")) ? "tail" : "";
  }
  function find13(key, c) {
    var po = document.querySelectorAll(".prow.lit"), row = po[po.length - 1], T, i, r = null;
    if (row) { T = row.querySelectorAll('.tk b[data-c="' + c + '"]'); for (i = 0; i < T.length; i++) { T[i].classList.add("lmpH13"); r = T[i]; } return r; }
    (MK[c] || []).forEach(function (id) { var e = $(id), t; if (!e || e.closest && e.closest('[style*="hidden"]')) return; t = c === "tail" ? '<rect class="lmp13" x="-11" y="-29" width="' + ((e.querySelectorAll("text").length || 3) * 33 + 24) + '" height="58" rx="18"' : '<rect class="lmp13" x="-27" y="-46" width="54" height="' + (c === "e" ? 88 : 78) + '" rx="16"'; e.insertAdjacentHTML("afterbegin", '<g class="lamp13 hk14" data-lamp="' + c + '">' + t + ' fill="#FFEB3B" stroke="#E5533D" stroke-width="4"/></g>'); r = e; });
    return r;
  }
