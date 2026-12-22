import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';

async function getDashboardStats() {
  const supabase = createAdminClient();

  // Get order stats
  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  const { count: pendingOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .in('status', ['pending', 'confirmed', 'processing']);

  // Get this month's orders
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const { data: monthOrders } = await supabase
    .from('orders')
    .select('total')
    .gte('created_at', startOfMonth.toISOString());

  const monthlyRevenue = monthOrders?.reduce((sum, order) => sum + Number(order.total), 0) || 0;

  // Get enquiry stats
  const { count: newEnquiries } = await supabase
    .from('enquiries')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new');

  // Get product count
  const { count: totalProducts } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true);

  // Get recent orders
  const { data: recentOrders } = await supabase
    .from('orders')
    .select('id, order_number, guest_email, total, status, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  return {
    totalOrders: totalOrders || 0,
    pendingOrders: pendingOrders || 0,
    monthlyRevenue,
    monthlyOrders: monthOrders?.length || 0,
    newEnquiries: newEnquiries || 0,
    totalProducts: totalProducts || 0,
    recentOrders: recentOrders || [],
  };
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-cyan-100 text-cyan-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
      <p className="mt-1 text-slate-600">Welcome to your admin panel</p>

      {/* Stats Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Total Orders</p>
          <p className="mt-2 text-3xl font-bold text-navy">{stats.totalOrders}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Revenue This Month</p>
          <p className="mt-2 text-3xl font-bold text-leaf">{formatCurrency(stats.monthlyRevenue)}</p>
          <p className="mt-1 text-xs text-slate-500">{stats.monthlyOrders} orders</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Pending Orders</p>
          <p className="mt-2 text-3xl font-bold text-navy">{stats.pendingOrders}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">New Enquiries</p>
          <p className="mt-2 text-3xl font-bold text-navy">{stats.newEnquiries}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/products" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-leaf">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-navy">Products</p>
            <p className="text-sm text-slate-500">{stats.totalProducts} active</p>
          </div>
        </Link>
        <Link href="/admin/orders" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-leaf">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-navy">Orders</p>
            <p className="text-sm text-slate-500">View all orders</p>
          </div>
        </Link>
        <Link href="/admin/enquiries" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-leaf">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-navy">Enquiries</p>
            <p className="text-sm text-slate-500">{stats.newEnquiries} new</p>
          </div>
        </Link>
        <Link href="/admin/settings" className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-leaf">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-navy">Settings</p>
            <p className="text-sm text-slate-500">Site configuration</p>
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm font-medium text-leaf hover:underline">
            View all &rarr;
          </Link>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stats.recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                    No orders yet
                  </td>
                </tr>
              ) : (
                stats.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy">
                      <Link href={`/admin/orders/${order.id}`} className="hover:underline">
                        {order.order_number}
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{order.guest_email}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy">{formatCurrency(Number(order.total))}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{formatDate(order.created_at)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
