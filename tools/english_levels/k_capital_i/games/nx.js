// the next right / wrong point of a game
module.exports = () => { const at = (q, i) => i < 0 ? null : [q.X[i], q.Y[i]]; window.__nx = q => q.fr === undefined ? at(q, q.O.indexOf(q.w)) : at(q, 0); window.__no = q => at(q, q.O.findIndex((k, i) => k !== q.w && (q.O.length === 2 || q.bp || (i && k !== 'i')))); try { if (!window.__nome) localStorage.setItem('lef_k17_me', '2'); } catch (e) {} };
