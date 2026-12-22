'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteSettings } from '@/lib/supabase/types';

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: settings.name,
    short_name: settings.short_name,
    description: settings.description,
    tagline: settings.tagline,
    address: settings.address,
    email: settings.email,
    phone: settings.phone,
    linkedin: settings.linkedin || '',
    jurisdiction: settings.jurisdiction,
    company_number: settings.company_number,
    year: settings.year,
    disclaimer: settings.disclaimer || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save settings');
      }

      setMessage({ type: 'success', text: 'Settings saved successfully!' });
      router.refresh();
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'An error occurred' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {message && (
        <div
          className={`rounded-lg p-4 text-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-600'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Company Info */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-navy">Company Information</h2>

          <div>
            <label className="block text-sm font-medium text-navy">Company Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Short Name</label>
            <input
              type="text"
              name="short_name"
              value={formData.short_name}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Tagline</label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-navy">Jurisdiction</label>
              <input
                type="text"
                name="jurisdiction"
                value={formData.jurisdiction}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy">Company Number</label>
              <input
                type="text"
                name="company_number"
                value={formData.company_number}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-navy">Contact Information</h2>

          <div>
            <label className="block text-sm font-medium text-navy">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={2}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">LinkedIn URL</label>
            <input
              type="url"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Copyright Year</label>
            <input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-navy">Legal</h2>
        <div className="mt-4">
          <label className="block text-sm font-medium text-navy">Disclaimer</label>
          <textarea
            name="disclaimer"
            value={formData.disclaimer}
            onChange={handleChange}
            rows={3}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end rounded-xl border border-slate-200 bg-white p-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-leaf px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90 disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </form>
  );
}
