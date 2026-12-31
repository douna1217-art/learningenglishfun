/* All spoken lines of a page lie one after the other in ONE file (made by tools/pack_voice.py), because the host allows only 20,000 files.
   The page still says  player.src = "audio/LEVEL/L-a0.mp3": this script fetches just that line out of the big file
   (an HTTP range request) and the next few lines while the child listens.
   window.VOICE_PACK = { u: address of the big file, n: total bytes, f: [name, length, name, length ...] in the order of the file }
   Written for old Android WebViews: ES2017 at most. */
(function () {
  "use strict";
  var P = window.VOICE_PACK, A = window.Audio;
  if (!P || !A || !window.XMLHttpRequest || !window.Blob || !window.URL) return;
  var DIR = P.u.slice(0, P.u.lastIndexOf("/") + 1), L = {}, list = [], at = 0, AHEAD = 3, i;
  for (i = 0; i < P.f.length; i += 2) { list.push(L[DIR + P.f[i] + ".mp3"] = { i: i / 2, a: at, z: at + P.f[i + 1], b: null, w: [], x: 0 }); at += P.f[i + 1]; }

  // put the bytes from..to (at offset "from" of the big file) into the lines that lie wholly inside them
  function fill(buf, from) {
    list.forEach(function (l) { if (!l.b && l.a >= from && l.z <= from + buf.byteLength) l.b = new Blob([buf.slice(l.a - from, l.z - from)], { type: "audio/mpeg" }); });
    list.forEach(function (l) { if (l.b && l.w.length) { var w = l.w; l.w = []; w.forEach(function (f) { f(l); }); } });
  }
  // fetch one line; try three times. "soft": only in advance, one at a time, and it makes way when the child needs another line
  var soft = null, live = []; // live: all running requests
  function load(l, n, adv) {
    var x = new XMLHttpRequest(), done = false, idle = 0; l.x = 1; live.push({ l: l, x: x });
    var tick = setInterval(function () { if (++idle > 7) x.abort(); }, 1000); x.onprogress = function () { idle = 0; }; // nothing came for 8 seconds: ask again
    function off() { done = true; clearInterval(tick); live = live.filter(function (q) { return q.x !== x; }); if (soft && soft.x === x) soft = null; }
    function bad() {
      if (done) return; off();
      if (!l.w.length) { l.x = 0; return; } // nobody waits for it any more
      if (n < 2) { setTimeout(function () { if (l.w.length) load(l, n + 1, 0); else l.x = 0; }, 500 + 1000 * n); return; }
      l.x = 0; var w = l.w; l.w = []; w.forEach(function (f) { f(null); });
    }
    x.open("GET", P.u); x.responseType = "arraybuffer"; x.setRequestHeader("Range", "bytes=" + l.a + "-" + (l.z - 1));
    x.onload = function () {
      var r = x.response, len = r ? r.byteLength : 0, now = l.w.length;
      if (x.status === 206 && len === l.z - l.a) fill(r, l.a);
      else if (x.status === 200 && len === P.n) fill(r, 0); // a server that always sends the whole file
      else { bad(); return; }
      var more = soft && soft.x === x; off(); l.x = 0; if (more) ahead(l, now ? AHEAD : adv - 1); // now: it is playing already
    };
    x.onerror = x.onabort = bad; x.send();
    if (adv) soft = { l: l, x: x };
  }
  function ahead(l, n) { // the next n lines, one after the other, while this one plays
    var k = l.i + 1; while (n > 0 && k < list.length && (list[k].b || list[k].x)) { k++; n--; }
    if (n > 0 && k < list.length && !soft) load(list[k], 0, n);
  }
  function need(l, cb) {
    if (l.b) { cb(l); return; }
    // all lines have the same address, and Chrome lets a second request for it wait for the first: stop those nobody waits for
    live.slice().forEach(function (q) { if (q.l !== l && !q.l.w.length) q.x.abort(); });
    l.w.push(cb); if (!l.x) load(l, 0, 0);
  }
  function find(u) { u = String(u).split("?")[0]; return L.hasOwnProperty(u) ? L[u] : null; }

  // half a second of silence. It plays while a line is on its way: phones allow sound only when play() runs in the tap itself
  var HUSH = (function () { var n = 4000, s = "", k; function d(v) { return String.fromCharCode(v & 255, v >> 8 & 255, v >> 16 & 255, v >> 24 & 255); } for (k = 0; k < n; k++) s += "\x80"; return "data:audio/wav;base64," + btoa("RIFF" + d(36 + n) + "WAVEfmt " + d(16) + "\x01\x00\x01\x00" + d(8000) + d(8000) + "\x01\x00\x08\x00data" + d(n) + s); })();
  var EV = ["play", "playing", "pause", "ended", "timeupdate", "loadstart", "loadedmetadata", "loadeddata", "durationchange", "canplay", "canplaythrough", "seeking", "seeked", "waiting", "stalled", "suspend", "progress", "emptied", "abort", "error"];

  function VoiceAudio(url) {
    var el = new A(), M = window.HTMLMediaElement.prototype, S = Object.getOwnPropertyDescriptor(M, "src"), T = Object.getOwnPropertyDescriptor(M, "currentTime"), R = Object.getOwnPropertyDescriptor(M, "readyState"), D = Object.getOwnPropertyDescriptor(M, "duration");
    var turn = 0, held = false, want = null, name = "", own = false, now = null, going = false, leave = null, jump = 0; // now: the line in the player; leave: stop waiting for a line
    EV.forEach(function (e) { el.addEventListener(e, function (v) { if (held && !own) v.stopImmediatePropagation(); }, true); });
    function drop() { var w = want; want = null; return w; }
    function giveUp(m, nm) { var w = drop(); if (w) w.no(new window.DOMException(m, nm)); }
    // a browser that cannot play a blob gets the same bytes as text (the error or the refused play() comes first, both lead here)
    function asText(l, my) {
      if (l.t) return l.t;
      return l.t = new Promise(function (ok, no) {
        var fr = new FileReader(); fr.onerror = no;
        fr.onload = function () { l.u = fr.result; if (my !== turn || held) return no(new window.DOMException("a new line", "AbortError")); put(l.u, true); if (going) M.play.call(el).then(ok, no); else ok(); };
        fr.readAsDataURL(l.b);
      });
    }
    function put(v, keep) { var rate = el.playbackRate; S.set.call(el, v); if (keep) el.playbackRate = rate; }
    function start() {
      var p = M.play.call(el), l = now, my = turn; if (!p || !p.then) return Promise.resolve();
      return p.catch(function (e) { if (l && my === turn && e && e.name === "NotSupportedError" && String(l.u).slice(0, 5) !== "data:") return asText(l, my); throw e; });
    }
    function real(l) {
      var w = drop(), late = held; held = false; el.loop = false; now = l; put(l.u || (l.u = URL.createObjectURL(l.b)), late); if (late && jump) T.set.call(el, jump);
      if (w) start().then(w.ok, w.no);
    }
    el.addEventListener("error", function (v) { if (own || held || !now || String(now.u).slice(0, 5) === "data:") return; v.stopImmediatePropagation(); asText(now, turn).catch(function () {}); }, true);
    Object.defineProperty(el, "src", {
      configurable: true,
      get: function () { return name || S.get.call(el); },
      set: function (v) {
        var l = find(v), my = ++turn; giveUp("a new line", "AbortError"); going = false; now = null; jump = 0; if (leave) { leave(); leave = null; }
        if (!l) { name = ""; held = false; el.loop = false; S.set.call(el, v); return; }
        var a = document.createElement("a"); a.href = v; name = a.href;
        if (l.b) { real(l); ahead(l, AHEAD); return; }
        held = true; el.loop = true; S.set.call(el, HUSH);
        var cb = function (got) {
          if (my !== turn) return;
          if (got) { real(l); ahead(l, AHEAD); return; }
          M.pause.call(el); held = false; el.loop = false; own = true; el.dispatchEvent(new Event("error")); own = false; giveUp("the line did not load", "NotSupportedError");
        };
        leave = function () { l.w = l.w.filter(function (f) { return f !== cb; }); }; need(l, cb);
      }
    });
    el.play = function () {
      going = true;
      if (!held) return start();
      if (!want) { want = {}; want.p = new Promise(function (ok, no) { want.ok = ok; want.no = no; }); }
      var p = M.play.call(el); if (p && p.catch) p.catch(function (e) { if (held && e && e.name === "NotAllowedError") giveUp(e.message, e.name); });
      return want ? want.p : p;
    };
    el.pause = function () { going = false; if (held) giveUp("paused", "AbortError"); M.pause.call(el); };
    // as long as the line is on its way the player looks like one that is still loading
    Object.defineProperty(el, "currentTime", { configurable: true, get: function () { return held ? 0 : T.get.call(el); }, set: function (v) { if (held) jump = v; else T.set.call(el, v); } });
    Object.defineProperty(el, "duration", { configurable: true, get: function () { return held ? NaN : D.get.call(el); } });
    Object.defineProperty(el, "readyState", { configurable: true, get: function () { return held ? 0 : R.get.call(el); } });
    if (url) el.src = url;
    return el;
  }
  VoiceAudio.prototype = A.prototype; window.Audio = VoiceAudio;

  // some lessons read a line as data (the robot voice)
  var F = window.fetch;
  if (F && window.Response) window.fetch = function (u) {
    var l = typeof u === "string" ? find(u) : null; if (!l) return F.apply(window, arguments);
    return new Promise(function (ok, no) { need(l, function (g) { if (g) ok(new Response(g.b, { status: 200, headers: { "Content-Type": "audio/mpeg" } })); else no(new TypeError("the line did not load")); }); });
  };
  // the first lines are there before the child taps Start
  ahead({ i: -1 }, AHEAD);
})();
