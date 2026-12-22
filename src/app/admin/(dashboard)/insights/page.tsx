'use client';

import { useState, useEffect } from 'react';
import type { DbInsight } from '@/lib/supabase/types';

export default function InsightsPage() {
  const [insights, setInsights] = useState<DbInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    summary: '',
    status: 'draft' as 'draft' | 'in_preparation' | 'published',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchInsights();
  }, []);

  async function fetchInsights() {
    try {
      const res = await fetch('/api/admin/insights');
      const data = await res.json();
      if (Array.isArray(data)) {
        setInsights(data);
      } else {
        console.error('API error:', data);
        setInsights([]);
      }
    } catch (error) {
      console.error('Error fetching insights:', error);
      setInsights([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(id: string) {
    setSaving(true);
    try {
      const insight = insights.find(i => i.id === id);
      await fetch(`/api/admin/insights/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: insight?.slug,
          ...formData,
        }),
      });
      await fetchInsights();
      setEditingId(null);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this insight?')) return;
    try {
      await fetch(`/api/admin/insights/${id}`, { method: 'DELETE' });
      await fetchInsights();
    } catch (error) {
      console.error('Error deleting:', error);
    }
  }

  function startEdit(insight: DbInsight) {
    setEditingId(insight.id);
    setFormData({
      category: insight.category,
      title: insight.title,
      summary: insight.summary,
      status: insight.status,
    });
  }

  const statusColors = {
    draft: 'bg-slate-100 text-slate-600',
    in_preparation: 'bg-amber-100 text-amber-700',
    published: 'bg-green-100 text-green-700',
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold text-navy">Insights</h1>
        <p className="mt-1 text-slate-600">Manage articles and blog posts</p>
      </div>

      <div className="mt-6 space-y-4">
        {insights.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
            No insights found. Run the migration script to populate data:
            <pre className="mt-2 rounded bg-slate-100 p-2 text-sm">npx tsx scripts/migrate-to-database.ts</pre>
          </div>
        )}
        {insights.map((insight) => (
          <div key={insight.id} className="rounded-xl border border-slate-200 bg-white p-6">
            {editingId === insight.id ? (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-navy">Category</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                    >
                      <option value="draft">Draft</option>
                      <option value="in_preparation">In Preparation</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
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
                  <label className="block text-sm font-medium text-navy">Summary</label>
                  <textarea
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-navy"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(insight.id)}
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
                    <span className="text-xs text-slate-500">{insight.category}</span>
                    <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusColors[insight.status]}`}>
                      {insight.status.replace('_', ' ')}
                    </span>
                  </div>
                  <h3 className="mt-1 font-semibold text-navy">{insight.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{insight.summary}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(insight)}
                    className="text-sm font-medium text-leaf hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(insight.id)}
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
    </div>
  );
}
