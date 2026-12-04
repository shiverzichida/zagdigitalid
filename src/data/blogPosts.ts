export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishDate: string;
  isoDate: string;
  author: {
    name: string;
    role: string;
  };
  tags: string[];
  gradient: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'panduan-memilih-jasa-pembuatan-website-software-house-indonesia',
    title: 'Panduan Memilih Jasa Pembuatan Website & Software House di Indonesia: 7 Hal Wajib Sebelum Kontrak',
    excerpt: 'Jangan tergiur harga murah tapi berujung template bajakan dan source code dikunci. Simak panduan lengkap memilih software house terpercaya di Indonesia.',
    category: 'Web Development & Tips',
    readTime: '6 min baca',
    publishDate: '6 Oktober 2026',
    isoDate: '2026-10-06T08:00:00+07:00',
    author: {
      name: 'Tim Engineering ZAG Digital',
      role: 'Tech Consultant & Architect'
    },
    tags: ['Software House Indonesia', 'Jasa Pembuatan Website', 'Tips IT', 'Company Profile'],
    gradient: 'from-cyan-500/20 via-blue-500/10 to-indigo-500/20',
    content: `
Mencari jasa pembuatan website atau software house di Indonesia sekilas tampak mudah karena ribuan tawaran berseliweran di media sosial dan Google. Namun, bagi pemilik bisnis, memilih vendor IT adalah keputusan strategis yang menentukan kelancaran operasional perusahaan hingga bertahun-tahun ke depan.

Banyak klien yang datang ke **ZAG Digital** setelah mengalami pengalaman buruk: website lambat dibuka, sering disusupi malware judi online akibat plugin WordPress bajakan, hingga yang paling fatal—**source code dan akses hosting ditahan** oleh oknum freelancer saat kontrak selesai.

Agar Anda terhindar dari kerugian biaya dan reputasi bisnis, berikut 7 hal krusial yang wajib Anda pastikan sebelum menandatangani kontrak kerja sama:

---

### 1. Kepemilikan 100% Hak Milik Source Code (Full Source Code Ownership)
Banyak agensi murah menggunakan sistem sewa (*subscription model*) terselubung. Saat Anda ingin berpindah hosting atau mengembangkan fitur baru di masa depan, mereka menolak memberikan source code atau meminta biaya tebusan yang tidak masuk akal.

> **Standar ZAG Digital:** Setiap proyek yang kami kerjakan memberikan 100% hak milik source code ke klien lengkap dengan repository Git resmi dan kredensial hosting tanpa biaya royalti tersembunyi.

---

### 2. Teknologi Modern vs Template Usang
Tanyakan secara spesifik teknologi apa yang akan digunakan. Apakah mereka hanya memasang template tema gratisan, atau menggunakan framework modern seperti **Astro, React, Next.js, dan Tailwind CSS**?
- **Kekurangan template lama:** Penuh file CSS/JS sampah, rentan disusupi hacker, dan nilai skor Google PageSpeed rendah (< 40/100).
- **Keunggulan arsitektur modern:** Arsitektur statis (*JAMstack*) membuat website Anda tidak bisa dibobol database injection, memuat halaman instan di bawah 1 detik, dan memuaskan algoritma Google Core Web Vitals.

---

### 3. Portofolio Nyata yang Masih Aktif di Internet
Jangan percaya tangkapan layar desain (*mockup*) saja. Mintalah tautan (*live link*) website klien yang sudah pernah mereka bangun dan uji langsung di browser smartphone Anda. Perhatikan:
- Apakah tampilan di HP responsif dan rapi?
- Apakah tombol hubungi WhatsApp dan form pesan berfungsi normal?
- Apakah halaman dimuat dengan cepat di jaringan seluler?

---

### 4. Transparansi Skema Pembayaran & Dokumen Kontrak Resmi
Software house terpercaya beroperasi dengan entitas badan usaha yang jelas (seperti CV atau PT resmi) serta menyediakan:
- Surat Penawaran Resmi (*Proposal of Work*) dengan rincian fitur terukur.
- Invoice resmi dengan stempel legal.
- Termin pembayaran bertahap (misalnya DP 30%–50%, termin pengembangan, dan pelunasan setelah revisi disetujui).

---

### 5. Jaminan Garansi Bug & Maintenance Pasca Rilis
Peluncuran website (*go-live*) bukanlah akhir dari proyek. Pastikan kontrak mencakup masa garansi perbaikan bug secara gratis minimal 30 hari pertama. Garansi ini melindungi Anda apabila ditemukan kendala teknis setelah sistem digunakan oleh audiens luas.

---

### 6. Kejelasan Biaya Perpanjangan Domain & Server Tahunan
Hindari jebakan biaya perpanjangan tak wajar di tahun kedua. Pastikan rincian biaya domain (.com, .id, .co.id) serta spesifikasi server (Vercel, AWS, VPS Cloud) dijelaskan di awal agar arus kas bisnis Anda tetap terukur.

---

### 7. Kecepatan Respon dan Komunikasi Konsultasi
Teknologi hanyalah alat; komunikasi yang transparan adalah kunci keberhasilan sistem. Vendor yang baik tidak hanya mendengarkan keinginan Anda secara mentah, tetapi juga memberikan saran arsitektur terbaik agar investasi IT Anda benar-benar menghasilkan omzet dan efisiensi kerja.

---

### Kesimpulan & Solusi untuk Bisnis Anda
Membangun aset digital profesional tidak harus mahal dan membingungkan jika Anda bermitra dengan tim yang tepat. Di **ZAG Digital**, kami mengutamakan transparansi, kecepatan performa kelas dunia, dan proteksi hak cipta klien sepenuhnya.

Tertarik mendiskusikan kebutuhan sistem atau website perusahaan Anda? **Tim konsultan kami siap memberikan sesi konsultasi gratis dan rancangan estimasi anggaran yang transparan.**
    `
  },
  {
    slug: 'integrasi-face-id-turnstile-gate-smart-locker-iot-gym',
    title: 'Smart Gym Automation: Solusi Integrasi Face ID Turnstile Gate & Smart Locker IoT Modern',
    excerpt: 'Pelajari bagaimana implementasi Face Recognition Turnstile dan Smart Locker Keyless di WestFit Indonesia mengeliminasi fraud member dan memangkas biaya operasional.',
    category: 'IoT & Hardware Automation',
    readTime: '7 min baca',
    publishDate: '6 Oktober 2026',
    isoDate: '2026-10-06T08:00:00+07:00',
    author: {
      name: 'Tim Engineering ZAG Digital',
      role: 'IoT & Embedded Specialist'
    },
    tags: ['IoT Turnstile Gate', 'Face ID Gym', 'Smart Locker Keyless', 'WestFit Indonesia', 'Otomasi Gym'],
    gradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    content: `
Industri kebugaran (*fitness centre*) dan gym modern di Indonesia tengah mengalami transformasi besar. Pengelolaan operasional yang masih mengandalkan kartu fisik (*RFID card*) dan kunci gembok loker konvensional kini menjadi beban besar bagi pemilik bisnis (*gym owner*).

Masalah klasik yang sering dialami pengelola gym antara lain:
1. **Kecurangan Pinjam Kartu (*Membership Fraud*):** Member aktif meminjamkan kartu fisik ke teman atau keluarganya untuk masuk gratis, merugikan pendapatan gym hingga puluhan juta rupiah per bulan.
2. **Kunci Loker Fisik Hilang atau Tertinggal:** Resepsionis sering direpotkan oleh member yang kehilangan kunci loker, memaksa pembongkaran paksa atau biaya penggantian kunci yang tidak efisien.
3. **Antrean di Jam Sibuk (*Peak Hours*):** Staf resepsionis kewalahan memverifikasi keanggotaan satu per satu secara manual saat jam pulang kantor.

Menjawab tantangan tersebut, **ZAG Digital** merancang dan mengimplementasikan sistem otomasi terpadu: **Face ID Turnstile Gate & Smart Locker IoT System** pada proyek unggulan kami di **WestFit Indonesia**.

---

### Cara Kerja Arsitektur Turnstile Gate Face ID
Sistem gerbang putar (*turnstile gate*) ZAG Digital terintegrasi langsung dengan kamera pengenal wajah berakurasi tinggi (*deep-learning face recognition terminal*) dan server keanggotaan berbasis cloud:

1. **Pendaftaran Wajah Instan (*Zero Friction Onboarding*):** Wajah member didaftarkan sekali di sistem saat registrasi keanggotaan.
2. **Autentikasi di Bawah 0,3 Detik:** Member cukup berdiri di depan sensor kamera gerbang. Algoritma biometrik langsung memvalidasi masa aktif paket member.
3. **Pencegahan Fraud 100%:** Karena wajah manusia tidak dapat dipinjamkan, sistem secara otomatis menolak akses jika keanggotaan kadaluarsa atau wajah tidak terdaftar.
4. **Anti-Tailgating Sensor:** Sensor inframerah pada gate memastikan hanya satu orang yang dapat melintas untuk setiap satu kali validasi wajah.

---

### Solusi Smart Locker IoT Keyless (Tanpa Kunci Fisik)
Menghilangkan kunci logam konvensional adalah langkah terbesar dalam menciptakan pengalaman pelanggan bintang lima:

- **Akses Wajah Terpusat:** Member yang sama dapat membuka loker penyimpanan barang menggunakan wajah yang sudah terdaftar di pintu masuk.
- **Auto-Allocation Locker:** Sistem server secara cerdas mengarahkan member ke loker yang kosong dan menguncinya secara otomatis dengan solenoid lock bertegangan aman (12V DC).
- **Log Audit & Keamanan Maksimal:** Setiap riwayat pembukaan loker tercatat di server *real-time* lengkap dengan waktu dan ID member, meminimalkan risiko pencurian barang berharga.

---

### Keuntungan Bisnis Nyata bagi Pemilik Gym & Fasilitas
Implementasi otomasi IoT ZAG Digital di fasilitas seperti WestFit memberikan dampak terukur bagi manajemen:
- **Penghematan Biaya Staf Resepsionis:** Operasional check-in berjalan 100% otomatis tanpa perlu penjaga gerbang manual.
- **Peningkatan Pendapatan Membership:** Penghapusan fraud member mendorong pengunjung baru untuk mendaftar paket resmi mereka sendiri.
- **Pencitraan Brand Premium & Modern:** Member merasa bangga berolahraga di gym yang mengusung teknologi modern sekelas fasilitas internasional.
- **Operasional Siap 24 Jam:** Membuka peluang gym beroperasi 24/7 tanpa lonjakan biaya gaji operator jaga malam.

---

### Konsultasikan Kebutuhan Hardware & IoT Anda
ZAG Digital tidak hanya menyediakan perangkat lunak (*software*), tetapi juga mengintegrasikan mikrokontroler hardware, sensor gate, wiring solenoid, hingga dashboard admin berbasis web yang mudah digunakan staf Anda.

Ingin menghadirkan sistem otomasi Face ID Turnstile atau Smart Locker untuk gym, kantor, atau gedung Anda? **Hubungi tim ahli ZAG Digital sekarang untuk survei kebutuhan dan demo sistem.**
    `
  },
  {
    slug: 'sistem-informasi-logistik-bill-of-lading-invoice-kustom',
    title: 'Efisiensi Bisnis Logistik & Freight Forwarding dengan Sistem Informasi Bill of Lading & Invoice Kustom',
    excerpt: 'Bagaimana platform logistik terpusat menggantikan spreadsheet manual, mempercepat validasi dokumen kapal, dan mencegah kebocoran invoice operasional.',
    category: 'Enterprise Systems',
    readTime: '5 min baca',
    publishDate: '6 Oktober 2026',
    isoDate: '2026-10-06T08:00:00+07:00',
    author: {
      name: 'Tim Engineering ZAG Digital',
      role: 'Enterprise Systems Architect'
    },
    tags: ['Sistem Informasi Logistik', 'Bill of Lading System', 'Software ERP Kustom', 'PT Lintas Armada', 'PT Bhumi Selaras'],
    gradient: 'from-blue-500/20 via-indigo-500/10 to-violet-500/20',
    content: `
Bisnis logistik, ekspedisi laut, dan freight forwarding di Indonesia memiliki dinamika operasional yang sangat kompleks. Ribuan ton muatan kargo, jadwal sandar kapal (*vessel schedule*), manifes pelabuhan, hingga ratusan lembar dokumen **Bill of Lading (B/L)** harus divalidasi dengan tingkat akurasi 100%.

Sayangnya, masih banyak perusahaan logistik yang mengandalkan file Microsoft Excel atau spreadsheet terpisah-pisah untuk mencatat muatan kontainer dan tagihan (*billing*). Pola kerja manual ini memicu sejumlah masalah kritis:
- **Duplikasi Nomor B/L & Kontainer:** Kesalahan input manual yang berakibat denda pelabuhan atau perselisihan klaim muatan.
- **Keterlambatan Penerbitan Invoice:** Staf keuangan membutuhkan waktu berhari-hari hanya untuk mencocokkan nota timbang (*tally sheet*) dengan tarif pengiriman.
- **Kehilangan Riwayat Data (*Audit Trail*):** Ketika file spreadsheet terhapus atau tertimpa oleh staf lain, perusahaan kehilangan arsip riwayat pengiriman bernilai miliaran rupiah.

---

### Solusi Studi Kasus: Portofolio ZAG Digital di Industri Logistik & Maritim
ZAG Digital telah dipercaya membangun sistem enterprise untuk pemain industri logistik nasional, di antaranya **PT Lintas Armada Lima Samudera** dan **PT Bhumi Selaras Mitra**.

Berikut modul utama yang kami kembangkan untuk menjawab tantangan tersebut:

#### 1. Modul Digital Bill of Lading (B/L Management)
Sistem memungkinkan staf operasional memasukkan data Shipper, Consignee, Notify Party, Nomor Kontainer, Seal Number, dan Gross Weight ke dalam satu form cerdas.
- Dilengkapi fitur auto-generate PDF Bill of Lading resmi berstandar maritim internasional.
- Proteksi nomor unik untuk mencegah duplikasi penerbitan nomor resi kapal.

#### 2. Penagihan Terpadu (Automated Invoicing & Tax Calculation)
Setelah status kapal tiba atau muatan dibongkar, sistem otomatis mengonversi data B/L menjadi dokumen Invoice tagihan, lengkap dengan rincian biaya tambat labuh, freight charge, dan perhitungan PPh/PPN yang sesuai regulasi pajak Indonesia.

#### 3. Real-Time Tracking Status Kargo
Klien atau agen pengirim dapat memantau pergerakan kontainer dan posisi kapal secara real-time langsung melalui dashboard web, mengurangi beban panggilan telepon staf customer service hingga lebih dari 60%.

#### 4. Modul Internal HRIS & Pengajuan Cuti Staf Operasional
Mengelola staf operasional dan awak lapangan menjadi lebih teratur dengan sistem absensi dan pengajuan cuti digital berbasis persetujuan (*approval chain* multi-level) yang terintegrasi langsung dengan kalender operasional kapal.

---

### Mengapa Perangkat Lunak Kustom Jauh Lebih Efisien Dibanding Aplikasi SaaS Generik?
Aplikasi akuntansi atau ERP umum di pasaran sering kali tidak memiliki pemahaman tentang istilah maritim seperti *Detention, Demurrage, TEUs, Manifest*, atau *Container Seal*. 

Dengan sistem informasi kustom buatan ZAG Digital:
1. **Fitur 100% Menyesuaikan SOP Perusahaan Anda:** Anda tidak perlu mengubah cara kerja tim Anda demi menyesuaikan software yang kaku.
2. **Tanpa Biaya Lisensi Per Pengguna (No Per-User Subscription):** Anda bebas mendaftarkan 10, 50, atau 500 karyawan tanpa kenaikan biaya bulanan yang membengkak.
3. **Keamanan Data Terpusat:** Database tersimpan di server cloud milik perusahaan Anda sendiri dengan enkripsi data dan backup harian otomatis.

---

### Siap Mendigitalkan Operasional Bisnis Anda?
ZAG Digital memiliki pengalaman terbukti dalam rekayasa sistem informasi logistik, manufaktur, dan distribusi. **Jadwalkan sesi diskusi kebutuhan sistem perusahaan Anda bersama tim konsultan ZAG Digital.**
    `
  },
  {
    slug: 'keunggulan-website-cepat-astro-jamstack-seo-google',
    title: 'Mengapa Website Cepat (Astro & Jamstack) Jauh Lebih Unggul untuk Google SEO & Penjualan Dibanding WordPress Lambat',
    excerpt: 'Kecepatan loading bukan sekadar kenyamanan, melainkan penentu ranking 1 Google dan tingkat konversi penjualan. Temukan rahasia arsitektur web modern ZAG Digital.',
    category: 'Teknologi & SEO',
    readTime: '5 min baca',
    publishDate: '6 Oktober 2026',
    isoDate: '2026-10-06T08:00:00+07:00',
    author: {
      name: 'Tim Engineering ZAG Digital',
      role: 'Web Performance Architect'
    },
    tags: ['Astro JS', 'Jamstack', 'Google Core Web Vitals', 'Website Cepat', 'SEO Google'],
    gradient: 'from-amber-500/20 via-orange-500/10 to-red-500/20',
    content: `
Tahukah Anda bahwa **53% pengunjung web di smartphone akan langsung meninggalkan situs** jika halaman membutuhkan waktu lebih dari 3 detik untuk terbuka? (Sumber riset Google).

Dalam dunia pemasaran digital, setiap detik kelambatan loading website sama artinya dengan membuang anggaran iklan dan kehilangan calon pembeli potensial ke kompetitor.

Sebagai software house modern, **ZAG Digital** memilih menggunakan framework **Astro** dan arsitektur **JAMstack** sebagai fondasi utama website klien, bukan CMS WordPress konvensional yang sarat plugin lambat. Inilah alasan teknis dan bisnis di baliknya:

---

### 1. Algoritma Google Mengutamakan Core Web Vitals
Google secara resmi menjadikan **Core Web Vitals** sebagai sinyal utama pemeringkatan hasil pencarian (Search Ranking Factor). Parameter ini mencakup:
- **LCP (Largest Contentful Paint):** Seberapa cepat elemen konten utama tampil di layar HP.
- **INP (Interaction to Next Paint):** Seberapa responsif tombol saat diklik oleh pengunjung.
- **CLS (Cumulative Layout Shift):** Menghindari tata letak halaman yang bergeser tiba-tiba saat loading gambar.

Website yang dibangun dengan Astro secara konsisten mencetak skor sempurna **95–100 di Google PageSpeed Insights**, memberikan keunggulan SEO organik yang tidak bisa ditandingi website berbasis template lama.

---

### 2. Arsitektur "Zero JS by Default" dari Astro
Sebagian besar website modern memuat megabyte file JavaScript yang memperlambat browser HP murah. Astro menggunakan pendekatan unik bernama **Astro Islands**:
- Seluruh teks, gambar, dan tata letak dikompilasi menjadi berkas HTML statis murni yang super ringan.
- Komponen interaktif (seperti form kalkulator atau slider portofolio) hanya dimuat saat diperlukan (*lazy-hydration*).
- Hasilnya: konsumsi data internet pengguna sangat hemat dan halaman terbuka secara instan bahkan di sinyal seluler yang lemah.

---

### 3. Kebal Terhadap Serangan Hacker & Injeksi Malware
Lebih dari 90% website yang disusupi malware dan redirect judi online adalah website berbasis CMS lawas dengan puluhan plugin yang tidak pernah diperbarui.

Dengan arsitektur statis JAMstack di ZAG Digital:
- Tidak ada server database MySQL publik yang dapat diinjeksi (*SQL Injection*).
- File website dideploy ke jaringan global CDN Edge (seperti Vercel atau Cloudflare) yang memiliki proteksi DDoS kelas perbankan.
- Website Anda tetap online 99.99% tanpa risiko server down mendadak.

---

### 4. Biaya Infrastruktur Server yang Jauh Lebih Hemat (Bahkan Gratis)
Website WordPress dengan ribuan pengunjung biasanya membutuhkan sewa VPS mahal (jutaan rupiah per tahun) agar server tidak mengalami *error 504 Gateway Timeout*.

Sebaliknya, website statis dapat di-hosting pada infrastruktur modern dengan biaya bulanan Rp 0 (nol rupiah) karena tidak memerlukan resource CPU server yang rakus daya. Ini menghemat biaya operasional tahunan perusahaan Anda hingga jutaan rupiah.

---

### Perbandingan Ringkas: Astro JAMstack vs WordPress Tradisional

| Parameter | Arsitektur ZAG Digital (Astro) | WordPress Tradisional |
| :--- | :--- | :--- |
| **Kecepatan Loading** | Sangat Cepat (< 1 Detik) | Sering Lambat (3–7 Detik) |
| **Skor Google PageSpeed** | 95–100 (Hijau Sempurna) | Biasanya 30–60 (Merah/Oranye) |
| **Keamanan Sistem** | Sangat Aman (Tanpa Database Publik) | Rentan Plugin Berlubang Malware |
| **Biaya Server Tahunan** | Sangat Hemat / Nol Rupiah | Membutuhkan VPS/Hosting Mahal |
| **Konversi Penjualan** | Maksimal (Pengunjung Tidak Kabur) | Banyak Pembeli Kabur Karena Lemot |

---

### Buat Website Perusahaan yang Cepat & Siap Menghasilkan Prospek
Website bukan sekadar brosur online yang pasif; website adalah tenaga penjual otomatis 24 jam yang merepresentasikan kredibilitas bisnis Anda di mata klien dan Google.

**Ingin menguji kecepatan website bisnis Anda saat ini atau berencana membuat website baru berstandar kelas dunia? Konsultasikan bersama ZAG Digital sekarang!**
    `
  },
  {
    slug: 'panduan-pengadaan-laptop-chromebook-lab-anbk-siplah-pontianak',
    title: 'Panduan Pengadaan Laptop, Chromebook & Lab ANBK via SIPLah di Kota Pontianak',
    excerpt: 'Checklist teknis bagi sekolah di Pontianak dan Kalimantan Barat sebelum belanja Chromebook, PC All-in-One, MikroTik, dan UPS melalui SIPLah TokoLadang.',
    category: 'Pengadaan SIPLah',
    readTime: '5 min baca',
    publishDate: '5 Desember 2026',
    isoDate: '2026-12-05T08:00:00+07:00',
    author: {
      name: 'Tim Pengadaan ZAG Digital',
      role: 'SIPLah & School Infrastructure Specialist'
    },
    tags: ['SIPLah Pontianak', 'Lab ANBK', 'Chromebook Sekolah', 'Dana BOSP'],
    gradient: 'from-blue-600/20 via-sky-500/10 to-indigo-500/20',
    content: `
Menjelang pelaksanaan Asesmen Nasional Berbasis Komputer (ANBK), banyak sekolah di **Kota Pontianak** dan **Kabupaten Kubu Raya** mempersiapkan peremajaan laboratorium komputer menggunakan anggaran Dana BOSP melalui **SIPLah TokoLadang**.

Agar pengadaan berjalan lancar tanpa kendala teknis saat hari ujian maupun saat pemeriksaan SPJ, perhatikan 4 komponen penting berikut:

---

### 1. Pilih Perangkat Klien yang Tepat: Chromebook atau PC All-in-One
- **Chromebook (11.6 inci, RAM 4GB):** Hemat daya, booting cepat, dan sangat praktis untuk ruang kelas atau lab ANBK yang membutuhkan mobilitas tinggi.
- **PC All-in-One (23.8 inci Core i3, SSD 512GB):** Cocok untuk laboratorium komputer permanen sekaligus pekerjaan administrasi tata usaha.

Anda dapat melihat perbandingan harga pasar Pontianak beserta rincian pajaknya di halaman [Katalog Produk SIPLah ZAG Digital](/product).

---

### 2. Jangan Lupakan Router MikroTik, Switch Gigabit & UPS 1200VA
Ujian online sering terganggu bukan karena laptop rusak, melainkan karena **jaringan Wi-Fi penuh** atau **listrik padam mendadak**. Pastikan pengadaan lab juga menyertakan:
- **Router MikroTik hEX & Access Point Dual-Band:** Membagi bandwidth khusus untuk jaringan ujian agar tidak terganggu perangkat lain.
- **UPS 1200VA:** Memberikan cadangan daya bagi server proktor, router, dan komputer utama saat listrik padam.

---

### 3. Gunakan Paket Bundling Siap RKAS
Untuk mempermudah bendahara sekolah, tersedia [Paket Bundling Lab ANBK di halaman /product](/product) yang sudah menggabungkan unit Chromebook, jaringan, UPS, dan jasa instalasi teknisi lokal di Pontianak.

---

### 4. Siapkan Simulasi RAB Sebelum Checkout
Sebelum mengajukan persetujuan Kepala Sekolah, gunakan fitur **Simulasi RAB** di katalog kami untuk menghitung subtotal termasuk PPN 12% dan mencetak **Surat Penawaran Harga PDF** secara langsung. Baca juga ringkasan layanan kami di halaman [Penyedia SIPLah Pontianak](/siplah-pontianak).
    `
  },
  {
    slug: 'cara-hitung-dpp-nilai-lain-ppn-12-persen-belanja-siplah-tokoladang',
    title: 'Cara Hitung DPP Nilai Lain, PPN 12% & DPP PPh Belanja SIPLah TokoLadang untuk Bendahara BOS',
    excerpt: 'Penjelasan praktis cara membaca rincian DPP Nilai Lain, PPN 12%, dan DPP PPh pada harga produk SIPLah TokoLadang agar pencatatan SPJ Dana BOSP lebih akurat.',
    category: 'Pengadaan SIPLah',
    readTime: '4 min baca',
    publishDate: '5 Desember 2026',
    isoDate: '2026-12-05T09:00:00+07:00',
    author: {
      name: 'Tim Pengadaan ZAG Digital',
      role: 'SIPLah & School Infrastructure Specialist'
    },
    tags: ['DPP Nilai Lain', 'PPN 12% SIPLah', 'Bendahara BOS', 'SIPLah TokoLadang'],
    gradient: 'from-sky-500/20 via-blue-600/10 to-cyan-500/20',
    content: `
Saat membuka halaman produk di **SIPLah TokoLadang**, Bendahara BOS/BOSP akan melihat satu harga utama berlabel **Harga termasuk pajak**, diikuti tiga angka komponen pajak di bawahnya: **DPP Nilai Lain**, **PPN 12%**, dan **DPP PPh**.

Memahami hubungan ketiga angka tersebut membantu pihak sekolah saat mencocokkan nilai kontrak di ARKAS dan pelaporan pajak pengadaan.

---

### Contoh Perhitungan Riil di SIPLah TokoLadang
Misalkan harga produk termasuk pajak adalah **Rp 12.765.000**. Sesuai ketentuan PPN 12% dengan DPP Nilai Lain (11/12 dari harga dasar), rincian perhitungannya adalah:

1. **DPP PPh (Dasar Pengenaan Pajak PPh):**
   Harga termasuk pajak dibagi \`1,11\` = **Rp 11.500.000**.
2. **DPP Nilai Lain:**
   \`11/12\` dari DPP PPh = **Rp 10.541.666**.
3. **PPN 12%:**
   \`12%\` dikalikan DPP Nilai Lain (setara 11% efektif dari DPP PPh) = **Rp 1.265.000**.

Jika dijumlahkan: **Rp 11.500.000 + Rp 1.265.000 = Rp 12.765.000** (tepat sama dengan harga tayang).

---

### Hitung Otomatis di Katalog ZAG Digital
Seluruh produk barang dan jasa di [Katalog SIPLah ZAG Digital](/product) sudah dilengkapi kalkulator pajak otomatis yang menampilkan rincian **DPP Nilai Lain**, **PPN 12%**, dan **DPP PPh** di setiap halaman produk maupun di rekap **Simulasi RAB PDF**.

Jika sekolah Anda di Kota Pontianak membutuhkan estimasi penawaran untuk penyusunan RKAS, silakan kunjungi halaman [SIPLah Pontianak](/siplah-pontianak) atau pilih produk langsung di katalog.
    `
  },
  {
    slug: 'daftar-kebutuhan-pengadaan-sekolah-cctv-absensi-website-bosp-pontianak',
    title: 'Daftar Kebutuhan Pengadaan Sekolah (CCTV, Absensi Face ID & Website .sch.id) Dana BOSP Pontianak',
    excerpt: 'Selain laptop dan printer, berikut perangkat smart school dan sarana operasional yang paling sering dibutuhkan sekolah di Pontianak lewat SIPLah.',
    category: 'Pengadaan SIPLah',
    readTime: '5 min baca',
    publishDate: '5 Desember 2026',
    isoDate: '2026-12-05T10:00:00+07:00',
    author: {
      name: 'Tim Pengadaan ZAG Digital',
      role: 'SIPLah & School Infrastructure Specialist'
    },
    tags: ['CCTV Sekolah Pontianak', 'Absensi Face ID', 'Website Sekolah sch.id', 'SIPLah Pontianak'],
    gradient: 'from-emerald-500/20 via-blue-600/10 to-sky-500/20',
    content: `
Penggunaan Dana BOSP di sekolah tidak terbatas pada buku, laptop, dan printer. Banyak sekolah modern di **Kota Pontianak** kini memprioritaskan infrastruktur keamanan, kedisiplinan digital, dan publikasi informasi resmi sekolah.

Berikut 4 kelompok pengadaan yang sangat berdampak bagi operasional sekolah:

---

### 1. Keamanan Lingkungan Sekolah (CCTV 4 & 8 Channel + Pasang)
Pemasangan kamera pengawas di gerbang utama, area parkir, koridor kelas, dan ruang laboratorium komputer membantu menjaga keamanan aset sekolah serta dapat dipantau dari smartphone kepala sekolah.

---

### 2. Mesin Absensi Face ID, Sidik Jari & Kartu RFID
Rekap kehadiran guru dan staf menjadi jauh lebih rapi tanpa rekap manual. Data kehadiran dapat diekspor langsung ke format Excel untuk kebutuhan administrasi bulanan.

---

### 3. Website Resmi Sekolah (.sch.id) & Sistem PPDB Online
Website resmi berdomain \`.sch.id\` menjadi pusat informasi resmi sekolah bagi orang tua dan dinas, termasuk pengumuman kegiatan, profil tenaga pendidik, hingga sistem PPDB/SPMB Online.

---

### 4. Sarana Prasarana & Kebutuhan Rutin Kelas
Selain perangkat teknologi, pemenuhan sarana kelas seperti **Proyektor LCD Epson, Layar Tripod, Set Meja Kursi Siswa, Lemari Arsip Besi, Kertas HVS A4/F4, serta Kotak P3K UKS** juga rutin diadakan setiap triwulan.

Semua kategori di atas dapat Anda tinjau estimasi harganya untuk area Pontianak di [Katalog Produk ZAG Digital](/product) atau halaman informasi [SIPLah Pontianak](/siplah-pontianak).
    `
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
