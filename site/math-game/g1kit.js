/* The shared frame of the Grade 1 practice games: the page (top bar, score, the stage, the panel below), sound, the pet's words,
   confetti and coins, number buttons (0..20) and a two-digit pad, levels (any opened level can be played again), the shop, the start,
   help and end screens, GameProgress, fitting the screen. A game gives its own look and its rounds:

     var K = G1Kit({
       id: "eggs", store: "eggFarm.v1", title: "🥚 Egg Farm", name: "Egg Farm", sub: "Tens &amp; Ones Practice 十位和个位",
       how: "<div>…</div>", score: ["Carts", "车"], goal: 6, need: 5, top: 5,
       colors: { bg: "#fff8e6", line: "#f0dcb0", accent: "#2f8a4a", stage: "linear-gradient(...)" },
       shop: [{ id: "hen", e: "🐔", p: 5 }, …], shopName: "Farm shop 农场商店", decor: function (owned) { … draw them … },
       round: function (K) { … set up one round; call K.done(true|false) when it is over … },
       resize: function () { … the room changed: draw again … }
     });
     K.L (the level), K.D (n, ok, miss, streak, bad, first: this level's rounds), K.S (saved: day, coins, deco, tut, sound),
     K.easy(), K.hard(), K.say(html), K.tone(freqs, len, type), K.burst(x, y), K.float(text), K.task(html),
     K.nums(max, onPick) / K.hideNums(), K.pad2(onEnter) / K.hidePad(), K.btns(html) / K.hideBtns(), K.later(f, ms), K.busy
     K.done(good, tries) – the round is over (coins, confetti, the next round after a pause)
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";
  var CSS = "*{box-sizing:border-box}html,body{margin:0}body{background:var(--bg);color:var(--ink);font-family:Nunito,ui-rounded,'Trebuchet MS',Arial,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}" +
    ".wrap{max-width:560px;margin:0 auto;padding:10px 12px 20px;position:relative}" +
    ".top{display:flex;align-items:center;gap:8px;justify-content:space-between}.top .ttl{font-family:Fredoka,sans-serif;font-size:1.25rem}" +
    ".tbtn{background:#fff;border:1px solid var(--line);border-radius:13px;padding:8px 12px;color:var(--ink);text-decoration:none;font:inherit;font-weight:900;cursor:pointer}" +
    ".hud{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}.hud div{background:#fff;border-radius:14px;text-align:center;padding:4px;box-shadow:0 3px 0 var(--line)}" +
    ".hud small{display:block;font-weight:800;color:var(--muted);font-size:.7rem}.hud b{font-family:Fredoka,sans-serif;font-size:1.35rem}" +
    ".stage{position:relative;height:max(380px,calc(100vh - 420px));border-radius:22px;overflow:hidden;background:var(--stage);touch-action:none}" +
    ".helper{position:absolute;left:8px;top:6px;display:flex;align-items:flex-start;gap:5px;z-index:8;max-width:70%;pointer-events:none}" +
    ".pet{width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;font-size:2rem}.pet.cheer{animation:kbob .5s 2}@keyframes kbob{50%{transform:translateY(-8px)}}" +
    ".bub{background:#fff;border-radius:12px;padding:4px 8px;font-weight:900;font-size:.76rem;line-height:1.2;box-shadow:0 3px 0 rgba(0,0,0,.08)}.bub:empty{display:none}" +
    ".decor{position:absolute;font-size:1.5rem;line-height:1;pointer-events:none;z-index:1}" +
    ".task{background:#fff;border-radius:18px;padding:9px 12px;margin-top:8px;text-align:center;font-weight:900;font-size:1.1rem;box-shadow:0 3px 0 var(--line)}" +
    ".task .spk{float:left;border:0;background:#fff3c4;border-radius:50%;width:42px;height:42px;font-size:1.3rem;cursor:pointer;box-shadow:0 3px 0 #e8c75a;margin:-2px 6px 0 -4px}" +
    ".task .cn{display:block;font-size:.8rem;color:var(--muted);font-weight:800;margin-top:2px}.task b{font-family:Fredoka,sans-serif;font-size:1.3em;color:var(--accent)}" +
    ".eqbig{font-family:Fredoka,sans-serif;font-size:1.8rem;color:#2f9e5b}" +
    ".nums{display:none;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:8px}" +
    ".nums button,.pad2 button{border:0;border-radius:12px;background:#fff;font-family:Fredoka,sans-serif;font-weight:700;font-size:1.4rem;padding:7px 0;box-shadow:0 4px 0 var(--line);cursor:pointer;color:var(--ink)}" +
    ".nums button.bad,.btns button.bad{background:#ffd6d0;animation:kshake .4s}" +
    ".pad2{display:none;margin-top:8px}.pad2 .show{display:flex;justify-content:center;gap:10px;margin-bottom:6px}" +
    ".pad2 .slot{width:64px;height:56px;border-radius:14px;background:#fff;box-shadow:0 3px 0 var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Fredoka,sans-serif;font-size:1.8rem;line-height:1}" +
    ".pad2 .slot small{font-family:Nunito,sans-serif;font-size:.6rem;font-weight:900;color:var(--muted)}.pad2 .slot.on{outline:4px solid #ffd84a}.pad2 .slot.bad{animation:kshake .4s;background:#ffd6d0}" +
    ".pad2 .keys{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}.pad2 .ok{background:#f5b301;color:#3b2a00;box-shadow:0 4px 0 #b88a00;font-size:1.1rem}" +
    ".btns{display:none;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}" +
    ".btns button{border:0;border-radius:16px;background:#fff;font:inherit;font-weight:900;font-size:1.1rem;padding:11px 4px;box-shadow:0 5px 0 var(--line);cursor:pointer;color:var(--ink)}" +
    ".btns button.main{background:#f5b301;color:#3b2a00;box-shadow:0 5px 0 #b88a00}.btns button.big{font-family:Fredoka,sans-serif;font-size:1.8rem}" +
    "@keyframes kshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}" +
    ".kpop{position:absolute;z-index:30;left:50%;top:46%;background:#fff;border-radius:24px;box-shadow:0 0 0 6px #ffd84a,0 10px 0 rgba(0,0,0,.12);transform:translate(-50%,-50%) scale(.2);transition:transform .4s cubic-bezier(.3,1.5,.6,1),left .5s ease-in,top .5s ease-in;pointer-events:none;overflow:hidden}" +
    ".kpop.in{transform:translate(-50%,-50%) scale(1)}.kpop.out{left:calc(100% - 70px);top:60px;transform:translate(-50%,-50%) scale(.15);transition:transform .5s ease-in,left .5s ease-in,top .5s ease-in}" +
    ".kpop .kpt{font:700 1.5rem Fredoka,sans-serif;color:#1f7a3f;text-align:center;line-height:1.2;padding-top:10px}.kpop .kpn{position:absolute;left:0;right:0;bottom:10px;font:900 1.1rem Nunito,sans-serif;color:#2b2a3f;text-align:center}" +
    ".kpop .kpb{position:absolute;left:12px;right:12px;top:52px;bottom:42px}.kpop.notitle .kpb{top:12px}.kpop.grow .kpc{animation:kpgrow .7s}@keyframes kpgrow{40%{filter:brightness(1.15)}}" +
    ".kfloat{position:absolute;font-family:Fredoka,sans-serif;font-weight:700;font-size:1.5rem;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);pointer-events:none;animation:kup 1.1s forwards;z-index:9}@keyframes kup{to{transform:translateY(-50px);opacity:0}}" +
    ".kcheer{position:absolute;left:50%;top:22%;max-width:90%;text-align:center;font-family:Fredoka,sans-serif;font-weight:700;font-size:2.1rem;line-height:1.15;color:#ffd84a;-webkit-text-stroke:1px #b5651d;text-shadow:0 3px 0 rgba(0,0,0,.3);pointer-events:none;z-index:9;transform:translate(-50%,0) scale(.4);animation:kcheer 1.7s forwards}@keyframes kcheer{15%{transform:translate(-50%,0) scale(1.15);opacity:1}25%{transform:translate(-50%,0) scale(1)}75%{opacity:1}to{transform:translate(-50%,-30px) scale(1);opacity:0}}" +
    ".over{position:absolute;inset:0;background:rgba(30,40,60,.86);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow-y:auto;color:#fff;text-align:center;padding:16px;z-index:10}.over>:first-child{margin-top:auto!important}.over>:last-child{margin-bottom:auto!important}" +
    ".over.tight{padding:8px 16px}.over.tight h2{font-size:1.5rem;margin-bottom:2px}.over.tight .endbadge{width:112px!important;height:86px!important}.over.tight p{margin:2px 0}.over.tight .how{font-size:.84rem;padding:7px 12px;max-width:540px;margin-top:4px}.over.tight .how div{margin:2px 0}.over.tight .lgpick{margin:4px 0 0}.over.tight .lgpick button{padding:7px 16px}" +
    ".mytoys{background:rgba(255,255,255,.14);border-radius:14px;padding:6px 12px;margin:6px 0;font-weight:900}.mytoys span{font-size:1.6rem;letter-spacing:3px}.toynote{font-size:.85rem;opacity:.9}" +
    ".over h2{font-family:Fredoka,sans-serif;margin:0 0 6px;font-size:1.9rem}.over p{margin:4px 0;font-weight:800}" +
    ".go.again{background:#fff;color:var(--ink);box-shadow:0 5px 0 var(--line);border:2px solid var(--line);font-size:1rem;padding:10px 22px}.tbtn.ask{background:#ffd84a;border-color:#e0b400}" +
    ".go{border:0;border-radius:999px;padding:13px 28px;font:inherit;font-weight:900;font-size:1.15rem;background:#f5b301;color:#3b2a00;box-shadow:0 5px 0 #b88a00;cursor:pointer;margin-top:12px}" +
    ".how{background:#fff;color:var(--ink);border-radius:16px;padding:10px 12px;font-weight:800;font-size:.92rem;text-align:left;margin-top:8px;max-width:420px}.how div{margin:4px 0}" +
    ".shop{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-width:380px;margin-top:10px}" +
    ".shop button{border:0;border-radius:14px;background:#fff;padding:6px 2px;font:inherit;font-weight:900;font-size:.75rem;color:var(--ink);cursor:pointer}.shop button i{display:block;font-style:normal;font-size:1.8rem}" +
    ".shop button.own{background:#d6f5e6}.shop button:disabled{opacity:.45;cursor:default}" +
    ".top>span{white-space:nowrap}.tbtn{white-space:nowrap}@media(max-width:430px){.top .ttl{font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.top .tbtn{padding:7px 9px}}" +
    ".lgpick{display:flex;gap:10px;justify-content:center;margin:8px 0 2px}.lgpick button{border:0;border-radius:16px;padding:10px 18px;font:900 1.15rem Nunito,sans-serif;background:rgba(255,255,255,.92);color:#2b2a3f;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2)}.lgpick button.on{background:#f5b301;color:#3b2a00;box-shadow:0 4px 0 #b88a00;transform:scale(1.06)}" +
    "canvas#fx{position:fixed;inset:0;pointer-events:none;z-index:20}" +
    ".wrap.fitted{max-width:none;display:flex;flex-direction:column;overflow:hidden}.wrap.fitted .stage{flex:1;height:auto;min-height:320px}" +
    ".wrap.fitted .pet{width:60px;height:60px}.wrap.fitted .bub{font-size:.95rem}.wrap.fitted .decor{font-size:2rem}" +
    "@media(min-width:900px){.wrap.fitted .top,.wrap.fitted .hud,.wrap.fitted .bottom{width:100%;max-width:820px;margin-left:auto;margin-right:auto}.wrap.fitted .nums{grid-template-columns:repeat(11,1fr)}.wrap.fitted .pad2 .keys{grid-template-columns:repeat(12,1fr)}}";

  root.G1Kit = function (cfg) {
    var d = root.document, $ = function (id) { return d.getElementById(id); };
    var c = cfg.colors || {};
    var st = d.createElement("style");
    st.textContent = ":root{--ink:" + (c.ink || "#2b2a3f") + ";--muted:" + (c.muted || "#6f6a86") + ";--bg:" + (c.bg || "#f4f1ff") + ";--line:" + (c.line || "#dcd6f5") + ";--accent:" + (c.accent || "#d6453a") + ";--stage:" + (c.stage || "#bfe6ff") + "}" + CSS + (cfg.css || "");
    d.head.appendChild(st);
    // one language at a time (cfg.lang, the Kindergarten games): English words and English voice, or Chinese words and Chinese voice.
    // The choice is shared by all such games ("lef_game_lang"). Texts may be given as [English, Chinese]; LT picks one.
    // Without cfg.lang the games show both languages as before.
    var LANG = "en";
    if (cfg.lang) { try { LANG = root.localStorage.getItem("lef_game_lang") === "zh" ? "zh" : "en"; } catch (e) {} root.__gameLang = LANG; }
    function LT(x) { if (Object.prototype.toString.call(x) === "[object Array]") return cfg.lang ? (LANG === "zh" ? x[1] : x[0]) : x[0] + " " + x[1]; return x == null ? "" : x; }
    function T2(en, zh) { return cfg.lang ? (LANG === "zh" ? zh : en) : en + " " + zh; }
    ["title", "sub", "how", "shopName", "welcome", "hello"].forEach(function (k) { if (cfg[k] != null) cfg[k] = LT(cfg[k]); });
    var sc = cfg.score || ["Stars", "星星"];
    d.body.insertAdjacentHTML("afterbegin",
      '<div class="wrap" id="wrap"><div class="top"><a class="tbtn" href="../index.html" id="home">' + (cfg.lang && LANG === "zh" ? "← 首页" : "← Home") + '</a><b class="ttl">' + cfg.title + '</b><span>' + (cfg.lang ? '<button class="tbtn" type="button" id="langBtn" aria-label="' + (LANG === "zh" ? "English" : "中文") + '">' + (LANG === "zh" ? "EN" : "中") + "</button> " : "") + '<button class="tbtn" type="button" id="againBtn" aria-label="Start this level again" style="display:none">↺</button> <button class="tbtn" type="button" id="helpBtn" aria-label="How to play">?</button> <button class="tbtn" type="button" id="soundBtn">🔔</button></span></div>' +
      '<div class="hud"><div><small>' + T2(sc[0], sc[1]) + '</small><b id="score">0</b></div><div><small>' + T2("Level", "关卡") + '</small><b id="day">1</b></div><div><small>' + T2("Coins", "金币") + '</small><b id="coins">0</b></div></div>' +
      '<div class="stage" id="stage"><div id="decor"></div><div id="scene"></div><div class="helper"><div class="pet" id="pet"></div><div class="bub" id="bub"></div></div></div>' +
      '<div class="bottom" id="bottom"><div class="task" id="task"></div><div class="btns" id="btns"></div><div class="nums" id="nums"></div><div class="pad2" id="pad2"></div></div></div><canvas id="fx"></canvas>');
    var K = { busy: false, D: null };
    var S = { day: 1, coins: 0, deco: {}, tut: 0, sound: true };
    try { var s0 = JSON.parse(root.localStorage.getItem(cfg.store)); if (s0) for (var k in s0) S[k] = s0[k]; } catch (e) {}
    K.S = S; K.L = S.day;
    K.save = function () { try { root.localStorage.setItem(cfg.store, JSON.stringify(S)); } catch (e) {} };
    var GOAL = cfg.goal || 6, NEED = cfg.need || 5, timers = [];
    K.later = function (f, ms) { var t = setTimeout(f, ms); timers.push(t); return t; };
    K.stop = function () { timers.forEach(clearTimeout); timers = []; };
    function rnd(n) { return Math.floor(Math.random() * n); }
    K.rnd = rnd;
    // a fixed bank of questions, so that every sentence a game says can be recorded (Grade 2: numbers up to 100 and more).
    // gen() makes one question; it is run with a seeded random (always the same questions) until there are n different ones.
    // K.bank(name, n, gen) gives the next question of the bank (a copy; the bank is shuffled and gone through before any comes back);
    // K.bankList(name, n, gen) gives them all (for K.phrases).
    var banks = {};
    function bankOf(name, n, gen) {
      var b = banks[name]; if (b) return b;
      var seed = 7, str = cfg.id + ":" + name, mr = Math.random, items = [], seen = {}, tries = 0;
      for (var i = 0; i < str.length; i++) seed = (Math.imul(seed, 31) + str.charCodeAt(i)) >>> 0;
      Math.random = function () { seed = (seed + 0x6D2B79F5) >>> 0; var t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      try { while (items.length < n && tries < n * 30) { tries++; var it = gen(), k = JSON.stringify(it); if (!seen[k]) { seen[k] = 1; items.push(it); } } } finally { Math.random = mr; }
      return (banks[name] = { items: items, deck: [] });
    }
    K.bank = function (name, n, gen) { var b = bankOf(name, n, gen); if (!b.deck.length) b.deck = K.shuffle(b.items.slice()); return JSON.parse(JSON.stringify(b.deck.pop())); };
    K.bankList = function (name, n, gen) { return JSON.parse(JSON.stringify(bankOf(name, n, gen).items)); };
    K.lang = function () { return LANG; };
    K.LT = LT;
    // switching the language starts the page again in the other language (the level already opened stays open)
    function setLang(l) { try { root.localStorage.setItem("lef_game_lang", l); } catch (e) {} root.location.reload(); }
    if (cfg.lang) $("langBtn").onclick = function () { setLang(LANG === "zh" ? "en" : "zh"); };
    K.shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    // ---------- sound, the pet, confetti ----------
    var actx = null;
    // a struck metal bell, like a kitchen-timer ding: a short hammer click, then ringing partials that fade slowly
    K.bell = function (f0, vol) { if (!S.sound) return; try { actx = actx || new (root.AudioContext || root.webkitAudioContext)(); if (actx.resume) actx.resume(); f0 = f0 || 1760; vol = vol || .22;
      var t = actx.currentTime + .01, out = actx.createGain(); out.gain.value = vol; out.connect(actx.destination);
      [[1, 1, 2.2], [2.76, .5, 1.1], [5.4, .25, .5], [8.93, .12, .25]].forEach(function (p) { [0, .11].forEach(function (d, k) { var o = actx.createOscillator(), g = actx.createGain(), s = t + d, a = p[1] * (k ? .35 : 1); o.type = "sine"; o.frequency.value = f0 * p[0]; g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(a, s + .004); g.gain.exponentialRampToValueAtTime(.0001, s + p[2]); o.connect(g); g.connect(out); o.start(s); o.stop(s + p[2] + .05); }); });
      var n = actx.createBuffer(1, Math.floor(actx.sampleRate * .03), actx.sampleRate), dd = n.getChannelData(0); for (var i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 3);
      var src = actx.createBufferSource(), ng = actx.createGain(); src.buffer = n; ng.gain.value = .5; src.connect(ng); ng.connect(out); src.start(t); } catch (e) {} };
    K.tone = function (fs, len, type) { if (!S.sound) return; try { actx = actx || new (root.AudioContext || root.webkitAudioContext)(); fs.forEach(function (f, i) { var t = actx.currentTime + i * len * .7, o = actx.createOscillator(), g = actx.createGain(); o.type = type || "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + len + .02); }); } catch (e) {} };
    $("soundBtn").onclick = function () { S.sound = !S.sound; $("soundBtn").textContent = S.sound ? "🔔" : "🔕"; K.save(); };
    $("soundBtn").textContent = S.sound ? "🔔" : "🔕";
    try { if (root.self !== root.top) $("home").style.visibility = "hidden"; } catch (e) {}
    var pet = root.MathPet ? root.MathPet.get() : null;
    $("pet").innerHTML = pet ? root.MathPet.pic(pet, "happy", 60) : "🐣";
    K.say = function (t) { $("bub").innerHTML = LT(t); var p = $("pet"); p.classList.remove("cheer"); void p.offsetWidth; p.classList.add("cheer"); };
    // reading aloud (for children who cannot read yet): English, then Chinese. Recorded clips (voice_games.py makes them with
    // OpenAI and lists them in math-game/voice/<game>.js as window.GAME_VOICE) are played when there is one for the sentence;
    // otherwise the device's own voice reads it. K.task(html, en, cn) puts a speaker button on the task and says it.
    var said = null, aud = null, sayGen = 0;
    function vkey(lang, t) { t = String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); var h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return lang + h.toString(36); }
    function pieces(t) { t = String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); var m = t.match(/[^.!?。！？]+[.!?。！？]+["”’]?\s*/g) || [], j = m.join(""), out = m.map(function (x) { return x.trim(); }); if (t.slice(j.length).trim()) out.push(t.slice(j.length).trim()); return out; }
    K.vkey = vkey; root.__vkey = vkey; root.__vpieces = pieces;
    // a clip: {k, url} (a file, or the preview's data) or {k, off, len, n} (its bytes in voice/<game>.pack<n>.mp3, fetched on their own)
    function clip(lang, t) { var V = root.GAME_VOICE; var k = vkey(lang, t); if (V && V.data && V.data[k]) return { k: k, url: V.data[k] }; var f = V && V.files && V.files[k]; if (!f) return null;
      if (f.length >= 2 && V.pack) return { k: k, off: f[0], len: f[1], n: f[2] || 0 }; return { k: k, url: "voice/" + V.dir + "/" + k + ".mp3" + (V.v ? "?v=" + V.v : "") }; }
    // the bytes of a packed clip, once: a list of callbacks while they come, then the address of the sound (null if they could not be fetched)
    var got = {};
    function load(c, cb) {
      if (c.url) return cb(c.url);
      var g = got[c.k]; if (typeof g === "string") return cb(g); if (g) { g.push(cb); return; }
      g = got[c.k] = [cb]; var V = root.GAME_VOICE;
      var fin = function (u) { if (u) got[c.k] = u; else delete got[c.k]; g.forEach(function (f) { f(u); }); };
      try { var ac = root.AbortController ? new root.AbortController() : null;
        root.fetch("voice/" + V.pack + c.n + ".mp3?v=" + V.v, { headers: { Range: "bytes=" + c.off + "-" + (c.off + c.len - 1) }, signal: ac ? ac.signal : undefined })
          .then(function (r) { if (r.status !== 206) { if (ac) ac.abort(); throw new Error("no range"); } return r.arrayBuffer(); })
          .then(function (b) { if (b.byteLength !== c.len) throw new Error("short"); fin(root.URL.createObjectURL(new root.Blob([b], { type: "audio/mpeg" }))); })
          .catch(function () { fin(null); });
      } catch (e) { fin(null); } }
    // fetch the clips of a text before it is said (a tap on the speaker then plays at once, as phones want)
    function fetchSay(lang, t) { if (!t) return; var c = clip(lang, t); if (c) return load(c, function () {}); var ps = pieces(t); if (ps.length > 1) ps.forEach(function (p) { var x = clip(lang, p); if (x) load(x, function () {}); }); }
    function sayOne(lang, t, gen, next) {
      if (gen !== sayGen) return;
      var src = clip(lang, t);
      // a long text with no clip of its own is read sentence by sentence when every sentence has one (a story: "There are 7 cookies. Dad bakes 3 more.")
      if (!src) { var ps = pieces(t); if (ps.length > 1 && ps.every(function (p) { return clip(lang, p); })) { var pi = 0; (function nx() { if (gen !== sayGen) return; if (pi >= ps.length) return next(); sayOne(lang, ps[pi++], gen, nx); })(); return; } }
      if (src) { load(src, function (u) { if (gen !== sayGen) return; if (!u) return synth(lang, t, gen, next);
        try { aud = new root.Audio(u); aud.onended = function () { if (gen === sayGen) next(); }; aud.onerror = function () { if (gen === sayGen) synth(lang, t, gen, next); }; var pr = aud.play(); if (pr && pr.catch) pr.catch(function () { if (gen === sayGen) next(); }); } catch (e) { synth(lang, t, gen, next); } }); return; }
      synth(lang, t, gen, next);
    }
    function synth(lang, t, gen, next) {
      try { var sy = root.speechSynthesis; if (!sy) return next(); var u = new root.SpeechSynthesisUtterance(String(t).replace(/<[^>]*>/g, "")); u.lang = lang === "zh" ? "zh-CN" : "en-US"; u.rate = lang === "zh" ? .95 : .88; u.pitch = 1.1;
        var vs = sy.getVoices ? sy.getVoices() : [], v = null, re = lang === "zh" ? /^zh[-_](CN|Hans)/i : /^en[-_]US/i, nice = lang === "zh" ? /Tingting|Ting-Ting|Google|Xiaoxiao|Female/i : /Samantha|Google US|Aria|Jenny|Female/i;
        vs.forEach(function (x) { if (!v && re.test(x.lang) && nice.test(x.name)) v = x; }); if (!v) vs.forEach(function (x) { if (!v && re.test(x.lang)) v = x; }); if (v) u.voice = v;
        var done = false; u.onend = function () { if (!done && gen === sayGen) { done = true; next(); } }; sy.speak(u);
        setTimeout(function () { if (!done && gen === sayGen && !sy.speaking) { done = true; next(); } }, 400 + String(t).length * 140); } catch (e) { next(); } }
    // talking: the voice is still saying something (the next round waits for it to finish)
    var talking = false;
    K.talking = function () { return talking; };
    K.hush = function () { sayGen++; talking = false; try { if (aud) aud.pause(); } catch (e) {} try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {} };
    // K.speak(en, cn, true) waits until the voice has finished what it is saying (a story told while something moves) instead of cutting it off
    // cfg.read "button" (the Grade 1 games: the children read): nothing is said by itself; the speaker button on the task reads it
    // with the device's voice when a child asks for it (even with the bell off: the child asked)
    var asked = false;
    K.speak = function (en, cn, wait) {
      if (cfg.read === "button" && !asked) { if (en || cn) said = { en: en || "", cn: cn || "" }; return; }
      if (wait && talking) { var g0 = sayGen, waited = 0; (function later() { if (sayGen !== g0) return; if (talking && waited < 9000) { waited += 120; setTimeout(later, 120); return; } K.speak(en, cn); })(); return; }
      if (en || cn) said = { en: en || "", cn: cn || "" }; if ((!S.sound && !asked) || !said) return; K.hush(); var gen = sayGen, w = said;
      talking = true; var end = function () { if (gen === sayGen) talking = false; };
      if (cfg.lang) { if (LANG === "zh") sayOne("zh", w.cn || w.en, gen, end); else sayOne("en", w.en, gen, end); return; }
      sayOne("en", w.en, gen, function () { if (w.cn) setTimeout(function () { sayOne("zh", w.cn, gen, end); }, 250); else end(); }); };
    // show a [English, Chinese] pair in the bubble and say it
    K.tell = function (pr) { K.say(pr); K.speak(pr[0], pr[1]); };
    var cheersIn = false;
    function prefetch(en, cn) {
      if (!root.GAME_VOICE) return;
      if (!cfg.lang || LANG !== "zh") fetchSay("en", en); if (!cfg.lang || LANG === "zh") fetchSay("zh", cn || "");
      // the Grade 1 cheers (said after a right answer, K.praise) once, the first time
      if (!cheersIn && cfg.read === "button" && !cfg.cheer) { cheersIn = true; var lg = cfg.lang ? LANG : "en"; [CHEER, CHEER_TRIED, CHEER_ROW].forEach(function (c) { c[lg].forEach(function (t) { fetchSay(lg, t); }); }); } }
    K.task = function (h, en, cn, wait) { h = LT(h); if (en) prefetch(en, cn); if (en) { h = '<button type="button" class="spk" aria-label="Say it again">🔊</button>' + h; } $("task").innerHTML = h; if (en) { var b = $("task").querySelector(".spk"); var w = { en: en, cn: cn || "" }; b.onclick = function () { asked = true; K.speak(w.en, w.cn); asked = false; }; K.speak(en, cn, wait); } };
    // every sentence a game can say, for voice_games.py: games add theirs with K.phrases(fn) (fn returns [[en, cn], ...])
    var phraseFns = [];
    K.phrases = function (fn) { phraseFns.push(fn); };
    root.__gamePhrases = function () { var out = [], seen = {}, fns = phraseFns.slice();
      // the Grade 1 games cheer aloud (K.praise below) with the voice when they have no recorded claps
      if (cfg.read === "button" && !cfg.cheer && fns.length) fns.push(function () { var l = []; [CHEER, CHEER_TRIED, CHEER_ROW].forEach(function (c) { c.en.forEach(function (e, i) { l.push([e, c.zh[i], "cheer"]); }); }); return l; });
      fns.forEach(function (fn) { fn().forEach(function (p) { var k = p[0] + "|" + p[1]; if (!seen[k]) { seen[k] = 1; out.push(p); } }); }); return out; };
    // after a round is won: the corner picture (city, medals, village...) pops up big in the middle,
    // the new piece grows in, then it shrinks back to its corner. redraw(grow) redraws the corner picture.
    K.popBadge = function (c, title, redraw, msg) {
      var st = $("stage"); if (!c || !st || !c.offsetWidth) { redraw(true); return; }
      var w = c.offsetWidth, h = c.offsetHeight, bw = Math.min(380, st.clientWidth * .84), bh = Math.min(300, st.clientHeight * .64);
      var big = d.createElement("div"); big.className = "kpop" + (title ? "" : " notitle"); big.style.width = bw + "px"; big.style.height = bh + "px";
      var k = Math.min((bw - 24) / w, (bh - (title ? 94 : 54)) / h);
      function fill(note) { var cl = c.cloneNode(true); cl.removeAttribute("id"); cl.classList.remove("grow"); cl.classList.add("kpc");
        cl.style.cssText += ";position:absolute;left:50%;top:50%;right:auto;bottom:auto;margin:0;width:" + w + "px;height:" + h + "px;transform:translate(-50%,-50%) scale(" + k.toFixed(3) + ");transform-origin:50% 50%;animation:none";
        big.innerHTML = (title ? '<div class="kpt">' + LT(title) + '</div>' : '') + '<div class="kpb"></div><div class="kpn">' + note + '</div>'; big.querySelector(".kpb").appendChild(cl); }
      fill("&nbsp;"); st.appendChild(big);
      setTimeout(function () { big.classList.add("in"); }, 30);
      setTimeout(function () { redraw(false); fill(LT(msg || ["Look, it grew! 🎉", "看，又多了一样！🎉"])); big.classList.remove("grow"); void big.offsetWidth; big.classList.add("grow"); K.tone([392, 523, 659, 784], .07); }, 650);
      setTimeout(function () { big.classList.remove("in"); big.classList.add("out"); }, 2300);
      setTimeout(function () { if (big.parentNode) big.parentNode.removeChild(big); redraw(true); }, 2850);
    };
    K.zoom = function () { return parseFloat($("wrap").style.zoom) || 1; };
    K.fitted = function () { return $("wrap").classList.contains("fitted"); };
    var cv = $("fx"), cx = cv.getContext("2d"), parts = [], anim = 0;
    K.burst = function (x, y) { cv.width = root.innerWidth; cv.height = root.innerHeight; for (var i = 0; i < 18; i++) parts.push({ x: x, y: y, vx: (Math.random() - .5) * 7, vy: -Math.random() * 6 - 1, l: 34, c: ["#f5b301", "#ff7a8a", "#7cc47f", "#4aa3ff", "#a46bff"][i % 5] }); if (!anim) anim = requestAnimationFrame(fx); };
    function fx() { cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += .3; p.l--; cx.fillStyle = p.c; cx.fillRect(p.x, p.y, 6, 6); return p.l > 0; }); anim = parts.length ? requestAnimationFrame(fx) : 0; if (!anim) cx.clearRect(0, 0, cv.width, cv.height); }
    // praise (the Grade 1 games, cfg.read "button"; not Kindergarten): a round won, the helper cheers aloud in the game's language (with the bell on), a different cheer
    // each time; after a few tries it praises not giving up, and every third right answer in a row gets a bigger cheer.
    // The cheer floats up big in the middle, so the word heard is the word seen. K.praise() may be called earlier than K.done
    // (the clock game cheers before the pet scene); it cheers once a round.
    var CHEER = { en: ["Excellent!", "Great job!", "You're amazing!", "Awesome!", "Well done!", "Fantastic!", "Super!", "Wonderful!", "You got it!", "Way to go!"],
      zh: ["你太棒了！", "真厉害！", "好极了！", "做得真好！", "太聪明了！", "完全正确！", "了不起！", "真不错！", "你真行！", "棒极了！"] };
    var CHEER_TRIED = { en: ["You did it!", "You kept trying. Great job!", "You didn't give up. Well done!"], zh: ["你做到了！", "坚持就会成功，真棒！", "没有放弃，做得好！"] };
    var CHEER_ROW = { en: ["Three in a row! Excellent!", "Wow! You're on a roll!", "Another one right! Amazing!"], zh: ["连续答对，太厉害了！", "一连答对三个，真了不起！", "又对了！你太棒了！"] };
    var lastCheer = "", lastSnd = "", cheered = false;
    K.praise = function (tries) {
      if (cfg.read !== "button" || cheered || !K.D) return; cheered = true;
      var row = tries ? 0 : K.D.streak + 1, lang = cfg.lang ? LANG : "en";
      var pool = (tries ? CHEER_TRIED : row >= 3 && row % 3 === 0 ? CHEER_ROW : CHEER)[lang], t;
      do { t = pool[Math.floor(Math.random() * pool.length)]; } while (t === lastCheer && pool.length > 1);
      lastCheer = t; root.__lastCheer = t;
      var f = d.createElement("span"); f.className = "kcheer"; f.textContent = t; $("stage").appendChild(f); setTimeout(function () { f.remove(); }, 1700);
      if (!S.sound) return; K.hush(); var gen = sayGen; talking = true;
      // cfg.cheer: recorded claps and cheers (names of math-game/sfx/*.mp3) play instead of the device voice saying the word (the word still floats up):
      // a different one from last time, and cfg.cheerBig for every third right answer in a row
      if (cfg.cheer) { var cs = [].concat(cfg.cheer), snd;
        if (cfg.cheerBig && !tries && row >= 3 && row % 3 === 0) snd = cfg.cheerBig;
        else { do { snd = cs[Math.floor(Math.random() * cs.length)]; } while (snd === lastSnd && cs.length > 1); }
        lastSnd = snd; root.__lastCheerSnd = snd;
        try { aud = new root.Audio((root.GAME_SFX && root.GAME_SFX[snd]) || "sfx/" + snd + ".mp3"); aud.volume = .8; var end = function () { if (gen === sayGen) talking = false; }; aud.onended = end; aud.onerror = end; var pr = aud.play(); if (pr && pr.catch) pr.catch(end); } catch (e) { talking = false; } return; }
      sayOne(lang, t, gen, function () { if (gen === sayGen) talking = false; });
    };
    K.float = function (t) { var f = d.createElement("span"); f.className = "kfloat"; f.textContent = t; f.style.left = "45%"; f.style.top = "30%"; $("stage").appendChild(f); setTimeout(function () { f.remove(); }, 1100); };
    // ---------- answers: number buttons, a two-digit pad, buttons ----------
    var onNum = null;
    K.nums = function (max, cb) { var n = $("nums"), h = ""; onNum = cb; for (var i = 0; i <= max; i++) h += '<button type="button" data-v="' + i + '">' + i + "</button>"; n.innerHTML = h; n.style.display = "grid"; };
    $("nums").addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("button") : null; if (!b || K.busy || !onNum) return; onNum(+b.getAttribute("data-v"), b); });
    K.hideNums = function () { $("nums").style.display = "none"; onNum = null; };
    K.bad = function (b) { if (!b) return; b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); b.disabled = true; };
    var pad = { t: null, o: null, at: "t", cb: null };
    function drawPad() {
      var h = '<div class="show"><div class="slot' + (pad.at === "t" ? " on" : "") + '" id="ps_t">' + (pad.t == null ? "?" : pad.t) + '<small>' + T2("tens", "十位") + '</small></div><div class="slot' + (pad.at === "o" ? " on" : "") + '" id="ps_o">' + (pad.o == null ? "?" : pad.o) + '<small>' + T2("ones", "个位") + '</small></div></div><div class="keys">';
      for (var i = 1; i <= 9; i++) h += '<button type="button" data-k="' + i + '">' + i + "</button>";
      $("pad2").innerHTML = h + '<button type="button" data-k="0">0</button><button type="button" data-k="x">⌫</button><button type="button" class="ok" data-k="ok">✓</button></div>';
    }
    K.pad2 = function (cb) { pad = { t: null, o: null, at: "t", cb: cb }; drawPad(); $("pad2").style.display = "block"; };
    K.hidePad = function () { $("pad2").style.display = "none"; pad.cb = null; };
    K.padBad = function () { ["ps_t", "ps_o"].forEach(function (id) { var e = $(id); if (e) { e.classList.remove("bad"); void e.offsetWidth; e.classList.add("bad"); } }); pad.t = null; pad.o = null; pad.at = "t"; setTimeout(drawPad, 420); };
    $("pad2").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null, s = e.target.closest ? e.target.closest(".slot") : null;
      if (K.busy || !pad.cb) return;
      if (s) { pad.at = s.id === "ps_t" ? "t" : "o"; drawPad(); return; }
      if (!b) return; var k = b.getAttribute("data-k");
      if (k === "ok") { if (pad.t == null && pad.o == null) return; pad.cb((pad.t || 0) * 10 + (pad.o || 0)); return; }
      if (k === "x") { if (pad.at === "o" && pad.o == null) pad.at = "t"; pad[pad.at] = null; drawPad(); return; }
      pad[pad.at] = +k; K.tone([600], .04); if (pad.at === "t") pad.at = "o"; drawPad();
    });
    K.btns = function (html, cols) { var b = $("btns"); b.innerHTML = html; b.style.display = "grid"; b.style.gridTemplateColumns = "repeat(" + (cols || 3) + ",1fr)"; return b; };
    K.hideBtns = function () { $("btns").style.display = "none"; };
    K.hideAll = function () { K.hideNums(); K.hidePad(); K.hideBtns(); };
    // ---------- rounds and levels ----------
    K.easy = function () { return K.D.n <= 2 || K.D.bad; };
    K.hard = function () { return !K.easy() && K.D.streak >= 3; };
    // cfg.score(K) may give its own text for the first box (a board game shows how far along the board it is)
    function hud() { $("score").textContent = cfg.scoreText && K.D ? cfg.scoreText(K) : (K.D ? K.D.ok : 0) + "/" + GOAL; $("day").textContent = K.L; $("coins").textContent = S.coins; }
    K.hud = hud;
    // a game whose level ends on its own (the treasure is reached): the next K.done ends the level
    K.finish = function () { if (K.D) K.D.n = GOAL; };
    K.done = function (good, tries) {
      K.busy = true; var D = K.D;
      if (good) { K.praise(tries); var coins = tries ? 1 : 3; D.ok++; D.coins += coins; S.coins += coins; D.streak = tries ? 0 : D.streak + 1; D.bad = !!tries; K.save();
        K.tone([660, 880, 1100], .08); var r = $("stage").getBoundingClientRect(); K.burst(r.left + r.width / 2, r.top + r.height / 3); K.float("+" + coins + " 🪙"); if (pet) root.MathPet.feed(1); }
      else { D.miss++; D.bad = true; D.streak = 0; }
      if (!S.tut && K.L === 1) { S.tut = 1; K.save(); }
      // the next round comes after the pause, and only once the voice has finished what it is saying (6 s at most)
      var waited = 0;
      K.later(function wait() { if (talking && waited < 6000) { waited += 150; K.later(wait, 150); return; } K.later(next, talking || !waited ? 0 : 400); }, cfg.pause || 2200);
    };
    function next() {
      K.stop(); K.busy = false; K.hideAll(); cheered = false;
      if (K.D.n >= GOAL) return endLevel();
      K.D.n++; hud(); cfg.round(K); K.D.first = false;
    }
    K.next = next;
    function startLevel() { $("againBtn").style.display = ""; drawDecor(); K.D = { n: 0, ok: 0, miss: 0, coins: 0, streak: 0, bad: false, first: true, tut: !S.tut && K.L === 1 }; if (root.GameProgress) root.GameProgress.start(cfg.id, "day" + K.L); closeOver(); next(); }
    function endLevel() {
      var D = K.D, won = D.ok >= NEED, lv = K.L;
      if (root.GameProgress) root.GameProgress.report({ game: cfg.id, level: "day" + lv, name: cfg.name + " Level " + lv, nameZh: (cfg.nameZh || cfg.name) + " 第 " + lv + " 关", won: won, stars: won ? (D.miss ? 2 : 3) : 0, correct: D.ok, total: cfg.scoreText ? D.ok + D.miss : GOAL, best: D.ok });
      if (won) { if (K.L === S.day) S.day++; K.L++; K.save(); }
      K.tone(won ? [523, 659, 784, 1047] : [392, 330, 262], .2);
      var head = cfg.lang ? (LANG === "zh" ? (won ? "🎉 第 " + lv + " 关完成啦！" : "第 " + lv + " 关") : (won ? "🎉 Level " + lv + " done!" : "Level " + lv)) : (won ? "🎉 Level " + lv + " done!" : "Level " + lv);
      var line = cfg.lang ? (won ? "" : T2("Try again! Get " + NEED + " right to pass.", "再试一次，做对 " + NEED + " 个就过关！")) : (won ? "第 " + lv + " 关完成啦！" : "再试一次，做对 " + NEED + " 个就过关！");
      over("<h2>" + head + "</h2><p>" + line + '</p><p style="font-size:1.3rem">⭐ ' + D.ok + (cfg.scoreText ? " " + T2("right", "答对") : " / " + GOAL) + " · +" + D.coins + " 🪙</p>" + shopHtml() + levelPick() + '<button type="button" class="go" id="nextDay">' + playLabel() + "</button>" + (won ? '<br><button type="button" class="go again" id="againLv">🔄 ' + T2("Play level " + lv + " again", "再玩一次第 " + lv + " 关") + "</button>" : ""));
      wireShop(); wirePick(); $("nextDay").onclick = startLevel;
      if ($("againLv")) $("againLv").onclick = function () { K.L = lv; $("day").textContent = lv; startLevel(); };
    }
    function shopHtml() { if (!cfg.shop) return ""; return '<p style="margin-top:10px">🛒 ' + (cfg.shopName || T2("Shop", "商店")) + ' · 🪙 <span id="shopCoins">' + S.coins + '</span></p><p class="toynote">' + T2("Toys you buy go into this game's playground!", "买的玩具会摆进这个游戏的场地里！") + '</p><div class="shop" id="shop">' + cfg.shop.map(function (x) { var own = S.deco[x.id]; return '<button type="button" data-id="' + x.id + '" class="' + (own ? "own" : "") + '"' + (!own && S.coins < x.p ? " disabled" : "") + "><i>" + x.e + "</i>" + (own ? "✓" : x.p + " 🪙") + "</button>"; }).join("") + "</div>"; }
    // the toys bought in this game's shop, shown on the start screen so the child sees where they went
    function toysHtml() { if (!cfg.shop) return ""; var t = cfg.shop.filter(function (x) { return S.deco[x.id]; }).map(function (x) { return x.e; }).join("");
      return t ? '<div class="mytoys">🧸 ' + T2("My toys", "我的玩具") + ' <span>' + t + "</span></div>" : ""; }
    function wireShop() { [].forEach.call(d.querySelectorAll("#shop button"), function (b) { b.onclick = function () { var x = cfg.shop.filter(function (y) { return y.id === b.getAttribute("data-id"); })[0]; if (!x || S.deco[x.id] || S.coins < x.p) return; S.coins -= x.p; S.deco[x.id] = 1; K.save(); drawDecor(); $("coins").textContent = S.coins; if ($("shopCoins")) $("shopCoins").textContent = S.coins; K.tone([660, 880, 1100], .08); $("shop").outerHTML = shopHtml().replace(/^[\s\S]*?(?=<div class="shop")/, ""); wireShop(); }; }); }
    function drawDecor() { if (cfg.decor) cfg.decor(S.deco); else if (cfg.shop) { $("decor").innerHTML = cfg.shop.filter(function (x) { return S.deco[x.id]; }).map(function (x, i) { return '<span class="decor" style="left:' + (x.x || (8 + i * 10) + "%") + ";top:" + (x.y || "70%") + '">' + x.e + "</span>"; }).join("");
      // a toy placed near the top would sit under the helper's speech bubble: it moves down just below it, so every toy can be seen
      var st = $("stage"), hp = d.querySelector(".helper"); if (!st || !hp) return; var low = hp.offsetTop + Math.max(hp.offsetHeight, 56) + 6, sw = st.clientWidth;
      [].forEach.call($("decor").children, function (e) { if (e.offsetLeft < hp.offsetLeft + sw * .72 && e.offsetTop < low) e.style.top = low + "px"; }); } }
    function levelPick() { return root.LevelPick ? root.LevelPick.html(cfg.id, S.day, K.L) : ""; }
    function playLabel() { if (cfg.lang) return S.day > 1 || K.L > 1 ? (LANG === "zh" ? "开始第 " + K.L + " 关 ▶" : "Level " + K.L + " ▶") : T2("Play!", "开始！"); return S.day > 1 || K.L > 1 ? "Level " + K.L + " ▶ 开始第 " + K.L + " 关" : "Play! 开始"; }
    function wirePick() { if (root.LevelPick) root.LevelPick.wire(function (n) { K.L = n; $("day").textContent = n; var b = $("play") || $("nextDay"); if (b) b.textContent = playLabel(); }); }
    function over(h) { closeOver(); if ($("againBtn")) $("againBtn").style.display = "none"; var o = d.createElement("div"); o.className = "over"; o.id = "over"; o.innerHTML = h; $("wrap").appendChild(o); setTimeout(function () { tight(o); }, 0); setTimeout(function () { tight(o); }, 400); if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { tight(o); }); }
    // a short screen: the start / end card is made more compact so the play button is seen; it scrolls if it is still too tall
    function tight(o) { if (!o || !o.parentNode) return; o.classList.remove("tight"); if (o.scrollHeight > o.clientHeight + 1) o.classList.add("tight"); }
    root.addEventListener("resize", function () { setTimeout(function () { tight($("over")); }, 150); });
    function closeOver() { var o = $("over"); if (o) o.remove(); }
    var HOW = '<div class="how">' + (cfg.how || "") + "</div>";
    // the language choice on the start screen: two big buttons, the one in use lit
    function langPick() { if (!cfg.lang) return ""; return '<div class="lgpick"><button type="button" data-lg="en" class="' + (LANG === "en" ? "on" : "") + '">🔊 English</button><button type="button" data-lg="zh" class="' + (LANG === "zh" ? "on" : "") + '">🔊 中文</button></div>'; }
    function intro() { over("<h2>" + cfg.title + "</h2><p>" + (cfg.sub || "") + "</p>" + langPick() + HOW + toysHtml() + levelPick() + '<button type="button" class="go" id="play">' + playLabel() + "</button>"); wirePick(); $("play").onclick = startLevel;
      [].forEach.call(d.querySelectorAll(".lgpick button"), function (b) { b.onclick = function () { var l = b.getAttribute("data-lg"); if (l !== LANG) setLang(l); }; }); }
    var againT = 0, AKEY = "g1kit_again:" + cfg.id;
    $("againBtn").onclick = function () { var b = $("againBtn");
      if (!b.classList.contains("ask")) { b.classList.add("ask"); b.textContent = T2("↺ Again?", "↺ 重来？"); clearTimeout(againT); againT = setTimeout(function () { b.classList.remove("ask"); b.textContent = "↺"; }, 3000); return; }
      try { root.sessionStorage.setItem(AKEY, String(K.L)); } catch (e) {} root.location.reload(); };
    $("helpBtn").onclick = function () { var o = d.createElement("div"); o.className = "over"; o.innerHTML = "<h2>❓ " + T2("How to play", "怎么玩") + "</h2>" + HOW + '<button type="button" class="go">' + T2("Got it!", "明白了") + "</button>"; $("wrap").appendChild(o); tight(o); o.querySelector(".go").onclick = function () { o.remove(); }; };
    // ---------- fitting the screen: the room changes (the window, the panel below): the game draws again ----------
    K.start = function () {
      if (root.FitScreen) root.FitScreen($("wrap"), { wide: [1000, 680], narrow: [520, 900], max: 1.7 });
      var rt = 0;
      function rs() { clearTimeout(rt); rt = setTimeout(function () { if (cfg.resize && K.D) cfg.resize(); }, 120); }
      root.addEventListener("resize", rs);
      if (root.MutationObserver) new root.MutationObserver(rs).observe($("bottom"), { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
      drawDecor(); hud(); K.task(cfg.welcome || cfg.title); K.say(cfg.hello || "Let's play! 一起玩吧！");
      var again = null; try { again = root.sessionStorage.getItem(AKEY); root.sessionStorage.removeItem(AKEY); } catch (e) {}
      if (again && +again >= 1 && +again <= S.day) { K.L = +again; $("day").textContent = K.L; startLevel(); return; }
      intro();
    };
    return K;
  };
})(window);
