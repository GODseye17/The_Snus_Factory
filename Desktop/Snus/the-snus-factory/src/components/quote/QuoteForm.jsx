'use client';

import { useState } from 'react';
import Input, { Textarea } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useQuote } from '@/lib/QuoteContext';

export default function QuoteForm() {
  const { quoteItems, clearQuote, closeDrawer } = useQuote();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Prepare data
    const submitData = {
      ...formData,
      products: quoteItems.map((item) => ({
        id: item.id,
        name: item.name,
        strength: item.strength,
      })),
      submittedAt: new Date().toISOString(),
    };

    // TODO: Replace with actual API call
    console.log('Quote Request:', submitData);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Reset
    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    });
    clearQuote();
    closeDrawer();
    alert('Quote request sent! We will contact you shortly.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-bold text-lime-400 uppercase text-sm mb-4">
        Your Details
      </h3>

      <Input
        name="name"
        placeholder="Full Name *"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <Input
        name="email"
        type="email"
        placeholder="Business Email *"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <Input
        name="phone"
        type="tel"
        placeholder="Phone Number *"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <Input
        name="company"
        placeholder="Company Name"
        value={formData.company}
        onChange={handleChange}
      />

      <Textarea
        name="message"
        placeholder="Message / Specific Requirements (MOQ, Custom Flavors, Target Markets, etc.)"
        rows={3}
        value={formData.message}
        onChange={handleChange}
      />

      <Button 
        type="submit" 
        className="w-full" 
        disabled={isSubmitting || quoteItems.length === 0}
      >
        {isSubmitting ? 'Sending...' : 'Get a Quote'}
      </Button>

      {quoteItems.length === 0 && (
        <p className="text-xs text-zinc-500 text-center">
          Add products to your quote first
        </p>
      )}
    </form>
  );
}