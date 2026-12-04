import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  ExternalLink,
  Package,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  MessageSquare,
  RotateCcw,
  Tag,
  ClipboardList,
  Check,
  Layers,
} from 'lucide-react';
import { addToRabCart } from '../lib/rabCart';
import type {
  Product,
  ProductCategoryCount,
  StockStatus,
  StoreSettings,
} from '../lib/productTypes';
import { STOCK_STATUS_LABELS } from '../lib/productTypes';
import { calculateSiplahTax, formatRupiah } from '../lib/tax';

interface ProductCatalogProps {
  initialItems: Product[];
  initialTotal: number;
  initialPage: number;
  initialTotalPages: number;
  initialCategories: ProductCategoryCount[];
  initialError?: string;
  storeSettings: StoreSettings;
}

type SortValue = 'newest' | 'price_asc' | 'price_desc' | 'name_asc';

export default function ProductCatalog({
  initialItems,
  initialTotal,
  initialPage,
  initialTotalPages,
  initialCategories,
  initialError = '',
  storeSettings,
}: ProductCatalogProps) {
  const [items, setItems] = useState<Product[]>(initialItems);
  const [total, setTotal] = useState<number>(initialTotal);
  const [page, setPage] = useState<number>(initialPage);
  const [totalPages, setTotalPages] = useState<number>(initialTotalPages);
  const [categories, setCategories] = useState<ProductCategoryCount[]>(initialCategories);

  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStock, setSelectedStock] = useState<'all' | StockStatus>('all');
  const [sortBy, setSortBy] = useState<SortValue>('newest');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(initialError);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [addedRabId, setAddedRabId] = useState<number | null>(null);
  const isFirstRender = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const reqSeqRef = useRef(0);

  const totalAllProducts = categories.reduce((sum, c) => sum + c.count, 0);
  const hasActiveFilters =
    Boolean(debouncedQuery) || selectedCategory !== 'all' || selectedStock !== 'all';

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const fetchProducts = async (targetPage: number) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const reqId = ++reqSeqRef.current;

    setLoading(true);
    setErrorMsg('');
    try {
      const params = new URLSearchParams();
      params.set('page', String(targetPage));
      params.set('pageSize', '12');
      params.set('sort', sortBy);
      if (debouncedQuery) params.set('q', debouncedQuery);
      if (selectedCategory !== 'all') params.set('category', selectedCategory);
      if (selectedStock !== 'all') params.set('stock', selectedStock);

      const res = await fetch(`/api/products?${params.toString()}`, {
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (reqId !== reqSeqRef.current) return;
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Gagal memuat produk dari server.');
      }

      setItems(data.items || []);
      setTotal(Number(data.total) || 0);
      setPage(Number(data.page) || 1);
      setTotalPages(Number(data.totalPages) || 1);
      if (Array.isArray(data.categories)) {
        setCategories(data.categories);
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (reqId !== reqSeqRef.current) return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan koneksi saat memuat katalog.'
      );
    } finally {
      if (reqId === reqSeqRef.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setPage(1);
    void fetchProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, selectedCategory, selectedStock, sortBy]);

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    setPage(nextPage);
    void fetchProducts(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedQuery('');
    setSelectedCategory('all');
    setSelectedStock('all');
    setSortBy('newest');
  };

  const whatsappConsultUrl = `https://wa.me/${storeSettings.whatsapp_number}?text=${encodeURIComponent(
    'Halo ZAG Digital, saya ingin menanyakan ketersediaan produk pengadaan SIPLah TokoLadang.'
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Sidebar Etalase / Kategori */}
      <aside className="lg:col-span-3 min-w-0 space-y-5">
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-5 space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Tag className="w-4 h-4 text-sky-400" />
                <span>Etalase Produk</span>
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-sky-300 hover:text-sky-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded px-1.5 py-0.5"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-3 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[44px] shrink-0 lg:w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  selectedCategory === 'all'
                    ? 'bg-blue-600/25 text-sky-200 border border-sky-400/50'
                    : 'bg-slate-900/70 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span className="truncate">Semua Produk</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300">
                  {totalAllProducts}
                </span>
              </button>

              {categories.map((cat) => {
                const active = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`min-h-[44px] shrink-0 lg:w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      active
                        ? 'bg-blue-600/25 text-sky-200 border border-sky-400/50 font-semibold'
                        : 'bg-slate-900/50 text-slate-300 border border-slate-800/80 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-400">
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ketersediaan Filter */}
          <div className="pt-4 border-t border-slate-800/80">
            <h3 className="text-xs font-semibold text-slate-300 mb-2.5">
              Status Ketersediaan
            </h3>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {(
                [
                  { value: 'all', label: 'Semua Status' },
                  { value: 'ready_stock', label: 'Ready Stock' },
                  { value: 'pre_order', label: 'Pre-Order' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedStock(opt.value)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium text-left whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    selectedStock === opt.value
                      ? 'bg-sky-500/15 text-sky-200 border border-sky-500/40'
                      : 'bg-slate-900/50 text-slate-300 border border-slate-800/80 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Catalog Column */}
      <div className="lg:col-span-9 min-w-0 space-y-5">
        {/* Marketplace Tabs: Semua Produk vs Paket Bundling Sekolah */}
        <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3 overflow-x-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[44px] shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              selectedCategory !== 'Paket Bundling Sekolah'
                ? 'bg-blue-700 text-white'
                : 'bg-[#0c1428] border border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Semua Produk ({totalAllProducts})</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('Paket Bundling Sekolah')}
            className={`min-h-[44px] shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              selectedCategory === 'Paket Bundling Sekolah'
                ? 'bg-blue-700 text-white'
                : 'bg-[#0c1428] border border-slate-800 text-sky-200 hover:border-sky-500/40'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>
              Paket Bundling Sekolah (
              {categories.find((c) => c.name === 'Paket Bundling Sekolah')?.count ?? 0})
            </span>
          </button>
        </div>

        {/* Search & Sort Controls */}
        <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Cari produk, merek, atau SKU di toko ZAG Digital..."
              aria-label="Cari produk di katalog SIPLah"
              className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:border-sky-400"
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <label htmlFor="catalog-sort" className="sr-only">
              Urutkan produk
            </label>
            <div className="relative flex items-center flex-1 sm:flex-initial">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortValue)}
                className="w-full sm:w-auto min-h-[44px] pl-9 pr-8 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <option value="newest">Terbaru</option>
                <option value="price_asc">Harga Terendah</option>
                <option value="price_desc">Harga Tertinggi</option>
                <option value="name_asc">Nama A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result summary & active filter pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 px-1">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              Menampilkan <strong className="text-slate-200">{items.length}</strong> dari{' '}
              <strong className="text-slate-200">{total}</strong> produk
              {selectedCategory !== 'all' ? ` pada kategori "${selectedCategory}"` : ''}
            </span>
            {selectedStock !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedStock('all')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-200 font-medium hover:bg-sky-500/25"
              >
                <span>Status: {STOCK_STATUS_LABELS[selectedStock]}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}
            {debouncedQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setDebouncedQuery('');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/40 text-sky-200 font-medium hover:bg-blue-500/25"
              >
                <span>Cari: &ldquo;{debouncedQuery}&rdquo;</span>
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
          {loading && (
            <span className="inline-flex items-center gap-1.5 text-sky-300 font-medium">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Memuat katalog produk...
            </span>
          )}
        </div>

        {/* Error State */}
        {errorMsg && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-950/40 border border-rose-500/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-rose-200">
                Gagal Memuat Katalog Produk
              </h3>
              <p className="text-xs text-rose-200/90">{errorMsg}</p>
            </div>
            <button
              type="button"
              onClick={() => void fetchProducts(page)}
              className="min-h-[44px] shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Coba Muat Ulang</span>
            </button>
          </div>
        )}

        {/* Loading State (when grid has no prior items) */}
        {loading && items.length === 0 && !errorMsg && (
          <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-12 text-center space-y-3">
            <RefreshCw className="w-7 h-7 text-sky-400 animate-spin mx-auto" />
            <p className="text-sm font-medium text-slate-200">
              Mengambil data produk dari database...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !errorMsg && items.length === 0 && (
          <div className="rounded-2xl bg-[#0c1428] border border-slate-800/80 p-8 sm:p-12 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-blue-950/80 border border-blue-700/50 flex items-center justify-center mx-auto text-sky-300">
              <Package className="w-7 h-7" />
            </div>

            {hasActiveFilters ? (
              <>
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-lg font-bold text-white">
                    Produk Tidak Ditemukan
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Tidak ada produk yang cocok dengan kata kunci atau filter kategori yang dipilih saat ini.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Tampilkan Semua Produk</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2 max-w-lg mx-auto">
                  <h3 className="text-xl font-bold text-white">
                    Katalog Produk SIPLah Belum Diisi
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Daftar produk resmi ZAG Digital untuk pengadaan SIPLah TokoLadang sedang disiapkan. Silakan hubungi tim kami via WhatsApp untuk kebutuhan pengadaan sekolah/instansi Anda, atau login sebagai admin untuk menambahkan produk.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={whatsappConsultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Tanya Kebutuhan via WhatsApp</span>
                  </a>
                  <a
                    href="/admin/product"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <span>Kelola Produk (Admin)</span>
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        {/* Product Grid (2-column compact marketplace layout on mobile) */}
        {items.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5">
            {items.map((product) => {
              const tax = calculateSiplahTax(product.price_incl_tax, {
                isTaxInclusive: product.is_tax_inclusive,
                dppNilaiLain: product.dpp_nilai_lain,
                ppnAmount: product.ppn_amount,
                dppPph: product.dpp_pph,
              });
              const imageBroken = !product.image_url || Boolean(brokenImages[product.id]);

              return (
                <article
                  key={product.id}
                  className="flex flex-col rounded-xl sm:rounded-2xl bg-[#0c1428] border border-slate-800/80 hover:border-sky-500/40 transition-all overflow-hidden min-w-0"
                >
                  {/* Crisp Light Product Image Frame */}
                  <a
                    href={`/product/${product.slug}`}
                    className="relative block aspect-square bg-white p-2 sm:p-4 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                  >
                    {!imageBroken ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.03]"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1.5">
                        <Package className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400" strokeWidth={1.5} />
                        <span className="text-[10px] sm:text-xs text-slate-500">Tanpa Foto</span>
                      </div>
                    )}

                    {product.stock_status === 'out_of_stock' && (
                      <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
                        <span className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-slate-950/85 text-white text-[10px] sm:text-xs font-bold flex items-center justify-center border border-white/20">
                          Habis
                        </span>
                      </div>
                    )}

                    {product.stock_status === 'pre_order' && (
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg bg-amber-900 text-amber-100 text-[10px] sm:text-[11px] font-semibold">
                        Pre-Order
                      </span>
                    )}
                  </a>

                  {/* Product Card Body */}
                  <div className="p-2.5 sm:p-4 lg:p-5 flex-1 flex flex-col gap-1.5 sm:gap-2.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px]">
                      <span className="px-1.5 sm:px-2 py-0.5 rounded bg-blue-950/80 border border-blue-800/60 text-sky-300 font-medium truncate max-w-full">
                        {product.category}
                      </span>
                      <span
                        className={`hidden sm:inline font-mono font-medium shrink-0 ${
                          product.stock_status === 'out_of_stock'
                            ? 'text-rose-300'
                            : product.stock_status === 'pre_order'
                              ? 'text-amber-300'
                              : 'text-emerald-300'
                        }`}
                      >
                        {STOCK_STATUS_LABELS[product.stock_status]}
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-sm lg:text-base font-bold text-white leading-snug line-clamp-2">
                      <a
                        href={`/product/${product.slug}`}
                        className="hover:text-sky-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                      >
                        {product.name}
                      </a>
                    </h3>

                    {/* SIPLah Price & DPP Info */}
                    <div className="mt-auto pt-2 sm:pt-3 border-t border-slate-800/80 space-y-0.5 sm:space-y-1">
                      <div className="text-sm sm:text-base lg:text-lg font-extrabold text-sky-300 font-mono">
                        {formatRupiah(product.price_incl_tax)}
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-slate-300">
                        {product.is_tax_inclusive
                          ? '*Harga termasuk pajak'
                          : '*Harga belum termasuk pajak'}
                      </div>
                      {product.is_tax_inclusive && (
                        <div className="text-[10px] sm:text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-x-1 font-mono">
                          <span>DPP nilai lain:</span>
                          <span className="text-slate-200">{formatRupiah(tax.dppNilaiLain)}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="space-y-1.5 pt-1 sm:pt-2">
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        <a
                          href={`/product/${product.slug}`}
                          className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-center px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] sm:text-xs font-semibold text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <span className="sm:hidden">Detail</span>
                          <span className="hidden sm:inline">Lihat Detail</span>
                        </a>
                        {product.siplah_url ? (
                          <a
                            href={product.siplah_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-blue-700 hover:bg-blue-600 text-[11px] sm:text-xs font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                          >
                            <span>SIPLah</span>
                            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                          </a>
                        ) : (
                          <a
                            href={`https://wa.me/${storeSettings.whatsapp_number}?text=${encodeURIComponent(
                              `Halo ZAG Digital, saya ingin menanyakan produk "${product.name}" (${formatRupiah(
                                product.price_incl_tax
                              )}) untuk pengadaan SIPLah.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] sm:min-h-[44px] inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-emerald-700 hover:bg-emerald-600 text-[11px] sm:text-xs font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                          >
                            <MessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                            <span>WA</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addToRabCart({
                            id: product.id,
                            slug: product.slug,
                            name: product.name,
                            category: product.category,
                            unit: product.unit,
                            price_incl_tax: product.price_incl_tax,
                            is_tax_inclusive: product.is_tax_inclusive,
                            image_url: product.image_url,
                            siplah_url: product.siplah_url,
                          });
                          setAddedRabId(product.id);
                          window.setTimeout(
                            () => setAddedRabId((prev) => (prev === product.id ? null : prev)),
                            1400
                          );
                        }}
                        className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg sm:rounded-xl bg-blue-950/70 hover:bg-blue-900/70 border border-sky-500/30 text-[11px] sm:text-xs font-semibold text-sky-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        {addedRabId === product.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Masuk RAB</span>
                          </>
                        ) : (
                          <>
                            <ClipboardList className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                            <span>+ Tambah ke RAB</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman katalog"
            className="flex items-center justify-center gap-3 pt-4"
          >
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => handlePageChange(page - 1)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0c1428] border border-slate-800 text-xs font-semibold text-slate-200 hover:border-sky-500/40 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <span className="px-3 py-2 text-xs font-mono text-slate-300">
              Halaman {page} dari {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => handlePageChange(page + 1)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0c1428] border border-slate-800 text-xs font-semibold text-slate-200 hover:border-sky-500/40 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
