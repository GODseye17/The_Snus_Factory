'use client';

import { useState, useEffect } from 'react';

const certifications = [
  { title: 'ISO 22000', desc: 'Food Safety Management', icon: '🏅' },
  { title: 'FDA Registered', desc: 'US Market Compliant', icon: '✓' },
  { title: 'GMP Certified', desc: 'Good Manufacturing Practice', icon: '🔬' },
  { title: 'EU TPD', desc: 'European Tobacco Directive', icon: '🇪🇺' },
];

const stats = [
  { value: '1 Lakh', label: 'Pouches / Month' },
  { value: '9+', label: 'Countries Served' },
  { value: '96.5%', label: 'Quality Rate' },
  { value: '<48h', label: 'Sample Turnaround' },
];

const processes = [
  {
    step: '01',
    title: 'Formulation',
    desc: 'Our R&D team develops your custom flavor profile and nicotine strength. We use pharmaceutical-grade nicotine and food-grade flavorings.',
    color: '#ccff00',
  },
  {
    step: '02',
    title: 'Production',
    desc: 'High-speed automated lines produce consistent, premium quality pouches. Each batch undergoes rigorous quality control.',
    color: '#00f0ff',
  },
  {
    step: '03',
    title: 'Quality Assurance',
    desc: 'Every shipment includes Certificate of Analysis (CoA). We test for purity, weight consistency, and nicotine accuracy.',
    color: '#b026ff',
  },
  {
    step: '04',
    title: 'Global Shipping',
    desc: 'We handle export documentation and logistics. Shipping to EU, US, UK, Asia, and beyond with compliant packaging.',
    color: '#ff5500',
  },
];

