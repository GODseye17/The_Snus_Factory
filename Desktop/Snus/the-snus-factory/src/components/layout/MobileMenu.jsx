'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { IconX } from '@tabler/icons-react';

const menuLinks = [
  { href: '/', label: 'Home', color: 'hover:text-lime-400' },
  { href: '/catalog', label: 'Catalog', color: 'hover:text-cyan-400' },
  { href: '/manufacturing', label: 'Manufacturing', color: 'hover:text-purple-400' },
  { href: '/contact', label: 'Contact', color: 'hover:text-orange-400' },
];

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] bg-dark-950 flex items-center justify-center"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white hover:text-lime-400 transition-colors"
          >
            <IconX size={32} />
          </button>

          {/* Menu Links */}
          <nav className="text-center space-y-6">
            {menuLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`block font-display text-5xl md:text-6xl text-outline ${link.color} transition-all duration-300`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: menuLinks.length * 0.1, duration: 0.4 }}
            >
              <a
                href="/catalog.pdf"
                download="THE_SNUS_FACTORY_Catalog.pdf"
                onClick={onClose}
                className="block font-display text-5xl md:text-6xl text-outline hover:text-lime-400 transition-all duration-300"
              >
                Download Catalog
              </a>
            </motion.div>
          </nav>

          {/* Bottom Info */}
          <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-zinc-600 text-xs font-mono">
              B2B@THESNUSFACTORY.COM
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}