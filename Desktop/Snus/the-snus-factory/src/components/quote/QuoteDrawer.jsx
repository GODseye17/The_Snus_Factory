'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { IconX } from '@tabler/icons-react';
import { useQuote } from '@/lib/QuoteContext';
import QuoteItem from './QuoteItem';
import QuoteForm from './QuoteForm';

export default function QuoteDrawer() {
  const { isDrawerOpen, closeDrawer, quoteItems } = useQuote();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-[80] w-full md:w-[500px] bg-dark-900 border-l border-zinc-800 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
              <h2 className="font-display text-2xl">Quote Request</h2>
              <button
                onClick={closeDrawer}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <IconX size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 border-b border-zinc-800">
              {quoteItems.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-zinc-500 font-mono text-sm">
                    NO PRODUCTS SELECTED.
                    <br />
                    BROWSE CATALOG TO ADD.
                  </p>
                </div>
              ) : (
                quoteItems.map((item) => (
                  <QuoteItem key={item.id} item={item} />
                ))
              )}
            </div>

            {/* Form */}
            <div className="p-6 bg-dark-950 overflow-y-auto max-h-[50vh]">
              <QuoteForm />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}