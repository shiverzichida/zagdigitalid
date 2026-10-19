const puppeteer = require('puppeteer-core');
const fs = require('fs');
const https = require('https');

(async () => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 3 });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  await page.goto('https://www.instagram.com/zagdigital.id/', { waitUntil: 'networkidle2', timeout: 30000 });

  const pfpElement = await page.$('header img');
  if (pfpElement) {
    await pfpElement.screenshot({ path: 'public/zag-logo.png' });
    console.log('Saved ultra high-res public/zag-logo.png');
  }

  // Also download the direct 150x150 source as fallback
  const imgSrc = await page.evaluate(() => {
    const img = document.querySelector('header img');
    return img ? img.src : null;
  });

  if (imgSrc) {
    const file = fs.createWriteStream('public/zag-logo-direct.jpg');
    https.get(imgSrc, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Saved public/zag-logo-direct.jpg');
      });
    });
  }

  await browser.close();
})();
