s=open('art91.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('+ R30(188, -4, 224, 342, 0, "#46506E", K19, 5);','+ R30(204, -4, 192, 146, 0, "#46506E", K19, 5) + \'<path d="M204 142 H396 L462 340 H138Z" fill="#33405F"\' + s19(K19, 4) + "/>";')
i=s.index('  // the cabin of the lift'); j=s.index('  /* ---------- game 3: photos')
s=s[:i]+'''  // the lift: an open platform. Back wall, two posts and the roof stand only at the back; the floor is a flat trapezoid with planks and a low edge
  function lft91() {
    var h = '<path d="M300 -4 V40"' + s19(K19, 8) + "/>" + R30(222, 46, 156, 98, 3, "#E8EEF8", K19, 4) + '<path d="M262 50 V142 M300 50 V142 M338 50 V142"' + s19("#C3CEE2", 4) + "/>" + R30(212, 44, 14, 102, 3, "#8FA0B8", K19, 4) + R30(374, 44, 14, 102, 3, "#8FA0B8", K19, 4) + R30(200, 34, 200, 16, 6, "#E5324E", K19, 5);
    return h + '<path d="M146 324 H454 V340 H146Z" fill="#C2410C"' + s19(K19, 4) + '/><path d="M212 142 H388 L454 324 H146Z" fill="#F28A2E"' + s19(K19, 5) + '/><path d="M221 149 H379 L438 315 H162Z" fill="#FFD23F"' + s19("#C2410C", 3) + "/>" + [1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (221 + i * 19.75) + " 151 L" + (162 + i * 34.5) + ' 313"' + s19("#E0A81E", 3) + "/>"; }).join("");
  }
  // far is a bit smaller than near; the shadow under the feet
  function dep91(y) { return 0.84 + 0.16 * (y - 200) / 118; }
  function sdw91(w) { return '<ellipse rx="' + { bear: 38, rabbit: 36, cat: 52, dog: 52, frog: 46, penguin: 32 }[w] + '" ry="9" fill="#B07A35"/>'; }

'''+s[j:]
open('art91.js','w').write(s)
s=open('g2.js').read()
i=s.index('  var WY91'); j=s.index('  var LV91')
s=s[:i]+'''  var WY91 = { inL: [316, 62, 124, 256, 0, 98, 250], inR: [262, 540, 474, 346, 1, 500, 200], outB: [200, 276, 212, 112, 1, 238, 110], outF: [316, 262, 174, 58, 1, 214, 260], outR: [262, 330, 412, 528, 0, 376, 200] };
'''+s[j:]
r('lay59(["p2", "p0", "p1"]) + hits69','lay59(["sp2", "sp0", "sp1", "p2", "p0", "p1"]) + hits69')
r('mv73(S.g[w], x, M[w][0] + (dy || 0), 1, rot','mv73("s" + S.g[w], x, M[w][0] + (rise || 0) - 2, dep91(M[w][0])); mv73(S.g[w], x, M[w][0] + (dy || 0) + (rise || 0), dep91(M[w][0]), rot'); r('function at(w, x, dy, rot, flip)','function at(w, x, dy, rot, flip, rise)')
r('function fig(w, h) { in28(S.g[w], h); }','function fig(w, h) { in28(S.g[w], h); in28("s" + S.g[w], h ? sdw91(w) : ""); }')
r('at(w, M[w][3], d, 0, 0);','at(w, M[w][3], 0, 0, 0, d);')
r('-34 * Math.abs(Math.sin(g / 110)) * q','-14 * Math.abs(Math.sin(g / 110)) * q')
r('["p0", "p1", "p2", "fx"]','["p0", "p1", "p2", "sp0", "sp1", "sp2", "fx"]')
r('mv73("p0", 336, 256, 1); run37(T(1400), function (u) { mv73("p0", mix47(336, 428, es39(u)), mix47(256, 300, u), 1); }','in28("sp0", sdw91("rabbit")); mv73("p0", 346, 262, 0.92); mv73("sp0", 346, 260, 0.92); run37(T(1400), function (u) { var x = mix47(346, 440, es39(u)), y = mix47(262, 312, u); mv73("p0", x, y, dep91(y)); mv73("sp0", x, y - 2, dep91(y)); }')
i=s.index('in28("p0", gAt(82, 318, 1, act72("wave", "bear"'); j=s.index('    opn60("i2"')
s=s[:i]+'''in28("p0", [["bear", 74, 316], ["cat", 254, 310], ["dog", 352, 310], ["rabbit", 520, 316]].map(function (q) { return gAt(q[1], q[2] - 2, 1, sdw91(q[0])) + gAt(q[1], q[2], 1, q[0] === "bear" || q[0] === "rabbit" ? act72("wave", q[0], { bare: 1 }) : gAt(0, 0, 0.92, sit46(q[0], {}))); }).join(""));
'''+s[j:]
open('g2.js','w').write(s)
