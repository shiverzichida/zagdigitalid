const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../public/instagram-templates');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function getBase64(filePath) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (!fs.existsSync(fullPath)) return '';
  const ext = path.extname(fullPath).replace('.', '');
  const mime = ext === 'png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(fullPath).toString('base64')}`;
}

const logoB64 = getBase64('public/zag-logo.jpg');
const westfitB64 = getBase64('public/portfolio/westfit.jpg');
const lintasB64 = getBase64('public/portfolio/lintasarmada.jpg');
const ransaB64 = getBase64('public/portfolio/ransa.jpg');
const bhumiB64 = getBase64('public/portfolio/bhumiselarasmitra.jpg');
const fightB64 = getBase64('public/portfolio/11fightcamp.jpg');

const templates = [
  {
    filename: 'post-1-westfit-iot.png',
    tag: 'STUDI KASUS IOT & SMART GYM',
    client: 'WESTFIT INDONESIA',
    headline: 'Otomasi Akses Gym 100% Keyless dengan Face ID Turnstile & Smart Locker IoT',
    url: 'westfitindonesia.com',
    screenshot: westfitB64,
    points: [
      { label: 'Face ID Turnstile Gate', desc: 'Eliminasi kecurangan pinjam kartu (membership fraud)' },
      { label: 'Smart Locker Keyless', desc: 'Buka-kunci loker dengan wajah, bebas risiko hilang kunci' },
      { label: 'Cloud Membership Sync', desc: 'Sinkronisasi status member aktif real-time 24/7' }
    ]
  },
  {
    filename: 'post-2-lintas-armada-logistics.png',
    tag: 'ENTERPRISE INFORMATION SYSTEM',
    client: 'PT LINTAS ARMADA LIMA SAMUDERA',
    headline: 'Sistem Operasional Logistik Maritim, Tracking Kapal & Cetak Bill of Lading Otomatis',
    url: 'lintasarmadalimasamudera.com',
    screenshot: lintasB64,
    points: [
      { label: 'Digital Bill of Lading', desc: 'Penerbitan dokumen resi kapal internasional anti-duplikasi' },
      { label: 'Auto-Invoice Generator', desc: 'Hitung tarif muatan, PPh/PPN, dan cetak PDF resmi seketika' },
      { label: 'Container Tracking Real-Time', desc: 'Monitoring jadwal sandar & kontainer tanpa repot telepon' }
    ]
  },
  {
    filename: 'post-3-ransa-niaga-export.png',
    tag: 'HIGH-CONVERTING B2B WEBSITE',
    client: 'PT RANSA NIAGA INTERNASIONAL',
    headline: 'Website Ekspor Komoditas Global dengan Skor Google PageSpeed 100/100',
    url: 'ransa.id',
    screenshot: ransaB64,
    points: [
      { label: 'Ultra Fast Jamstack', desc: 'Halaman terbuka di bawah 1 detik, bebas loading lambat' },
      { label: 'Lead Generation B2B', desc: 'Form inquiry terhubung langsung ke sales ekspor WhatsApp' },
      { label: '100% Hak Milik Kode', desc: 'Tanpa biaya sewa platform tahunan yang mengikat' }
    ]
  },
  {
    filename: 'post-4-bhumi-selaras-forwarding.png',
    tag: 'CUSTOM CORPORATE PORTAL',
    client: 'PT BHUMI SELARAS MITRA',
    headline: 'Portal Logistik & Custom Clearance Terpadu untuk Efisiensi Bisnis Forwarding',
    url: 'bhumiselarasmitra.my.id',
    screenshot: bhumiB64,
    points: [
      { label: 'Sistem Katalog Jasa Terpadu', desc: 'Struktur informasi logistik laut & darat yang terpercaya' },
      { label: 'Integrasi HRIS Operasional', desc: 'Manajemen perizinan cuti & absensi staf lapangan' },
      { label: 'Keamanan Data Cloud SSL', desc: 'Proteksi server cloud tangguh tanpa celah malware' }
    ]
  },
  {
    filename: 'post-5-11fightcamp-combat.png',
    tag: 'SPORTS & COMBAT ACADEMY',
    client: '11 FIGHT CAMP INDONESIA',
    headline: 'Website Gym Beladiri Modern: Jadwal Kelas Real-Time & Pendaftaran Member',
    url: '11fightcamp.vercel.app',
    screenshot: fightB64,
    points: [
      { label: 'Jadwal Latihan Interaktif', desc: 'Boxing, Muay Thai & BJJ terupdate langsung di browser' },
      { label: 'Mobile First Conversion', desc: 'Navigasi cepat dan tombol booking kelas via WhatsApp' },
      { label: 'Representasi Atletik Modern', desc: 'Branding visual tangguh sesuai standar dojo internasional' }
    ]
  }
];

