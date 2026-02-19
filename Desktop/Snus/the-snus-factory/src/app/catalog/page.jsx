'use client';

import { useState } from 'react';

const products = [
  { 
    id: 1, 
    name: "LUSH ICE", 
    imgColor: "#be185d", 
    accent: "#f472b6", 
    desc: "Juicy Watermelon with a frosty finish.", 
    strength: "3mg", 
    strengthNum: 3, 
    tag: "FRUITY ICE", 
    category: "fruity" 
  },
  { 
    id: 2, 
    name: "COLA ICE", 
    imgColor: "#7c2d12", 
    accent: "#fb923c", 
    desc: "That first sip of chilled cola, now in a pouch.", 
    strength: "6mg", 
    strengthNum: 6, 
    tag: "SODA ICE", 
    category: "unique" 
  },
  { 
    id: 3, 
    name: "PEPPER MINT", 
    imgColor: "#14532d", 
    accent: "#4ade80", 
    desc: "Bold, spicy menthol hit.", 
    strength: "16mg", 
    strengthNum: 16, 
    tag: "MINT", 
    category: "mint" 
  },
  { 
    id: 4, 
    name: "COOL MINT", 
    imgColor: "#0c4a6e", 
    accent: "#38bdf8", 
    desc: "Icy, refreshing and crisp.", 
    strength: "21mg", 
    strengthNum: 21, 
    tag: "MINT", 
    category: "mint" 
  },
];

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Flavors' },
    { id: 'mint', label: 'Mint' },
    { id: 'fruity', label: 'Fruity' },
    { id: 'high', label: 'High Strength (14mg+)' },
  ];

  const filteredProducts = products.filter((product) => {
    switch (activeFilter) {
      case 'all':
        return true;
      case 'high':
        return product.strengthNum >= 14;
      case 'fruity':
        return product.category === 'fruity';
      case 'mint':
        return product.category === 'mint';
      default:
        return true;
    }
  });

  return (
    <div style={{ minHeight: '100vh', paddingTop: '150px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '16px', lineHeight: '1' }}>
          OEM CATALOG
        </h1>
        <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', maxWidth: '600px', marginBottom: '48px', fontSize: '14px', lineHeight: '1.7' }}>
          Browse our ready-to-label formulations. Contact us to discuss white labeling options for any of these flavors.
        </p>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '48px', paddingBottom: '24px', borderBottom: '1px solid #27272a' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              style={{
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                fontFamily: 'Space Mono, monospace',
                cursor: 'pointer',
                transition: 'all 0.3s',
                border: activeFilter === filter.id ? '1px solid #ccff00' : '1px solid #27272a',
                color: activeFilter === filter.id ? '#ccff00' : '#a1a1aa',
                backgroundColor: 'transparent',
              }}
              onMouseOver={(e) => {
                if (activeFilter !== filter.id) {
                  e.target.style.borderColor = '#fff';
                  e.target.style.color = '#fff';
                }
              }}
              onMouseOut={(e) => {
                if (activeFilter !== filter.id) {
                  e.target.style.borderColor = '#27272a';
                  e.target.style.color = '#a1a1aa';
                }
              }}
            >
              {filter.label} ({filter.id === 'all' 
                ? products.length 
                : products.filter(p => {
                    if (filter.id === 'high') return p.strengthNum >= 14;
                    if (filter.id === 'fruity') return p.category === 'fruity';
                    if (filter.id === 'mint') return p.category === 'mint';
                    return false;
                  }).length
              })
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ color: '#71717a', fontFamily: 'Space Mono, monospace' }}>
              No products found for this filter.
            </p>
          </div>
        )}

        {/* Contact CTA */}
        <div style={{ marginTop: '80px', padding: '60px', border: '1px solid #27272a', textAlign: 'center' }}>
          <h3 className="font-display" style={{ fontSize: '24px', marginBottom: '16px' }}>
            INTERESTED IN WHITE LABELING?
          </h3>
          <p style={{ color: '#a1a1aa', fontFamily: 'Space Mono, monospace', fontSize: '14px', marginBottom: '32px' }}>
            Contact our sales team to discuss MOQ, pricing, and custom formulations.
          </p>
          <a 
            href="/contact" 
            style={{
              display: 'inline-block',
              backgroundColor: '#ccff00',
              color: 'black',
              padding: '16px 32px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontFamily: 'Space Mono, monospace',
              fontSize: '14px',
              textDecoration: 'none',
            }}
          >
            Contact Sales
          </a>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: '#18181b',
        border: isHovered ? '1px solid #fff' : '1px solid #27272a',
        padding: '24px',
        cursor: 'pointer',
        transition: 'all 0.3s',
      }}
    >
      {/* Product Image */}
      <div style={{
        height: '192px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        marginBottom: '16px',
        borderRadius: '4px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow effect */}
        <div style={{
          position: 'absolute',
          width: '120px',
          height: '120px',
          backgroundColor: product.accent,
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: isHovered ? 0.4 : 0.2,
          transition: 'opacity 0.3s',
        }}></div>
        
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: product.imgColor,
          borderRadius: '8px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          transition: 'transform 0.3s',
          position: 'relative',
          zIndex: 1,
        }}></div>
        
        <span style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          fontSize: '10px',
          border: '1px solid #3f3f46',
          padding: '4px 8px',
          color: '#a1a1aa',
          fontFamily: 'Space Mono, monospace',
          zIndex: 2,
        }}>
          {product.tag}
        </span>
        
        <span style={{
          position: 'absolute',
          bottom: '8px',
          left: '8px',
          fontSize: '10px',
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: '4px 8px',
          color: product.accent,
          fontFamily: 'Space Mono, monospace',
          fontWeight: 'bold',
          zIndex: 2,
        }}>
          {product.strength}
        </span>
      </div>

      {/* Product Info */}
      <h3 className="font-display" style={{ fontSize: '20px', color: product.accent, marginBottom: '8px' }}>
        {product.name}
      </h3>
      <p style={{
        fontSize: '12px',
        color: '#71717a',
        fontFamily: 'Space Mono, monospace',
        marginBottom: '16px',
        lineHeight: '1.6',
      }}>
        {product.desc}
      </p>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #27272a' }}>
        <span style={{ fontSize: '12px', color: '#71717a', fontFamily: 'Space Mono, monospace' }}>
          MOQ: 500 CANS
        </span>
        <a 
          href="/contact"
          style={{
            color: isHovered ? '#000' : '#ccff00',
            backgroundColor: isHovered ? '#ccff00' : 'transparent',
            border: '1px solid #ccff00',
            padding: '6px 12px',
            fontSize: '10px',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 'bold',
            transition: 'all 0.3s',
            textDecoration: 'none',
          }}
        >
          INQUIRE
        </a>
      </div>
    </div>
  );
}