// load a lesson page in jsdom, play it fast, dump the stage SVG at every caption change
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('/tmp/jsd/node_modules/jsdom');
const file = process.argv[2], out = process.argv[3], maxMs = +(process.argv[4] || 60000);
fs.mkdirSync(out, { recursive: true });
const html = fs.readFileSync(file, 'utf8');
const vc = new VirtualConsole(); const errs = [];
vc.on('jsdomError', e => errs.push(String(e && (e.stack || e.message) || e).slice(0, 600)));
vc.on('error', e => errs.push('console.error ' + e));
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: 'https://example.test/english/x.html',
  beforeParse(w) {
    const SPEED = 25;
    const st = w.setTimeout.bind(w); w.setTimeout = (f, ms, ...a) => st(f, Math.max(0, (ms || 0) / SPEED), ...a);
    const rn = w.performance.now.bind(w.performance); const t0 = rn(); w.performance.now = () => t0 + (rn() - t0) * SPEED; const dn = Date.now; const d0 = dn(); w.Date.now = () => d0 + (dn() - d0) * SPEED;
    w.HTMLMediaElement.prototype.play = function () { const me = this; me._p = true; me._e = false; st(() => { me._e = true; if (me.onended) me.onended(); me.dispatchEvent(new w.Event('ended')); }, 120); return Promise.resolve(); };
    w.HTMLMediaElement.prototype.pause = function () {}; w.HTMLMediaElement.prototype.load = function () {};
    Object.defineProperty(w.HTMLMediaElement.prototype, 'duration', { get() { return 3; } }); Object.defineProperty(w.HTMLMediaElement.prototype, 'ended', { get() { return !!this._e; } });
    w.AudioContext = w.webkitAudioContext = function () { const node = () => ({ connect() { return node(); }, disconnect() {}, start() {}, stop() {}, gain: { value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} }, frequency: { value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }, Q: { value: 1 }, type: '', buffer: null, playbackRate: { value: 1 } }); return { currentTime: 0, state: 'running', resume() { return Promise.resolve(); }, destination: {}, sampleRate: 44100, createOscillator: node, createGain: node, createBiquadFilter: node, createBufferSource: node, createBuffer() { return { getChannelData() { return new Float32Array(10); } }; }, decodeAudioData() { return Promise.resolve({}); } }; };
    w.fetch = () => Promise.resolve({ arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)), json: () => Promise.resolve({}), ok: true });
    w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {} }));
    w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function () {};
    w.HTMLCanvasElement.prototype.getContext = function () { const c = { font: '16px x', measureText(t) { const m = /(\d+(?:\.\d+)?)px/.exec(c.font); const f = m ? +m[1] : 16; return { width: String(t).length * f * 0.56 }; }, fillRect() {}, clearRect() {}, fillText() {}, beginPath() {}, arc() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {}, drawImage() {}, getImageData() { return { data: new Uint8ClampedArray(4) }; }, putImageData() {}, save() {}, restore() {}, scale() {}, translate() {} }; return c; };
    w.SVGElement.prototype.getBBox = function () { return { x: 0, y: 0, width: 100, height: 40 }; };
    w.SVGElement.prototype.getTotalLength = function () { return 100; };
  } });
const w = dom.window, d = w.document;
const css = Array.from(d.querySelectorAll('style')).map(s => s.textContent).join('\n');
let n = 0, last = '', shots = [];
function dump(tag) {
  const svg = d.querySelector('#stage svg') || d.querySelector('svg');
  if (!svg) return;
  const en = (d.querySelector('#en, .en') || {}).textContent || '';
  const key = w.__key || '';
  if (key + en === last) return; last = key + en;
  n++; const nm = String(n).padStart(3, '0');
  let s = svg.outerHTML; if (!/xmlns=/.test(s)) s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  s = s.replace(/^<svg([^>]*)>/, '<svg$1><style>' + css.replace(/@media[^{]*\{([^{}]*\{[^{}]*\})*[^{}]*\}/g, '') + '</style>');
  fs.writeFileSync(path.join(out, nm + '.svg'), s);
  shots.push(nm + ' ' + key + ' | ' + en.trim().slice(0, 140) + ' | ' + ((d.querySelector('#choices') || {}).textContent || '').trim().slice(0, 80));
}
w.addEventListener('load', () => {
  const sb = d.getElementById('startBtn'); if (!sb) { errs.push('no startBtn'); return; }
  sb.click();
  const iv = setInterval(() => {
    dump();
    // answer any task: click the right item if the page exposes it, else any button in choices
    const go = d.querySelector('#choices button, .go9'); if (go && /ready|Go on|继续/i.test(go.textContent)) go.click();
    const T = w.__t; if (T && T.ready && T.items) { const tried = T._tried || 0; let pick = T.ans; if (!tried && T.items.length > 1 && !T.free) { pick = T.ans === 0 ? 1 : 0; } T._tried = tried + 1; T.ready = false; const e = d.getElementById(T.items[pick]); if (e) { const ev = new w.Event('pointerdown', { bubbles: true, cancelable: true }); ev.clientX = 0; ev.clientY = 0; e.dispatchEvent(ev); } }
    const nb = d.getElementById('next'); if (nb && nb.style.visibility === 'visible' && !/play/i.test(nb.textContent)) { nb.click(); }
  }, 15);
  setTimeout(() => { clearInterval(iv); fs.writeFileSync(path.join(out, 'log.txt'), shots.join('\n') + '\n\nERRORS:\n' + errs.join('\n---\n')); console.log(shots.length, 'shots', errs.length, 'errors'); process.exit(0); }, maxMs / 25 * 1 + 3000);
});