function generateHtml(item) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1080px;
      height: 1350px;
      background: #080d1a;
      font-family: 'Plus Jakarta Sans', sans-serif;
      color: #f8fafc;
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 64px 72px;
    }
    
    .glow-1 {
      position: absolute;
      top: -120px;
      right: -100px;
      width: 650px;
      height: 650px;
      background: radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(56, 189, 248, 0.12) 50%, transparent 70%);
      filter: blur(60px);
      border-radius: 50%;
      pointer-events: none;
    }
    .glow-2 {
      position: absolute;
      bottom: -150px;
      left: -120px;
      width: 700px;
      height: 700px;
      background: radial-gradient(circle, rgba(30, 58, 138, 0.35) 0%, rgba(56, 189, 248, 0.15) 50%, transparent 75%);
      filter: blur(70px);
      border-radius: 50%;
      pointer-events: none;
    }
    .wave-line {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0; left: 0;
      background-image: 
        radial-gradient(rgba(56, 189, 248, 0.08) 1.5px, transparent 1.5px);
      background-size: 36px 36px;
      pointer-events: none;
      opacity: 0.7;
    }

    /* Header */
    .header {
      position: relative;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand-wrap {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .logo-box {
      width: 68px;
      height: 68px;
      border-radius: 20px;
      overflow: hidden;
      border: 2px solid rgba(56, 189, 248, 0.4);
      box-shadow: 0 10px 25px rgba(37, 99, 235, 0.35);
    }
    .logo-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .brand-text h1 {
      font-size: 26px;
      font-weight: 900;
      letter-spacing: -0.5px;
      color: #ffffff;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .brand-text h1 span { color: #38bdf8; }
    .brand-text p {
      font-size: 13px;
      color: #94a3b8;
      font-family: 'JetBrains Mono', monospace;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin-top: 2px;
    }
    .badge-tag {
      padding: 10px 22px;
      border-radius: 9999px;
      background: rgba(14, 30, 64, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.4);
      color: #7dd3fc;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      font-family: 'JetBrains Mono', monospace;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    /* Main Content */
    .content-area {
      position: relative;
      z-index: 10;
      margin-top: 36px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .client-kicker {
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 700;
      color: #38bdf8;
      letter-spacing: 2px;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .client-kicker::before {
      content: '';
      width: 24px;
      height: 3px;
      background: #38bdf8;
      border-radius: 2px;
    }
    .title-headline {
      font-size: 40px;
      font-weight: 900;
      line-height: 1.25;
      color: #ffffff;
      letter-spacing: -1px;
    }

    /* Browser Window Mockup */
    .mockup-window {
      border-radius: 24px;
      background: #0b1329;
      border: 1.5px solid rgba(56, 189, 248, 0.3);
      overflow: hidden;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(37, 99, 235, 0.15);
      margin-top: 8px;
    }
    .window-header {
      background: #070e20;
      padding: 14px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .dots {
      display: flex;
      gap: 8px;
    }
    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .dot-red { background: #ef4444; }
    .dot-yellow { background: #f59e0b; }
    .dot-green { background: #10b981; }
    .window-url {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      color: #94a3b8;
      padding: 5px 20px;
      border-radius: 8px;
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.06);
    }
    .live-indicator {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #34d399;
      background: rgba(6, 78, 59, 0.5);
      border: 1px solid rgba(16, 185, 129, 0.4);
      padding: 4px 10px;
      border-radius: 6px;
      font-weight: 700;
    }
    .screenshot-box {
      width: 100%;
      height: 440px;
      overflow: hidden;
      position: relative;
    }
    .screenshot-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
    }

    /* Key Points Feature Cards */
    .features-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-top: 8px;
    }
    .feature-card {
      background: rgba(11, 20, 44, 0.7);
      border: 1px solid rgba(56, 189, 248, 0.25);
      border-radius: 18px;
      padding: 18px 20px;
      backdrop-filter: blur(12px);
    }
    .feature-title {
      font-size: 15px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .feature-title::before {
      content: '✓';
      color: #38bdf8;
      font-weight: 900;
      font-size: 14px;
    }
    .feature-desc {
      font-size: 12px;
      color: #94a3b8;
      line-height: 1.4;
    }

    /* Footer Banner */
    .footer {
      position: relative;
      z-index: 10;
      margin-top: 36px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .footer-cta {
      display: flex;
      flex-direction: column;
    }
    .cta-label {
      font-size: 12px;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      font-family: 'JetBrains Mono', monospace;
      margin-bottom: 4px;
    }
    .cta-val {
      font-size: 18px;
      font-weight: 800;
      color: #38bdf8;
    }
    .footer-pill {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 28px;
      border-radius: 16px;
      background: linear-gradient(135deg, #2563eb, #38bdf8);
      color: #ffffff;
      font-weight: 800;
      font-size: 15px;
      box-shadow: 0 10px 25px rgba(37, 99, 235, 0.4);
    }
  </style>
</head>
<body>
  <div class="glow-1"></div>
  <div class="glow-2"></div>
  <div class="wave-line"></div>

  <!-- Header -->
  <div class="header">
    <div class="brand-wrap">
      <div class="logo-box">
        <img src="${logoB64}" alt="ZAG Digital Logo">
      </div>
      <div class="brand-text">
        <h1>ZAG<span>.</span>DIGITAL</h1>
        <p>Software & Systems ID</p>
      </div>
    </div>
    <div class="badge-tag">${item.tag}</div>
  </div>

  <!-- Content & Showcase Area -->
  <div class="content-area">
    <div class="client-kicker">${item.client}</div>
    <div class="title-headline">${item.headline}</div>

    <!-- Window Mockup -->
    <div class="mockup-window">
      <div class="window-header">
        <div class="dots">
          <div class="dot dot-red"></div>
          <div class="dot dot-yellow"></div>
          <div class="dot dot-green"></div>
        </div>
        <div class="window-url">https://${item.url}</div>
        <div class="live-indicator">● LIVE PRODUCTION</div>
      </div>
      <div class="screenshot-box">
        <img src="${item.screenshot}" alt="${item.client}">
      </div>
    </div>

    <!-- Features Points -->
    <div class="features-grid">
      ${item.points.map(p => `
        <div class="feature-card">
          <div class="feature-title">${p.label}</div>
          <div class="feature-desc">${p.desc}</div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Footer -->
  <div class="footer">
    <div class="footer-cta">
      <div class="cta-label">Butuh Sistem Seperti Ini?</div>
      <div class="cta-val">DM Instagram @zagdigital.id</div>
    </div>
    <div class="footer-pill">
      <span>Konsultasi Gratis</span>
      <span>→</span>
    </div>
  </div>
</body>
</html>`;
}

(async () => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });

  for (const t of templates) {
    const html = generateHtml(t);
    await page.setContent(html, { waitUntil: 'domcontentloaded', timeout: 30000 });
    // Brief sleep to let any font or asset paint
    await new Promise(r => setTimeout(r, 800));
    const outPath = path.join(outputDir, t.filename);
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`Rendered: ${t.filename}`);
  }

  await browser.close();
  console.log('All 5 Instagram post templates rendered successfully!');
})();
