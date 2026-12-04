export interface SiplahTaxBreakdown {
  dppNilaiLain: number;
  ppnAmount: number;
  dppPph: number;
}

export interface SiplahTaxOverrides {
  isTaxInclusive?: boolean;
  dppNilaiLain?: number | null;
  ppnAmount?: number | null;
  dppPph?: number | null;
}

/**
 * Calculates SIPLah TokoLadang tax breakdown (PPN 12% on DPP Nilai Lain 11/12, effective 11%).
 * Uses integer-scaled arithmetic to avoid floating-point drift and matches TokoLadang rounding.
 */
export function calculateSiplahTax(
  priceInclTax: number,
  opts?: SiplahTaxOverrides
): SiplahTaxBreakdown {
  const safePrice = Number.isFinite(priceInclTax) && priceInclTax > 0 ? Math.floor(priceInclTax) : 0;

  if (opts?.isTaxInclusive === false) {
    return {
      dppPph: opts.dppPph ?? safePrice,
      ppnAmount: opts.ppnAmount ?? 0,
      dppNilaiLain: opts.dppNilaiLain ?? 0,
    };
  }

  const computedDppPph = Math.floor((safePrice * 100) / 111);
  const dppPph = opts?.dppPph != null ? Math.floor(opts.dppPph) : computedDppPph;
  const ppnAmount =
    opts?.ppnAmount != null ? Math.floor(opts.ppnAmount) : Math.max(0, safePrice - dppPph);
  const dppNilaiLain =
    opts?.dppNilaiLain != null
      ? Math.floor(opts.dppNilaiLain)
      : Math.floor((safePrice * 1100) / 1332);

  return {
    dppNilaiLain,
    ppnAmount,
    dppPph,
  };
}

export function formatRupiah(amount: number | null | undefined): string {
  const val = typeof amount === 'number' && Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp ${val.toLocaleString('id-ID')}`;
}

export function sanitizeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}
