import React, { useEffect, useState } from 'react';
import {
  ClipboardList,
  X,
  Plus,
  Minus,
  Trash2,
  Printer,
  MessageSquare,
} from 'lucide-react';
import {
  RAB_EVENT,
  clearRabCart,
  readRabCart,
  removeRabItem,
  updateRabItemQty,
  type RabCartItem,
} from '../lib/rabCart';
import { calculateSiplahTax, formatRupiah } from '../lib/tax';
import type { StoreSettings } from '../lib/productTypes';

interface RabDrawerProps {
  storeSettings: StoreSettings;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function RabDrawer({ storeSettings }: RabDrawerProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<RabCartItem[]>([]);
  const [schoolName, setSchoolName] = useState('');
  const [schoolCity, setSchoolCity] = useState('Kota Pontianak');
  const [picName, setPicName] = useState('');

  useEffect(() => {
    const sync = () => setItems(readRabCart());
    sync();
    window.addEventListener(RAB_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(RAB_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const totalUnits = items.reduce((acc, item) => acc + item.qty, 0);
  const totals = items.reduce(
    (acc, item) => {
      const lineTotal = item.price_incl_tax * item.qty;
      const tax = calculateSiplahTax(lineTotal, { isTaxInclusive: item.is_tax_inclusive });
      return {
        grandTotal: acc.grandTotal + lineTotal,
        dppNilaiLain: acc.dppNilaiLain + tax.dppNilaiLain,
        ppnAmount: acc.ppnAmount + tax.ppnAmount,
        dppPph: acc.dppPph + tax.dppPph,
      };
    },
    { grandTotal: 0, dppNilaiLain: 0, ppnAmount: 0, dppPph: 0 }
  );

  const handlePrintPdf = () => {
    if (items.length === 0) return;
    const today = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    const docNo = `SPH/ZAG/${new Date().getFullYear()}/${String(Date.now()).slice(-4)}`;

    const rowsHtml = items
      .map((item, idx) => {
        const sub = item.price_incl_tax * item.qty;
        return `<tr>
          <td style="text-align:center">${idx + 1}</td>
          <td><strong>${escapeHtml(item.name)}</strong><br/><span style="color:#475569;font-size:11px">${escapeHtml(item.category)}</span></td>
          <td style="text-align:center">${item.qty} ${escapeHtml(item.unit || 'Unit')}</td>
          <td style="text-align:right">${formatRupiah(item.price_incl_tax)}</td>
          <td style="text-align:right"><strong>${formatRupiah(sub)}</strong></td>
        </tr>`;
      })
      .join('');

    const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Surat Penawaran Harga - ${escapeHtml(storeSettings.store_name)}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; margin: 28px; font-size: 12px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #1e3a8a; padding-bottom: 14px; margin-bottom: 18px; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand img { width: 48px; height: 48px; border-radius: 8px; object-fit: cover; }
    .brand h1 { margin: 0; font-size: 18px; color: #1e3a8a; }
    .brand p { margin: 2px 0 0; font-size: 11px; color: #475569; }
    .meta { text-align: right; font-size: 11px; color: #334155; }
    .to-box { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 10px; vertical-align: top; }
    th { background: #1e3a8a; color: #ffffff; font-size: 11px; text-transform: uppercase; }
    .summary { width: 320px; margin-left: auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden; }
    .summary div { display: flex; justify-content: space-between; padding: 7px 12px; border-bottom: 1px solid #e2e8f0; }
    .summary .grand { background: #eff6ff; font-weight: bold; font-size: 14px; color: #1e3a8a; border-bottom: none; }
    .note { margin-top: 18px; font-size: 11px; color: #475569; }
    @media print { body { margin: 12mm; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">
      <img src="${window.location.origin}/zag-logo.jpg" alt="Logo" />
      <div>
        <h1>${escapeHtml(storeSettings.store_name)}</h1>
        <p>${escapeHtml(storeSettings.store_location)} | WA: +${escapeHtml(storeSettings.whatsapp_number)} | www.zagdigitalid.com</p>
      </div>
    </div>
    <div class="meta">
      <div><strong>SURAT PENAWARAN HARGA / ESTIMASI RAB</strong></div>
      <div>No: ${escapeHtml(docNo)}</div>
      <div>Tanggal: ${escapeHtml(today)}</div>
    </div>
  </div>

  <div class="to-box">
    <div><strong>Kepada Yth:</strong> ${escapeHtml(schoolName || 'Kepala Sekolah / Bendahara BOSP')}</div>
    <div><strong>Wilayah:</strong> ${escapeHtml(schoolCity || 'Kota Pontianak')}</div>
    ${picName ? `<div><strong>UP / PIC:</strong> ${escapeHtml(picName)}</div>` : ''}
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:36px">No</th>
        <th>Nama Barang / Jasa</th>
        <th style="width:90px">Qty</th>
        <th style="width:125px">Harga Satuan</th>
        <th style="width:135px">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="summary">
    <div><span>Total DPP Nilai Lain</span><span>${formatRupiah(totals.dppNilaiLain)}</span></div>
    <div><span>Total PPN 12%</span><span>${formatRupiah(totals.ppnAmount)}</span></div>
    <div><span>Total DPP PPh</span><span>${formatRupiah(totals.dppPph)}</span></div>
    <div class="grand"><span>Total Termasuk Pajak</span><span>${formatRupiah(totals.grandTotal)}</span></div>
  </div>

  <div class="note">
    <strong>Catatan:</strong><br/>
    1. Seluruh harga sudah termasuk pajak sesuai ketentuan pengadaan SIPLah TokoLadang.<br/>
    2. Estimasi ini dapat digunakan sebagai acuan penyusunan RKAS / Dana BOSP dan dapat dinegosiasikan sesuai volume pengadaan.<br/>
    3. Hubungi kami di WhatsApp +${escapeHtml(storeSettings.whatsapp_number)} untuk penerbitan tautan produk resmi SIPLah TokoLadang.
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

    const win = window.open('', '_blank', 'width=900,height=700');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    }
  };

  const handleSendWhatsApp = () => {
    if (items.length === 0) return;
    const lines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.qty} ${item.unit || 'Unit'} x ${formatRupiah(
          item.price_incl_tax
        )}) = ${formatRupiah(item.price_incl_tax * item.qty)}`
    );
    const text = [
      `Halo ${storeSettings.store_name}, saya ingin mengajukan estimasi RAB pengadaan SIPLah:`,
      schoolName ? `Sekolah/Instansi: ${schoolName}` : '',
      schoolCity ? `Wilayah: ${schoolCity}` : '',
      picName ? `PIC: ${picName}` : '',
      '',
      ...lines,
      '',
      `Total Termasuk Pajak: ${formatRupiah(totals.grandTotal)}`,
      `DPP Nilai Lain: ${formatRupiah(totals.dppNilaiLain)} | PPN 12%: ${formatRupiah(totals.ppnAmount)}`,
    ]
      .filter((l) => l !== '')
      .join('\n');

    window.open(
      `https://wa.me/${storeSettings.whatsapp_number}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      {/* Floating RAB Simulator Trigger (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-4 sm:left-6 z-40 min-h-[48px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-blue-700 hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-xl shadow-blue-950/60 border border-sky-400/40 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      >
        <ClipboardList className="w-4 h-4 shrink-0" />
        <span>Simulasi RAB</span>
        <span className="px-2 py-0.5 rounded-full bg-slate-950/60 text-sky-200 font-mono text-xs">
          {totalUnits}
        </span>
      </button>

      {/* Slide-over RAB Drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rab-drawer-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
        >
          <div className="w-full max-w-md bg-[#0c1428] border-l border-slate-800 h-full flex flex-col">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h2 id="rab-drawer-title" className="text-base font-bold text-white">
                  Simulasi RAB / RKAS Sekolah
                </h2>
                <p className="text-xs text-slate-400">
                  Hitung total pajak SIPLah &amp; cetak Surat Penawaran PDF
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup simulasi RAB"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="space-y-2.5 rounded-xl bg-slate-950/70 border border-slate-800 p-3.5">
                <div className="text-xs font-semibold text-sky-300">
                  Data Sekolah (untuk kop PDF Penawaran)
                </div>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  placeholder="Nama Sekolah / Instansi (mis. SDN 01 Pontianak)"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={schoolCity}
                    onChange={(e) => setSchoolCity(e.target.value)}
                    placeholder="Kota / Kab"
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    value={picName}
                    onChange={(e) => setPicName(e.target.value)}
                    placeholder="Nama Bendahara / PIC"
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              {items.length === 0 ? (
                <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-6 text-center space-y-2">
                  <ClipboardList className="w-8 h-8 text-slate-500 mx-auto" />
                  <p className="text-sm font-semibold text-slate-200">
                    Daftar RAB masih kosong
                  </p>
                  <p className="text-xs text-slate-400">
                    Klik tombol &ldquo;+ RAB&rdquo; pada produk di katalog untuk mulai menyusun estimasi pengadaan sekolah.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white line-clamp-2">
                            {item.name}
                          </div>
                          <div className="text-[11px] font-mono text-sky-300 mt-0.5">
                            {formatRupiah(item.price_incl_tax)} / {item.unit || 'Unit'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeRabItem(item.id)}
                          aria-label={`Hapus ${item.name}`}
                          className="p-1.5 rounded-lg text-rose-300 hover:bg-rose-950/60"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/70">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateRabItemQty(item.id, item.qty - 1)}
                            aria-label="Kurangi jumlah"
                            className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-200 hover:bg-slate-800"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-bold text-white">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateRabItemQty(item.id, item.qty + 1)}
                            aria-label="Tambah jumlah"
                            className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-200 hover:bg-slate-800"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs font-mono font-bold text-white">
                          {formatRupiah(item.price_incl_tax * item.qty)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-slate-800 bg-slate-950/90 space-y-4">
                <div className="space-y-1 text-xs font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Total DPP Nilai Lain</span>
                    <span className="text-slate-200">{formatRupiah(totals.dppNilaiLain)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total PPN 12%</span>
                    <span className="text-slate-200">{formatRupiah(totals.ppnAmount)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Total DPP PPh</span>
                    <span className="text-slate-200">{formatRupiah(totals.dppPph)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-sky-300 pt-2 border-t border-slate-800">
                    <span>Total Termasuk Pajak</span>
                    <span>{formatRupiah(totals.grandTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-xs font-semibold"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Cetak / Download Penawaran PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Kirim Daftar RAB ke WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={clearRabCart}
                    className="text-[11px] text-slate-400 hover:text-rose-300 py-1"
                  >
                    Kosongkan Daftar RAB
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
