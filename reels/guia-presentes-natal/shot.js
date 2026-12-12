// Exports the 6 carousel slides (1080x1350 PNG): node shot.js [outdir]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2] || '.';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let s = 1; s <= 6; s++) {
    await p.goto('file://' + path.resolve(__dirname, 'carrossel.html') + '?s=' + s);
    await p.evaluate(() => window.ready);
    await p.screenshot({ path: path.join(out, `guia-presentes-${String(s).padStart(2, '0')}.png`) });
  }
  await b.close();
})();
