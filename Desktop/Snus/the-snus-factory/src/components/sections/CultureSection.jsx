'use client';

import { motion } from 'framer-motion';

export default function CultureSection() {
  return (
    <section className="py-24 bg-dark-900 border-t border-zinc-900">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-lime-400 font-mono text-xs mb-2 block">
              /// MARKET INTELLIGENCE
            </span>
            <h2 className="font-display text-display-md mb-6">
              WE KNOW
              <br />
              THE CULTURE
            </h2>
            <p className="text-zinc-400 mb-8 font-body leading-relaxed">
              Your customers aren't just buying nicotine; they are buying a 
              lifestyle. Our branding and flavor profiles are engineered for 
              the 18-35 demographic.
            </p>
            <p className="text-zinc-400 mb-8 font-body leading-relaxed">
              We test our products in the real world—clubs, creative studios, 
              and gaming setups. When you partner with us, you get a product 
              that is already culturally validated.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 border border-zinc-700 text-xs text-zinc-400 font-mono">
                GEN Z OPTIMIZED
              </span>
              <span className="px-4 py-2 border border-zinc-700 text-xs text-zinc-400 font-mono">
                URBAN AESTHETIC
              </span>
              <span className="px-4 py-2 border border-zinc-700 text-xs text-zinc-400 font-mono">
                TREND AWARE
              </span>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] border border-zinc-800 bg-dark-800 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-lime-900/30 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="font-display text-8xl text-outline group-hover:text-outline-lime transition-all duration-500">
                HYPE
              </h3>
            </div>
            
            {/* Animated lines */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-lime-400 to-transparent opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}