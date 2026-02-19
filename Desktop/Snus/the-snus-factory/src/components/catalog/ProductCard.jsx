'use client';

import { motion } from 'framer-motion';
import { IconPlus, IconCheck } from '@tabler/icons-react';
import { useQuote } from '@/lib/QuoteContext';
import Link from 'next/link';

export default function ProductCard({ product, index }) {
  const { addToQuote, isInQuote, openDrawer } = useQuote();
  const inQuote = isInQuote(product.id);

  const handleAddToQuote = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inQuote) {
      addToQuote(product);
      openDrawer();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/catalog/${product.slug}`}>
        <div 
          className="group bg-dark-800 border border-zinc-800 p-6 hover:border-zinc-600 transition-all duration-300"
          data-cursor-hover
        >
          {/* Product Visual */}
          <div className="relative h-48 flex items-center justify-center bg-dark-900 mb-4 overflow-hidden">
            {/* Glow effect */}
            <div 
              className="absolute w-32 h-32 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ backgroundColor: product.color.glow }}
            />
            
            {/* Product representation */}
            <div className={`relative w-20 h-20 ${product.color.bg} rounded-lg shadow-2xl group-hover:scale-110 transition-transform duration-300`} />
            
            {/* Tag */}
            <span className="absolute top-2 right-2 text-[10px] border border-zinc-700 px-2 py-1 text-zinc-400 font-mono">
              {product.tag}
            </span>
          </div>

          {/* Product Info */}
          <h3 className={`font-display text-xl ${product.color.accent} mb-1`}>
            {product.name}
          </h3>
          <p className="text-xs text-zinc-500 font-mono mb-4 line-clamp-2">
            {product.tagline}
          </p>

          {/* Footer */}
          <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
            <span className="text-xs text-zinc-500 font-mono">
              MOQ: {product.moq.whiteLabel}
            </span>
            <button
              onClick={handleAddToQuote}
              className={`flex items-center gap-1 px-3 py-1.5 text-[10px] font-bold uppercase transition-all duration-200 ${
                inQuote
                  ? 'bg-lime-400 text-black'
                  : 'border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black'
              }`}
            >
              {inQuote ? (
                <>
                  <IconCheck size={12} />
                  Added
                </>
              ) : (
                <>
                  <IconPlus size={12} />
                  Add to Quote
                </>
              )}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}