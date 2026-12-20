  // the start screen: the level's characters on the left, title, the four games and a big Start on the right
  function heroHTML(o) {
    var cols = ["#FF6B6B", "#FFA41B", "#2FB36B", "#3D8BFF"], stars = "";
    [[4, 10, "#FFD84D"], [16, 84, "#7CF2A8"], [44, 6, "#FF8FB1"], [90, 10, "#7CC8FF"], [96, 62, "#FFD84D"], [62, 90, "#FF8FB1"], [36, 78, "#7CC8FF"], [74, 4, "#7CF2A8"]].forEach(function (s, i) {
      stars += '<i class="hst" style="left:' + s[0] + '%;top:' + s[1] + '%;background:' + s[2] + ';animation-delay:' + (i * 0.37).toFixed(2) + 's"></i>';
    });
    var stops = o.games.map(function (g, i) { return '<div class="hstop" style="--c:' + cols[i] + ';animation-delay:' + (0.25 + i * 0.1).toFixed(2) + 's"><b>' + (i + 1) + "</b><span>" + o.icons[i] + " " + g.t + "</span></div>"; }).join("");
    return '<div class="hz"><div class="hrays"></div>' + stars + '<div class="hchar">' + o.art + '</div><div class="hright"><div class="hkick">' + o.kick + '</div><div class="htitle">' + o.title + '</div><div class="hzh">' + o.zh + '</div><div class="hroute">' + stops +
      '</div><div class="hbtns"><button class="btn hgo" id="go">▶ Start <small>开始闯关</small></button><button class="btn w" id="lesson">📺 Watch the lesson <small>看动画</small></button></div></div></div>';
  }
