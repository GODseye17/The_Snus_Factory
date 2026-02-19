'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [showAgeGate, setShowAgeGate] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const enterSite = () => {
    setShowAgeGate(false);
  };

  return (
    <>
      {/* Age Gate */}
      {showAgeGate && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black">
          <div className="text-center space-y-6 p-8 border border-zinc-800 max-w-md w-full mx-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-lime-900/10 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full blur-3xl"></div>
            <h1 className="font-display text-5xl tracking-tighter text-white relative z-10">
              B2B<br />
              <span style={{ color: '#ccff00' }}>Portal</span>
            </h1>
            <p className="text-zinc-500 text-xs relative z-10 font-mono">
              MANUFACTURING & EXPORT ONLY // 21+ VERIFICATION
            </p>
            <button
              onClick={enterSite}
              className="relative z-10 w-full btn-primary tracking-widest text-sm"
            >
              Enter Factory
            </button>
            <p className="text-zinc-600 text-[10px] font-mono relative z-10">
              By entering, you confirm you are a business representative<br />
              and are 21 years of age or older.
            </p>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-5 flex justify-between items-center bg-black/50 backdrop-blur-md border-b border-white/5">
        <a href="#" className="group">
          <span className="font-display tracking-tighter text-xl text-white hover:text-[#ccff00] transition-colors">
            THESNUSFACTORY
          </span>
          <span className="block text-[8px] font-mono tracking-widest text-zinc-500">
            MANUFACTURING & EXPORTS
          </span>
        </a>

        <div className="flex items-center gap-6">
          <button className="relative group flex items-center gap-2">
            <span className="text-xs font-bold hidden md:block hover:text-[#ccff00] font-mono">
              REQUEST QUOTE
            </span>
            <svg className="w-6 h-6 text-white group-hover:text-[#ccff00] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col items-end gap-1.5 group"
          >
            <span className="w-8 h-0.5 bg-white group-hover:bg-[#ccff00] transition-colors"></span>
            <span className="w-5 h-0.5 bg-white group-hover:w-8 group-hover:bg-[#ccff00] transition-all duration-300"></span>
          </button>
        </div>
      </nav>

      {/* Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-zinc-950 transition-transform duration-500 ease-in-out flex items-center justify-center ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-6 text-white text-4xl hover:text-[#ccff00]"
        >
          ×
        </button>
        <div className="text-center space-y-8">
          <a href="#" className="block font-display text-5xl md:text-6xl text-outline hover:text-[#ccff00] transition-all">
            Home
          </a>
          <a href="#" className="block font-display text-5xl md:text-6xl text-outline hover:text-[#00f0ff] transition-all">
            OEM Catalog
          </a>
          <a href="#" className="block font-display text-5xl md:text-6xl text-outline hover:text-[#b026ff] transition-all">
            Manufacturing
          </a>
          <a href="#" className="block font-display text-5xl md:text-6xl text-outline hover:text-[#ff5500] transition-all">
            Contact
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-800/30 via-black to-black"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/40 via-transparent to-transparent"></div>

          <div className="relative z-10 text-center px-4 max-w-6xl">
            <div className="inline-block border border-[#ccff00]/30 px-4 py-2 mb-8 backdrop-blur-sm">
              <span className="text-[#ccff00] text-xs font-bold tracking-widest uppercase font-mono">
                Global White Label Partner
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none mb-6">
              WE ENGINEER.<br />
              <span style={{ color: '#ccff00' }}>YOU SCALE.</span>
            </h1>

            <p className="text-zinc-400 text-sm md:text-lg max-w-2xl mx-auto mb-10 font-mono">
              Turnkey nicotine pouch manufacturing. Custom formulations, rapid production, and worldwide shipping.
              We build the product so you can build the empire.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="btn-primary">VIEW CATALOG</button>
              <button className="btn-outline">START CUSTOM PROJECT</button>
            </div>
          </div>
        </header>

        {/* Marquee Banner */}
        <div className="bg-[#ccff00] text-black py-3 border-y border-[#b8e600] overflow-hidden marquee-container">
          <div className="marquee-content font-display text-xl">
            <span className="mx-8">/// WHITE LABEL SERVICES</span>
            <span className="mx-8">/// PRIVATE LABEL</span>
            <span className="mx-8">/// CUSTOM FLAVORS</span>
            <span className="mx-8">/// GLOBAL EXPORT</span>
            <span className="mx-8">/// FDA COMPLIANT</span>
            <span className="mx-8">/// ISO CERTIFIED</span>
            <span className="mx-8">/// WORLDWIDE SHIPPING</span>
            <span className="mx-8">/// WHITE LABEL SERVICES</span>
            <span className="mx-8">/// PRIVATE LABEL</span>
            <span className="mx-8">/// CUSTOM FLAVORS</span>
            <span className="mx-8">/// GLOBAL EXPORT</span>
            <span className="mx-8">/// FDA COMPLIANT</span>
            <span className="mx-8">/// ISO CERTIFIED</span>
            <span className="mx-8">/// WORLDWIDE SHIPPING</span>
          </div>
        </div>

        {/* Capabilities Section */}
        <section className="py-24 bg-neutral-950">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-4xl mb-12 text-center">MANUFACTURING CAPABILITIES</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="border border-zinc-800 p-8 hover:border-[#ccff00] transition-colors group">
                <div className="text-5xl text-[#ccff00] mb-6 group-hover:scale-110 transition-transform">⚗️</div>
                <h3 className="font-display text-2xl mb-4">R&D & Formulation</h3>
                <p className="text-zinc-400 text-sm font-mono">
                  Our lab team creates custom flavor profiles and nicotine strengths (4mg - 50mg). We ensure molecular stability and rapid release technology.
                </p>
              </div>
              <div className="border border-zinc-800 p-8 hover:border-[#00f0ff] transition-colors group">
                <div className="text-5xl text-[#00f0ff] mb-6 group-hover:scale-110 transition-transform">🏭</div>
                <h3 className="font-display text-2xl mb-4">Volume Production</h3>
                <p className="text-zinc-400 text-sm font-mono">
                  High-speed automated lines capable of producing millions of cans per month. Consistent quality, perfect sealing, and premium canning.
                </p>
              </div>
              <div className="border border-zinc-800 p-8 hover:border-[#b026ff] transition-colors group">
                <div className="text-5xl text-[#b026ff] mb-6 group-hover:scale-110 transition-transform">✈️</div>
                <h3 className="font-display text-2xl mb-4">Global Logistics</h3>
                <p className="text-zinc-400 text-sm font-mono">
                  We handle the headache of export. Shipping to EU, US, UK, and Asia. Compliant packaging and documentation provided.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-24 bg-black border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#ccff00] font-mono text-xs mb-2 block">/// MARKET INTELLIGENCE</span>
              <h2 className="font-display text-4xl md:text-6xl mb-6">
                WE KNOW<br />THE CULTURE
              </h2>
              <p className="text-zinc-400 mb-8 font-mono text-sm leading-relaxed">
                Your customers aren't just buying nicotine; they are buying a lifestyle. Our branding and flavor profiles are engineered for the 18-30 demographic.
                <br /><br />
                We test our products in the real world—clubs, creative studios, and gaming setups. When you partner with us, you get a product that is already culturally validated.
              </p>
              <div className="flex gap-4">
                <div className="px-4 py-2 border border-zinc-700 text-xs text-zinc-400 font-mono">GEN Z OPTIMIZED</div>
                <div className="px-4 py-2 border border-zinc-700 text-xs text-zinc-400 font-mono">URBAN AESTHETIC</div>
              </div>
            </div>

            <div className="relative h-[400px] border border-zinc-800 bg-zinc-900 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-lime-900/40 to-black"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="font-display text-8xl text-outline group-hover:text-outline-lime transition-all duration-500">
                  HYPE
                </h3>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 pt-20 pb-0">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between gap-12">
          <div>
            <h2 className="font-display text-3xl mb-4">THE SNUS FACTORY</h2>
            <p className="text-zinc-500 text-xs max-w-xs font-mono">
              MANUFACTURING HQ<br />
              STOCKHOLM, SWEDEN<br />
              WORLDWIDE LOGISTICS
            </p>
          </div>
          <div className="flex gap-12 text-sm font-mono text-zinc-400">
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Request Samples</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Download Catalog (PDF)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Certifications</a></li>
            </ul>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="w-full bg-yellow-500 text-black font-display text-center py-4 px-4">
          <p className="text-sm md:text-xl uppercase">
            Warning: This product contains nicotine. Manufacturing for 18+ brands only.
          </p>
        </div>
      </footer>
    </>
  );
}