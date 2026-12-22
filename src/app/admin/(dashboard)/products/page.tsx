import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}

function CategoryBadge({ category }: { category: string }) {
  const colors: Record<string, string> = {
    'ev-chargers': 'bg-blue-100 text-blue-800',
    'accessories': 'bg-purple-100 text-purple-800',
    'battery-storage': 'bg-green-100 text-green-800',
  };

  const labels: Record<string, string> = {
    'ev-chargers': 'EV Chargers',
    'accessories': 'Accessories',
    'battery-storage': 'Battery Storage',
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${colors[category] || 'bg-gray-100 text-gray-800'}`}>
      {labels[category] || category}
    </span>
  );
}

async function getProducts() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('category')
    .order('sort_order')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Products</h1>
          <p className="mt-1 text-slate-600">Manage your product catalog</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf/90"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Part No</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-sm text-slate-500">
                  No products found. <Link href="/admin/products/new" className="text-leaf hover:underline">Add your first product</Link>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        {product.image && (
                          <img
                            src={product.image}
                            alt=""
                            className="h-full w-full object-contain p-1"
                          />
                        )}
                      </div>
                      <div className="max-w-xs">
                        <p className="truncate font-medium text-navy">{product.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{product.part_no}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <CategoryBadge category={product.category} />
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy">
                    {formatCurrency(Number(product.price))}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {product.is_active ? (
                      <span className="inline-flex items-center gap-1 text-green-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="font-medium text-leaf hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
