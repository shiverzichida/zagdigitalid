const puppeteer = require('puppeteer-core');
const fs = require('fs');

(async () => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  const imgBase64 = fs.readFileSync('public/zag-logo-direct.jpg').toString('base64');
  await page.setContent(`
    <html><body>
      <img id="img" src="data:image/jpeg;base64,${imgBase64}" />
      <canvas id="cv"></canvas>
    </body></html>
  `);

  const colors = await page.evaluate(() => {
    const img = document.getElementById('img');
    const cv = document.getElementById('cv');
    cv.width = img.naturalWidth || 150;
    cv.height = img.naturalHeight || 150;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    const colorMap = {};
    for (let i = 0; i < data.length; i += 4) {
      const r = Math.min(255, Math.round(data[i] / 12) * 12);
      const g = Math.min(255, Math.round(data[i+1] / 12) * 12);
      const b = Math.min(255, Math.round(data[i+2] / 12) * 12);
      const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
      colorMap[hex] = (colorMap[hex] || 0) + 1;
    }
    return Object.entries(colorMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15);
  });

  console.log('Dominant colors:', JSON.stringify(colors, null, 2));
  await browser.close();
})();
