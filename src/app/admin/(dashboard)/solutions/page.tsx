'use client';

import { useState, useEffect } from 'react';
import type { DbPillar, DbSystemFlow, DbChallenge } from '@/lib/supabase/types';

export default function SolutionsPage() {
  const [pillars, setPillars] = useState<DbPillar[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    number: '',
    title: '',
    short_title: '',
    home_summary: '',
    description: '',
    tags: '',
    connects: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchPillars();
  }, []);

  async function fetchPillars() {
    try {
      const res = await fetch('/api/admin/solutions/pillars');
      const data = await res.json();
      setPillars(data);
    } catch (error) {
      console.error('Error fetching pillars:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(id: string) {
    setSaving(true);
    try {
      const pillar = pillars.find(p => p.id === id);
      await fetch(`/api/admin/solutions/pillars/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: pillar?.slug,
          icon: pillar?.icon,
          tone: pillar?.tone,
          tone_label: pillar?.tone_label,
          seen_in: pillar?.seen_in,
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      });
      await fetchPillars();
      setEditingId(null);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(pillar: DbPillar) {
    setEditingId(pillar.id);
    setFormData({
      number: pillar.number,
      title: pillar.title,
      short_title: pillar.short_title,
      home_summary: pillar.home_summary,
      description: pillar.description,
      tags: pillar.tags?.join(', ') || '',
      connects: pillar.connects,
    });
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Solutions</h1>
        <p className="mt-1 text-slate-600">Manage solution pillars and content</p>
      </div>

      <h2 className="mt-8 text-lg font-semibold text-navy">Pillars</h2>
      <div className="mt-4 space-y-4">
        {pillars.map((pillar) => (
          <div key={pillar.id} className="rounded-xl border border-slate-200 bg-white p-6">
            {editingId === pillar.id ? (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-3">
                  <div>
                    <label className="block text-sm font-medium text-navy">Number</label>
                    <input
                      type="text"
                      value={formData.number}
                      onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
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
                    <label className="block text-sm font-medium text-navy">Short Title</label>
                    <input
                      type="text"
                      value={formData.short_title}
                      onChange={(e) => setFormData({ ...formData, short_title: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Homepage Summary</label>
                  <textarea
                    value={formData.home_summary}
                    onChange={(e) => setFormData({ ...formData, home_summary: e.target.value })}
                    rows={2}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy">Connects</label>
                  <textarea
                    value={formData.connects}
                    onChange={(e) => setFormData({ ...formData, connects: e.target.value })}
                    rows={2}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(pillar.id)}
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
                    <span className="rounded bg-navy/10 px-2 py-0.5 text-xs font-medium text-navy">
                      {pillar.number}
                    </span>
                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${
                      pillar.tone === 'capability' ? 'bg-leaf/10 text-leaf' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {pillar.tone_label}
                    </span>
                  </div>
                  <h3 className="mt-2 font-semibold text-navy">{pillar.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{pillar.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {pillar.tags?.map((tag, i) => (
                      <span key={i} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => startEdit(pillar)}
                  className="text-sm font-medium text-leaf hover:underline"
                >
                  Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-lg bg-mist p-4 text-sm text-slate-600">
        <p><strong>Note:</strong> System flow and challenges can be managed in the database directly for now.</p>
      </div>
    </div>
  );
}
