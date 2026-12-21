  /* ===================== Level 3 lesson: concrete and abstract nouns ===================== */
  function board(on) { var b = $("board"); if (b) b.innerHTML = ""; document.body.classList.toggle("withBoard", !!on); }
  // a question; after(label) runs on the right pick, bad(label) on a wrong one (both may return ms to wait before talking)
  function qz(opts, ans, ok, no, after, bad) { return { opts: opts, ans: ans, ok: ok, no: no, after: function (good, lab) { if (good) { SFX.ding(); return (after && after(lab)) || 0; } SFX.buzz(); return (bad && bad(lab)) || 0; } }; }
  function sline(t, y, x) { return '<text id="sline" class="pop" x="' + (x || 330) + '" y="' + (y || 304) + '" text-anchor="middle" font-size="23" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text>"; }
  var BL = '<tspan fill="#7A4FD8">____</tspan>';
  function setLine(html) { var s = $("sline"); if (s) s.innerHTML = html; }
  function moHop(on) { var m = $("mo"); if (m) m.firstChild.firstChild.classList.toggle("hopr", on !== false); }
  var GS = function (t) { return '<tspan fill="#16733F" font-weight="800">' + t + "</tspan>"; };
  var RS = function (t) { return '<tspan fill="#E5533D" font-weight="800">' + t + "</tspan>"; };
  // stickers under the stage
  function pins(list, n, anim) {
    var b = $("board"); board(n > 0); if (!b) return;
    for (var i = 0; i < n; i++) { var r = list[i], e = document.createElement("div"); e.className = "pin" + (anim && i === n - 1 ? " new" : ""); e.style.borderColor = r[2]; e.style.background = r[3]; e.innerHTML = '<div class="pw">' + r[0] + '</div><div class="pr" style="color:' + r[2] + '">' + r[1] + "</div>"; b.appendChild(e); }
    if (anim) SFX.ding();
  }
  var CC = ["#1F9E5A", "#DDF7E8"], ABC = ["#C23A6B", "#FFE0EA"], NC = ["#2F6FD6", "#DCE9FF"];
  var NR = [["concrete noun", "you can see · touch · hear · smell · taste it", CC[0], CC[1]], ["abstract noun", "a feeling or an idea — you can feel it", ABC[0], ABC[1]]];
  var MR = [["+ ness", "kind → kind<b>ness</b>", NC[0], NC[1]], ["y → i + ness", "happy → happ<b>iness</b>", NC[0], NC[1]], ["+ ship", "friend → friend<b>ship</b>", NC[0], NC[1]], ["+ hood", "child → child<b>hood</b>", NC[0], NC[1]]];

  // a word card above the box
  var WCY = 104;
  function wcard2(id, html, x, y, col) { return '<g id="' + id + '" class="mv" style="transform:translate(' + (x || BOXX) + "px," + (y || WCY) + 'px)"><g class="pop">' + wtag(html, col || "#7A4FD8") + "</g></g>"; }
  function showWord(html, col) { rm("wc"); add(wcard2("wc", html, BOXX, WCY, col)); SFX.pop(); }
  // the box makes a new word: the card drops in, a button is pressed, the new card comes out (ms)
  function makeWord(sfx, out) {
    lid(true); SFX.whoosh();
    later(function () { moveTo("wc", BOXX, BOXY - 70, 0.3, 500); }, 100);
    later(function () { rm("wc"); lid(false); SFX.chomp(); }, 650);
    later(function () { cls("bt_" + sfx, "prs"); SFX.press(); }, 1000);
    later(function () { cls("bt_" + sfx, "prs", false); boxShake(); SFX.whir(); }, 1250);
    later(function () { lid(true); add(wcard2("wc", out, BOXX, BOXY - 80, "#1F9E5A").replace('class="pop"', 'class=""')); var w = $("wc"); if (w) w.style.transform = "translate(" + BOXX + "px," + (BOXY - 80) + "px) scale(0.3)"; later(function () { moveTo("wc", BOXX, WCY, 1, 500); SFX.chime(); }, 60); }, 1900);
    later(function () { lid(false); }, 2600);
    return 2700;
  }
  // a wrong button: it is pressed, the box sputters grey smoke and spits nothing out (ms)
  function wrongBtn(sfx) {
    cls("bt_" + sfx, "prs"); SFX.press();
    later(function () { cls("bt_" + sfx, "prs", false); cls("boxb", "shake2"); SFX.cough(); add('<g id="smoke"><g class="smk"><circle cx="' + (BOXX - 20) + '" cy="' + (BOXY - 130) + '" r="16" fill="#AEB8C8"/><circle cx="' + (BOXX + 4) + '" cy="' + (BOXY - 142) + '" r="20" fill="#C9D2DE"/><circle cx="' + (BOXX + 28) + '" cy="' + (BOXY - 130) + '" r="14" fill="#AEB8C8"/></g></g>'); }, 300);
    later(function () { cls("boxb", "shake2", false); }, 1100);
    later(function () { rm("smoke"); }, 2300);
    return 1300;
  }
  // a tiny hammer taps the y of a word card and it turns into i
  function hammerTap(after) {
    var x = BOXX + 52, y = WCY - 34;
    add('<g id="ham" transform="translate(' + x + " " + y + ')"><g class="hamr"><rect x="-3" y="-4" width="6" height="34" rx="3" fill="#A86F36" transform="rotate(40 0 30)"/><rect x="-16" y="-12" width="30" height="14" rx="4" fill="#5B6B86" transform="rotate(40 0 30)"/></g></g>');
    later(function () { SFX.tap(); }, 450); later(function () { SFX.tap(); }, 950);
    later(function () { rm("ham"); if (after) after(); }, 1300);
  }
  // Kim's picture helpers
  function kimAt(x, o) { return kim(x || 430, o); }
  function pie(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop"><path d="M-30 0 h60 l-6 -16 h-48Z" fill="#E0A458"/><path d="M-26 -16 q26 -20 52 0Z" fill="#C46A2B"/><path d="M-14 -16 l4 -6 M0 -18 l0 -7 M14 -16 l-4 -6" stroke="#8A4A1A" stroke-width="2.5"/></g></g>'; }
  function bellA(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="ring"><path d="M-24 0 q0 -40 24 -42 q24 2 24 42Z" fill="#FFD84D" stroke="#C99A00" stroke-width="3"/><rect x="-28" y="-4" width="56" height="8" rx="4" fill="#E0B400"/><circle cx="0" cy="8" r="6" fill="#C99A00"/></g></g>'; }
  function teddy(x, y) { return '<g transform="translate(' + x + " " + y + ')"><circle cx="-14" cy="-50" r="8" fill="#B5763A"/><circle cx="14" cy="-50" r="8" fill="#B5763A"/><circle cx="0" cy="-38" r="17" fill="#C98A4B"/><ellipse cx="0" cy="-12" rx="18" ry="16" fill="#C98A4B"/><circle cx="-6" cy="-40" r="2.4" fill="#1E2A4A"/><circle cx="6" cy="-40" r="2.4" fill="#1E2A4A"/><ellipse cx="0" cy="-33" rx="5" ry="4" fill="#E8C49A"/></g>'; }
  function kimHop() { var k = $("kim"); if (k) k.firstChild.classList.add("hopr"); }
  function stars(x, y) { return '<g transform="translate(' + x + " " + y + ')"><g class="pop">' + [[-40, 0, 1], [0, -16, 1.4], [40, 0, 1]].map(function (p) { return '<path transform="translate(' + p[0] + " " + p[1] + ") scale(" + p[2] + ')" d="M0 -14 l4 9 10 1 -8 7 3 10 -9 -5 -9 5 3 -10 -8 -7 10 -1Z" fill="#FFD84D" stroke="#C99A00" stroke-width="2"/>'; }).join("") + "</g></g>"; }

  // sort the cards: things go IN THE BOX, feelings go to the FEELINGS CLOUD
  var BINS = [["c", "IN THE BOX", "you can touch it", CC[0], CC[1]], ["a", "FEELINGS CLOUD", "you can feel it", ABC[0], ABC[1]]];
  function sortTask(q, cb) {
    var bins = q.bins || BINS, my = run, busy = false, sel = null, left = q.cards.length, st = { cards: q.cards.map(function (c) { return c.m; }), ready: true };
    window.__sort = st;
    var order = q.cards.map(function (c, i) { return i; }).sort(function () { return Math.random() - 0.5; });
    chEl.innerHTML = '<div class="sd"><div class="scards srow">' + order.map(function (i) { return '<div class="scard" data-i="' + i + '">' + q.cards[i].t + "</div>"; }).join("") + '</div><div class="sdoors ' + (q.bins ? "four" : "two") + '">' + bins.map(function (b) { return q.bins ? '<div class="sdoor" data-m="' + b[0] + '" style="border-color:' + b[2] + ";background:" + b[3] + '"><b style="color:' + b[2] + '">' + b[1] + '</b><div class="sin"></div></div>' : '<div class="sdoor" data-m="' + b[0] + '" style="border-color:' + b[3] + ";background:" + b[4] + '"><b style="color:' + b[3] + '">' + b[1] + '</b><small>' + b[2] + '</small><div class="sin"></div></div>'; }).join("") + "</div></div>";
    setTimeout(function () { try { chEl.scrollIntoView({ block: "nearest" }); } catch (e) {} }, 0);
    function drop(card, door) {
      if (busy || paused || my !== run || !door) return;
      var c = q.cards[+card.getAttribute("data-i")], m = door.getAttribute("data-m");
      card.classList.remove("sel"); sel = null;
      if (m !== c.m) {
        var r = q.no[m] || q.no; busy = true; st.ready = false; SFX.buzz(); shakeEl(door); caption(r[1], r[2]);
        say(r[0], function () { if (my !== run) return; busy = false; st.ready = true; caption(q.ask[1], q.ask[2]); });
        return;
      }
      card.classList.add("used"); door.querySelector(".sin").insertAdjacentHTML("beforeend", "<span>" + c.t + "</span>"); SFX.ding();
      busy = true; st.ready = false;
      var t = q.bins ? (catAdd(c.m, c.t), 600) : c.m === "c" ? feedBox(wtag(c.t, CC[0]), 470, 120) : (function () { add(glow("sg", 470, 130, c.f, 0.9, c.t)); later(function () { moveTo("sg", 330, 40, 0.9, 900); SFX.chime(); }, 100); later(function () { rm("sg"); }, 1200); return 1300; })();
      wait(function () {
        if (my !== run) return; busy = false; st.ready = true;
        if (--left === 0) { st.done = true; caption(q.ok[1], q.ok[2]); say(q.ok[0], function () { if (my !== run) return; wait(function () { chEl.innerHTML = ""; cb(); }, 400); }); }
      }, t + 200);
    }
    Array.prototype.forEach.call(chEl.querySelectorAll(".scard"), function (card) {
      grab(card, function (el) { drop(card, el && el.closest ? el.closest(".sdoor") : null); }, function () { if (busy) return; Array.prototype.forEach.call(chEl.querySelectorAll(".scard.sel"), function (x) { x.classList.remove("sel"); }); sel = card; card.classList.add("sel"); });
    });
    Array.prototype.forEach.call(chEl.querySelectorAll(".sdoor"), function (d) { d.addEventListener("click", function () { if (sel) drop(sel, d); }); });
  }


  /* ---------- noun groups on the stage: people, places, animals, things ---------- */
  var CATS = [["p", "PEOPLE", "#E5533D", "#FFE1DB"], ["l", "PLACES", "#2F6FD6", "#DCE9FF"], ["n", "ANIMALS", "#1F9E5A", "#DDF7E8"], ["t", "THINGS", "#B07A00", "#FFF1C7"]];
  var CATX = { p: 116, l: 192, n: 268, t: 344 }, CATN = {};
  function catC(k) { return CATS.filter(function (c) { return c[0] === k; })[0]; }
  function catHead(k, quiet) { var c = catC(k), x = CATX[k], g = $("cats"); if (!g) return; CATN[k] = 0; g.insertAdjacentHTML("beforeend", '<g id="ch_' + k + '" class="cath"><g class="pop"><rect x="' + (x - 36) + '" y="14" width="72" height="28" rx="9" fill="' + c[3] + '" stroke="' + c[2] + '" stroke-width="3"/><text x="' + x + '" y="33" text-anchor="middle" font-size="13" font-weight="900" fill="' + c[2] + '" style="font-family:Nunito,sans-serif">' + c[1] + '</text></g></g>'); if (!quiet) SFX.ding(); }
  function catLit(k) { CATS.forEach(function (c) { var r = document.querySelector("#ch_" + c[0] + " rect"); if (r) r.setAttribute("stroke-width", c[0] === k ? 6 : 3); }); }
  function catAdd(k, w) { var c = catC(k), x = CATX[k], n = CATN[k] || 0, y = 62 + n * 28, ww = w.length * 8 + 18, g = $("cats"); if (!g) return; CATN[k] = n + 1; g.insertAdjacentHTML("beforeend", '<g class="catw"><g class="pop"><rect x="' + (x - ww / 2) + '" y="' + (y - 12) + '" width="' + ww + '" height="25" rx="8" fill="#fff" stroke="' + c[2] + '" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="15" font-weight="600" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + w + "</text></g></g>"); SFX.pop(); }
  // every word card goes into the box, one after another; the group signs stay
  function eatCats() { var ws = document.querySelectorAll("#cats .catw"); lid(true); Array.prototype.forEach.call(ws, function (w, i) { later(function () { w.style.transition = "transform .4s ease-in, opacity .4s"; var r = w.getBBox(); w.style.transform = "translate(" + (BOXX - (r.x + r.width / 2)) + "px," + (BOXY - 80 - (r.y + r.height / 2)) + "px) scale(.3)"; later(function () { if (w.parentNode) w.parentNode.removeChild(w); SFX.chomp(); }, 420); }, i * 260); }); later(function () { lid(false); boxShake(); SFX.burp(); }, ws.length * 260 + 500); }
  // the two kinds of nouns, side by side at the top of the stage
  var KINDS = { c: [155, "CONCRETE", CC], a: [305, "ABSTRACT", ABC] };
  function kindSign(k) { var g = $("kinds"); if (!g) { add('<g id="kinds"></g>'); g = $("kinds"); } var d = KINDS[k]; g.insertAdjacentHTML("beforeend", '<g id="kd_' + k + '"><g class="pop"><rect x="' + (d[0] - 66) + '" y="14" width="132" height="54" rx="12" fill="' + d[2][1] + '" stroke="' + d[2][0] + '" stroke-width="3"/><text x="' + d[0] + '" y="38" text-anchor="middle" font-size="16" font-weight="900" fill="' + d[2][0] + '" style="font-family:Nunito,sans-serif">' + d[1] + '</text><text x="' + d[0] + '" y="58" text-anchor="middle" font-size="14" font-weight="800" fill="' + d[2][0] + '" style="font-family:Nunito,sans-serif">NOUNS</text></g></g>'); SFX.ding(); }
  // light one sign; with dim, the other turns grey
  function kindLit(k, dim) { ["c", "a"].forEach(function (j) { var g = $("kd_" + j); if (!g) return; var r = g.querySelector("rect"), t = g.querySelectorAll("text"), d = KINDS[j], off = dim && j !== k; r.setAttribute("stroke-width", j === k ? 6 : 3); r.setAttribute("fill", off ? "#EEF0F4" : d[2][1]); r.setAttribute("stroke", off ? "#9AA3B5" : d[2][0]); Array.prototype.forEach.call(t, function (x) { x.setAttribute("fill", off ? "#9AA3B5" : d[2][0]); }); }); }
  var BTNS = false;
  // the buttons on the box become the answers: the child taps the box itself
  function btnAsk() { var b = $("btns"); if (b) { b.id = "sent"; b.setAttribute("data-hint", "Tap a button on the box <small>点盒子上的按钮</small>"); } }
  function btnBack() { var b = $("sent"); if (b && b.querySelector(".bt")) { b.id = "btns"; b.removeAttribute("data-hint"); b.innerHTML = btnsHTML(); } }
  function stageB(label, extra) { CUR = "t"; show(svg(BG + P0() + nbox(BOXX, BOXY, 1, BTNS) + win1("t", label || "KIM'S DAY", false) + (extra || ""))); }
  function withSenses() { add(senses()); }
  var S = [
    { // 0 the magic box and a quick noun review
      start: function () { BTNS = false; stageB("KIM'S BIRTHDAY"); pic(kimAt(440), "party"); board(false); },
      steps: [
        ["a1", "It's <b>Kim's birthday</b>! Professor Bolt made Kim a gift: a <b>magic box</b>!", "今天是 Kim 的生日！Bolt 教授给她做了一个礼物：一个魔法盒子！", function () {
          kimHop(); atW("a1", "magic", function () { boxShake(); SFX.chime(); lid(true); later(function () { lid(false); }, 700); });
        }],
        ["a2", "Hello, Kim! I am the <b>Noun Box</b>. I only eat <b>nouns</b>!", "你好，Kim！我是名词盒子。我只吃名词！", function () {
          var k = $("kim"); if (k) k.firstChild.classList.remove("hopr");
          atW("a2", "eat", function () { lid(true); SFX.chomp(); later(function () { lid(false); }, 500); });
        }],
        ["a3", "A <b>noun</b> is a naming word. There are <b>two kinds</b> of nouns: <b>concrete nouns</b> and <b>abstract nouns</b>.", "名词就是表示名称的词。名词分两类：具体名词和抽象名词。", function () {
          atW("a3", "concrete", function () { kindSign("c"); });
          atW("a3", "abstract", function () { kindSign("a"); });
        }],
        ["a3k", "You can <b>see</b> or <b>touch</b> a concrete noun. You <b>can't touch</b> an abstract noun, like a feeling. First, let's learn <b>concrete nouns</b>!", "具体名词，你能看见或摸到。抽象名词摸不着，比如一种感觉。我们先来学具体名词！", function () {
          atW("a3k", "touch", function () { kindLit("c"); add(ball("kb", 155, 108, "#2F6FD6")); SFX.pop(); });
          atW("a3k", "feeling", function () { kindLit("a"); add('<g id="kh">' + hearts(305, 108) + "</g>"); SFX.chime(); });
          atW("a3k", "first", function () { kindLit("c", true); });
        }],
        ["a3c", "A concrete noun names a <b>person</b>, a <b>place</b>, an <b>animal</b>, or a <b>thing</b>.", "具体名词可以是人、地方、动物或东西。", function () {
          atW("a3c", "names", function () { rm("kinds"); rm("kb"); rm("kh"); add('<g id="cats"></g>'); SFX.pop(); });
          atW("a3c", "person", function () { catHead("p"); });
          atW("a3c", "place", function () { catHead("l"); });
          atW("a3c", "animal", function () { catHead("n"); });
          atW("a3c", "thing", function () { catHead("t"); });
        }],
        ["a3p", "First, <b>people</b>. Kim is a <b>girl</b>. Professor Bolt is a <b>teacher</b>. Here is a <b>doctor</b>. Girl, teacher, and doctor are nouns.", "第一类：人。Kim 是一个女孩（girl），Bolt 教授是一位老师（teacher），这是一位医生（doctor）。girl、teacher 和 doctor 都是名词。", function () {
          catLit("p"); pic(kimAt(470), "party");
          atW("a3p", "girl", function () { kimHop(); catAdd("p", "girl"); });
          atW("a3p", "teacher", function () { var k = $("kim"); if (k) k.firstChild.classList.remove("hopr"); cls("prof", "hi"); catAdd("p", "teacher"); });
          atW("a3p", "doctor", function () { cls("prof", "hi", false); pic(kid("doc", 470, GY, 0.82, { shirt: "#FFFFFF", pants: "#5B6B86", hair: "#2B1B0E" }) + '<rect x="474" y="' + (GY - 52) + '" width="10" height="3.5" fill="#E5533D"/><rect x="477.3" y="' + (GY - 55.3) + '" width="3.5" height="10" fill="#E5533D"/>', "home"); catAdd("p", "doctor"); });
        }],
        ["a3l", "Next, <b>places</b>. Kim plays in the <b>park</b>. Kim lives in a <b>home</b>. Kim visits the <b>zoo</b>. Park, home, and zoo are nouns.", "第二类：地方。Kim 在公园（park）玩，Kim 住在家里（home），Kim 去动物园（zoo）参观。park、home 和 zoo 都是名词。", function () {
          catLit("l"); pic(kimAt(470), "park");
          atW("a3l", "park", function () { catAdd("l", "park"); });
          atW("a3l", "home", function () { pic(kimAt(470), "home"); catAdd("l", "home"); });
          atW("a3l", "zoo", function () { pic(kimAt(420) + '<g><rect x="490" y="' + (GY - 110) + '" width="10" height="110" fill="#8A5A20"/><rect x="566" y="' + (GY - 110) + '" width="10" height="110" fill="#8A5A20"/><rect x="484" y="' + (GY - 128) + '" width="98" height="30" rx="8" fill="#2FB36B" stroke="#16733F" stroke-width="3"/><text x="533" y="' + (GY - 106) + '" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" style="font-family:Fredoka,sans-serif">ZOO</text></g>', "park"); catAdd("l", "zoo"); });
        }],
        ["a3n", "Then, <b>animals</b>. A <b>dog</b> is an animal. A <b>cat</b> is an animal. A <b>fish</b> is an animal. Dog, cat, and fish are nouns.", "第三类：动物。狗（dog）、猫（cat）、鱼（fish）都是动物。dog、cat 和 fish 都是名词。", function () {
          catLit("n"); pic("", "park");
          atW("a3n", "dog", function () { pic(dog("dg", 470, GY, 0.9), "park"); catAdd("n", "dog"); });
          atW("a3n", "cat", function () { pic(kitten("kt", 480, GY, 1), "home"); SFX.meow && SFX.meow(); catAdd("n", "cat"); });
          atW("a3n", "fish", function () { pic('<g transform="translate(480 ' + (GY - 40) + ')"><path d="M-46 -40 h92 v60 q0 20 -20 20 h-52 q-20 0 -20 -20Z" fill="#DCEFFF" stroke="#8FA3C0" stroke-width="3"/><g class="wv"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#FFB020"/><path d="M14 0 l14 -10 v20Z" fill="#FFB020"/><circle cx="-8" cy="-2" r="2.4" fill="#1E2A4A"/></g></g>', "home"); catAdd("n", "fish"); });
        }],
        ["a3t", "Last, <b>things</b>. A <b>cake</b> is a thing. A <b>ball</b> is a thing. A <b>hat</b> is a thing. Cake, ball, and hat are nouns.", "第四类：东西。蛋糕（cake）、球（ball）、帽子（hat）都是东西。cake、ball 和 hat 都是名词。", function () {
          catLit("t"); pic(kimAt(420) + table(520) + cake(520, GY - 52, 1), "party");
          atW("a3t", "cake", function () { catAdd("t", "cake"); });
          atW("a3t", "ball", function () { pic(kimAt(430) + ball("bl", 480, GY - 12, "#2F6FD6"), "park"); catAdd("t", "ball"); });
          atW("a3t", "hat", function () { pic(kimAt(450) + '<g class="pop"><g transform="translate(450 ' + (GY - 114) + ')"><ellipse cx="0" cy="0" rx="26" ry="6" fill="#7A4FD8"/><path d="M-15 0 q0 -24 15 -24 q15 0 15 24Z" fill="#7A4FD8"/><rect x="-15" y="-7" width="30" height="5" fill="#FFD84D"/></g></g>', "party"); catAdd("t", "hat"); });
        }],
        ["a4", "People, places, animals, and things: they are all <b>concrete nouns</b>. In they go!", "人、地方、动物和东西：它们都是具体名词。进盒子吧！", function () {
          catLit(null); atW("a4", "go", function () { eatCats(); });
        }],
        ["a5", "Yum! Nouns are tasty!", "好吃！名词真香！", function () { lid(false); }],
        ["a6", "Ooh! A magic box! I want it!", "哇！魔法盒子！我想要！", function () { add(mo(MOX, MOY, 0.5)); SFX.squeak(); later(function () { moHop(); }, 400); }],
        ["a7", "No, Mo! It's Kim's box. Let's feed it more nouns!", "不行，Mo！这是 Kim 的盒子。我们再喂它一些名词吧！", function () { moHop(false); }],
        ["as1", "<b>Your turn!</b> Put each noun in the right group.", "轮到你了！把每个名词放进正确的一组。", function () { rm("mo"); rm("cats"); add('<g id="cats"></g>'); ["p", "l", "n", "t"].forEach(function (k) { catHead(k, true); }); pic(kimAt(440), "park"); },
          { sort: 1, bins: CATS, cards: [{ t: "mom", m: "p" }, { t: "school", m: "l" }, { t: "bird", m: "n" }, { t: "book", m: "t" }, { t: "boy", m: "p" }, { t: "beach", m: "l" }, { t: "frog", m: "n" }, { t: "chair", m: "t" }],
            no: ["as1no", "Think: is it a person, a place, an animal, or a thing?", "想一想：它是人、地方、动物，还是东西？"],
            ok: ["as1ok", "Great sorting! Mom and boy are people. School and beach are places. Bird and frog are animals. Book and chair are things.", "分得真棒！mom 和 boy 是人，school 和 beach 是地方，bird 和 frog 是动物，book 和 chair 是东西。"] }],
        ["aq1", "<b>Your turn!</b> Feed the box. Which word is a <b>noun</b>?", "轮到你了！喂盒子吃东西。哪个词是名词？", function () { rm("cats"); pic(kimAt(440), "park"); },
          qz(["sing", "kite", "big"], 1, ["aq1ok", "Yes! A <b>kite</b> is a thing. It's a noun!", "对！kite（风筝）是一样东西，是名词！"],
            ["aq1no", "That word is not a person, a place, an animal, or a thing. Try again!", "这个词不是人、地方、动物或东西。再试一次！"],
            function () { return feedBox(wtag("kite", "#2F6FD6"), 470, 120); }, function () { boxShake(); return 700; })]
      ]
    },
    { // 1 concrete nouns: the five senses
      start: function () { BTNS = false; stageB("YOUR SENSES"); pic(kimAt(440), "park"); withSenses(); board(false); },
      steps: [
        ["b1", "You can find many nouns with your <b>five senses</b>.", "很多名词，你可以用五种感官找到。", function () {
          atW("b1", "five", function () { SENSE.forEach(function (k, i) { later(function () { senseOn(k, true); }, i * 160); }); later(sensesOff, 1500); });
        }],
        ["b2", "You can <b>see</b> a dog.", "你能看见一只狗。", function () { sensesOff(); pic(dog("dg", 400, GY, 0.9), "park"); later(function () { moveTo("dg", 520, GY, 0.9, 1600); }, 200); atW("b2", "see", function () { senseOn("see", true); }); }],
        ["b3", "You can <b>touch</b> a ball.", "你能摸到一个球。", function () { sensesOff(); pic(kimAt(430, { girl: 1 }) + ball("bl", 470, GY - 60, "#2F6FD6"), "park"); atW("b3", "touch", function () { senseOn("touch", true); moveTo("bl", 470, GY - 70, 0, 300); }); }],
        ["b4", "You can <b>hear</b> a drum. Boom, boom!", "你能听见鼓声。咚，咚！", function () { sensesOff(); pic(kimAt(430) + drum(510, GY - 18), "room"); atW("b4", "hear", function () { senseOn("hear", true); }); atW("b4", "boom", function () { beat(); }); atW("b4", "boom", function () { beat(); }, 2); }],
        ["b5", "You can <b>smell</b> a flower.", "你能闻到花香。", function () { sensesOff(); pic(kimAt(430) + flowerBig(500, GY) + smell(498, GY - 74), "park"); atW("b5", "smell", function () { senseOn("smell", true); }); }],
        ["b6", "You can <b>taste</b> a cake. Yum!", "你能尝到蛋糕的味道。好吃！", function () { sensesOff(); pic(kim(440, { eat: 1 }) + table(520) + cake(520, GY - 52, 1), "party"); atW("b6", "taste", function () { senseOn("taste", true); }); }],
        ["b7", "A noun you can see, touch, hear, smell, or taste is a <b>concrete noun</b>.", "能看见、摸到、听见、闻到或尝到的名词，叫做具体名词。", function () {
          sensesOff(); SENSE.forEach(function (k) { atW("b7", k, function () { senseOn(k, true); }); });
          atW("b7", "concrete", function () { pins(NR, 1, true); });
        }],
        ["b8", "Concrete nouns fit in my box. Dog, ball, drum, flower, cake. Yum!", "具体名词能装进我的盒子。dog、ball、drum、flower、cake，好吃！", function () {
          pins(NR, 1); lid(true);
          ["dog", "ball", "drum", "flower", "cake"].forEach(function (w, i) { atW("b8", w, function () { add(wcard2("f" + i, w, 470, 110, CC[0])); later(function () { moveTo("f" + i, BOXX, BOXY - 70, 0.3, 450); }, 60); later(function () { rm("f" + i); SFX.chomp(); }, 520); }); });
          atW("b8", "yum", function () { lid(false); boxShake(); SFX.burp(); });
        }],
        ["bq1", "Which noun can you <b>smell</b>?", "哪个名词你能闻到？", function () { pins(NR, 1); sensesOff(); senseOn("smell", true); pic(kimAt(440), "room"); },
          qz(["a pie", "a song", "a rainbow"], 0, ["bq1ok", "Yes! Your nose can smell a <b>pie</b>. Mmm!", "对！你的鼻子能闻到馅饼的香味。嗯！"],
            ["bq1no", "Think: can your <b>nose</b> smell it?", "想一想：你的鼻子能闻到它吗？"],
            function () { wadd(pie(510, GY - 4) + smell(508, GY - 30)); SFX.pop(); return 0; }, function () { senseOn("smell", true); return 400; })],
        ["bq2", "Which noun can you <b>hear</b>?", "哪个名词你能听见？", function () { pins(NR, 1); sensesOff(); senseOn("hear", true); pic(kimAt(440), "room"); },
          qz(["a rock", "a bell", "a sock"], 1, ["bq2ok", "Yes! Ding, dong! Your ears can hear a <b>bell</b>.", "对！叮咚！你的耳朵能听见铃声。"],
            ["bq2no", "Think: does it make a sound? Can your <b>ears</b> hear it?", "想一想：它会发出声音吗？你的耳朵能听见吗？"],
            function () { wadd(bellA(510, GY - 40)); SFX.clang(); return 0; }, function () { senseOn("hear", true); return 400; })]
      ]
    },
    { // 2 abstract nouns: feelings
      start: function () { BTNS = false; stageB("KIM'S BIRTHDAY"); pic(kimAt(420) + gift("gf", 500, GY), "party"); withSenses(); pins(NR, 1); },
      steps: [
        ["c0", "Now, the <b>second kind</b> of noun: <b>abstract nouns</b>!", "现在来学第二类名词：抽象名词！", function () {
          var sn = $("senses"); if (sn) sn.style.display = "none"; kindSign("c"); kindSign("a"); kindLit("a", true);
        }],
        ["c1", "Kim opens the gift. She feels so much <b>joy</b>!", "Kim 打开礼物，她感到非常快乐！", function () {
          rm("kinds"); var sn = $("senses"); if (sn) sn.style.display = "";
          atW("c1", "opens", function () { var g = $("gf"); if (g) { g.querySelector("path").style.transform = "translateY(-30px)"; } SFX.pop(); });
          atW("c1", "joy", function () { kimHop(); add(glow("gj", 360, 128, "joy", 1.1, "joy")); SFX.chime(); });
        }],
        ["c2", "Joy? I'll put the joy in the box. Then I can keep the box!", "快乐？我把快乐放进盒子里，这样我就能留下这个盒子啦！", function () {
          var k = $("kim"); if (k) k.firstChild.classList.remove("hopr");
          add(mo(MOX + 20, MOY, 0.5)); SFX.squeak();
          atW("c2", "box", function () { moHop(); later(function () { moveTo("gj", 340, 100, 1.1, 500); }, 150); later(function () { moveTo("gj", 375, 135, 1.1, 500); }, 900); later(function () { moveTo("gj", 355, 110, 1.1, 500); SFX.boing(); }, 1600); });
        }],
        ["c3", "Ha! Mo can't catch it. You can't <b>see</b>, <b>touch</b>, <b>hear</b>, <b>smell</b>, or <b>taste</b> joy.", "哈！Mo 抓不住它。快乐看不见、摸不着、听不见、闻不到，也尝不到。", function () {
          moHop(false); SENSE.forEach(function (k) { atW("c3", k, function () { senseNo(k); }); });
        }],
        ["c4", "But you can <b>feel</b> it! Joy is a <b>feeling</b>.", "但是你能感受到它！快乐是一种感觉。", function () {
          atW("c4", "feel", function () { SFX.chime(); var g = $("gj"); if (g) g.firstChild.classList.add("big"); });
        }],
        ["c5", "A noun for a <b>feeling</b> or an <b>idea</b> is an <b>abstract noun</b>. You can't touch it, but you can feel it.", "表示感觉或想法的名词，叫做抽象名词。它摸不着，但是你能感受到。", function () {
          atW("c5", "abstract", function () { pins(NR, 2, true); });
        }],
        ["c6", "<b>Fear</b> is an abstract noun. Boom! A storm! Kim feels fear.", "fear（害怕）是抽象名词。轰！暴风雨来了！Kim 感到害怕。", function () {
          rm("gj"); rm("mo"); sensesOff(); pic(kim(470, { sad: 1 }), "storm");
          atW("c6", "boom", function () { SFX.thunder(); cls("bolt1", "on"); var k = $("kim"); if (k) k.firstChild.classList.add("shiver"); });
          atW("c6", "fear", function () { add(glow("gf2", 360, 128, "fear", 1.1, "fear")); SFX.pop(); }, 2);
        }],
        ["c7", "<b>Love</b> is an abstract noun. Kim hugs the kitten. She feels love.", "love（爱）是抽象名词。Kim 抱着她的小猫，她感到爱。", function () {
          rm("gf2"); pic(kimAt(450) + kitten("kt", 486, GY - 46, 0.7) + hearts(470, GY - 120), "room");
          atW("c7", "love", function () { add(glow("gl", 360, 128, "love", 1.1, "love")); SFX.chime(); }, 2);
        }],
        ["c8", "I can't eat feelings! They float right out!", "我吃不了感觉！它们会飘出来！", function () {
          atW("c8", "eat", function () { moveTo("gl", BOXX, BOXY - 80, 0.6, 400); later(function () { lid(true); SFX.chomp(); }, 400); later(function () { moveTo("gl", 300, -60, 1, 1100); SFX.boing(); }, 900); later(function () { lid(false); }, 1500); });
        }],
        ["cs1", "<b>Sort the nouns!</b> Things you can touch go <b>in the box</b>. Feelings go to the <b>feelings cloud</b>.", "给名词分类！能摸到的东西放进盒子，感觉放进感觉云。", function () { rm("gl"); rm("senses"); pins(NR, 2); },
          { sort: 1, cards: [{ t: "cake", m: "c" }, { t: "joy", m: "a", f: "joy" }, { t: "drum", m: "c" }, { t: "fear", m: "a", f: "fear" }, { t: "kitten", m: "c" }, { t: "love", m: "a", f: "love" }],
            no: { a: ["cs1a", "You can touch it, see it, or hear it. It's a <b>concrete noun</b>. It goes in the box!", "它能摸到、看见或听见，是具体名词。放进盒子里！"], c: ["cs1c", "You can't touch it. It's a <b>feeling</b>, an abstract noun. It goes to the cloud!", "它摸不着，是一种感觉，是抽象名词。放进感觉云！"] },
            ok: ["cs1ok", "Great sorting! Cake, drum, and kitten are <b>concrete</b>. Joy, fear, and love are <b>abstract</b>.", "分得真好！cake、drum、kitten 是具体名词。joy、fear、love 是抽象名词。"] }],
        ["cq1", "Tap the <b>abstract noun</b> in the sentence.", "点出句子里的抽象名词。", function () { pins(NR, 2); pic(kimAt(450) + kitten("kt", 486, GY - 46, 0.7), "room"); setChips([["Kim"], ["felt"], ["love."]], 278, 360); },
          qz(["kim", "felt", "love"], 2, ["cq1ok", "Yes! <b>Love</b> is a feeling. You can't touch it.", "对！love 是一种感觉，摸不着。"],
            ["cq1no", "Look for the <b>feeling</b>. You can't see it or touch it.", "找表示感觉的词。它看不见也摸不着。"],
            function () { wadd(hearts(470, GY - 120)); SFX.chime(); return 0; })]
      ]
    },
    { // 3 the magic buttons: ness (and y → i)
      start: function () { BTNS = true; stageB("KIM'S DAY"); pic(kimAt(430), "party"); pins(NR, 2); },
      steps: [
        ["d1", "Look! Bolt adds <b>magic buttons</b> to the box: <b>ness</b>, <b>ship</b>, and <b>hood</b>.", "看！Bolt 给盒子装了魔法按钮：ness、ship 和 hood。", function () {
          var b = $("btns"); if (b) b.style.visibility = "hidden";
          atW("d1", "buttons", function () { if (b) { b.style.visibility = ""; b.classList.add("pop"); } SFX.whir(); boxShake(); });
          ["ness", "ship", "hood"].forEach(function (w) { atW("d1", w, function () { cls("bt_" + w, "prs"); SFX.press(); later(function () { cls("bt_" + w, "prs", false); }, 300); }); });
        }],
        ["d2", "They make <b>new abstract nouns</b>. Let's try one button at a time.", "它们能变出新的抽象名词。我们一次试一个按钮。", null],
        ["d3", "First, <b>ness</b>. <b>Kind</b> is a describing word. Kim is kind. She shares the cake.", "第一个：ness。kind（善良的）是形容词。Kim 很善良，她把蛋糕分给别人。", function () {
          pic(kimAt(410) + table(500) + cake(500, GY - 52, 0.8) + mo(560, GY, 0.42), "party");
          atW("d3", "kind", function () { showWord("kind"); });
          atW("d3", "shares", function () { SFX.pop(); });
        }],
        ["d4", "Put in <b>kind</b>, press <b>ness</b>, and out comes <b>kindness</b>!", "放进 kind，按下 ness，变出来 kindness（善良）！", function () {
          atW("d4", "kind", function () { makeWord("ness", "kind" + GS("ness")); });
          atW("d4", "kindness", function () { pins(MR, 1, true); });
        }],
        ["d5", "<b>Kindness</b> is being kind. You can't touch it, but you can feel it.", "kindness 就是善良。它摸不着，但是你能感受到。", function () {
          pins(MR, 1); wadd(glow("gk", 470, 90, "kindness", 0.8)); SFX.chime();
        }],
        ["d6", "One more: <b>sad</b>. Press <b>ness</b>: <b>sadness</b>.", "再来一个：sad（难过的）。按下 ness：sadness（难过）。", function () {
          pins(MR, 1); pic(kim(440, { sad: 1 }), "room"); atW("d6", "sad", function () { showWord("sad"); });
          atW("d6", "press", function () { makeWord("ness", "sad" + GS("ness")); });
        }],
        ["dq1", "<b>Your turn!</b> <b>Dark</b>. Tap the button on the box that makes an abstract noun.", "轮到你了！dark（黑暗的）。点盒子上的按钮，把它变成抽象名词。", function () { pins(MR, 1); pic(kimAt(440), "room"); var w = $("wbkt"); if (w) w.innerHTML = '<rect x="' + WX + '" y="' + WY + '" width="' + WW + '" height="' + WH + '" fill="#1E2A4A"/><circle cx="560" cy="70" r="14" fill="#FFF7D6"/>'; showWord("dark"); btnAsk(); },
          qz(["ship", "ness", "hood"], 1, ["dq1ok", "Yes! Dark, <b>darkness</b>.", "对！dark 变成 darkness（黑暗）。"],
            ["dq1no", "Oops! <b>Dark</b> is a describing word, like kind and sad.", "哎呀！dark 是形容词，就像 kind 和 sad 一样。"],
            function () { later(btnBack, 2800); return makeWord("ness", "dark" + GS("ness")); }, function (l) { return wrongBtn(l); })],
        ["e1", "Now, <b>happy</b>. Look! Happy ends in <b>y</b>.", "现在是 happy（快乐的）。看！happy 的结尾是 y。", function () {
          pins(MR, 1); pic(kimAt(440), "party"); kimHop(); showWord("happ" + RS("y"));
          atW("e1", "y", function () { var w = $("wc"); if (w) { w.firstChild.classList.remove("pop"); void w.getBoundingClientRect(); w.firstChild.classList.add("pop"); } SFX.boing(); });
        }],
        ["e2", "Change the <b>y</b> to <b>i</b>. Then press <b>ness</b>. Happy, <b>happiness</b>!", "把 y 变成 i，再按 ness。happy 变成 happiness（快乐）！", function () {
          atW("e2", "change", function () { hammerTap(function () { showWord("happ" + GS("i")); SFX.ding(); }); });
          atW("e2", "press", function () { makeWord("ness", "happ" + GS("i") + GS("ness")); });
          atW("e2", "happiness", function () { pins(MR, 2, true); });
        }],
        ["e3", "<b>Silly</b> is the same. Change y to i: <b>silliness</b>!", "silly（傻乎乎的）也一样。把 y 变成 i：silliness！", function () {
          pins(MR, 2); showWord("sill" + RS("y"));
          atW("e3", "change", function () { hammerTap(function () { showWord("sill" + GS("i")); SFX.ding(); }); });
          atW("e3", "silliness", function () { makeWord("ness", "sill" + GS("i") + GS("ness")); });
        }],
        ["eq1", "<b>Your turn!</b> <b>Lazy</b> plus <b>ness</b>. Which is right?", "轮到你了！lazy（懒惰的）加 ness。哪个对？", function () {
          pins(MR, 2); rm("wc"); pic('<g transform="translate(470 ' + (GY - 8) + ')">' + '<ellipse cx="0" cy="0" rx="40" ry="8" fill="#D9A066"/></g>' + mo(470, GY - 6, 0.42) + '<text class="flt" x="500" y="150" font-size="24" font-weight="900" fill="#7A4FD8" style="font-family:Fredoka,sans-serif">z</text>', "room"); showWord("laz" + RS("y"));
        }, qz(["lazyness", "laziness"], 1, ["eq1ok", "Yes! Lazy ends in y. Change y to i: <b>laziness</b>.", "对！lazy 以 y 结尾，把 y 变成 i：laziness。"],
            ["eq1no", "Look at the end. Lazy ends in <b>y</b>. Change the y to i first!", "看结尾。lazy 以 y 结尾，要先把 y 变成 i！"],
            function () { hammerTap(function () { showWord("laz" + GS("i")); }); later(function () { makeWord("ness", "laz" + GS("i") + GS("ness")); }, 1400); return 2600; })]
      ]
    },
    { // 4 ship and hood
      start: function () { BTNS = true; stageB("KIM'S DAY"); pic(kimAt(420) + friend(500), "park"); pins(MR, 2); },
      steps: [
        ["f1", "Next, <b>ship</b>. A <b>friend</b> is a person. You can see a friend.", "下一个：ship。friend（朋友）是一个人，你能看见朋友。", function () {
          atW("f1", "friend", function () { showWord("friend"); });
        }],
        ["f2", "Put in <b>friend</b>, press <b>ship</b>, and out comes <b>friendship</b>!", "放进 friend，按下 ship，变出来 friendship（友谊）！", function () {
          atW("f2", "friend", function () { makeWord("ship", "friend" + GS("ship")); });
          atW("f2", "friendship", function () { pins(MR, 3, true); moveTo("kim", 450, GY, 0.82, 600); moveTo("fr", 490, GY, 0.82, 600); later(function () { wadd(hearts(470, GY - 120)); }, 600); });
        }],
        ["f3", "<b>Friendship</b> is being friends. You can't touch it, but you can feel it.", "friendship 就是友谊。它摸不着，但是你能感受到。", function () {
          pins(MR, 3); wadd(glow("gfs", 470, 80, "friendship", 0.8)); SFX.chime();
        }],
        ["fq1", "Kim meets a new friend. This is the start of a ____. Which fits?", "Kim 认识了一个新朋友。This is the start of a ____. 哪个合适？", function () {
          pins(MR, 3); rm("wc"); pic(kimAt(420) + friend(510, { shirt: "#FFB020", girl: 1, hair: "#2B1B0E" }), "park"); add(sline("This is the start of a " + BL + "."));
        }, qz(["friend", "friendship"], 1, ["fq1ok", "Yes! The start of a <b>friendship</b>!", "对！这是一段友谊的开始！"],
            ["fq1no", "A friend is a person. Being friends is the <b>idea</b> we need here.", "friend 是一个人。这里需要的是“做朋友”这个概念。"],
            function () { setLine("This is the start of a " + GS("friendship") + "."); wadd(hearts(466, GY - 120)); return 0; })],
        ["g1", "Last, <b>hood</b>. A <b>child</b> is a person. Kim is a child.", "最后一个：hood。child（孩子）是一个人，Kim 是一个孩子。", function () {
          rm("sline"); pins(MR, 3); pic(kimAt(470), "room"); atW("g1", "child", function () { showWord("child"); });
        }],
        ["g2", "Put in <b>child</b>, press <b>hood</b>, and out comes <b>childhood</b>!", "放进 child，按下 hood，变出来 childhood（童年）！", function () {
          atW("g2", "child", function () { makeWord("hood", "child" + GS("hood")); });
          atW("g2", "childhood", function () { pins(MR, 4, true); });
        }],
        ["g3", "<b>Childhood</b> is the time when you are a child. Look! Kim's baby photo, and a photo from last year!", "childhood 就是你做孩子的那段时光。看！Kim 小婴儿时的照片，还有去年的照片！", function () {
          pins(MR, 4);
          atW("g3", "baby", function () { lid(true); add(photo("ph1", BOXX, BOXY - 80, baby(), -8)); later(function () { moveTo("ph1", 150, 150, 1, 600); }, 50); SFX.whoosh(); });
          atW("g3", "photo", function () { add(photo("ph2", BOXX, BOXY - 80, '<g transform="translate(0 16)">' + kid("pk", 0, 0, 0.36, { girl: 1, shirt: "#FF7A9A", hair: "#5A3A1E" }).replace(' id="pk"', "") + "</g>", 8)); later(function () { moveTo("ph2", 350, 150, 1, 600); lid(false); }, 50); SFX.whoosh(); }, 2);
        }],
        ["gq1", "<b>Your turn!</b> Tap the button that turns <b>child</b> into an abstract noun.", "轮到你了！点那个能把 child 变成抽象名词的按钮。", function () { pins(MR, 4); rm("ph1"); rm("ph2"); showWord("child"); btnAsk(); },
          qz(["ness", "ship", "hood"], 2, ["gq1ok", "Yes! Child, <b>childhood</b>.", "对！child 变成 childhood。"],
            ["gq1no", "Think of the time when you are a child.", "想一想：你做孩子的那段时光。"],
            function () { later(btnBack, 2800); return makeWord("hood", "child" + GS("hood")); }, function (l) { return wrongBtn(l); })],
        ["gq2", "Tap the button that turns <b>friend</b> into an abstract noun.", "点那个能把 friend 变成抽象名词的按钮。", function () { pins(MR, 4); showWord("friend"); pic(kimAt(440) + friend(500), "park"); btnAsk(); },
          qz(["hood", "ness", "ship"], 2, ["gq2ok", "Yes! Friend, <b>friendship</b>.", "对！friend 变成 friendship。"],
            ["gq2no", "Think of being friends.", "想一想：做朋友这件事。"],
            function () { later(btnBack, 2800); return makeWord("ship", "friend" + GS("ship")); }, function (l) { return wrongBtn(l); })]
      ]
    },
    { // 5 everything mixed, and Mo learns about kindness
      start: function () { BTNS = true; stageB("KIM'S DAY"); pic(dog("dg", 450, GY, 0.9), "park"); pins(NR, 2); },
      steps: [
        ["kq1", "<b>Mix it up!</b> Tap the <b>abstract noun</b>.", "混合练习！点出抽象名词。", function () { pins(NR, 2); setChips([["The"], ["dog"], ["felt"], ["happiness."]], 278, 360); },
          qz(["the", "dog", "felt", "happiness"], 3, ["kq1ok", "Yes! <b>Happiness</b> is a feeling. A dog is a concrete noun.", "对！happiness 是一种感觉。dog 是具体名词。"],
            ["kq1no", "Find the word you can't see or touch.", "找那个看不见、摸不着的词。"], function () { add(glow("gh", 140, 140, "happiness", 0.8)); SFX.chime(); return 0; })],
        ["kq2", "Tap the <b>abstract noun</b>.", "点出抽象名词。", function () { rm("gh"); rm("sent"); pins(NR, 2); pic(mo(470, GY, 0.4), "storm"); setChips([["Mo"], ["hid"], ["in"], ["fear."]], 278, 360); },
          qz(["mo", "hid", "in", "fear"], 3, ["kq2ok", "Yes! <b>Fear</b> is a feeling. You can see Mo, but you can't see fear.", "对！fear 是一种感觉。Mo 能看见，害怕却看不见。"],
            ["kq2no", "Find the <b>feeling</b> in the sentence.", "找句子里表示感觉的词。"], function () { add(glow("gh", 140, 140, "fear", 0.8)); SFX.pop(); return 0; })],
        ["kq3", "The box only eats <b>concrete nouns</b>. Which one can it eat?", "盒子只吃具体名词。它能吃哪个？", function () { rm("gh"); rm("sent"); pins(NR, 2); pic(kimAt(440), "room"); },
          qz(["childhood", "a teddy bear", "friendship"], 1, ["kq3ok", "Yes! You can touch a <b>teddy bear</b>. Yum!", "对！泰迪熊能摸到。好吃！"],
            ["kq3no", "You can't touch that one. Find a thing you can touch!", "那个摸不着。找一样能摸到的东西！"], function () { return feedBox(teddy(0, 20), 470, 120); }, function () { boxShake(); return 700; })],
        ["k1", "Oh, look. Mo looks sad. Mo has no birthday gift.", "哦，看。Mo 看起来很难过，Mo 没有生日礼物。", function () { pins(NR, 2); pic(kimAt(450) + table(520) + cake(520, GY - 52, 0.8), "party"); add(mo(MOX, MOY, 0.5)); later(function () { var m = $("mo"); if (m) m.insertAdjacentHTML("beforeend", '<path class="tear" d="M' + (MOX - 6) + " " + (MOY - 30) + ' q-3 6 0 8 q3 -2 0 -8Z" fill="#4FA3E8"/>'); }, 600); }],
        ["k2", "Here, Mo! Have some cake!", "给你，Mo！吃点蛋糕吧！", function () {
          add('<g id="slice" class="mv" style="transform:translate(470px,190px)"><g class="pop"><path d="M-14 0 h28 l-14 -20Z" fill="#FFB3C8" stroke="#E5533D" stroke-width="2"/></g></g>');
          later(function () { moveTo("slice", MOX, MOY - 40, 0, 900); SFX.whoosh(); }, 400);
        }],
        ["k3", "Thank you, Kim! I feel so much joy!", "谢谢你，Kim！我感到好快乐！", function () {
          rm("slice"); var m = $("mo"); if (m) { var t = m.querySelector(".tear"); if (t) t.parentNode.removeChild(t); }
          atW("k3", "joy", function () { add(glow("gj2", 380, 110, "joy", 0.8, "joy")); moHop(); SFX.chime(); });
        }],
        ["k4", "Kim's <b>kindness</b> gave Mo <b>joy</b>. You can't touch kindness or joy, but you can feel kindness and joy!", "Kim 的善良给 Mo 带来了快乐。善良和快乐都摸不着，但是你能感受到！", function () { moHop(false); atW("k4", "kindness", function () { add(glow("gk2", 470, 120, "kindness", 0.8, "kindness")); later(function () { moveTo("gk2", 290, 130, 0.8, 900); }, 100); SFX.chime(); }); atW("k4", "feel", function () { add(stars(BOXX, 60)); SFX.ding(); }); }]
      ]
    },
    { // 6 the noun map poster
      start: function () { document.body.classList.add("posterMode"); show('<div class="poster" id="poster"></div>'); },
      steps: [
        ["z1", "Here is your <b>noun map</b>!", "这是你的名词地图！", function () {
          var Z = [
            ["c", "CONCRETE NOUN", "具体名词", CC, "a thing you can <b>see, touch, hear, smell or taste</b>", "Clue: use your five senses", "dog · ball · drum · flower · cake"],
            ["a", "ABSTRACT NOUN", "抽象名词", ABC, "a <b>feeling</b> or an <b>idea</b>", "Clue: you can't touch it, but you can feel it", "joy · fear · love"],
            ["n", "+ ness", "加 ness", NC, "a describing word → an abstract noun", "kind → kind<b>ness</b>", "happy: y → i → happ<b>iness</b>"],
            ["s", "+ ship · + hood", "加 ship · hood", ["#7A4FD8", "#ECE3FF"], "a person word → an abstract noun", "friend → friend<b>ship</b>", "child → child<b>hood</b>"]
          ];
          $("poster").innerHTML = '<div class="zhead"><svg class="zb" viewBox="-60 -186 120 190">' + prof(0, 0, 1) + "</svg>🧰 Bolt's NOUN MAP</div>" + Z.map(function (z) {
            return '<div class="prow" id="pr_' + z[0] + '" style="border-color:' + z[3][0] + ";background:" + z[3][1] + '"><div class="pn" style="color:' + z[3][0] + '">' + z[1] + '<small style="color:#4A5878;font-weight:700">' + z[4] + '</small></div><div class="pt"><span><b style="color:' + z[3][0] + '">' + z[5] + '</b></span><span class="tk">' + z[6] + "</span></div></div>";
          }).join("");
          SFX.ding();
        }],
        ["z2", "<b>Concrete nouns</b> are things you can see, touch, hear, smell, or taste. Use your five senses. Dog, ball, drum, flower, cake.", "具体名词是能看见、摸到、听见、闻到或尝到的东西。用你的五种感官。dog、ball、drum、flower、cake。", function () { $("pr_c").classList.add("lit"); SFX.pop(); }],
        ["z3", "<b>Abstract nouns</b> are feelings and ideas. You can't touch an abstract noun, but you can feel it. Joy, fear, love.", "抽象名词是感觉和想法。抽象名词摸不着，但是你能感受到。joy、fear、love。", function () { $("pr_a").classList.add("lit"); SFX.pop(); }],
        ["z4", "Add <b>ness</b> to a describing word. Kind, kindness. Happy ends in y: change y to i. Happiness.", "形容词加 ness。kind 变 kindness。happy 以 y 结尾：把 y 变成 i，变成 happiness。", function () { $("pr_n").classList.add("lit"); SFX.pop(); }],
        ["z5", "Add <b>ship</b> or <b>hood</b> to a person word. Friend, friendship. Child, childhood.", "表示人的词加 ship 或 hood。friend 变 friendship，child 变 childhood。", function () { $("pr_s").classList.add("lit"); SFX.pop(); }],
        ["z6", "You're a <b>noun detective</b> now! Let's go play!", "你现在是名词小侦探了！我们去玩游戏吧！", function () { SFX.whoosh(); later(SFX.ding, 400); }]
      ]
    }
  ];
