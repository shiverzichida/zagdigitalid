import React, { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  LogOut,
  Settings,
  Package,
  X,
  CheckCircle2,
  AlertCircle,
  Search,
  RefreshCw,
  Eye,
  Lock,
  Upload,
  Download,
} from 'lucide-react';
import {
  STOCK_STATUS_LABELS,
  SUGGESTED_CATEGORIES,
  type Product,
  type ProductSpec,
  type StockStatus,
  type StoreSettings,
} from '../lib/productTypes';
import { calculateSiplahTax, formatRupiah } from '../lib/tax';

interface AdminProductManagerProps {
  initialAuthenticated: boolean;
  initialSettings: StoreSettings;
}

interface ProductFormState {
  name: string;
  slug: string;
  category: string;
  brand: string;
  sku: string;
  price_incl_tax: string;
  is_tax_inclusive: boolean;
  dpp_nilai_lain: string;
  ppn_amount: string;
  dpp_pph: string;
  stock_status: StockStatus;
  stock_qty: string;
  unit: string;
  item_type: string;
  classification: string;
  origin_label: string;
  umkm_label: string;
  condition_label: string;
  weight_grams: string;
  dimensions: string;
  warranty: string;
  specs: ProductSpec[];
  description: string;
  image_url: string;
  gallery_urls: string;
  siplah_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: string;
}

function emptyProductForm(): ProductFormState {
  return {
    name: '',
    slug: '',
    category: 'Komputer & Laptop',
    brand: '',
    sku: '',
    price_incl_tax: '',
    is_tax_inclusive: true,
    dpp_nilai_lain: '',
    ppn_amount: '',
    dpp_pph: '',
    stock_status: 'ready_stock',
    stock_qty: '1',
    unit: 'Unit',
    item_type: 'Non Buku',
    classification: 'Barang Umum',
    origin_label: 'Buatan Indonesia',
    umkm_label: 'Barang UMKM',
    condition_label: 'Barang Baru',
    weight_grams: '',
    dimensions: '',
    warranty: '',
    specs: [],
    description: '',
    image_url: '',
    gallery_urls: '',
    siplah_url: '',
    is_featured: false,
    is_published: true,
    sort_order: '0',
  };
}

function productToForm(p: Product): ProductFormState {
  return {
    name: p.name,
    slug: p.slug,
    category: p.category,
    brand: p.brand,
    sku: p.sku,
    price_incl_tax: String(p.price_incl_tax),
    is_tax_inclusive: p.is_tax_inclusive,
    dpp_nilai_lain: p.dpp_nilai_lain != null ? String(p.dpp_nilai_lain) : '',
    ppn_amount: p.ppn_amount != null ? String(p.ppn_amount) : '',
    dpp_pph: p.dpp_pph != null ? String(p.dpp_pph) : '',
    stock_status: p.stock_status,
    stock_qty: String(p.stock_qty),
    unit: p.unit,
    item_type: p.item_type,
    classification: p.classification,
    origin_label: p.origin_label,
    umkm_label: p.umkm_label,
    condition_label: p.condition_label,
    weight_grams: p.weight_grams != null ? String(p.weight_grams) : '',
    dimensions: p.dimensions,
    warranty: p.warranty,
    specs: p.specs.length > 0 ? p.specs : [],
    description: p.description,
    image_url: p.image_url,
    gallery_urls: p.gallery_urls.join('\n'),
    siplah_url: p.siplah_url,
    is_featured: p.is_featured,
    is_published: p.is_published,
    sort_order: String(p.sort_order),
  };
}

