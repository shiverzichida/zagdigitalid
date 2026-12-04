import React, { useState } from 'react';
import { ClipboardList, Check } from 'lucide-react';
import { addToRabCart, type RabCartItem } from '../lib/rabCart';

interface AddToRabButtonProps {
  item: Omit<RabCartItem, 'qty'>;
  className?: string;
}

export default function AddToRabButton({ item, className = '' }: AddToRabButtonProps) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addToRabCart(item, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        className ||
        'min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-sky-200 font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400'
      }
    >
      {added ? (
        <>
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Masuk Simulasi RAB</span>
        </>
      ) : (
        <>
          <ClipboardList className="w-4 h-4 text-sky-400 shrink-0" />
          <span>Tambah ke Simulasi RAB</span>
        </>
      )}
    </button>
  );
}
