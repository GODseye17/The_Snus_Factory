import Link from 'next/link';
import { IconBrandLinkedin, IconBrandInstagram, IconMail, IconDownload } from '@tabler/icons-react';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-zinc-900 mt-20">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl mb-4">THE SNUS FACTORY</h2>
            <p className="text-zinc-500 text-sm font-mono max-w-sm mb-6">
              Premium white-label nicotine pouch manufacturing. 
              From formulation to global delivery.
            </p>
            <div className="text-zinc-600 text-xs font-mono space-y-1">
              <p>Hyderabad, India</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link href="/catalog" className="hover:text-white transition-colors">
                  OEM Catalog
                </Link>
              </li>
              <li>
                <Link href="/manufacturing" className="hover:text-white transition-colors">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Sales
                </Link>
              </li>
              <li>
                <a 
                  href="/catalog.pdf" 
                  download="THE_SNUS_FACTORY_Catalog.pdf"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconDownload size={16} />
                  Download Catalog (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Connect</h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a 
                  href="mailto:business@thesnusfactory.in" 
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconMail size={16} />
                  business@thesnusfactory.in
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/thesnusfactory?igsh=bnEyeGJ4aDdhZHN4" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconBrandInstagram size={16} />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="w-full bg-yellow-500 text-black py-4 px-6">
        <p className="text-center text-sm md:text-base font-display">
          WARNING: THIS PRODUCT CONTAINS NICOTINE. MANUFACTURING FOR 21+ BRANDS ONLY.
        </p>
      </div>
    </footer>
  );
}