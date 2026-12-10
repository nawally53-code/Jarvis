// Renders arte.html for each device into a PNG (1080x1920).
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const k of ["moto-g37", "moto-g67", "galaxy-a07"]) {
    await p.goto("file://" + path.resolve(__dirname, "arte.html") + "?k=" + k);
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => 0))); });
    await p.screenshot({ path: path.join(__dirname, `arte-clean-${k}.png`) });
    console.log("ok", k);
  }
  await b.close();
})();
