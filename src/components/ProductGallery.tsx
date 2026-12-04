import React, { useState } from 'react';
import { Package } from 'lucide-react';
import type { StockStatus } from '../lib/productTypes';

interface ProductGalleryProps {
  name: string;
  mainImage: string;
  galleryImages: string[];
  stockStatus: StockStatus;
}

export default function ProductGallery({
  name,
  mainImage,
  galleryImages,
  stockStatus,
}: ProductGalleryProps) {
  const images = Array.from(
    new Set([mainImage, ...galleryImages].map((u) => u.trim()).filter(Boolean))
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [brokenUrls, setBrokenUrls] = useState<Record<string, boolean>>({});

  const activeUrl = images[selectedIndex] || '';
  const isBroken = !activeUrl || Boolean(brokenUrls[activeUrl]);

  const markBroken = (url: string) => {
    setBrokenUrls((prev) => ({ ...prev, [url]: true }));
  };

  return (
    <div className="space-y-3">
      <div className="relative aspect-square w-full rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 flex items-center justify-center overflow-hidden">
        {!isBroken ? (
          <img
            src={activeUrl}
            alt={name}
            className="w-full h-full object-contain"
            onError={() => markBroken(activeUrl)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-400 gap-2 text-center p-6">
            <Package className="w-12 h-12 text-slate-400" strokeWidth={1.5} />
            <span className="text-xs font-medium text-slate-600">
              Foto produk belum tersedia
            </span>
          </div>
        )}

        {stockStatus === 'out_of_stock' && (
          <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center pointer-events-none">
            <span className="w-24 h-24 rounded-full bg-slate-950/85 text-white text-sm font-bold flex items-center justify-center border border-white/20 shadow-lg">
              Habis
            </span>
          </div>
        )}

        {stockStatus === 'pre_order' && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-900 text-amber-100 text-xs font-semibold">
            Pre-Order
          </span>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {images.map((url, idx) => {
            const isSelected = idx === selectedIndex;
            const thumbBroken = Boolean(brokenUrls[url]);
            return (
              <button
                key={`${url}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Lihat foto ${idx + 1} untuk ${name}`}
                aria-pressed={isSelected}
                className={`w-16 h-16 min-w-[64px] rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isSelected
                    ? 'border-sky-500 ring-2 ring-sky-400/40'
                    : 'border-slate-700 hover:border-sky-400/60 opacity-80 hover:opacity-100'
                }`}
              >
                {!thumbBroken ? (
                  <img
                    src={url}
                    alt={`${name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-contain"
                    onError={() => markBroken(url)}
                  />
                ) : (
                  <Package className="w-5 h-5 text-slate-400" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
