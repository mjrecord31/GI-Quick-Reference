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
    // Crop the drawing to its own content (plus a small margin) so it fills the page.
    // The cropped SVG is written back, so the thumbnail and the SVG file match the PDF.
    const cropped = await page.evaluate(() => {
      const svg = document.querySelector('.fig svg');
      const bg = svg.querySelector(':scope > rect');
      bg.remove();
      const b = svg.getBBox(), pad = 12;
      const vb = [b.x - pad, b.y - pad, b.width + 2 * pad, b.height + 2 * pad].map(v => Math.round(v * 10) / 10);
      bg.setAttribute('x', vb[0]); bg.setAttribute('y', vb[1]); bg.setAttribute('width', vb[2]); bg.setAttribute('height', vb[3]);
      svg.insertBefore(bg, svg.querySelector('title').nextSibling);   // white page behind the drawing
      svg.setAttribute('viewBox', vb.join(' '));
      svg.setAttribute('width', vb[2]); svg.setAttribute('height', vb[3]);
      return svg.outerHTML;
    });
    fs.writeFileSync(j.svg, cropped);
    await page.pdf({ path: j.pdf, format: 'Letter', printBackground: true, preferCSSPageSize: true });
    // Thumbnail: the bare drawing, centered on white at 4:3
    const svg = cropped;
    await page.setContent(`<html><body style="margin:0;background:#fff;display:flex;align-items:center;justify-content:center;width:640px;height:480px">
      ${svg.replace(/ width="[\d.]+" height="[\d.]+"/, ' width="640" height="480"')}</body></html>`);
    await page.screenshot({ path: j.png, clip: { x: 0, y: 0, width: 640, height: 480 } });
    console.log('rendered', j.id);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
