// node tools/math_book_crop_check.js SLUG ...  For each math book page picture (700x520 svg), find drawing that falls in the strips the 16:9 reader crops (top/bottom ~63px)
const { chromium } = require('playwright'); const fs = require('fs');
const DIR = require('path').join(__dirname, '..', 'site', 'books', 'math-stories') + '/';
const slugs = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto('about:blank');
  let bad = 0;
  for (const s of slugs) {
    const h = fs.readFileSync(DIR + s + '.html', 'utf8');
    const imgs = [...h.matchAll(/"image": "(data:image\/svg\+xml[^"]*)"/g)].map(m => m[1]);
    const res = await p.evaluate(async (imgs) => {
      const out = [];
      for (let k = 0; k < imgs.length; k++) {
        const full = decodeURIComponent(imgs[k].slice('data:image/svg+xml,'.length));
        // background only: the svg with just its first two rects
        const m = full.match(/^(<svg[^>]*>)(<rect[^>]*\/>)(<rect[^>]*\/>)?/);
        const bgOnly = m[1] + m[2] + (m[3] || '') + '</svg>';
        const draw = async (src) => { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(src); await im.decode();
          const c = document.createElement('canvas'); c.width = 700; c.height = 520; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 700, 520); return x.getImageData(0, 0, 700, 520).data; };
        const A = await draw(full), B = await draw(bgOnly);
        let top = 0, bot = 0;
        for (let y = 0; y < 520; y++) { if (y >= 64 && y < 456) continue;
          for (let xx = 0; xx < 700; xx++) { const i = (y * 700 + xx) * 4; if (Math.abs(A[i] - B[i]) + Math.abs(A[i+1] - B[i+1]) + Math.abs(A[i+2] - B[i+2]) > 30) { if (y < 64) top++; else bot++; } } }
        if (top + bot > 20) out.push('p' + k + ' top:' + top + ' bottom:' + bot);
      }
      return out;
    }, imgs);
    bad += res.length; console.log(s.padEnd(34), res.join(' | ') || 'ok');
  }
  console.log('pages cut:', bad); await b.close(); process.exit(bad ? 1 : 0);
})();
