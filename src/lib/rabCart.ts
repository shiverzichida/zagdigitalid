export interface RabCartItem {
  id: number;
  slug: string;
  name: string;
  category: string;
  unit: string;
  price_incl_tax: number;
  is_tax_inclusive: boolean;
  image_url: string;
  siplah_url: string;
  qty: number;
}

const STORAGE_KEY = 'zag_rab_cart_v1';
export const RAB_EVENT = 'zag-rab-updated';

export function readRabCart(): RabCartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRabCart(items: RabCartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(RAB_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function addToRabCart(item: Omit<RabCartItem, 'qty'>, qtyDelta = 1): RabCartItem[] {
  const current = readRabCart();
  const idx = current.findIndex((x) => x.id === item.id);
  let next: RabCartItem[];
  if (idx >= 0) {
    next = current.map((x, i) =>
      i === idx ? { ...x, qty: Math.min(999, x.qty + qtyDelta) } : x
    );
  } else {
    next = [...current, { ...item, qty: Math.max(1, qtyDelta) }];
  }
  writeRabCart(next);
  return next;
}

export function updateRabItemQty(id: number, qty: number): RabCartItem[] {
  const current = readRabCart();
  const next =
    qty <= 0
      ? current.filter((x) => x.id !== id)
      : current.map((x) => (x.id === id ? { ...x, qty: Math.min(999, Math.floor(qty)) } : x));
  writeRabCart(next);
  return next;
}

export function removeRabItem(id: number): RabCartItem[] {
  const next = readRabCart().filter((x) => x.id !== id);
  writeRabCart(next);
  return next;
}

export function clearRabCart(): void {
  writeRabCart([]);
}
