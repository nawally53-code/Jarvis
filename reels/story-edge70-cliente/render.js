// Renders index.html frame-by-frame (deterministic window.render(t)) and encodes an MP4.
// usage: node render.js [out.mp4] [--fps 30] [--preview t1,t2,...]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const out = args.find(a => a.endsWith('.mp4')) || 'reel-novidades-dezembro.mp4';
const fps = Number((args[args.indexOf('--fps') + 1]) || 30) || 30;
const previewIdx = args.indexOf('--preview');
let DUR = 30; const W = 1080, H = 1920;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(__dirname, process.env.PAGE || 'index.html'));
  await page.evaluate(() => window.ready);
  DUR = await page.evaluate(() => DUR);

  if (previewIdx >= 0) {
    for (const t of args[previewIdx + 1].split(',').map(Number)) {
      await page.evaluate(t => render(t), t);
      await page.screenshot({ path: path.join(args[previewIdx + 2] || '.', `frame_${t.toFixed(2)}.png`) });
    }
    await browser.close();
    return;
  }

  if (args.includes('--events')) {
    const ev = await page.evaluate(() => ({ duration: DUR, events: window.SFX_EVENTS || [] }));
    require('fs').writeFileSync(path.join(__dirname, 'sfx-events.json'), JSON.stringify(ev, null, 1));
    console.log(`${ev.events.length} cues -> sfx-events.json`);
    await browser.close();
    return;
  }
  const fs_ = require('fs');
  const sfx = fs_.existsSync(path.join(__dirname, 'audio.wav')) ? path.join(__dirname, 'audio.wav') : path.join(__dirname, 'sfx.wav');
  const audioIn = require('fs').existsSync(sfx) ? ['-i', sfx] : ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000'];
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    ...audioIn,
    '-map', '0:v', '-map', '1:a', '-shortest',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-r', String(fps), '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });

  const total = DUR * fps;
  for (let f = 0; f < total; f++) {
    await page.evaluate(t => render(t), f / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % fps === 0) process.stdout.write(`\r${f}/${total}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log(`\nok -> ${out}`);
})();