export default function ManufacturingPage() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '150px', paddingBottom: '80px' }}>
      {/* Hero Section */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px', textAlign: 'center', marginBottom: '80px' }}>
        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '24px', lineHeight: '1' }}>
          THE <span style={{ color: '#b026ff' }}>FACILITY</span>
        </h1>
        <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '16px', lineHeight: '1.7' }}>
          State-of-the-art pharmaceutical-grade manufacturing in Scandinavia. ISO certified. FDA compliant. Built for scale.
        </p>
      </div>

      {/* Stats Section */}
      <div style={{ backgroundColor: '#18181b', borderTop: '1px solid #27272a', borderBottom: '1px solid #27272a', padding: '64px 24px', marginBottom: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} />
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', marginBottom: '80px' }}>
        <span style={{ color: '#b026ff', fontSize: '12px', fontFamily: 'Space Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Compliance
        </span>
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '16px', marginBottom: '48px' }}>
          ISO Certified. FDA Compliant.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
          {certifications.map((cert, i) => (
            <CertCard key={i} cert={cert} />
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid #27272a', borderBottom: '1px solid #27272a', padding: '80px 24px', marginBottom: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <span style={{ color: '#00f0ff', fontSize: '12px', fontFamily: 'Space Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Our Process
          </span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '16px', marginBottom: '48px' }}>
            From Concept to Container
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {processes.map((process, i) => (
              <ProcessCard key={i} process={process} />
            ))}
          </div>
        </div>
      </div>

      {/* Quality & Capacity Sections */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        {/* Section 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center', marginBottom: '80px' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '16px', lineHeight: '1.1' }}>
              PHARMACEUTICAL<br />GRADE QUALITY
            </h2>
            <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.8' }}>
              Every batch is tested for purity, weight consistency, and nicotine accuracy. We provide Certificates of Analysis (CoA) for every shipment, ensuring your brand maintains the highest standards.
            </p>
          </div>
          <QualityControlBox />
        </div>

        {/* Section 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center', marginBottom: '80px' }}>
          <CapacityBox />
          <div>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', marginBottom: '16px', lineHeight: '1.1' }}>
              PRODUCTION<br />CAPACITY
            </h2>
            <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.8' }}>
              Our automated production lines can manufacture over 1 lakh pouches per month. Whether you need 500 cans or 500,000, we scale with your demand while maintaining consistent quality.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ textAlign: 'center', padding: '80px 24px', borderTop: '1px solid #27272a' }}>
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '24px' }}>
          Ready to Scale?
        </h2>
        <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', maxWidth: '500px', margin: '0 auto 32px', fontSize: '14px' }}>
          Schedule a factory tour or request sample kits. Our team is ready to discuss your production needs.
        </p>
        <CTAButton />
      </div>
    </div>
  );
}

function StatCard({ stat }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ textAlign: 'center', cursor: 'default' }}
    >
      <div 
        className="font-display" 
        style={{ 
          fontSize: 'clamp(2rem, 4vw, 3rem)', 
          color: isHovered ? '#ccff00' : '#ffffff',
          marginBottom: '8px',
          transition: 'color 0.3s',
        }}
      >
        {stat.value}
      </div>
      <div style={{ fontSize: '12px', color: '#71717a', fontFamily: 'Space Mono, monospace', textTransform: 'uppercase' }}>
        {stat.label}
      </div>
    </div>
  );
}

function CertCard({ cert }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        padding: '24px',
        border: isHovered ? '1px solid rgba(176, 38, 255, 0.5)' : '1px solid #27272a',
        backgroundColor: isHovered ? 'rgba(176, 38, 255, 0.05)' : 'transparent',
        transition: 'all 0.3s',
        cursor: 'default',
      }}
    >
      <div style={{ 
        fontSize: '32px', 
        marginBottom: '16px',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        transition: 'transform 0.3s',
      }}>
        {cert.icon}
      </div>
      <h3 className="font-display" style={{ fontSize: '18px', marginBottom: '8px' }}>{cert.title}</h3>
      <p style={{ fontSize: '12px', color: '#71717a', fontFamily: 'Space Mono, monospace' }}>{cert.desc}</p>
    </div>
  );
}

function ProcessCard({ process }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        gap: '24px',
        alignItems: 'flex-start',
        paddingBottom: '32px',
        borderBottom: '1px solid #27272a',
        cursor: 'default',
      }}
    >
      <div style={{ flexShrink: 0 }}>
        <span 
          className="font-display" 
          style={{ 
            fontSize: '48px', 
            color: isHovered ? process.color : 'rgba(255,255,255,0.1)',
            transition: 'color 0.3s',
          }}
        >
          {process.step}
        </span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: process.color,
            boxShadow: isHovered ? `0 0 20px ${process.color}` : 'none',
            transition: 'box-shadow 0.3s',
          }}></div>
          <h3 className="font-display" style={{ fontSize: '20px' }}>{process.title}</h3>
        </div>
        <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.7' }}>
          {process.desc}
        </p>
      </div>
    </div>
  );
}

function QualityControlBox() {
  const [isActive, setIsActive] = useState(true);

  return (
    <div
      onClick={() => setIsActive(!isActive)}
      style={{
        height: '256px',
        backgroundColor: '#18181b',
        border: '1px solid #27272a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        backgroundColor: isActive ? '#22c55e' : '#ef4444',
        marginBottom: '16px',
        boxShadow: isActive ? '0 0 20px #22c55e' : '0 0 20px #ef4444',
      }}></div>
      
      <span style={{ 
        fontFamily: 'Space Mono, monospace', 
        color: isActive ? '#b026ff' : '#ef4444',
        fontSize: '14px',
      }}>
        QUALITY CONTROL: {isActive ? 'ACTIVE' : 'PAUSED'}
      </span>
      
      <span style={{ 
        fontFamily: 'Space Mono, monospace', 
        color: '#52525b',
        fontSize: '10px',
        marginTop: '8px',
      }}>
        (click to toggle)
      </span>
    </div>
  );
}

function CapacityBox() {
  return (
    <div
      style={{
        height: '256px',
        backgroundColor: '#18181b',
        border: '1px solid #27272a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}></div>
      
      <span className="font-display" style={{ fontSize: '80px', color: '#27272a', position: 'relative' }}>
        1 Lakh
      </span>
      <span style={{ 
        fontFamily: 'Space Mono, monospace', 
        color: '#52525b',
        fontSize: '12px',
        position: 'relative',
      }}>
        POUCHES / MONTH
      </span>
    </div>
  );
}

function CTAButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="/contact"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'inline-block',
        backgroundColor: isHovered ? 'transparent' : '#ccff00',
        color: isHovered ? '#ccff00' : 'black',
        padding: '16px 32px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontFamily: 'Space Mono, monospace',
        fontSize: '14px',
        letterSpacing: '0.05em',
        textDecoration: 'none',
        transition: 'all 0.3s',
        border: '1px solid #ccff00',
        cursor: 'pointer',
      }}
    >
      Contact Sales Team
    </a>
  );
}