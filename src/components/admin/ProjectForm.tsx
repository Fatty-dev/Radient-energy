'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { DbProject } from '@/lib/supabase/types';

interface ProjectFormProps {
  project?: DbProject;
  isEdit?: boolean;
}

type ProjectItemInput = {
  title: string;
  text: string;
  accent?: 'leaf' | 'navy';
};

export function ProjectForm({ project, isEdit }: ProjectFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    slug: project?.slug || '',
    name: project?.name || '',
    short_name: project?.short_name || '',
    family: project?.family || 'chargerezq',
    status: project?.status || 'concept',
    status_label: project?.status_label || '',
    featured: project?.featured || false,
    tagline: project?.tagline || '',
    summary: project?.summary || '',
    home_summary: project?.home_summary || '',
    applications_line: project?.applications_line || '',
    image: project?.image || '',
    image_alt: project?.image_alt || '',
    image_placeholder: project?.image_placeholder || '',
    is_concept: project?.is_concept || false,
    is_active: project?.is_active ?? true,
    related: project?.related?.join(', ') || '',
    // Concept section
    concept_heading: (project?.concept as { heading?: string })?.heading || '',
    concept_paragraphs: ((project?.concept as { paragraphs?: string[] })?.paragraphs || []).join('\n\n'),
    // Combines section
    combines_eyebrow: (project?.combines as { eyebrow?: string })?.eyebrow || '',
    combines_heading: (project?.combines as { heading?: string })?.heading || '',
    combines_items: JSON.stringify((project?.combines as { items?: ProjectItemInput[] })?.items || [], null, 2),
    // Applications section
    applications_heading: (project?.applications as { heading?: string })?.heading || '',
    applications_intro: (project?.applications as { intro?: string })?.intro || '',
    applications_items: JSON.stringify((project?.applications as { items?: ProjectItemInput[] })?.items || [], null, 2),
    applications_note: (project?.applications as { note?: string })?.note || '',
    // Status panel
    status_panel_statement: (project?.status_panel as { statement?: string })?.statement || '',
    status_panel_items: ((project?.status_panel as { items?: string[] })?.items || []).join('\n'),
    status_panel_cta: (project?.status_panel as { cta?: string })?.cta || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      // Parse JSON fields
      let combinesItems: ProjectItemInput[] = [];
      let applicationsItems: ProjectItemInput[] = [];

      try {
        combinesItems = JSON.parse(formData.combines_items);
      } catch {
        throw new Error('Invalid JSON in "Combines Items" field');
      }

      try {
        applicationsItems = JSON.parse(formData.applications_items);
      } catch {
        throw new Error('Invalid JSON in "Applications Items" field');
      }

      const payload = {
        slug: formData.slug,
        name: formData.name,
        short_name: formData.short_name,
        family: formData.family,
        status: formData.status,
        status_label: formData.status_label,
        featured: formData.featured,
        tagline: formData.tagline,
        summary: formData.summary,
        home_summary: formData.home_summary,
        applications_line: formData.applications_line,
        image: formData.image || null,
        image_alt: formData.image_alt,
        image_placeholder: formData.image_placeholder,
        is_concept: formData.is_concept,
        is_active: formData.is_active,
        related: formData.related.split(',').map(s => s.trim()).filter(Boolean),
        concept: {
          heading: formData.concept_heading,
          paragraphs: formData.concept_paragraphs.split('\n\n').filter(Boolean),
        },
        combines: {
          eyebrow: formData.combines_eyebrow,
          heading: formData.combines_heading,
          items: combinesItems,
        },
        applications: {
          heading: formData.applications_heading,
          intro: formData.applications_intro || undefined,
          items: applicationsItems,
          note: formData.applications_note || undefined,
        },
        status_panel: {
          statement: formData.status_panel_statement,
          items: formData.status_panel_items.split('\n').filter(Boolean),
          cta: formData.status_panel_cta,
        },
      };

      const url = isEdit ? `/api/admin/projects/${project?.slug}` : '/api/admin/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save project');
      }

      setMessage({ type: 'success', text: isEdit ? 'Project updated!' : 'Project created!' });

      if (!isEdit) {
        // New project - redirect to edit page
        router.push(`/admin/projects/${data.slug}`);
      } else if (data.slug !== project?.slug) {
        // Slug changed - redirect to new URL
        router.push(`/admin/projects/${data.slug}`);
      } else {
        // Same slug - just refresh
        router.refresh();
      }
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'An error occurred' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/admin/projects/${project?.slug}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete project');
      }

      router.push('/admin/projects');
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'An error occurred' });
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

      {/* Basic Info */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Basic Information</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-navy">Slug (URL)</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              pattern="[a-z0-9-]+"
              placeholder="e.g., chargerezq-mobile"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Name</label>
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
            <label className="block text-sm font-medium text-navy">Family</label>
            <select
              name="family"
              value={formData.family}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            >
              <option value="chargerezq">ChargeRezQ</option>
              <option value="parks">Radiant Parks</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            >
              <option value="project">Project</option>
              <option value="platform">Platform</option>
              <option value="concept">Concept</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Status Label</label>
            <input
              type="text"
              name="status_label"
              value={formData.status_label}
              onChange={handleChange}
              required
              placeholder="e.g., Ready, Concept in development"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-leaf focus:ring-leaf"
            />
            <span className="text-sm text-navy">Featured on homepage</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_concept"
              checked={formData.is_concept}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-leaf focus:ring-leaf"
            />
            <span className="text-sm text-navy">Is Concept</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-leaf focus:ring-leaf"
            />
            <span className="text-sm text-navy">Active (visible on site)</span>
          </label>
        </div>
      </div>

      {/* Content */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Content</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy">Tagline</label>
            <textarea
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              required
              rows={2}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Summary</label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              required
              rows={3}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Home Summary</label>
            <textarea
              name="home_summary"
              value={formData.home_summary}
              onChange={handleChange}
              required
              rows={2}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Applications Line</label>
            <input
              type="text"
              name="applications_line"
              value={formData.applications_line}
              onChange={handleChange}
              required
              placeholder="e.g., roadside, retail, commercial property"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Images</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-navy">Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="/images/project.jpg"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Image Alt Text</label>
            <input
              type="text"
              name="image_alt"
              value={formData.image_alt}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-navy">Image Placeholder</label>
            <input
              type="text"
              name="image_placeholder"
              value={formData.image_placeholder}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
      </div>

      {/* Concept Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Concept Section</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy">Heading</label>
            <input
              type="text"
              name="concept_heading"
              value={formData.concept_heading}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Paragraphs (separate with blank line)</label>
            <textarea
              name="concept_paragraphs"
              value={formData.concept_paragraphs}
              onChange={handleChange}
              rows={6}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
      </div>

      {/* Combines Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Combines Section</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-navy">Eyebrow</label>
            <input
              type="text"
              name="combines_eyebrow"
              value={formData.combines_eyebrow}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Heading</label>
            <input
              type="text"
              name="combines_heading"
              value={formData.combines_heading}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-navy">
            Items (JSON array: {`[{"title": "...", "text": "...", "accent": "leaf|navy"}]`})
          </label>
          <textarea
            name="combines_items"
            value={formData.combines_items}
            onChange={handleChange}
            rows={8}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 font-mono text-sm text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
          />
        </div>
      </div>

      {/* Applications Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Applications Section</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-navy">Heading</label>
            <input
              type="text"
              name="applications_heading"
              value={formData.applications_heading}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Intro (optional)</label>
            <input
              type="text"
              name="applications_intro"
              value={formData.applications_intro}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-navy">
            Items (JSON array: {`[{"title": "...", "text": "..."}]`})
          </label>
          <textarea
            name="applications_items"
            value={formData.applications_items}
            onChange={handleChange}
            rows={8}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 font-mono text-sm text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
          />
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-navy">Note (optional)</label>
          <input
            type="text"
            name="applications_note"
            value={formData.applications_note}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
          />
        </div>
      </div>

      {/* Status Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Status Panel</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-navy">Statement</label>
            <textarea
              name="status_panel_statement"
              value={formData.status_panel_statement}
              onChange={handleChange}
              required
              rows={2}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">Items (one per line)</label>
            <textarea
              name="status_panel_items"
              value={formData.status_panel_items}
              onChange={handleChange}
              rows={4}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy">CTA Text</label>
            <input
              type="text"
              name="status_panel_cta"
              value={formData.status_panel_cta}
              onChange={handleChange}
              required
              placeholder="e.g., Enquire about this project"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>
        </div>
      </div>

      {/* Related Projects */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 font-semibold text-navy">Related Projects</h2>
        <div>
          <label className="block text-sm font-medium text-navy">Related Project Slugs (comma-separated)</label>
          <input
            type="text"
            name="related"
            value={formData.related}
            onChange={handleChange}
            placeholder="e.g., chargerezq-mobile, radiant-parks"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between rounded-xl border border-slate-200 bg-white p-6">
        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSubmitting}
            className="rounded-lg border border-red-300 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
          >
            Delete Project
          </button>
        )}
        <div className={`flex gap-3 ${!isEdit ? 'ml-auto' : ''}`}>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-leaf px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90 disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : isEdit ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </div>
    </form>
  );
}
