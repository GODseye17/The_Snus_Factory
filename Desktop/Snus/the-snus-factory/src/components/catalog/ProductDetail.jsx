'use client';

import { motion } from 'framer-motion';
import { IconArrowLeft, IconCheck } from '@tabler/icons-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { useQuote } from '@/lib/QuoteContext';

export default function ProductDetail({ product }) {
  const { addToQuote, isInQuote, openDrawer } = useQuote();
  const inQuote = isInQuote(product.id);

  const handleAddToQuote = () => {
    if (!inQuote) {
      addToQuote(product);
    }
    openDrawer();
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-80px)]">
        {/* Left - Visual */}
        <div className="relative bg-dark-950 flex items-center justify-center p-12">
          {/* Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute w-96 h-96 rounded-full blur-[120px]"
            style={{ backgroundColor: product.color.glow }}
          />
          
          {/* Product Representation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`relative w-64 h-64 md:w-80 md:h-80 ${product.color.bg} rounded-3xl border border-zinc-700 shadow-2xl flex items-center justify-center flex-col gap-4`}
          >
            <span className="font-display text-6xl text-zinc-600 opacity-20">OEM</span>
            <span className="font-mono text-zinc-500 text-xs">NO BRANDING APPLIED</span>
          </motion.div>
        </div>

        {/* Right - Details */}
        <div className="p-8 md:p-16 bg-dark-900 flex flex-col justify-center">
          {/* Back Link */}
          <Link 
            href="/catalog" 
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8"
          >
            <IconArrowLeft size={16} />
            <span className="text-sm">Back to Catalog</span>
          </Link>

          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-4"
          >
            <span className={`${product.color.accent} font-bold border border-current px-3 py-1 text-xs rounded`}>
              {product.tag} // {product.strength}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`font-display text-display-lg ${product.color.accent} mb-4`}
          >
            {product.name}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg mb-8"
          >
            {product.description}
          </motion.p>

          {/* Specs Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-6 mb-10 border-y border-zinc-800 py-8"
          >
            <div>
              <p className="text-zinc-500 text-xs mb-1 font-mono">NICOTINE RANGE</p>
              <p className="text-xl font-bold">{product.strengthRange}</p>
            </div>
            <div>
              <p className="text-zinc-500 text-xs mb-1 font-mono">POUCH FORMAT</p>
              <p className="text-xl font-bold">{product.formats.join(' / ')}</p>
            </div>
            <div>
              <p className="text-zinc-500 text-xs mb-1 font-mono">MOQ (White Label)</p>
              <p className="text-xl font-bold">{product.moq.whiteLabel.toLocaleString()} CANS</p>
            </div>
            <div>
              <p className="text-zinc-500 text-xs mb-1 font-mono">MOQ (Custom)</p>
              <p className="text-xl font-bold">{product.moq.custom.toLocaleString()} CANS</p>
            </div>
          </motion.div>

          {/* Flavor Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-10"
          >
            <p className="text-zinc-500 text-xs mb-4 font-mono">FLAVOR PROFILE</p>
            <div className="space-y-3">
              {Object.entries(product.stats).map(([key, value]) => (
                <div key={key} className="flex items-center gap-4">
                  <span className="text-xs text-zinc-400 uppercase w-16">{key}</span>
                  <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className={`h-full ${product.color.bg.replace('/30', '')} rounded-full`}
                    />
                  </div>
                  <span className="text-xs text-zinc-500 w-10">{value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button onClick={handleAddToQuote} size="lg" className="w-full">
              {inQuote ? (
                <>
                  <IconCheck size={18} className="mr-2" />
                  Added to Quote
                </>
              ) : (
                'Add to Quote Request'
              )}
            </Button>
            <p className="mt-4 text-xs text-zinc-500 text-center">
              Pricing provided upon request based on volume.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}