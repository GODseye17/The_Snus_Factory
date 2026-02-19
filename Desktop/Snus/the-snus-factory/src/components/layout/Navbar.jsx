'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { IconClipboardList, IconMenu2 } from '@tabler/icons-react';
import { useQuote } from '@/lib/QuoteContext';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleDrawer, itemCount } = useQuote();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 w-full z-50 px-6 py-4 transition-all duration-300 ${
          isScrolled 
            ? 'bg-dark-900/90 backdrop-blur-md border-b border-white/5' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="font-display text-xl tracking-tight text-white group-hover:text-lime-400 transition-colors duration-200">
              THESNUSFACTORY
            </span>
            <span className="block text-[8px] font-mono tracking-widest text-zinc-500">
              MANUFACTURING & EXPORTS
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-6">
            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link 
                href="/catalog" 
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Catalog
              </Link>
              <Link 
                href="/manufacturing" 
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Manufacturing
              </Link>
              <Link 
                href="/contact" 
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Contact
              </Link>
              <a 
                href="/catalog.pdf" 
                download="THE_SNUS_FACTORY_Catalog.pdf"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Download Catalog
              </a>
            </div>

            {/* Quote Button */}
            {/* <button
              onClick={toggleDrawer}
              className="relative group flex items-center gap-2"
              data-cursor-hover
            >
              <span className="text-xs font-bold hidden md:block group-hover:text-lime-400 transition-colors">
                QUOTE
              </span>
              <IconClipboardList 
                size={24} 
                className="text-white group-hover:text-lime-400 transition-colors" 
              />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-lime-400 text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button> */}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden flex flex-col items-end gap-1.5 group"
              data-cursor-hover
            >
              <span className="w-8 h-0.5 bg-white group-hover:bg-lime-400 transition-colors" />
              <span className="w-5 h-0.5 bg-white group-hover:w-8 group-hover:bg-lime-400 transition-all duration-300" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
    </>
  );
}