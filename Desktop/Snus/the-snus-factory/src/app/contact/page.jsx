'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    project_details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { data, error } = await supabase
        .from('partnership_inquiries')
        .insert([
          {
            company_name: formData.company_name,
            contact_name: formData.contact_name,
            email: formData.email,
            project_details: formData.project_details,
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        company_name: '',
        contact_name: '',
        email: '',
        project_details: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '150px', paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '48px', alignItems: 'start' }}>
        {/* Left Side - Info */}
        <div>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '24px', lineHeight: '1' }}>
            INITIATE<br />
            <span style={{ color: '#ff5500' }}>PARTNERSHIP</span>
          </h1>
          <p style={{ color: '#a1a1aa', marginBottom: '32px', fontFamily: 'Space Mono, monospace', fontSize: '14px', lineHeight: '1.7' }}>
            Ready to launch your brand? Contact our sales team directly for wholesale pricing, sample kits, and factory tours.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: 'Space Mono, monospace', fontSize: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: '#ff5500' }}>✉</span>
              <span>business@thesnusfactory.in</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: '#ff5500' }}>📞</span>
              <span>+46 70 123 4567 (Direct Sales)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: '#ff5500' }}>📍</span>
              <span>Stockholm, Sweden</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '24px', backgroundColor: '#18181b', padding: '32px', border: '1px solid #27272a' }}
        >
          {/* Success Message */}
          {submitStatus === 'success' && (
            <div style={{
              padding: '16px',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid #22c55e',
              color: '#22c55e',
              fontFamily: 'Space Mono, monospace',
              fontSize: '14px',
              textAlign: 'center',
            }}>
              ✓ Inquiry submitted successfully! We'll get back to you soon.
            </div>
          )}

          {/* Error Message */}
          {submitStatus === 'error' && (
            <div style={{
              padding: '16px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid #ef4444',
              color: '#ef4444',
              fontFamily: 'Space Mono, monospace',
              fontSize: '14px',
              textAlign: 'center',
            }}>
              ✕ Something went wrong. Please try again.
            </div>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#71717a', fontWeight: 'bold', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
              COMPANY / BRAND NAME *
            </label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
              className="input-dark"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#71717a', fontWeight: 'bold', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
                CONTACT NAME *
              </label>
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleChange}
                required
                className="input-dark"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#71717a', fontWeight: 'bold', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
                EMAIL *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input-dark"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', color: '#71717a', fontWeight: 'bold', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
              PROJECT DETAILS
            </label>
            <textarea
              name="project_details"
              rows={4}
              placeholder="Estimated monthly volume, target markets, etc."
              value={formData.project_details}
              onChange={handleChange}
              className="input-dark"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '16px',
              border: '1px solid #ff5500',
              color: isSubmitting ? '#71717a' : '#ff5500',
              backgroundColor: 'transparent',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontFamily: 'Space Mono, monospace',
              fontSize: '14px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              opacity: isSubmitting ? 0.6 : 1,
            }}
            onMouseOver={(e) => {
              if (!isSubmitting) {
                e.target.style.backgroundColor = '#ff5500';
                e.target.style.color = 'black';
              }
            }}
            onMouseOut={(e) => {
              if (!isSubmitting) {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#ff5500';
              }
            }}
          >
            {isSubmitting ? 'SUBMITTING...' : 'SEND INQUIRY'}
          </button>
        </form>
      </div>
    </div>
  );
}
