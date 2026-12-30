// the next right / wrong point of a game. game 2: first the start, then the end
module.exports = () => {
  const at = (q, k) => { const i = q.O.indexOf(k); return [q.X[i], q.Y[i]]; };
  window.__nx = q => q.a ? at(q, !q.st ? q.a : q.st === q.b ? q.a : q.b) : at(q, q.w);
  window.__no = q => q.a ? at(q, !q.st ? q.b : q.st === q.b ? q.a : q.b) : at(q, q.O.find(k => k !== q.w));
};
