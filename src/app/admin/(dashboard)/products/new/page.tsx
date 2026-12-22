import Link from 'next/link';
import { ProductForm } from '@/components/admin/ProductForm';

export default function NewProductPage() {
  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Products
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">Add New Product</h1>
      </div>

      <ProductForm />
    </div>
  );
}
