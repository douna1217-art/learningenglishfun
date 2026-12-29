// the next right tap of a game (hook q) as [x, y]; and a wrong one. In the free part: first a place, then a time, then the song
module.exports = `window.__nx = function (q) { var i = q.O.indexOf(q.w); if (i < 0) i = 0; return [q.X[i], q.Y[i]]; }; window.__no = function (q) { var i = q.O.findIndex(function (z) { return z && z !== q.w; }); return [q.X[i], q.Y[i]]; };`;
