// Renders the jobs written by build.py: one PDF page and one PNG thumbnail per diagram.
// Usage: node render.js jobs.json   (requires Playwright with Chromium)
const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  for (const j of jobs) {
    // PDF: the print layout page
    await page.goto('file://' + j.page);
    await page.pdf({ path: j.pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
    // Thumbnail: the bare drawing, centered on white at 4:3
    const svg = fs.readFileSync(j.svg, 'utf8');
    await page.setContent(`<html><body style="margin:0;background:#fff;display:flex;align-items:center;justify-content:center;width:640px;height:480px">
      ${svg.replace('width="800" height="600"', 'width="640" height="480"')}</body></html>`);
    await page.screenshot({ path: j.png, clip: { x: 0, y: 0, width: 640, height: 480 } });
    console.log('rendered', j.id);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
