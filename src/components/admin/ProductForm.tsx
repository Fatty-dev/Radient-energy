'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { DbProduct } from '@/lib/supabase/types';

interface ProductFormProps {
  product?: DbProduct;
  isEdit?: boolean;
}

const categories = [
  { value: 'ev-chargers', label: 'EV Chargers' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'battery-storage', label: 'Battery Storage' },
];

export function ProductForm({ product, isEdit = false }: ProductFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    id: product?.id || '',
    name: product?.name || '',
    part_no: product?.part_no || '',
    supplier_part_no: product?.supplier_part_no || '',
    category: product?.category || 'ev-chargers',
    subcategory: product?.subcategory || '',
    price: product?.price?.toString() || '',
    image: product?.image || '',
    description: product?.description || '',
    features: product?.features?.join('\n') || '',
    warranty: product?.warranty || '',
    notes: product?.notes?.join('\n') || '',
    is_active: product?.is_active ?? true,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        features: formData.features.split('\n').filter(Boolean),
        notes: formData.notes.split('\n').filter(Boolean),
        specifications: product?.specifications || [],
      };

      const url = isEdit
        ? `/api/admin/products/${product?.id}`
        : '/api/admin/products';

      const response = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save product');
      }

      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to deactivate this product?')) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/admin/products/${product?.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete product');
      }

      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Basic Info */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-navy">Basic Information</h2>

          {!isEdit && (
            <div>
              <label className="block text-sm font-medium text-navy">
                Product ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                required
                placeholder="e.g., my-product-id"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
              <p className="mt-1 text-xs text-slate-500">URL-safe identifier (no spaces)</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-navy">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-navy">
                Part Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="part_no"
                value={formData.part_no}
                onChange={handleChange}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy">Supplier Part No</label>
              <input
                type="text"
                name="supplier_part_no"
                value={formData.supplier_part_no}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-navy">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy">Subcategory</label>
              <input
                type="text"
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-navy">
                Price (GBP) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                step="0.01"
                min="0"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy">
                Image URL <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                placeholder="/images/product.jpg"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_active"
              name="is_active"
              checked={formData.is_active}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-leaf focus:ring-leaf"
            />
            <label htmlFor="is_active" className="text-sm font-medium text-navy">
              Active (visible on website)
            </label>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-navy">Content</h2>

          <div>
            <label className="block text-sm font-medium text-navy">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Features</label>
            <textarea
              name="features"
              value={formData.features}
              onChange={handleChange}
              rows={5}
              placeholder="One feature per line"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
            <p className="mt-1 text-xs text-slate-500">Enter one feature per line</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Warranty</label>
            <input
              type="text"
              name="warranty"
              value={formData.warranty}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-navy">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              placeholder="One note per line"
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-navy focus:border-leaf focus:outline-none focus:ring-1 focus:ring-leaf"
            />
            <p className="mt-1 text-xs text-slate-500">Enter one note per line</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6">
        <div>
          {isEdit && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isSubmitting}
              className="text-sm font-medium text-red-600 hover:underline disabled:opacity-50"
            >
              Deactivate Product
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-leaf px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90 disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </div>
    </form>
  );
}
