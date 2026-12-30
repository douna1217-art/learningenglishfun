// the next right / wrong point of a game. game 2: only the car that is there now
module.exports = () => { window.__nx = q => { const i = q.O.indexOf(q.w); return [q.X[i], q.Y[i]]; }; window.__no = q => { if (q.now !== undefined) return [q.X[0], q.Y[0]]; const i = q.O.findIndex(k => k !== q.w); return [q.X[i], q.Y[i]]; }; };
