'use client';

import { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <header style={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '120px 24px 80px',
        }}>
          {/* Background Effects */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(39, 39, 42, 0.3), black, black)',
          }}></div>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, rgba(39, 39, 42, 0.4), transparent, transparent)',
          }}></div>

          {/* Floating Orb */}
          <div style={{
            position: 'absolute',
            top: '20%',
            right: '20%',
            width: '400px',
            height: '400px',
            background: 'rgba(204, 255, 0, 0.08)',
            borderRadius: '50%',
            filter: 'blur(100px)',
          }}></div>

          {/* Content */}
          <div style={{ 
            position: 'relative', 
            zIndex: 10, 
            textAlign: 'center', 
            maxWidth: '1000px',
            width: '100%',
          }}>
            {/* Badge */}
            <div style={{
              display: 'inline-block',
              border: '1px solid rgba(204, 255, 0, 0.3)',
              padding: '12px 24px',
              marginBottom: '48px',
              backdropFilter: 'blur(8px)',
            }}>
              <span style={{
                color: '#ccff00',
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontFamily: 'Space Mono, monospace',
              }}>
                Global White Label Partner
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display" style={{
              fontSize: 'clamp(3.5rem, 10vw, 8rem)',
              lineHeight: '0.95',
              marginBottom: '32px',
              letterSpacing: '-0.02em',
            }}>
              WE ENGINEER.
              <br />
              <span style={{ color: '#ccff00' }}>YOU SCALE.</span>
            </h1>

            {/* Subheadline */}
            <p style={{
              color: '#a1a1aa',
              fontSize: 'clamp(14px, 2vw, 18px)',
              maxWidth: '700px',
              margin: '0 auto 56px',
              fontFamily: 'Space Mono, monospace',
              lineHeight: '1.8',
            }}>
              Turnkey nicotine pouch manufacturing. Custom formulations, 
              rapid production, and worldwide shipping. We build the product 
              so you can build the empire.
            </p>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '20px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a href="/catalog" className="btn-primary" style={{ padding: '18px 40px', fontSize: '14px' }}>
                VIEW CATALOG
              </a>
              <a href="/contact" className="btn-outline" style={{ padding: '18px 40px', fontSize: '14px' }}>
                START CUSTOM PROJECT
              </a>
            </div>

            {/* Stats Row */}
            <div style={{
              marginTop: '100px',
              paddingTop: '60px',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '40px',
            }}>
              {[
                { value: '1 Lakh', label: 'Pouches / Month' },
                { value: '9+', label: 'Countries Served' },
                { value: '8+', label: 'Flavor Profiles' },
                { value: 'ISO', label: 'Certified Facility' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '8px' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '11px', color: '#71717a', fontFamily: 'Space Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
          }}>
            <div style={{
              width: '24px',
              height: '40px',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '8px',
            }}>
              <div style={{
                width: '4px',
                height: '8px',
                backgroundColor: 'rgba(255,255,255,0.4)',
                borderRadius: '2px',
                animation: 'bounce 1.5s infinite',
              }}></div>
            </div>
          </div>
        </header>

        {/* Marquee Banner */}
        <div style={{
          backgroundColor: '#ccff00',
          color: 'black',
          padding: '16px 0',
          borderTop: '1px solid #b8e600',
          borderBottom: '1px solid #b8e600',
          overflow: 'hidden',
        }}>
          <div className="marquee-content font-display" style={{ fontSize: '20px' }}>
            <span style={{ margin: '0 32px' }}>/// WHITE LABEL SERVICES</span>
            <span style={{ margin: '0 32px' }}>/// PRIVATE LABEL</span>
            <span style={{ margin: '0 32px' }}>/// CUSTOM FLAVORS</span>
            <span style={{ margin: '0 32px' }}>/// GLOBAL EXPORT</span>
            <span style={{ margin: '0 32px' }}>/// FDA COMPLIANT</span>
            <span style={{ margin: '0 32px' }}>/// ISO CERTIFIED</span>
            <span style={{ margin: '0 32px' }}>/// WORLDWIDE SHIPPING</span>
            <span style={{ margin: '0 32px' }}>/// WHITE LABEL SERVICES</span>
            <span style={{ margin: '0 32px' }}>/// PRIVATE LABEL</span>
            <span style={{ margin: '0 32px' }}>/// CUSTOM FLAVORS</span>
            <span style={{ margin: '0 32px' }}>/// GLOBAL EXPORT</span>
            <span style={{ margin: '0 32px' }}>/// FDA COMPLIANT</span>
            <span style={{ margin: '0 32px' }}>/// ISO CERTIFIED</span>
            <span style={{ margin: '0 32px' }}>/// WORLDWIDE SHIPPING</span>
          </div>
        </div>

        {/* Capabilities Section */}
        <section style={{ padding: '120px 24px', backgroundColor: '#0a0a0a' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <span style={{ color: '#ccff00', fontSize: '12px', fontFamily: 'Space Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                What We Offer
              </span>
              <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginTop: '16px' }}>
                MANUFACTURING CAPABILITIES
              </h2>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <CapabilityCard 
                icon="⚗️" 
                title="R&D & Formulation" 
                desc="Our lab team creates custom flavor profiles and nicotine strengths (4mg - 50mg). We ensure molecular stability and rapid release technology."
                color="#ccff00"
              />
              <CapabilityCard 
                icon="🏭" 
                title="Volume Production" 
                desc="High-speed automated lines capable of producing millions of cans per month. Consistent quality, perfect sealing, and premium canning."
                color="#00f0ff"
              />
              <CapabilityCard 
                icon="✈️" 
                title="Global Logistics" 
                desc="We handle the headache of export. Shipping to EU, US, UK, and Asia. Compliant packaging and documentation provided."
                color="#b026ff"
              />
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section style={{ padding: '120px 24px', backgroundColor: '#050505', borderTop: '1px solid #1a1a1a' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
              <div>
                <span style={{ color: '#ccff00', fontFamily: 'Space Mono, monospace', fontSize: '12px', marginBottom: '16px', display: 'block', letterSpacing: '0.1em' }}>
                  /// MARKET INTELLIGENCE
                </span>
                <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '32px', lineHeight: '1' }}>
                  WE KNOW<br />THE CULTURE
                </h2>
                <p style={{ color: '#a1a1aa', marginBottom: '32px', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.9' }}>
                  Your customers aren't just buying nicotine; they are buying a lifestyle. Our branding and flavor profiles are engineered for the 18-35 demographic.
                </p>
                <p style={{ color: '#a1a1aa', marginBottom: '40px', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.9' }}>
                  We test our products in the real world—clubs, creative studios, and gaming setups. When you partner with us, you get a product that is already culturally validated.
                </p>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <span style={{ padding: '12px 20px', border: '1px solid #27272a', fontSize: '11px', color: '#71717a', fontFamily: 'Space Mono, monospace', letterSpacing: '0.05em' }}>
                    GEN Z OPTIMIZED
                  </span>
                  <span style={{ padding: '12px 20px', border: '1px solid #27272a', fontSize: '11px', color: '#71717a', fontFamily: 'Space Mono, monospace', letterSpacing: '0.05em' }}>
                    URBAN AESTHETIC
                  </span>
                  <span style={{ padding: '12px 20px', border: '1px solid #27272a', fontSize: '11px', color: '#71717a', fontFamily: 'Space Mono, monospace', letterSpacing: '0.05em' }}>
                    TREND AWARE
                  </span>
                </div>
              </div>

              <div style={{
                height: '500px',
                border: '1px solid #27272a',
                backgroundColor: '#0a0a0a',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(204, 255, 0, 0.1), transparent)',
                }}></div>
                <h3 className="font-display text-outline" style={{ 
                  fontSize: 'clamp(5rem, 12vw, 10rem)', 
                  transition: 'all 0.5s',
                }}>
                  HYPE
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section style={{ padding: '120px 24px', backgroundColor: '#0a0a0a', borderTop: '1px solid #1a1a1a', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px' }}>
              READY TO <span style={{ color: '#ccff00' }}>BUILD?</span>
            </h2>
            <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '16px', marginBottom: '48px', lineHeight: '1.8' }}>
              Whether you need 500 cans or 500,000 — we scale with your vision. Get in touch to start your white label journey.
            </p>
            <a href="/contact" className="btn-primary" style={{ padding: '20px 48px', fontSize: '14px' }}>
              START YOUR PROJECT
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#050505', borderTop: '1px solid #1a1a1a', paddingTop: '80px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', marginBottom: '60px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '48px' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: '24px', marginBottom: '16px' }}>THE SNUS FACTORY</h2>
            <p style={{ color: '#52525b', fontSize: '12px', maxWidth: '180px', fontFamily: 'Space Mono, monospace', lineHeight: '1.8' }}>
              Hyderabad, India
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '20px', color: '#71717a', letterSpacing: '0.1em' }}>QUICK LINKS</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', fontFamily: 'Space Mono, monospace', color: '#a1a1aa' }}>
              <li><a href="/catalog" style={{ color: 'inherit', textDecoration: 'none' }}>OEM Catalog</a></li>
              <li><a href="/manufacturing" style={{ color: 'inherit', textDecoration: 'none' }}>Manufacturing</a></li>
              <li><a href="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact Sales</a></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '20px', color: '#71717a', letterSpacing: '0.1em' }}>CONNECT</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', fontFamily: 'Space Mono, monospace', color: '#a1a1aa' }}>
              <li>business@thesnusfactory.in</li>
              <li>+91-8374901685</li>
            </ul>
          </div>
        </div>
        
        {/* Warning Banner */}
        <div style={{ backgroundColor: '#eab308', color: 'black', padding: '16px 24px', textAlign: 'center' }}>
          <p className="font-display" style={{ fontSize: 'clamp(12px, 2vw, 18px)' }}>
            WARNING: THIS PRODUCT CONTAINS NICOTINE. MANUFACTURING FOR 18+ BRANDS ONLY.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </>
  );
}

function CapabilityCard({ icon, title, desc, color }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        border: isHovered ? `1px solid ${color}` : '1px solid #27272a',
        padding: '48px 32px',
        transition: 'all 0.3s',
        cursor: 'default',
      }}
    >
      <div style={{ 
        fontSize: '48px', 
        marginBottom: '24px',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        transition: 'transform 0.3s',
      }}>
        {icon}
      </div>
      <h3 className="font-display" style={{ fontSize: '24px', marginBottom: '16px' }}>{title}</h3>
      <p style={{ color: '#a1a1aa', fontSize: '14px', fontFamily: 'Space Mono, monospace', lineHeight: '1.8' }}>
        {desc}
      </p>
    </div>
  );
}