export default function AdminProductManager({
  initialAuthenticated,
  initialSettings,
}: AdminProductManagerProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);

  // Login state
  const [loginUser, setLoginUser] = useState('admin');
  const [loginPass, setLoginPass] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Admin catalog state
  const [products, setProducts] = useState<Product[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyProductForm);
  const [saveLoading, setSaveLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deleteLoadingId, setDeleteLoadingId] = useState<number | null>(null);

  // Store settings modal state
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<StoreSettings>(initialSettings);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  // SIPLah link filter, photo upload & CSV bulk sync
  const [siplahFilter, setSiplahFilter] = useState<'all' | 'missing' | 'linked'>('all');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [csvImporting, setCsvImporting] = useState(false);

  const loadProducts = async () => {
    setListLoading(true);
    setListError('');
    try {
      const res = await fetch('/api/products?includeUnpublished=1&pageSize=100');
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Gagal memuat daftar produk.');
      }
      setProducts(data.items || []);
    } catch (err: unknown) {
      setListError(err instanceof Error ? err.message : 'Gagal memuat daftar produk.');
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      void loadProducts();
    }
  }, [authenticated]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (modalOpen && !saveLoading) setModalOpen(false);
        if (settingsOpen && !settingsSaving) setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, saveLoading, settingsOpen, settingsSaving]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Login gagal.');
      }
      setAuthenticated(true);
      setLoginPass('');
    } catch (err: unknown) {
      setLoginError(err instanceof Error ? err.message : 'Gagal masuk ke sistem admin.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setAuthenticated(false);
    setProducts([]);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyProductForm());
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingId(product.id);
    setForm(productToForm(product));
    setFormError('');
    setModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    setFormError('');

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || undefined,
      category: form.category.trim() || 'Lainnya',
      brand: form.brand.trim(),
      sku: form.sku.trim(),
      price_incl_tax: Number(form.price_incl_tax || 0),
      is_tax_inclusive: form.is_tax_inclusive,
      dpp_nilai_lain: form.dpp_nilai_lain ? Number(form.dpp_nilai_lain) : null,
      ppn_amount: form.ppn_amount ? Number(form.ppn_amount) : null,
      dpp_pph: form.dpp_pph ? Number(form.dpp_pph) : null,
      stock_status: form.stock_status,
      stock_qty: Number(form.stock_qty || 0),
      unit: form.unit.trim() || 'Unit',
      item_type: form.item_type.trim() || 'Non Buku',
      classification: form.classification,
      origin_label: form.origin_label,
      umkm_label: form.umkm_label,
      condition_label: form.condition_label,
      weight_grams: form.weight_grams ? Number(form.weight_grams) : null,
      dimensions: form.dimensions.trim(),
      warranty: form.warranty.trim(),
      specs: form.specs.filter((s) => s.label.trim() && s.value.trim()),
      description: form.description.trim(),
      image_url: form.image_url.trim(),
      gallery_urls: form.gallery_urls
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      siplah_url: form.siplah_url.trim(),
      is_featured: form.is_featured,
      is_published: form.is_published,
      sort_order: Number(form.sort_order || 0),
    };

    try {
      const endpoint = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        setAuthenticated(false);
        setModalOpen(false);
        throw new Error('Sesi admin berakhir. Silakan login kembali.');
      }
      if (!res.ok || !data?.ok) {
        const fieldMessages = data?.errors ? Object.values(data.errors).join(' ') : '';
        throw new Error(fieldMessages || data?.error || 'Gagal menyimpan produk.');
      }

      setModalOpen(false);
      setNotice({
        type: 'success',
        text: editingId
          ? `Produk "${data.product.name}" berhasil diperbarui.`
          : `Produk "${data.product.name}" berhasil ditambahkan ke katalog.`,
      });
      await loadProducts();
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal menyimpan produk.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    setDeleteLoadingId(id);
    setNotice(null);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Gagal menghapus produk.');
      }
      setConfirmDeleteId(null);
      setNotice({ type: 'success', text: 'Produk berhasil dihapus dari database.' });
      await loadProducts();
    } catch (err: unknown) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menghapus produk.',
      });
    } finally {
      setDeleteLoadingId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSaving(true);
    setSettingsError('');
    try {
      const res = await fetch('/api/store-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        setAuthenticated(false);
        setSettingsOpen(false);
        return;
      }
      if (!res.ok || !data?.ok) {
        const fieldMsgs = data?.errors ? Object.values(data.errors).join(' ') : '';
        throw new Error(fieldMsgs || data?.error || 'Gagal menyimpan pengaturan toko.');
      }
      setSettings(data.settings);
      setSettingsOpen(false);
      setNotice({ type: 'success', text: 'Pengaturan toko SIPLah berhasil disimpan.' });
    } catch (err: unknown) {
      setSettingsError(
        err instanceof Error ? err.message : 'Gagal menyimpan pengaturan toko.'
      );
    } finally {
      setSettingsSaving(false);
    }
  };

  const addSpecRow = () => {
    setForm((prev) => ({ ...prev, specs: [...prev.specs, { label: '', value: '' }] }));
  };

  const updateSpecRow = (idx: number, field: 'label' | 'value', val: string) => {
    setForm((prev) => ({
      ...prev,
      specs: prev.specs.map((row, i) => (i === idx ? { ...row, [field]: val } : row)),
    }));
  };

  const removeSpecRow = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      specs: prev.specs.filter((_, i) => i !== idx),
    }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingPhoto(true);
    setFormError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('slug', form.slug.trim() || form.name.trim() || 'produk');

      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        setAuthenticated(false);
        setModalOpen(false);
        return;
      }
      if (!res.ok || !data?.ok || !data?.url) {
        throw new Error(data?.error || 'Gagal mengunggah gambar ke VPS.');
      }
      setForm((prev) => ({ ...prev, image_url: data.url }));
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : 'Gagal upload gambar.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'id',
      'slug',
      'name',
      'category',
      'price_incl_tax',
      'stock_status',
      'stock_qty',
      'siplah_url',
      'image_url',
      'is_published',
    ];
    const esc = (v: unknown) => {
      const s = String(v ?? '');
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [
      headers.join(','),
      ...products.map((p) => headers.map((h) => esc((p as unknown as Record<string, unknown>)[h])).join(',')),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zag-siplah-products-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const parseCsvRows = (text: string): Record<string, string>[] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let inQuotes = false;
    const clean = text.replace(/^\uFEFF/, '');

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"' && clean[i + 1] === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && clean[i + 1] === '\n') i++;
        row.push(field);
        if (row.some((c) => c.trim() !== '')) rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field !== '' || row.length > 0) {
      row.push(field);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
    }

    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    return rows.slice(1).map((cols) => {
      const obj: Record<string, string> = {};
      headers.forEach((h, idx) => {
        if (h) obj[h] = (cols[idx] ?? '').trim();
      });
      return obj;
    });
  };

  const handleImportCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setCsvImporting(true);
    setNotice(null);
    try {
      const text = await file.text();
      const rows = parseCsvRows(text);
      if (rows.length === 0) {
        throw new Error('File CSV kosong atau tidak memiliki baris data.');
      }

      const res = await fetch('/api/products/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows }),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Import CSV gagal.');
      }

      setNotice({
        type: 'success',
        text: `Import CSV selesai: ${data.updated} produk diperbarui, ${data.created} ditambahkan${
          data.skipped?.length ? `, ${data.skipped.length} dilewati` : ''
        }.`,
      });
      await loadProducts();
    } catch (err: unknown) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal memproses file CSV.',
      });
    } finally {
      setCsvImporting(false);
    }
  };

  const siplahLinkedCount = products.filter((p) => Boolean(p.siplah_url)).length;
  const siplahMissingCount = products.length - siplahLinkedCount;

  const filteredProducts = products.filter((p) => {
    if (siplahFilter === 'missing' && p.siplah_url) return false;
    if (siplahFilter === 'linked' && !p.siplah_url) return false;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
  });

  const liveTaxPreview = calculateSiplahTax(Number(form.price_incl_tax || 0), {
    isTaxInclusive: form.is_tax_inclusive,
    dppNilaiLain: form.dpp_nilai_lain ? Number(form.dpp_nilai_lain) : null,
    ppnAmount: form.ppn_amount ? Number(form.ppn_amount) : null,
    dppPph: form.dpp_pph ? Number(form.dpp_pph) : null,
  });

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto py-8">
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-700/50 flex items-center justify-center mx-auto text-sky-300">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-white">Admin Katalog SIPLah</h1>
            <p className="text-sm text-slate-300">
              Masuk untuk mengelola produk, harga pajak, dan tautan SIPLah TokoLadang ZAG Digital.
            </p>
          </div>

          {loginError && (
            <div
              role="alert"
              className="rounded-xl bg-rose-950/50 border border-rose-500/40 px-4 py-3 text-xs text-rose-200 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Username Admin
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Masukkan password admin"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              {loginLoading ? 'Memverifikasi...' : 'Masuk ke Admin Produk'}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-800/80 text-center">
            <a
              href="/product"
              className="text-xs text-sky-300 hover:text-sky-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded px-2 py-1"
            >
              Kembali ke Katalog Publik
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <section className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-white">
            Manajemen Katalog SIPLah
          </h1>
          <p className="text-sm text-slate-300">
            Kelola produk di database VPS (zag_digital) dan tautan langsung ke SIPLah TokoLadang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/product"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Eye className="w-4 h-4 text-sky-400" />
            <span>Lihat Katalog</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSettingsError('');
              setSettingsOpen(true);
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Settings className="w-4 h-4 text-sky-400" />
            <span>Pengaturan Toko</span>
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </section>

      {/* Notice Banner */}
      {notice && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 text-sm flex items-center justify-between gap-3 border ${
            notice.type === 'success'
              ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/50 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {notice.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Tutup pesan"
            className="p-1.5 rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search, SIPLah Link Filter & CSV Bulk Actions */}
      <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-4 space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk berdasarkan nama, kategori, merek, atau SKU..."
              aria-label="Filter daftar produk admin"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={products.length === 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-sky-400" />
              <span>Export CSV</span>
            </button>

            <label className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer">
              <Upload className="w-4 h-4 text-emerald-400" />
              <span>{csvImporting ? 'Mengimpor...' : 'Import CSV'}</span>
              <input
                type="file"
                accept=".csv,text/csv"
                disabled={csvImporting}
                onChange={handleImportCsv}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={() => void loadProducts()}
              disabled={listLoading}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <RefreshCw className={`w-4 h-4 ${listLoading ? 'animate-spin' : ''}`} />
              <span>Muat Ulang ({products.length})</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/70">
          {(
            [
              { id: 'all', label: `Semua (${products.length})` },
              { id: 'missing', label: `Belum Ada Link SIPLah (${siplahMissingCount})` },
              { id: 'linked', label: `Sudah Terhubung SIPLah (${siplahLinkedCount})` },
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setSiplahFilter(pill.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                siplahFilter === pill.id
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-950/70 border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {listError && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-950/40 border border-rose-500/40 p-5 flex items-center justify-between gap-4"
        >
          <span className="text-sm text-rose-200">{listError}</span>
          <button
            type="button"
            onClick={() => void loadProducts()}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-xs font-semibold text-white"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* Loading State */}
      {listLoading && products.length === 0 && !listError && (
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-10 text-center space-y-2">
          <RefreshCw className="w-6 h-6 text-sky-400 animate-spin mx-auto" />
          <p className="text-sm text-slate-300">Memuat daftar produk dari VPS...</p>
        </div>
      )}

      {/* Empty State */}
      {!listLoading && !listError && filteredProducts.length === 0 && (
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-700/50 flex items-center justify-center mx-auto text-sky-300">
            <Package className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-white">
              {products.length === 0 ? 'Belum Ada Produk di Katalog' : 'Tidak Ada Produk yang Cocok'}
            </h2>
            <p className="text-sm text-slate-300">
              {products.length === 0
                ? 'Tambahkan produk pertama ZAG Digital beserta link halaman produknya di SIPLah TokoLadang.'
                : 'Ubah kata kunci pencarian untuk melihat produk lain.'}
            </p>
          </div>
          {products.length === 0 && (
            <button
              type="button"
              onClick={openCreateModal}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-sm font-semibold text-white"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Produk Pertama</span>
            </button>
          )}
        </div>
      )}

      {/* Product List */}
      {filteredProducts.length > 0 && (
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 divide-y divide-slate-800/80 overflow-hidden">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-900/40 transition-colors"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden border border-slate-700">
                  {p.image_url ? (
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Package className="w-6 h-6 text-slate-400" />
                  )}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-blue-950 border border-blue-800/60 text-[11px] font-medium text-sky-300">
                      {p.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                        p.is_published
                          ? 'bg-emerald-950/70 border border-emerald-700/50 text-emerald-300'
                          : 'bg-slate-800 border border-slate-700 text-slate-300'
                      }`}
                    >
                      {p.is_published ? 'Tayang' : 'Draft'}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {STOCK_STATUS_LABELS[p.stock_status]} ({p.stock_qty} {p.unit})
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white truncate">{p.name}</h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="font-mono font-bold text-sky-300">
                      {formatRupiah(p.price_incl_tax)}
                    </span>
                    <span className="text-slate-400 font-mono">/product/{p.slug}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={`/product/${p.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </a>

                {p.siplah_url && (
                  <a
                    href={p.siplah_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <span>SIPLah</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openEditModal(p)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-950/70 hover:bg-blue-900/70 border border-blue-700/60 text-xs font-semibold text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                {confirmDeleteId === p.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={deleteLoadingId === p.id}
                      onClick={() => void handleDeleteProduct(p.id)}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-xs font-semibold text-white"
                    >
                      {deleteLoadingId === p.id ? 'Menghapus...' : 'Ya, Hapus'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(p.id)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-700/50 text-xs font-semibold text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Store Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="store-settings-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#0c1428] border border-slate-700 p-6 space-y-5 my-auto">
            <div className="flex items-center justify-between gap-3">
              <h2 id="store-settings-title" className="text-lg font-bold text-white">
                Pengaturan Toko SIPLah
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Tutup modal pengaturan toko"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {settingsError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-950/50 border border-rose-500/40 px-4 py-3 text-xs text-rose-200"
              >
                {settingsError}
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nama Toko / Penyedia
                </label>
                <input
                  type="text"
                  required
                  value={settings.store_name}
                  onChange={(e) =>
                    setSettings({ ...settings, store_name: e.target.value })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Slogan / Deskripsi Singkat Toko
                </label>
                <input
                  type="text"
                  value={settings.store_tagline}
                  onChange={(e) =>
                    setSettings({ ...settings, store_tagline: e.target.value })
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Lokasi Kota / Kab
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.store_location}
                    onChange={(e) =>
                      setSettings({ ...settings, store_location: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nomor WhatsApp (format 628...)
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsapp_number}
                    onChange={(e) =>
                      setSettings({ ...settings, whatsapp_number: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Link Halaman Toko di SIPLah TokoLadang (Opsional)
                </label>
                <input
                  type="url"
                  value={settings.store_siplah_url}
                  onChange={(e) =>
                    setSettings({ ...settings, store_siplah_url: e.target.value })
                  }
                  placeholder="https://siplah.tokoladang.co.id/m/..."
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={settingsSaving}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-600 text-xs font-semibold text-white disabled:opacity-50"
                >
                  {settingsSaving ? 'Menyimpan...' : 'Simpan Pengaturan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create / Edit Product Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-3xl rounded-2xl bg-[#0c1428] border border-slate-700 p-5 sm:p-7 space-y-6 my-8">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <h2 id="product-modal-title" className="text-lg sm:text-xl font-bold text-white">
                {editingId ? 'Edit Produk SIPLah' : 'Tambah Produk SIPLah Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup form produk"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-xl bg-rose-950/50 border border-rose-500/40 px-4 py-3 text-xs text-rose-200"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-6">
              {/* Primary Product Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nama Produk <span className="text-sky-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: LAPTOP ACER ASPIRE GO SPIN AGSP14 TOUCH"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Link Produk di SIPLah TokoLadang (Opsional)
                  </label>
                  <input
                    type="url"
                    value={form.siplah_url}
                    onChange={(e) => setForm({ ...form, siplah_url: e.target.value })}
                    placeholder="https://siplah.tokoladang.co.id/p/nama-produk.123456 (boleh dikosongkan dulu)"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Etalase / Kategori
                  </label>
                  <input
                    type="text"
                    list="zag-category-suggestions"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                  <datalist id="zag-category-suggestions">
                    {SUGGESTED_CATEGORIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Slug URL (opsional, otomatis dari nama)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="otomatis-dari-nama-produk"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Merek / Brand
                  </label>
                  <input
                    type="text"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="Contoh: Acer, Lenovo, ZAG IoT"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    SKU / Kode Produk
                  </label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="Opsional"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  />
                </div>
              </div>

              {/* Price & Real-time Tax Preview */}
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Harga Tayang (Rp) <span className="text-sky-400">*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={form.price_incl_tax}
                      onChange={(e) =>
                        setForm({ ...form, price_incl_tax: e.target.value })
                      }
                      placeholder="12765000"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    />
                  </div>

                  <label className="min-h-[44px] flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_tax_inclusive}
                      onChange={(e) =>
                        setForm({ ...form, is_tax_inclusive: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-slate-600 bg-slate-900 text-blue-600"
                    />
                    <span>Harga sudah termasuk pajak (PPN 12% SIPLah)</span>
                  </label>
                </div>

                {form.is_tax_inclusive && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-blue-950/40 border border-blue-800/40 rounded-lg p-3">
                      <div>
                        <span className="text-slate-400">Preview DPP Nilai Lain:</span>
                        <div className="font-mono font-bold text-sky-300 mt-0.5">
                          {formatRupiah(liveTaxPreview.dppNilaiLain)}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Preview PPN 12%:</span>
                        <div className="font-mono font-bold text-sky-300 mt-0.5">
                          {formatRupiah(liveTaxPreview.ppnAmount)}
                        </div>
                      </div>
                      <div>
                        <span className="text-slate-400">Preview DPP PPh:</span>
                        <div className="font-mono font-bold text-sky-300 mt-0.5">
                          {formatRupiah(liveTaxPreview.dppPph)}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Override DPP Nilai Lain (opsional)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={form.dpp_nilai_lain}
                          onChange={(e) =>
                            setForm({ ...form, dpp_nilai_lain: e.target.value })
                          }
                          placeholder="Otomatis"
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Override PPN 12% (opsional)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={form.ppn_amount}
                          onChange={(e) =>
                            setForm({ ...form, ppn_amount: e.target.value })
                          }
                          placeholder="Otomatis"
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Override DPP PPh (opsional)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={form.dpp_pph}
                          onChange={(e) =>
                            setForm({ ...form, dpp_pph: e.target.value })
                          }
                          placeholder="Otomatis"
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-white"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Stock & SIPLah Labels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Status Stok
                  </label>
                  <select
                    value={form.stock_status}
                    onChange={(e) =>
                      setForm({ ...form, stock_status: e.target.value as StockStatus })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="ready_stock">Ready Stock</option>
                    <option value="pre_order">Pre-Order</option>
                    <option value="out_of_stock">Stok Habis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Jumlah Stok
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={form.stock_qty}
                    onChange={(e) => setForm({ ...form, stock_qty: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Satuan
                  </label>
                  <input
                    type="text"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="Unit / Paket / Lisensi"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Jenis Barang
                  </label>
                  <select
                    value={form.item_type}
                    onChange={(e) => setForm({ ...form, item_type: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Non Buku">Non Buku</option>
                    <option value="Buku">Buku</option>
                    <option value="Jasa">Jasa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Klasifikasi
                  </label>
                  <select
                    value={form.classification}
                    onChange={(e) =>
                      setForm({ ...form, classification: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Barang Umum">Barang Umum</option>
                    <option value="Barang Khusus">Barang Khusus</option>
                    <option value="Jasa">Jasa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Asal Produk (PDN/Impor)
                  </label>
                  <select
                    value={form.origin_label}
                    onChange={(e) => setForm({ ...form, origin_label: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Buatan Indonesia">Buatan Indonesia</option>
                    <option value="Produk Impor">Produk Impor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Status UMKM
                  </label>
                  <select
                    value={form.umkm_label}
                    onChange={(e) => setForm({ ...form, umkm_label: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Barang UMKM">Barang UMKM</option>
                    <option value="Bukan Barang UMKM">Bukan Barang UMKM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Kondisi
                  </label>
                  <select
                    value={form.condition_label}
                    onChange={(e) =>
                      setForm({ ...form, condition_label: e.target.value })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  >
                    <option value="Barang Baru">Barang Baru</option>
                    <option value="Barang Bekas">Barang Bekas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Urutan Tampil
                  </label>
                  <input
                    type="number"
                    value={form.sort_order}
                    onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                  />
                </div>
              </div>

              {/* Dimensions, Weight, Warranty & Extra Specs */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Berat (gram)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={form.weight_grams}
                      onChange={(e) =>
                        setForm({ ...form, weight_grams: e.target.value })
                      }
                      placeholder="2300"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Dimensi (cm)
                    </label>
                    <input
                      type="text"
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      placeholder="35 x 30 x 2"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Garansi
                    </label>
                    <input
                      type="text"
                      value={form.warranty}
                      onChange={(e) => setForm({ ...form, warranty: e.target.value })}
                      placeholder="1 Tahun Resmi"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-300">
                      Spesifikasi Tambahan (Opsional)
                    </span>
                    <button
                      type="button"
                      onClick={addSpecRow}
                      className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-sky-300"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Baris</span>
                    </button>
                  </div>

                  {form.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={spec.label}
                        onChange={(e) => updateSpecRow(idx, 'label', e.target.value)}
                        placeholder="Label (mis. Prosesor)"
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) => updateSpecRow(idx, 'value', e.target.value)}
                        placeholder="Nilai (mis. Intel Core 3 N355)"
                        className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecRow(idx)}
                        aria-label="Hapus baris spesifikasi"
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-rose-950/60 hover:bg-rose-900/70 text-rose-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Images & Description */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="flex-1 w-full space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label className="block text-xs font-medium text-slate-300">
                        URL Foto Utama Produk
                      </label>
                      <label className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-950/80 hover:bg-blue-900/80 border border-sky-500/40 text-xs font-semibold text-sky-200 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingPhoto ? 'Mengunggah...' : 'Upload Foto ke VPS'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          disabled={uploadingPhoto}
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    <input
                      type="url"
                      value={form.image_url}
                      onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                      placeholder="https://... atau klik Upload Foto ke VPS"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                  {form.image_url && (
                    <div className="w-20 h-20 rounded-xl bg-white p-1.5 border border-slate-700 shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={form.image_url}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    URL Galeri Tambahan (1 URL per baris, opsional)
                  </label>
                  <textarea
                    rows={2}
                    value={form.gallery_urls}
                    onChange={(e) => setForm({ ...form, gallery_urls: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Deskripsi Produk
                  </label>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Tuliskan deskripsi lengkap, spesifikasi teknis, dan kelengkapan paket..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <label className="min-h-[44px] flex items-center gap-2 text-xs font-medium text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_published}
                      onChange={(e) =>
                        setForm({ ...form, is_published: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-slate-600 bg-slate-900"
                    />
                    <span>Publikasikan di halaman /product</span>
                  </label>

                  <label className="min-h-[44px] flex items-center gap-2 text-xs font-medium text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) =>
                        setForm({ ...form, is_featured: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-slate-600 bg-slate-900"
                    />
                    <span>Tandai sebagai produk unggulan</span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-xs font-semibold text-white disabled:opacity-50"
                >
                  {saveLoading
                    ? 'Menyimpan...'
                    : editingId
                      ? 'Simpan Perubahan'
                      : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
