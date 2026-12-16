/* The reading buddy: while a book is open on the homepage the child's pet sits in the reader bar, hops when the page turns and cheers when a part is done,
   and when the whole journey (reading, grammar and vocabulary) is finished a small ceremony opens: the pet cheers, the book's cover becomes a card,
   the stars just earned are listed, and the child sees how close the next book badge is and can go straight on to a next book.
   A book that has a practice game (cfg.bonusGame) also shows it there as a reward: "Bonus game unlocked", Play.

   The book runs in an iframe of the same site, so its page number and progress are read from it (the same way settleReading() already reads its answers).
   Nothing is added to the books themselves.

   ReadingBuddy.init({ pet: fn -> {type, eq, name} or null, all: [books], bookState: fn(slug), settle: fn -> {got, lines, fresh}, openReader: fn(book), close: fn, sfx: fn,
                       bonusGame: fn(book) -> {e, name} or null, playGame: fn(game) })
   ReadingBuddy.open(book)    a book was opened          ReadingBuddy.stop()   the reader was closed
   ReadingBuddy.finishNow()   (tests) run the ceremony as if the last part had just been completed
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";

  var cfg = null,
    cur = null,
    timer = null,
    rig = null,
    bigRig = null,
    bigTimer = null,
    bubbleTimer = null,
    last = null,
    flips = 0,
    lastLine = -1,
    maxA = 0,
    celebrated = false;

  var LINES = {
    Fiction: ["What happens next?", "Ooh, I love stories!", "I can't wait to see!", "That was a good part!"],
    Science: ["Let's explore!", "Look closely!", "Science is amazing!", "I wonder why!"],
    Math: ["Let's count!", "Numbers are fun!", "Let's work it out!", "I see a pattern!"],
    SEL: ["Feelings matter.", "Kind hearts win!", "I get how they feel.", "Good thinking!"],
    "Social Studies": ["Let's visit the world!", "History is cool!", "So many people!", "I'm learning a lot!"],
    "Computer Science": ["Beep boop, thinking!", "Let's crack the code!", "Smart machines!", "Step by step!"],
  };
  var PART = { comprehension: "Great reading!", grammar: "Grammar star!" };

  function $(id) {
    return document.getElementById(id);
  }
  function reduced() {
    try {
      return matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function petInfo() {
    var p = null;
    try {
      p = cfg && cfg.pet ? cfg.pet() : null;
    } catch (e) {}
    return p && p.type ? p : null;
  }
  // finished books of a subject, not counting the book that is open right now
  function finishedIn(subject, exceptSlug) {
    var all = (cfg && cfg.all) || [],
      i,
      n = 0;
    for (i = 0; i < all.length; i++) {
      if (all[i].subject !== subject || all[i].slug === exceptSlug) continue;
      try {
        if (cfg.bookState(all[i].slug).fin) n++;
      } catch (e) {}
    }
    return n;
  }
  // the subject outfit (subject-outfits.js) once a book of that subject was finished; never saved, only worn while reading
  function dressed(eq, withCurrent) {
    var S = root.SubjectOutfits;
    if (!S || !cur || !cur.subject || !S.forSubject(cur.subject)) return eq;
    if (!withCurrent && !finishedIn(cur.subject, cur.slug) && !(cfg.bookState(cur.slug) || {}).fin) return eq;
    return S.eqWith(eq, cur.subject);
  }
  function mount(host, size, opts, withCurrent) {
    var p = petInfo();
    if (!p || !root.PetRig || !host) return null;
    host.style.width = size + "px";
    host.style.height = size + "px";
    try {
      return root.PetRig.mount(host, p.type, dressed(p.eq || {}, withCurrent), opts);
    } catch (e) {
      return null;
    }
  }
  function readFrame() {
    try {
      return JSON.parse(
        $("readerFrame").contentWindow.eval(
          "JSON.stringify({p:page,c:completed,n:pages.length,r:(function(){var k=0,t;for(t in quizzes)quizzes[t].forEach(function(q,i){if(selections[t+'-'+i]===q.answer)k++});return k})()," +
            "a:(typeof __rvAudio!=='undefined'&&__rvAudio&&__rvAudio.duration>0)?__rvAudio.currentTime/__rvAudio.duration:-1})"
        )
      );
    } catch (e) {
      return null;
    }
  }

  /* ---- the little buddy in the reader bar ---- */
  function style() {
    if ($("rbStyle")) return;
    var s = document.createElement("style");
    s.id = "rbStyle";
    s.textContent =
      "#rbBuddy{margin-left:auto;display:flex;align-items:center;gap:8px;min-width:0}" +
      "#rbBubble{background:#fff;color:#3A2E6B;font-weight:800;font-size:.82rem;padding:5px 11px;border-radius:14px;position:relative;opacity:0;transform:translateY(3px);transition:opacity .25s,transform .25s;max-width:44vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      "#rbBubble.on{opacity:1;transform:none}" +
      "#rbPet{width:44px;height:44px;flex:none}" +
      "#rbDone{position:absolute;left:0;right:0;bottom:0;z-index:5;background:rgba(40,28,90,.55);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}" +
      "#rbDone .rbc{background:#fff;border:4px solid #FFC93C;border-radius:28px;max-width:430px;width:100%;padding:18px 20px 20px;text-align:center;color:#2D2250;box-shadow:0 14px 40px rgba(0,0,0,.3);animation:rbPop .45s cubic-bezier(.2,1.4,.4,1)}" +
      "@keyframes rbPop{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}" +
      "#rbDone h2{margin:2px 0 0;font-family:Fredoka,ui-rounded,'Trebuchet MS',Arial,sans-serif;font-size:1.7rem;line-height:1.1}" +
      "#rbDone .rbcn{font-weight:700;opacity:.65;font-size:.95rem}" +
      "#rbDone .rbpet{margin:0 auto;height:110px;display:flex;justify-content:center}" +
      "#rbDone .rbcard{display:flex;gap:12px;align-items:center;background:#F4F0FF;border-radius:18px;padding:10px;margin:10px 0;text-align:left}" +
      "#rbDone .rbcard img{width:78px;height:78px;object-fit:cover;border-radius:12px;background:#fff;flex:none}" +
      "#rbDone .rbcard b{display:block;font-size:1rem;line-height:1.2}" +
      "#rbDone .rbcard small{display:block;margin-top:4px;font-weight:800;color:#6B4FD0}" +
      "#rbDone .rbstars{font-weight:800;margin:6px 0}" +
      "#rbDone .rbstars span{display:inline-block;background:#FFF3C4;border-radius:999px;padding:3px 11px;margin:2px}" +
      "#rbDone .rbnext{font-weight:800;font-size:.95rem;margin:8px 0 12px}" +
      "#rbDone .rbunit{display:flex;align-items:center;gap:12px;text-align:left;background:#FFE9A8;border:3px solid #F2B705;border-radius:18px;padding:10px 14px;margin:10px 0 12px;box-shadow:0 4px 0 #D99A00}" +
      "#rbDone .rbunit i{display:block;font-style:normal;font-weight:900;color:#8A5A00;font-size:.9rem}" +
      "#rbDone .rbunit b{display:block;font-family:Fredoka,sans-serif;font-size:1.15rem;color:#1E2A4A}" +
      "#rbDone .rbunit small{display:block;font-weight:700;color:#5A4A2A;font-size:.8rem}" +
      "#rbDone .rbbar{height:10px;border-radius:99px;background:#E4DCFA;overflow:hidden;margin:6px 6px 0}" +
      "#rbDone .rbbar i{display:block;height:100%;background:linear-gradient(90deg,#FFC93C,#FF8A3C);border-radius:99px}" +
      "#rbDone .rbbtn{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}" +
      "#rbDone button{border:0;border-radius:999px;font-weight:900;font-size:1rem;padding:12px 20px;cursor:pointer}" +
      "#rbDone .rbgo{background:#D93B1E;color:#fff;box-shadow:0 4px 0 #9E2810}" +
      "#rbDone .rbno{background:#EFEAFB;color:#3A2E6B}" +
      "#rbDone .rbsave{background:#EAF3FF;border:2px solid #6AA7FF;border-radius:16px;padding:10px 12px;margin:10px 0;text-align:left;color:#12315F}" +
      "#rbDone .rbsave b{display:block;font-size:.95rem}#rbDone .rbsave span{display:block;font-size:.82rem;font-weight:700;margin:3px 0 8px;line-height:1.35}" +
      "#rbDone .rbsave button{border:0;border-radius:999px;background:#2F6FD6;color:#fff;font:inherit;font-weight:900;font-size:.9rem;padding:8px 16px;cursor:pointer;box-shadow:0 3px 0 #1C4A99}" +
"#rbDone .rbgame{display:flex;gap:12px;align-items:center;width:100%;box-sizing:border-box;text-align:left;background:linear-gradient(135deg,#FFF4D6,#FFE7AE);border:3px solid #FFC93C;border-radius:18px;padding:10px 12px;margin:10px 0 4px;color:#2D2250;box-shadow:0 4px 0 #E0A800;font:inherit}" +
      "#rbDone .rbgame:hover{background:#FFF0C2}#rbDone .rbgame .ge{font-size:2.3rem;line-height:1;flex:none}#rbDone .rbgame span{min-width:0;display:block}" +
      "#rbDone .rbgame i{display:block;font-style:normal;font-weight:900;font-size:.8rem;color:#B86B00;line-height:1.2}#rbDone .rbgame b{display:block;font-size:1.02rem;line-height:1.2;margin-top:2px}" +
      "#rbDone .rbgame small{display:block;font-weight:700;opacity:.75;font-size:.8rem;margin-top:2px}#rbDone .rbgame .play{margin-left:auto;flex:none;background:#2F9E5B;color:#fff;border-radius:999px;padding:8px 14px;font-weight:900;font-size:.95rem;box-shadow:0 3px 0 #1F7041}" +
      "#rbDone .rbpickh{font-weight:900;font-size:.95rem;margin:10px 0 6px;text-align:left;color:#3A2E6B}" +
      "#rbDone .rbpick{display:grid;gap:8px;margin-bottom:10px}" +
      "#rbDone .rbc2{display:flex;gap:12px;align-items:center;width:100%;box-sizing:border-box;text-align:left;background:#fff;border:3px solid #FFC93C;border-radius:18px;padding:8px 12px 8px 8px;cursor:pointer;font:inherit;color:#2D2250;box-shadow:0 4px 0 rgba(255,201,60,.45)}" +
      "#rbDone .rbc2:hover{background:#FFF9E6}#rbDone .rbc2 img{width:78px;height:58px;object-fit:cover;border-radius:12px;flex:none;background:#F4F0FF}" +
      "#rbDone .rbc2 span{min-width:0;display:block}#rbDone .rbc2 i{display:block;font-style:normal;font-weight:900;font-size:.78rem;color:#D93B1E;line-height:1.2}" +
      "#rbDone .rbc2 b{display:block;font-size:.98rem;line-height:1.2;margin-top:2px}#rbDone .rbc2 small{display:block;font-weight:700;opacity:.7;font-size:.78rem;margin-top:2px}";
    document.head.appendChild(s);
  }

  function say(text) {
    var b = $("rbBubble");
    if (!b) return;
    b.textContent = text;
    b.className = "on";
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () {
      b.className = "";
    }, 2800);
  }
  function hop(face) {
    if (!rig) return;
    try {
      rig.play("hello");
      if (face) {
        rig.setFace(face);
        setTimeout(function () {
          try {
            rig.setFace("happy");
          } catch (e) {}
        }, 1600);
      }
    } catch (e) {}
  }
  function pickLine() {
    var list = LINES[cur.subject] || LINES.Fiction,
      i = Math.floor(Math.random() * list.length);
    if (i === lastLine) i = (i + 1) % list.length;
    lastLine = i;
    return list[i];
  }

  function tick() {
    var s = readFrame();
    if (!s || !cur) return;
    if (last) {
      // the daily goals: answers got right, and a page of narration heard to the end
      if (cfg.goals) {
        var fresh = false;
        if (s.r > last.r) fresh = cfg.goals.note("correct", s.r - last.r).fresh || fresh;
        if (s.a >= 0) maxA = Math.max(maxA, s.a);
        else {
          if (maxA >= 0.9) fresh = cfg.goals.note("listen", 1).fresh || fresh;
          maxA = 0;
        }
        if (fresh) {
          hop("excited");
          say("All 3 goals done!");
        }
      }
      if (s.p !== last.p && !celebrated) {
        flips++;
        hop("happy");
        if (s.p > 0 && flips % 3 === 1) say(pickLine());
      }
      var t;
      for (t in PART) {
        if (s.c && s.c[t] && !(last.c && last.c[t])) {
          hop("excited");
          say(PART[t]);
        }
      }
      if (s.c && s.c.vocabulary && !(last.c && last.c.vocabulary) && !celebrated) finish();
    }
    last = s;
  }

  /* ---- the ceremony ---- */
  function nextBadge() {
    var B = root.Badges;
    if (!B || !B.DEFS) return null;
    var books = 0,
      have = {},
      best = null;
    try {
      books = B.context().books || 0;
      have = B.earned() || {};
    } catch (e) {
      return null;
    }
    B.DEFS.forEach(function (d) {
      if (d.metric !== "books" || have[d.id] || books >= d.need) return;
      if (!best || d.need < best.need) best = d;
    });
    return best ? { def: best, books: books } : { done: true, books: books };
  }
  function nextBook() {
    var all = (cfg && cfg.all) || [],
      i,
      b,
      pool = [];
    for (i = 0; i < all.length; i++) {
      b = all[i];
      if (b.slug === cur.slug || (cfg.bookState(b.slug) || {}).fin) continue;
      if (b.subject === cur.subject && b.band === cur.band) pool.unshift(b);
      else if (b.band === cur.band) pool.push(b);
    }
    if (!pool.length) return null;
    // the next one in the same subject and band if there is one, in the order they are on the shelf
    var same = pool.filter(function (x) {
      return x.subject === cur.subject;
    });
    return same.length ? same[0] : pool[0];
  }
  // a gentle "save progress" note on the first (and third) finished book, only for a visitor who is not signed in
  function saveNudge(n) {
    var A = root.__lesAccount,
      seen = [],
      st = null;
    try {
      st = A && A.state ? A.state() : null;
    } catch (e) {}
    if (!st || st.session) return "";
    try {
      seen = JSON.parse(root.localStorage.getItem("lef_save_nudge_v1")) || [];
    } catch (e) {}
    var key = n <= 1 ? 1 : n === 3 ? 3 : 0;
    if (!key || seen.indexOf(key) > -1) return "";
    seen.push(key);
    try {
      root.localStorage.setItem("lef_save_nudge_v1", JSON.stringify(seen));
    } catch (e) {}
    var p = petInfo(),
      who = p && p.name ? esc(p.name) : "your child";
    return (
      '<div class="rbsave"><b>Save ' + (p && p.name ? who + "’s" : "your") + " progress 保存进度</b>" +
      "<span>Sign up with your email so the pet, stars and books are never lost, even on a new phone. 注册邮箱后，宠物、星星和进度换设备也不丢。</span>" +
      '<button type="button" id="rbSave">Sign up to save 注册保存</button></div>'
    );
  }
  // the unit of the book just read (cfg.unitOf), or null
  function unitOf() {
    try {
      return cfg && cfg.unitOf ? cfg.unitOf(cur) : null;
    } catch (e) {
      return null;
    }
  }
  // the unit line of the ceremony: how far the child is in this book's unit, or a gold banner when the unit is now complete
  function unitHtml() {
    var u = unitOf();
    if (!u || !u.books || !u.books.length || u.k === "M") return "";
    var done = u.books.filter(function (b) {
      return b.slug === cur.slug || !!(cfg.bookState(b.slug) || {}).fin;
    }).length;
    if (done >= u.books.length)
      return (
        '<div class="rbunit"><span style="font-size:34px">🏅</span><span><i>Unit complete! 单元全部读完！</i><b>' + esc(u.en) + " " + esc(u.zh) +
        "</b><small>All " + u.books.length + " books read 这个单元的 " + u.books.length + " 本书都读完了</small></span></div>"
      );
    return (
      '<div class="rbnext">' + esc(u.en) + " " + esc(u.zh) + ": " + done + " / " + u.books.length +
      '<br><span style="color:#6A5A8A">' + (u.books.length - done) + " more to finish this unit 再读 " + (u.books.length - done) + " 本读完这个单元</span>" +
      '<div class="rbbar"><i style="width:' + Math.round((100 * done) / u.books.length) + '%"></i></div></div>'
    );
  }
  // up to two choices after a book: more of the same, or a subject the child reads less (next-book.js)
  function choices() {
    var N = root.NextBook,
      list = [];
    if (N && cfg && cfg.all) {
      try {
        var opened = {},
          O = [];
        try {
          O = JSON.parse(root.localStorage.getItem("lef_opens_v1")) || [];
        } catch (e) {}
        O.forEach(function (x) {
          if (x && x.slug) opened[x.slug] = 1;
        });
        var r = N.pick(cur, cfg.all, {
          isFin: function (slug) {
            return !!(cfg.bookState(slug) || {}).fin;
          },
          isOpened: function (slug) {
            return !!opened[slug];
          },
          day: Math.floor(Date.now() / 86400000),
          unit: unitOf(),
        });
        if (r.more)
          list.push({
            b: r.more,
            tag:
              r.unit === "same" ? "Next in this unit 本单元下一本"
              : r.unit === "next" && r.nextUnit ? "Next unit: " + r.nextUnit.en + " 下一个单元：" + r.nextUnit.zh
              : r.harder ? "A little harder 再难一点"
              : "More like this 同类再来一本",
          });
        if (r.fresh) list.push({ b: r.fresh, tag: "Something new 换个科目试试" });
      } catch (e) {
        list = [];
      }
    }
    if (!list.length) {
      var nx = nextBook();
      if (nx) list.push({ b: nx, tag: "Read next 下一本" });
    }
    return list;
  }
  function finish() {
    if (celebrated) return;
    celebrated = true;
    var res = null;
    try {
      res = cfg.settle ? cfg.settle() : null;
    } catch (e) {}
    // only the first time a book is finished gets the ceremony; doing it again just goes quietly on
    if (!res || !res.fresh) return;
    if (cfg.goals) {
      // this book may be the third daily goal: its bonus joins the stars in the ceremony
      var g = cfg.goals.check(true);
      if (g.fresh) {
        res.lines = (res.lines || []).concat([[g.got, "Daily goals done", "今日小目标完成"]]);
        res.goals = true;
      }
    }
    show(res);
  }

  function show(res) {
    var ov = $("readerOverlay"),
      bar = ov && ov.firstElementChild,
      old = $("rbDone");
    if (!ov) return;
    if (old) old.parentNode.removeChild(old);
    var toast = $("toast");
    if (toast) toast.classList.remove("on"); // the ceremony lists the same stars itself
    var nb = nextBadge(),
      ch = choices(),
      n = nb ? nb.books : 0,
      saveHtml = saveNudge(n),
      sj = cur.subject || "",
      lines = (res.lines || [])
        .map(function (l) {
          return "<span>+" + l[0] + " ★ " + esc(l[1]) + "</span>";
        })
        .join(""),
      prog = "",
      so = root.SubjectOutfits && root.SubjectOutfits.forSubject(sj),
      outfit = "",
      bonus = null;
    try {
      bonus = cfg.bonusGame ? cfg.bonusGame(cur) : null;
    } catch (e) {}
    if (so && !finishedIn(sj, cur.slug))
      outfit =
        '<div class="rbnext">New outfit unlocked: ' + esc(so.name) + '! 新装扮：「' + esc(so.cn) + "」<br><span style=\"opacity:.7\">Your pet wears it when you read " + esc(sj) + " books. 读" + esc(sj) + "的书时，宠物会穿上它。</span></div>";
    if (nb && nb.def) {
      var left = nb.def.need - nb.books;
      prog =
        '<div class="rbnext">' +
        left +
        (left === 1 ? " more book" : " more books") +
        " to earn " +
        esc(nb.def.name) +
        '<br><span style="opacity:.7">再读 ' +
        left +
        " 本得「" +
        esc(nb.def.cn) +
        "」</span>" +
        '<div class="rbbar"><i style="width:' +
        Math.round((100 * nb.books) / nb.def.need) +
        '%"></i></div></div>';
    } else if (nb && nb.done) {
      prog = '<div class="rbnext">You have every book badge! 所有读书徽章都拿到啦！</div>';
    }
    var wrap = document.createElement("div");
    wrap.id = "rbDone";
    wrap.style.top = (bar ? bar.offsetHeight : 0) + "px";
    wrap.innerHTML =
      '<div class="rbc" role="dialog" aria-label="Book finished">' +
      '<div class="rbpet" id="rbBig">' +
      (petInfo() ? "" : '<div style="font-size:64px">🏆</div>') +
      "</div>" +
      "<h2>Book finished!</h2><div class=\"rbcn\">读完啦，太棒了！</div>" +
      '<div class="rbcard"><img alt="" src="' +
      esc(cur.cover || "") +
      '"><div><b>' +
      esc(cur.title) +
      "</b><small>" +
      esc(sj) +
      " · your book #" +
      n +
      "</small></div></div>" +
      (lines ? '<div class="rbstars">' + lines + "</div>" : "") +
      (res.egg && root.BookEggs && root.BookEggs.waiting().length
        ? '<button type="button" class="rbgame" id="rbEgg"><span class="ge" style="width:46px;height:58px;display:inline-block">' + root.BookEggs.eggSvg(root.BookEggs.waiting()[0] || "", false) +
          '</span><span><i>🎁 You got a surprise egg! 惊喜蛋</i><b>What is inside?</b><small>Tap it three times to hatch 点三下孵出来</small></span><span class="play">Hatch ▶</span></button>'
        : "") +
      (bonus
        ? '<button type="button" class="rbgame" id="rbGame"><span class="ge">' + esc(bonus.e || "🎮") + '</span><span><i>🎁 Bonus game unlocked! 奖励游戏</i><b>' +
          esc(bonus.name) + "</b><small>Practice what you just read 练一练刚学的</small></span><span class=\"play\">Play ▶</span></button>"
        : "") +
      unitHtml() +
      outfit +
      prog +
      saveHtml +
      '<div class="rbbtn">' +
      (ch.length ? '<div class="rbpickh">Read next 接着读</div><div class="rbpick">' + ch.map(function (c, i) {
        return '<button type="button" class="rbc2" data-i="' + i + '"><img alt="" src="' + esc(c.b.cover || "") + '"><span><i>' + esc(c.tag) + "</i><b>" + esc(c.b.title) + "</b><small>" +
          esc([c.b.subject, c.b.grade, c.b.minutes].filter(Boolean).join(" · ")) + "</small></span></button>";
      }).join("") + "</div>" : "") +
      '<button class="rbno" id="rbHome">Back to books 回书架</button>' +
      '<button class="rbno" id="rbStay">Stay here</button></div></div>';
    ov.appendChild(wrap);
    $("rbHome").onclick = function () {
      cfg.close();
    };
    $("rbStay").onclick = function () {
      hideDone();
    };
    var eg = $("rbEgg");
    if (eg)
      eg.onclick = function () {
        root.BookEggs.hatch(function () {
          var b = $("rbEgg");
          if (b && !root.BookEggs.waiting().length) { b.disabled = true; b.querySelector("b").textContent = "Hatched! 孵出来啦"; b.querySelector(".play").textContent = "✓"; }
        });
      };
    var gm = $("rbGame");
    if (gm)
      gm.onclick = function () {
        hideDone();
        cfg.close();
        setTimeout(function () {
          try {
            cfg.playGame(bonus);
          } catch (e) {}
        }, 60);
      };
    var sv = $("rbSave");
    if (sv)
      sv.onclick = function () {
        hideDone();
        cfg.close();
        setTimeout(function () {
          try {
            root.scrollTo(0, 0);
          } catch (e) {}
          var t = root.document.getElementById("syncToggle");
          if (t && t.getAttribute("aria-expanded") !== "true") t.click();
        }, 150);
      };
    Array.prototype.forEach.call(wrap.querySelectorAll(".rbc2"), function (btn) {
      btn.onclick = function () {
        var c = ch[+btn.getAttribute("data-i")];
        hideDone();
        cfg.close();
        if (c) cfg.openReader(c.b);
      };
    });
    bigRig = mount($("rbBig"), 110, { face: "excited", still: reduced(), fps: 30 }, true);
    if (bigRig) {
      var cheer = function () {
        try {
          bigRig.play("cheer");
        } catch (e) {}
      };
      setTimeout(cheer, 250);
      bigTimer = setInterval(cheer, 2400);
    }
    hop("excited");
    try {
      cfg.sfx();
    } catch (e) {}
  }
  function hideDone() {
    clearInterval(bigTimer);
    bigTimer = null;
    if (bigRig) {
      try {
        bigRig.stop();
      } catch (e) {}
      bigRig = null;
    }
    var d = $("rbDone");
    if (d && d.parentNode) d.parentNode.removeChild(d);
  }

  /* ---- start / stop ---- */
  function open(book) {
    stop();
    if (!cfg || !book) return;
    cur = book;
    celebrated = false;
    last = null;
    maxA = 0;
    flips = 0;
    style();
    var bar = $("readerOverlay") && $("readerOverlay").firstElementChild;
    if (bar && petInfo()) {
      var w = document.createElement("span");
      w.id = "rbBuddy";
      w.innerHTML = '<span id="rbBubble"></span><span id="rbPet"></span>';
      bar.appendChild(w);
      rig = mount($("rbPet"), 44, { face: "happy", still: reduced(), fps: 30, hello: { first: 6, every: 11 } });
    }
    timer = setInterval(tick, 800);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    clearTimeout(bubbleTimer);
    hideDone();
    if (rig) {
      try {
        rig.stop();
      } catch (e) {}
      rig = null;
    }
    var w = $("rbBuddy");
    if (w && w.parentNode) w.parentNode.removeChild(w);
    cur = null;
  }

  root.ReadingBuddy = {
    init: function (c) {
      cfg = c;
    },
    open: open,
    stop: stop,
    finishNow: finish,
    _tick: tick,
  };
})(typeof window !== "undefined" ? window : this);
