'use client';

import { useState, useEffect } from 'react';
import type { DbPartnership } from '@/lib/supabase/types';

export default function PartnershipsPage() {
  const [partnerships, setPartnerships] = useState<DbPartnership[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    eyebrow: '',
    heading: '',
    intro: '',
    bullets: '',
    note: '',
    cta: '',
    show_on_home: false,
    home_title: '',
    home_text: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchPartnerships();
  }, []);

  async function fetchPartnerships() {
    try {
      const res = await fetch('/api/admin/partnerships');
      const data = await res.json();
      if (Array.isArray(data)) {
        setPartnerships(data);
      } else {
        console.error('API error:', data);
        setPartnerships([]);
      }
    } catch (error) {
      console.error('Error fetching partnerships:', error);
      setPartnerships([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(id: string) {
    setSaving(true);
    try {
      await fetch(`/api/admin/partnerships/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          bullets: formData.bullets.split('\n').filter(Boolean),
          note: formData.note || null,
          home_title: formData.home_title || null,
          home_text: formData.home_text || null,
        }),
      });
      await fetchPartnerships();
      setEditingId(null);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(p: DbPartnership) {
    setEditingId(p.id);
    setFormData({
      eyebrow: p.eyebrow,
      heading: p.heading,
      intro: p.intro,
      bullets: p.bullets?.join('\n') || '',
      note: p.note || '',
      cta: p.cta,
      show_on_home: p.show_on_home,
      home_title: p.home_title || '',
      home_text: p.home_text || '',
    });
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Partnerships</h1>
        <p className="mt-1 text-slate-600">Manage partnership pathways</p>
      </div>

      <div className="mt-6 space-y-4">
        {partnerships.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
            No partnerships found. Run the migration script to populate data:
            <pre className="mt-2 rounded bg-slate-100 p-2 text-sm">npx tsx scripts/migrate-to-database.ts</pre>
          </div>
        )}
        {partnerships.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-6">
            {editingId === p.id ? (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Eyebrow</label>
                    <input
                      type="text"
                      value={formData.eyebrow}
                      onChange={(e) => setFormData({ ...formData, eyebrow: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">Heading</label>
                    <input
                      type="text"
                      value={formData.heading}
                      onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Intro</label>
                  <textarea
                    value={formData.intro}
                    onChange={(e) => setFormData({ ...formData, intro: e.target.value })}
                    rows={2}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Bullets (one per line)</label>
                  <textarea
                    value={formData.bullets}
                    onChange={(e) => setFormData({ ...formData, bullets: e.target.value })}
                    rows={4}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Note (optional)</label>
                    <input
                      type="text"
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">CTA Button Text</label>
                    <input
                      type="text"
                      value={formData.cta}
                      onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                </div>
                <div className="border-t pt-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.show_on_home}
                      onChange={(e) => setFormData({ ...formData, show_on_home: e.target.checked })}
                      className="h-4 w-4 rounded border-slate-300 text-leaf"
                    />
                    <span className="text-sm font-medium text-navy">Show on homepage</span>
                  </label>
                  {formData.show_on_home && (
                    <div className="mt-3 grid gap-4 lg:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-navy">Homepage Title</label>
                        <input
                          type="text"
                          value={formData.home_title}
                          onChange={(e) => setFormData({ ...formData, home_title: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy">Homepage Text</label>
                        <input
                          type="text"
                          value={formData.home_text}
                          onChange={(e) => setFormData({ ...formData, home_text: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(p.id)}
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
                    <span className="text-xs text-slate-500">{p.eyebrow}</span>
                    {p.show_on_home && (
                      <span className="rounded bg-leaf/10 px-2 py-0.5 text-xs font-medium text-leaf">
                        Homepage
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-semibold text-navy">{p.heading}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{p.intro}</p>
                </div>
                <button
                  onClick={() => startEdit(p)}
                  className="text-sm font-medium text-leaf hover:underline"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
