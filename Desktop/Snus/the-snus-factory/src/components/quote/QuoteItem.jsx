'use client';

import { IconTrash } from '@tabler/icons-react';
import { useQuote } from '@/lib/QuoteContext';

export default function QuoteItem({ item }) {
  const { removeFromQuote } = useQuote();

  return (
    <div className="flex justify-between items-center bg-dark-800/50 p-4 rounded border border-zinc-800">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${item.color.bg} rounded`} />
        <div>
          <p className="font-bold text-sm">{item.name}</p>
          <p className="text-[10px] text-zinc-500 font-mono">
            White Label Sample • {item.strength}
          </p>
        </div>
      </div>
      <button
        onClick={() => removeFromQuote(item.id)}
        className="text-zinc-500 hover:text-red-400 transition-colors"
      >
        <IconTrash size={18} />
      </button>
    </div>
  );
}