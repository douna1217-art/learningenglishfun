/* Book eggs: every book a child finishes for the first time gives one surprise egg. The child taps it three times, it cracks, and out
   comes a pet accessory that cannot be bought (egg-prizes.js) or a little animal friend that comes to live in the pet's home
   (math-game/critters.js). When everything has hatched, an egg holds bonus stars. Eggs come only from reading, never from games.
   Kept in localStorage "lef_eggs_v1" = {got: {book slug: time}, open: {book slug: prize id or "stars"}, friends: [friends in the home]}
   (synced with the account like the pet). Needs egg-prizes.js and critters.js; the page passes its pet helpers to init().
   BookEggs.init(ctx)  ctx: {pet: fn -> {type, eq, name} or null, wear: fn(id), award: fn(n) -> stars given, card: fn(...) shop card html,
                             finished: fn -> number of finished books, changed: fn}
   BookEggs.add(slug) -> true for a new egg   .waiting() -> [slugs]   .hatch()   .renderTab(el)   .place()   .badgeHtml()
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign, no arrow functions. */
(function (root) {
  "use strict";
  var STORE = "lef_eggs_v1", MAXF = 3, doc = root.document;
  var ctx = {}, busy = false, actx = null, sig = "";
  var COLORS = [["#FFE3EC", "#FF9DB8"], ["#E3F3FF", "#7CC4FF"], ["#FFF4D6", "#FFC93C"], ["#E9FBE5", "#7CD67C"], ["#F0E8FF", "#B39AFF"]];

  function $(id) { return doc.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function read() {
    var s = null;
    try { s = JSON.parse(root.localStorage.getItem(STORE)); } catch (e) {}
    if (!s || typeof s !== "object") s = {};
    if (!s.got || typeof s.got !== "object") s.got = {};
    if (!s.open || typeof s.open !== "object") s.open = {};
    if (!Array.isArray(s.friends)) s.friends = [];
    return s;
  }
  function write(s) { try { root.localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {} }
  function friendIds() { return root.Critters ? root.Critters.list.slice() : []; }
  function accIds() { return root.EggPrizes ? root.EggPrizes.ids().filter(function (id) { return root.ITEMS && root.ITEMS[id]; }) : []; }
  function allIds() { return friendIds().concat(accIds()); }
  function isFriend(id) { return friendIds().indexOf(id) >= 0; }
  function ownedList(s) { var o = []; Object.keys(s.open).forEach(function (k) { var v = s.open[k]; if (v && v !== "stars" && o.indexOf(v) < 0) o.push(v); }); return o; }
  function waiting(s) { s = s || read(); return Object.keys(s.got).filter(function (k) { return !s.open[k]; }).sort(function (a, b) { return s.got[a] - s.got[b]; }); }
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function colorOf(key) { return COLORS[hash(key) % COLORS.length]; }
  function changed() { sig = ""; place(); if (ctx.changed) try { ctx.changed(); } catch (e) {} }

  function add(slug) {
    if (!slug) return false;
    var s = read();
    if (s.got[slug]) return false;
    s.got[slug] = Date.now();
    write(s);
    changed();
    return true;
  }

  /* ---- sounds (off when the page's sound is off) ---- */
  function tone(fs, len, type, vol) {
    if (root.__sfxOff) return;
    try {
      actx = actx || new (root.AudioContext || root.webkitAudioContext)();
      if (actx.resume) actx.resume();
      fs.forEach(function (f, i) {
        var t = actx.currentTime + i * len * 0.6, o = actx.createOscillator(), g = actx.createGain();
        o.type = type || "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + len + 0.02);
      });
    } catch (e) {}
  }
  function crackSound(k) {
    if (root.__sfxOff) return;
    try {
      actx = actx || new (root.AudioContext || root.webkitAudioContext)();
      if (actx.resume) actx.resume();
      var n = actx.createBuffer(1, Math.floor(actx.sampleRate * 0.08), actx.sampleRate), d = n.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      var src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
      f.type = "highpass"; f.frequency.value = 1800 + k * 600; g.gain.value = 0.35 + k * 0.1;
      src.buffer = n; src.connect(f); f.connect(g); g.connect(actx.destination); src.start();
    } catch (e) {}
  }

  /* ---- drawing ---- */
  var TOP = "M12 86L24 76L36 86L48 76L60 86L72 76L84 86L96 76L108 86C108 58 88 8 60 8C32 8 12 58 12 86Z";
  var BOT = "M12 86L24 76L36 86L48 76L60 86L72 76L84 86L96 76L108 86C108 122 86 144 60 144C34 144 12 122 12 86Z";
  var OUT = "M60 8C32 8 12 58 12 86C12 122 34 144 60 144C86 144 108 122 108 86C108 58 88 8 60 8Z";
  function spots(c) {
    return '<ellipse cx="40" cy="48" rx="8" ry="11" fill="' + c + '"/><ellipse cx="78" cy="34" rx="6" ry="8" fill="' + c + '"/><ellipse cx="84" cy="66" rx="7" ry="6" fill="' + c + '"/>' +
      '<ellipse cx="36" cy="112" rx="9" ry="7" fill="' + c + '"/><ellipse cx="74" cy="118" rx="7" ry="9" fill="' + c + '"/><ellipse cx="58" cy="98" rx="5" ry="5" fill="' + c + '"/>';
  }
  function eggSvg(key, big) {
    var c = colorOf(key), id = "eg" + hash(key) % 100000 + (big ? "b" : "s");
    return '<svg viewBox="0 0 120 152" aria-hidden="true" class="eg-svg">' +
      '<defs><clipPath id="' + id + 't"><path d="' + TOP + '"/></clipPath><clipPath id="' + id + 'b"><path d="' + BOT + '"/></clipPath></defs>' +
      '<ellipse cx="60" cy="146" rx="34" ry="5" fill="rgba(0,0,0,.12)" class="eg-shadow"/>' +
      '<g class="eg-bot"><g clip-path="url(#' + id + 'b)"><path d="' + OUT + '" fill="' + c[0] + '"/>' + spots(c[1]) + '</g><path d="' + BOT + '" fill="none" stroke="#3A2C6B" stroke-width="3.5" stroke-linejoin="round" class="eg-edge"/></g>' +
      '<g class="eg-top"><g clip-path="url(#' + id + 't)"><path d="' + OUT + '" fill="' + c[0] + '"/>' + spots(c[1]) + '<path d="M36 34Q44 22 54 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g><path d="' + TOP + '" fill="none" stroke="#3A2C6B" stroke-width="3.5" stroke-linejoin="round" class="eg-edge"/></g>' +
      '<path d="' + OUT + '" fill="none" stroke="#3A2C6B" stroke-width="3.5" class="eg-out"/>' +
      '<path d="M44 62L52 70L46 78L56 84" fill="none" stroke="#3A2C6B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" class="eg-c1"/>' +
      '<path d="M12 86L24 76L36 86L48 76L60 86L72 76L84 86L96 76L108 86" fill="none" stroke="#3A2C6B" stroke-width="2.8" stroke-linejoin="round" class="eg-c2"/>' +
      "</svg>";
  }
  function friendSvg(id) { return root.Critters ? root.Critters.svg(id) : ""; }
  function prizeName(id) {
    if (isFriend(id)) return { en: root.Critters.name(id), cn: root.Critters.cn(id) };
    var it = root.ITEMS && root.ITEMS[id];
    return it ? { en: it.name, cn: it.cn } : { en: id, cn: "" };
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  /* ---- hatching ---- */
  function pick(s) {
    var own = ownedList(s), left = allIds().filter(function (id) { return own.indexOf(id) < 0; });
    if (!left.length) return "stars";
    // the first egg ever is a friend: something alive to meet first
    if (!own.length) { var fr = left.filter(isFriend); if (fr.length) left = fr; }
    return left[Math.floor(Math.random() * left.length)];
  }
  function hatch(onDone) {
    if (busy) return;
    addCss();
    var s = read(), list = waiting(s);
    if (!list.length) return;
    var key = list[0];
    busy = true;
    var ov = doc.createElement("div");
    ov.id = "egOv";
    ov.className = "eg-ov";
    ov.innerHTML = '<div class="eg-card" role="dialog" aria-label="Surprise egg">' +
      '<h2>Surprise egg! <small>惊喜蛋</small></h2>' +
      '<p class="eg-say" id="egSay">Tap the egg three times! <small>点三下蛋！</small></p>' +
      '<div class="eg-stage"><div class="eg-rays" id="egRays"></div><button type="button" class="eg-big" id="egBig" aria-label="Tap the egg">' + eggSvg(key, true) + '</button><div class="eg-prize" id="egPrize"></div></div>' +
      '<div class="eg-taps" id="egTaps"><i></i><i></i><i></i></div>' +
      '<div class="eg-btns" id="egBtns"></div></div>';
    doc.body.appendChild(ov);
    var taps = 0, big = $("egBig"), done = false;
    function close() { if (ov.parentNode) ov.parentNode.removeChild(ov); busy = false; changed(); if (onDone) try { onDone(); } catch (e) {} }
    big.onclick = function (e) {
      if (done) return;
      taps++;
      var dots = $("egTaps").children;
      if (dots[taps - 1]) dots[taps - 1].className = "on";
      big.classList.remove("wob"); void big.offsetWidth; big.classList.add("wob");
      if (taps === 1) { ov.classList.add("c1"); crackSound(0); }
      else if (taps === 2) { ov.classList.add("c2"); crackSound(1); }
      else { done = true; crackSound(2); open(key, e); }
    };
    function open(key2, e) {
      var s2 = read();
      if (s2.open[key2]) { close(); return; }
      var id = pick(s2), got = 0;
      if (id === "stars") got = ctx.award ? ctx.award(3) : 0;
      s2.open[key2] = id;
      if (id !== "stars" && isFriend(id) && s2.friends.length < MAXF && s2.friends.indexOf(id) < 0) s2.friends.push(id);
      write(s2);
      ov.classList.add("open");
      var r = big.getBoundingClientRect();
      setTimeout(function () {
        tone([523, 659, 784, 1047], 0.16, "triangle", 0.12);
        if (typeof root.burst === "function") { root.burst(r.left + r.width / 2, r.top + r.height * 0.4); setTimeout(function () { root.burst(r.left + r.width / 2, r.top + r.height * 0.3); }, 350); }
      }, 380);
      var pz = $("egPrize"), say = $("egSay"), pet = ctx.pet ? ctx.pet() : null, btns = "", nm;
      if (id === "stars") {
        pz.innerHTML = '<div class="eg-starbig">★</div>';
        say.innerHTML = (got ? "+" + got + " bonus stars! <small>奖励 " + got + " 颗星星！</small>" : "A shiny star! <small>一颗闪亮的星星！</small>") +
          '<br><small>You found everything in the eggs! 蛋里的宝贝全都找到啦！</small>';
      } else if (isFriend(id)) {
        nm = prizeName(id);
        pz.innerHTML = '<div class="eg-friend">' + friendSvg(id) + "</div>";
        var home = pet && pet.name ? esc(pet.name) + "'s home" : "your pet's home";
        say.innerHTML = "A new friend: " + esc(cap(nm.en)) + "! <small>新朋友：" + esc(nm.cn) + "！</small><br><small>It will live in " + home + ". 它会住进宠物的家。</small>";
      } else {
        nm = prizeName(id);
        if (pet && pet.type && typeof root.petSvg === "function") {
          var eq = {}, k; for (k in (pet.eq || {})) eq[k] = pet.eq[k];
          eq[root.ITEMS[id].slot] = id;
          pz.innerHTML = '<div class="eg-pet">' + root.petSvg(pet.type, "excited", eq, "icon", "width:100%;height:100%") + "</div>";
        } else pz.innerHTML = '<div class="eg-thumb">' + (root.EggPrizes ? root.EggPrizes.thumb(id) : "") + "</div>";
        say.innerHTML = "Something to wear: " + esc(nm.en) + "! <small>新装扮：" + esc(nm.cn) + "！</small>" + (pet && pet.type ? "" : "<br><small>Adopt a pet to wear it. 领养宠物后就能戴上。</small>");
        if (pet && pet.type && ctx.wear) btns += '<button type="button" class="eg-go" id="egWear">Wear it! 戴上</button>';
      }
      var more = waiting(read()).length;
      if (more) btns += '<button type="button" class="eg-go" id="egNext">Next egg (' + more + ") 下一颗蛋</button>";
      btns += '<button type="button" class="eg-no" id="egClose">' + (btns ? "Later 等一下" : "Yay! 太好了") + "</button>";
      setTimeout(function () {
        $("egBtns").innerHTML = btns;
        var w = $("egWear"), n = $("egNext");
        if (w) w.onclick = function () { try { ctx.wear(id); } catch (x) {} close(); };
        if (n) n.onclick = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); busy = false; changed(); hatch(onDone); };
        $("egClose").onclick = close;
      }, 700);
    }
  }

  /* ---- the friends in the pet's home ---- */
  function place() {
    var box = $("petBox");
    var lay = $("egFriends");
    if (!box || !box.parentNode || !box.offsetWidth) { if (lay) lay.style.display = "none"; return; }
    var s = read(), fr = s.friends.filter(isFriend), pet = ctx.pet ? ctx.pet() : null;
    if (!pet || !pet.type) fr = [];
    if (!lay) { lay = doc.createElement("div"); lay.id = "egFriends"; lay.className = "eg-home"; box.parentNode.appendChild(lay); }
    else if (lay.parentNode !== box.parentNode) box.parentNode.appendChild(lay);
    lay.style.display = fr.length ? "block" : "none";
    lay.style.left = box.offsetLeft + "px"; lay.style.top = box.offsetTop + "px";
    lay.style.width = box.offsetWidth + "px"; lay.style.height = box.offsetHeight + "px";
    var size = Math.min(box.offsetWidth * 0.17, box.offsetHeight * 0.24, 96);
    var key = fr.join(",") + "|" + Math.round(size);
    if (key === sig) return;
    sig = key;
    var X = [0.04, 0.8, 0.2];
    lay.innerHTML = fr.map(function (id, i) {
      return '<button type="button" class="eg-fr' + (i === 1 ? " flip" : "") + '" data-f="' + id + '" style="left:' + (X[i] * 100) + "%;width:" + size + "px;height:" + size + "px;animation-delay:" + (i * 1.3) + 's" aria-label="' + esc(prizeName(id).en) + '">' + friendSvg(id) + "</button>";
    }).join("");
    Array.prototype.forEach.call(lay.querySelectorAll(".eg-fr"), function (b) {
      b.onclick = function () {
        b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
        tone([880 + Math.random() * 300, 1175], 0.08, "sine", 0.08);
      };
    });
  }

  /* ---- the Eggs tab on the pet page ---- */
  function renderTab(el) {
    var s = read(), wl = waiting(s), own = ownedList(s), ids = allIds(), h = "";
    h += '<div class="eg-nest">';
    if (wl.length) {
      h += wl.slice(0, 5).map(function (k) { return '<button type="button" class="eg-mini" data-hatch="1" aria-label="Hatch an egg">' + eggSvg(k, false) + "</button>"; }).join("") +
        (wl.length > 5 ? '<span class="eg-more">+' + (wl.length - 5) + "</span>" : "") +
        '<div class="eg-nt"><b>' + wl.length + (wl.length === 1 ? " egg" : " eggs") + " to hatch!</b> Tap one. <small>有 " + wl.length + " 颗蛋可以孵，点一下！</small></div>";
    } else {
      h += '<div class="eg-nt"><b>Finish a book to get an egg!</b> <small>读完一本书（包括练习）就得到一颗惊喜蛋。</small></div>';
    }
    h += "</div>";
    h += '<h4 class="shsec">Found ' + own.filter(function (id) { return ids.indexOf(id) >= 0; }).length + " of " + ids.length + " 找到了 " + own.filter(function (id) { return ids.indexOf(id) >= 0; }).length + " / " + ids.length + "</h4>";
    h += '<h4 class="shsec">Pet friends 宠物小伙伴 <small style="font-weight:700">(up to ' + MAXF + " in the home 家里最多 " + MAXF + " 个)</small></h4>";
    h += friendIds().map(function (id) {
      var got = own.indexOf(id) >= 0, nm = prizeName(id), on = s.friends.indexOf(id) >= 0;
      if (!got) return lockedCard();
      return card('data-egf="' + id + '"', '<span class="eg-cardart">' + friendSvg(id) + "</span>", cap(nm.en), nm.cn,
        on ? '<span class="st" style="color:#2E6B43">At home ✓</span>' : '<span class="st">Invite 请来</span>', on, false);
    }).join("");
    h += '<h4 class="shsec">Egg treasures 蛋里的装扮</h4>';
    var pet = ctx.pet ? ctx.pet() : null;
    h += accIds().map(function (id) {
      var got = own.indexOf(id) >= 0, nm = prizeName(id), on = !!(pet && pet.eq && root.ITEMS[id] && pet.eq[root.ITEMS[id].slot] === id);
      if (!got) return lockedCard();
      return card('data-egw="' + id + '"', root.EggPrizes.thumb(id), nm.en, nm.cn,
        on ? '<span class="st" style="color:#2E6B43">Wearing ✓</span>' : '<span class="st">Wear 戴上</span>', on, false);
    }).join("");
    el.innerHTML = h;
    Array.prototype.forEach.call(el.querySelectorAll("[data-hatch]"), function (b) { b.onclick = function () { hatch(function () { renderTab(el); }); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-egf]"), function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-egf"), s2 = read(), i = s2.friends.indexOf(id);
        if (i >= 0) s2.friends.splice(i, 1);
        else { s2.friends.push(id); if (s2.friends.length > MAXF) s2.friends.shift(); }
        write(s2); tone([660, 880], 0.08); changed(); renderTab(el);
      };
    });
    Array.prototype.forEach.call(el.querySelectorAll("[data-egw]"), function (b) {
      b.onclick = function () { if (ctx.wear) try { ctx.wear(b.getAttribute("data-egw"), true); } catch (e) {} renderTab(el); };
    });
  }
  function lockedCard() {
    return card('data-eglock="1"', '<span class="eg-cardart eg-q">' + eggSvg("locked", false) + "<b>?</b></span>", "Surprise", "", '<span class="st" style="color:#6A48E8">In an egg</span>', false, false);
  }
  function card(attrs, art, name, cn, status, on, dis) {
    if (ctx.card) return ctx.card(attrs, art, name, cn, status, on, dis);
    return '<button class="food' + (on ? " on" : "") + '" ' + attrs + (dis ? " disabled" : "") + ">" + art + esc(name) + " <small>" + esc(cn) + "</small>" + status + "</button>";
  }
  function badgeHtml() {
    var n = waiting().length;
    return n ? '<span class="eg-badge">🥚 ' + n + (n === 1 ? " egg to hatch" : " eggs to hatch") + " · " + n + " 颗蛋</span>" : "";
  }


  var CSS = ".eg-ov{position:fixed;inset:0;z-index:10050;background:rgba(30,20,60,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Nunito',ui-rounded,sans-serif;color:#1E2A4A}" +
    ".eg-card{background:#fff;border-radius:26px;padding:18px 18px 16px;width:min(100%,420px);text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.12)}" +
    ".eg-card h2{font-family:'Fredoka',sans-serif;font-size:28px;margin:0}.eg-card h2 small{font-size:18px;color:#4A5878}" +
    ".eg-say{font-weight:800;font-size:18px;margin:6px 0 0;min-height:48px}.eg-say small{font-size:14px;color:#4A5878;font-weight:700}" +
    ".eg-stage{position:relative;height:230px;display:flex;align-items:center;justify-content:center}" +
    ".eg-big{background:none;border:0;padding:0;width:150px;height:190px;cursor:pointer;position:relative;z-index:2;-webkit-tap-highlight-color:transparent}.eg-big svg{width:100%;height:100%;overflow:visible}" +
    ".eg-big.wob{animation:egwob .45s ease-in-out}@keyframes egwob{20%{transform:rotate(-12deg)}45%{transform:rotate(10deg)}70%{transform:rotate(-6deg)}}" +
    ".eg-ov:not(.open) .eg-big{animation:egidle 1.6s ease-in-out infinite}@keyframes egidle{50%{transform:translateY(-6px)}}.eg-ov:not(.open) .eg-big.wob{animation:egwob .45s ease-in-out}" +
    ".eg-c1,.eg-c2,.eg-edge{opacity:0}.eg-ov.c1 .eg-c1,.eg-ov.c2 .eg-c2{opacity:1}" +
    ".eg-ov.open .eg-out,.eg-ov.open .eg-c1,.eg-ov.open .eg-c2{opacity:0}.eg-ov.open .eg-edge{opacity:1}" +
    ".eg-top,.eg-bot{transition:transform .7s cubic-bezier(.3,1.4,.5,1),opacity .7s;transform-origin:60px 80px}" +
    ".eg-ov.open .eg-top{transform:translate(-26px,-80px) rotate(-38deg);opacity:0}.eg-ov.open .eg-bot{transform:translateY(40px) scale(.85)}" +
    ".eg-prize{position:absolute;left:50%;top:50%;width:170px;height:170px;margin:-85px 0 0 -85px;z-index:3;transform:scale(0);pointer-events:none}" +
    ".eg-ov.open .eg-prize{transform:scale(1);transition:transform .6s cubic-bezier(.3,1.6,.5,1) .35s}" +
    ".eg-prize>div{width:100%;height:100%;display:flex;align-items:center;justify-content:center}.eg-prize svg{width:100%;height:100%}.eg-friend svg{animation:egbob 1s ease-in-out infinite}" +
    ".eg-starbig{font-size:130px;color:#FFC93C;text-shadow:0 4px 0 #B88A00;line-height:1}" +
    ".eg-rays{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;opacity:0;background:repeating-conic-gradient(rgba(255,214,74,.55) 0 12deg,rgba(255,214,74,0) 12deg 30deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}" +
    ".eg-ov.open .eg-rays{opacity:1;transition:opacity .5s .3s;animation:egspin 8s linear infinite}@keyframes egspin{to{transform:rotate(360deg)}}" +
    ".eg-taps{display:flex;gap:8px;justify-content:center;margin:2px 0 8px}.eg-taps i{width:14px;height:14px;border-radius:50%;background:#E4E0F5}.eg-taps i.on{background:#FFC93C;box-shadow:0 0 0 3px #FFE9A8}.eg-ov.open .eg-taps{visibility:hidden}" +
    ".eg-btns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:52px}" +
    ".eg-go,.eg-no{font:800 17px 'Nunito',sans-serif;border:0;border-radius:16px;padding:12px 18px;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.15)}.eg-go{background:#FFC93C;color:#3A2C00}.eg-no{background:#EEF2FA;color:#1E2A4A}" +
    ".eg-home{position:absolute;pointer-events:none;z-index:3}" +
    ".eg-fr{position:absolute;bottom:4%;background:none;border:0;padding:0;cursor:pointer;pointer-events:auto;animation:egbob 3.2s ease-in-out infinite;-webkit-tap-highlight-color:transparent}.eg-fr svg{width:100%;height:100%;display:block;overflow:visible}" +
    ".eg-fr.flip svg{transform:scaleX(-1)}.eg-fr.hop{animation:eghop .55s ease-out}@keyframes egbob{50%{transform:translateY(-5px)}}@keyframes eghop{40%{transform:translateY(-38%) rotate(-8deg)}70%{transform:translateY(0)}85%{transform:translateY(-8%)}}" +
    ".eg-nest{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:10px;background:#FFF6DC;border:2px solid #F2D58A;border-radius:18px;padding:10px 14px;margin:4px 0 10px}" +
    ".eg-mini{background:none;border:0;padding:0;width:54px;height:68px;cursor:pointer;animation:egidle 1.6s ease-in-out infinite}.eg-mini:nth-child(2){animation-delay:.3s}.eg-mini:nth-child(3){animation-delay:.6s}.eg-mini svg{width:100%;height:100%}" +
    ".eg-nt{flex:1;min-width:180px;font-weight:700}.eg-nt small{display:block;color:#4A5878}.eg-more{font-weight:900;color:#B26A00}" +
    ".eg-cardart{display:block;width:54px;height:54px;margin:0 auto 4px;position:relative}.eg-cardart svg{width:100%;height:100%}.eg-q b{position:absolute;left:0;right:0;top:30%;font:900 20px 'Fredoka',sans-serif;color:#6A48E8}" +
    ".eg-badge{display:block;font-weight:900;font-size:13px;color:#B26A00}" +
    "@media(prefers-reduced-motion:reduce){.eg-big,.eg-mini,.eg-fr,.eg-friend svg,.eg-ov.open .eg-rays{animation:none!important}}";
  function addCss() { if ($("egCss")) return; var st = doc.createElement("style"); st.id = "egCss"; st.textContent = CSS; (doc.head || doc.body).appendChild(st); }
  function init(c) {
    ctx = c || {};
    addCss();
    var s = read();
    // children who finished books before eggs existed get one welcome egg
    if (!Object.keys(s.got).length && ctx.finished && ctx.finished() > 0) { s.got.welcome = Date.now(); write(s); }
    root.addEventListener("resize", function () { setTimeout(place, 60); });
    place();
  }

  root.BookEggs = {
    STORE: STORE,
    init: init,
    add: add,
    waiting: function () { return waiting(); },
    owned: function () { return ownedList(read()); },
    isFriend: isFriend,
    hatch: hatch,
    place: place,
    renderTab: renderTab,
    badgeHtml: badgeHtml,
    eggSvg: eggSvg
  };
})(window);
