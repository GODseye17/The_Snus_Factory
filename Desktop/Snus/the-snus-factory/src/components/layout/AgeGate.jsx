'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function AgeGate() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if already verified
    const verified = sessionStorage.getItem('ageVerified');
    if (!verified) {
      setIsVisible(true);
    }
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem('ageVerified', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-center p-8 border border-zinc-800 max-w-md w-full mx-4 relative overflow-hidden group"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-lime-900/10 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h1 className="font-display text-5xl tracking-tight mb-2">
                B2B
                <br />
                <span className="text-lime-400">Portal</span>
              </h1>
              
              <p className="text-zinc-500 text-xs mb-8 font-mono">
                MANUFACTURING & EXPORT ONLY // 21+ VERIFICATION
              </p>

              <Button onClick={handleEnter} className="w-full">
                Enter Factory
              </Button>

              <p className="mt-6 text-zinc-600 text-[10px] font-mono">
                By entering, you confirm you are a business representative
                <br />
                and are 21 years of age or older.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}