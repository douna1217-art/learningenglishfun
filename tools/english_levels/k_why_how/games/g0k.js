  /* ===================== the four games of Who Made the Sticky Marks? =====================
     The child cannot read: every task is heard, the loudspeaker says it again, and the person or the animal itself is the answer.
     The word is seen only after a right pick. One story: everybody is sticky, hides, gets a bath, rides on the train and comes into the picture. */
  function lis69() { return '<button class="big69" id="hear">🔊 <small>再听一遍</small></button><div id="qtx" style="flex-basis:100%;width:100%;margin-top:12px;font-weight:800;font-size:clamp(24px,3.2vw,34px);color:#1E2A4A"></div>'; }
  function pnl69(zh, my, S, f) { pn31("<b>👂 Listen and tap!</b>", zh, lis69()); $("hear").addEventListener("click", function () { if (can28(my, S)) { hush(); f(); } }); }
  // ask, and ask again when nothing happens for a long time (twice at most)
  function ask69(my, S, k, q) { if ($("qtx")) $("qtx").textContent = (q || "").replace("nose, so", "nose so");  var t = S.tk = (S.tk || 0) + 1, n = 0; S.k = k; say(k); (function w() { later(function () { if (S.tk !== t || S.busy || paused || ++n > 2) return; say(k); w(); }, T(FAST ? 90000 : 9500)); })(); }
  function no69() { note('<span class="bad">✗</span> 不是这一个，再听一听！'); }
  function yes69(it) { ok31('<span class="wd69">' + it.vt + "</span>"); }
  function hits69(n) { var h = "", i; for (i = 0; i < n; i++) h += '<g id="t' + i + '" class="tapc"></g>'; return h; }
  // somebody on the way: the dog, the cat, the duck and the baby from the side, the rabbit and the grown-ups hop; f = -1 to the left, t = time (0 ... 1 for a way), s = steps
  function trv69(w, x, y, k, f, t, s, o) {
    var u = t * (s || 9) * 3.1416, h, b = 0; f = f || 1;
    if (w === "dog" || w === "cat") h = qud46(w, { run: 1 }); else if (w === "duck") h = side21("duck", { run: 1 }); else if (w === "baby") h = bab68("crawl", { face: "laugh", jam: o && o.j }); else { b = 10 * Math.abs(Math.sin(u)); return '<g transform="translate(' + x.toFixed(1) + " " + (y - b).toFixed(1) + ") rotate(" + (4 * Math.sin(u)).toFixed(1) + ") scale(" + k + ')">' + (w === "mom" && o && o.mum ? mum69({}) : ppl69(w, o || {})) + "</g>"; }
    return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + f * k + " " + k + ')">' + h + (o && o.j && w !== "baby" ? gAt(-6, w === "duck" ? -28 : -38, 0.32, hnd68(1)) : "") + "</g>";
  }
  function arcp(a, b, u, h) { return [mix47(a[0], b[0], u), mix47(a[1], b[1], u) - h * 4 * u * (1 - u)]; }
  // music with one part for everybody on the train; f() gives the players, it stops when the token changes
  var MU69 = 0, ML69 = [392, 494, 587, 494, 440, 523, 659, 523, 392, 494, 587, 784, 740, 587, 494, 440];
  function mus69(f) { var me = ++MU69, n = 0, my = run; (function t() { if (me !== MU69 || my !== run) return; var P = f(), c; if (!FAST && !paused) { if (n % 2 === 0) bz(ML69[(n >> 1) % 16] / 2, 0, 0.16, "triangle", 0.07); if (P.indexOf("grandma") >= 0) { c = ac(); if (c) hit4(c, c.destination, c.currentTime, "highpass", 5200, 0.05, n % 4 === 2 ? 0.2 : 0.1); } if (P.indexOf("rabbit") >= 0 && (n % 4 === 0 || n % 8 === 6)) { bz(110, 0, 0.16, "sine", 0.3); bz(180, 0, 0.05, "triangle", 0.14); } if (P.indexOf("duck") >= 0 && n % 4 === 0) bz(ML69[(n >> 1) % 16], 0, 0.3, "sawtooth", 0.05); } n++; later(t, T(170)); })(); }
  function moff69() { MU69++; }
