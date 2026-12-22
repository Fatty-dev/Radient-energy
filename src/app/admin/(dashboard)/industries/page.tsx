'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { DbIndustry } from '@/lib/supabase/types';

export default function IndustriesPage() {
  const [industries, setIndustries] = useState<DbIndustry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: '', text: '', show_on_home: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchIndustries();
  }, []);

  async function fetchIndustries() {
    try {
      const res = await fetch('/api/admin/industries');
      const data = await res.json();
      // Handle error responses or non-array data
      if (Array.isArray(data)) {
        setIndustries(data);
      } else {
        console.error('API error:', data);
        setIndustries([]);
      }
    } catch (error) {
      console.error('Error fetching industries:', error);
      setIndustries([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(id: string) {
    setSaving(true);
    try {
      await fetch(`/api/admin/industries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      await fetchIndustries();
      setEditingId(null);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this industry?')) return;
    try {
      await fetch(`/api/admin/industries/${id}`, { method: 'DELETE' });
      await fetchIndustries();
    } catch (error) {
      console.error('Error deleting:', error);
    }
  }

  function startEdit(industry: DbIndustry) {
    setEditingId(industry.id);
    setFormData({
      title: industry.title,
      text: industry.text,
      show_on_home: industry.show_on_home,
    });
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Industries</h1>
          <p className="mt-1 text-slate-600">Manage industry sectors displayed on the website</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {industries.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
            No industries found. Run the migration script to populate data:
            <pre className="mt-2 rounded bg-slate-100 p-2 text-sm">npx tsx scripts/migrate-to-database.ts</pre>
          </div>
        )}
        {industries.map((industry) => (
          <div key={industry.id} className="rounded-xl border border-slate-200 bg-white p-6">
            {editingId === industry.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-navy">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Description</label>
                  <textarea
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.show_on_home}
                    onChange={(e) => setFormData({ ...formData, show_on_home: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-leaf"
                  />
                  <span className="text-sm text-navy">Show on homepage</span>
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(industry.id)}
                    disabled={saving}
                    className="rounded-lg bg-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-leaf/90"
                  >
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-navy">{industry.title}</h3>
                    {industry.show_on_home && (
                      <span className="rounded bg-leaf/10 px-2 py-0.5 text-xs font-medium text-leaf">
                        Homepage
                      </span>
                    )}
                    {!industry.is_active && (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600">
                        Inactive
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{industry.text}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(industry)}
                    className="text-sm font-medium text-leaf hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(industry.id)}
                    className="text-sm font-medium text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-mist p-4 text-sm text-slate-600">
        <p><strong>Note:</strong> Industries with &quot;Homepage&quot; badge appear in the Industries section on the homepage.</p>
      </div>
    </div>
  );
}
