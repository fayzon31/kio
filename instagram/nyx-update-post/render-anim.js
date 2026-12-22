// Renders every animated .s section of post.html into numbered JPEG frames.
// Usage: NODE_PATH=$(npm root -g) node render-anim.js <post dir> <frames dir> [fps=25] [seconds=5]
// Animations are paused and seeked, so every frame is exact (no timing jitter).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [dir, outDir, fps = 25, secs = 5] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  await page.goto('file://' + path.resolve(dir, 'post.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const n = await page.$$eval('.s', e => e.length);
  for (let i = 0; i < n; i++) {
    const out = await page.evaluate(i => {
      const ss = [...document.querySelectorAll('.s')];
      ss.forEach((s, j) => (s.style.display = j === i ? 'block' : 'none'));
      return ss[i].dataset.out;
    }, i);
    await page.waitForTimeout(150);
    const target = path.join(outDir, out);
    fs.mkdirSync(target, { recursive: true });
    const total = Math.round(fps * secs);
    for (let f = 0; f < total; f++) {
      await page.evaluate(t => document.getAnimations().forEach(a => { a.pause(); a.currentTime = t; }), (f / fps) * 1000);
      await page.screenshot({ path: path.join(target, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    }
    console.log(out, total);
  }
  await browser.close();
})();
