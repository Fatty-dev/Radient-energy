import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { ProductForm } from '@/components/admin/ProductForm';

async function getProduct(id: string) {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Products
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">Edit Product</h1>
        <p className="mt-1 text-slate-600">{product.name}</p>
      </div>

      <ProductForm product={product} isEdit />
    </div>
  );
}
