import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { OrderStatusForm } from './OrderStatusForm';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function getOrder(id: string) {
  const supabase = createAdminClient();
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !order) return null;

  const { data: items } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', id);

  return { ...order, items: items || [] };
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    notFound();
  }

  const shippingAddress = order.shipping_address as {
    firstName?: string;
    lastName?: string;
    addressLine1?: string;
    city?: string;
    postcode?: string;
    country?: string;
  };

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/orders" className="text-sm text-slate-500 hover:text-navy">
          &larr; Back to Orders
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-navy">{order.order_number}</h1>
        <p className="mt-1 text-slate-600">Placed on {formatDate(order.created_at)}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <div className="rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 px-6 py-4">
              <h2 className="font-semibold text-navy">Order Items</h2>
            </div>
            <ul className="divide-y divide-slate-100">
              {order.items.map((item: { id: string; product_name: string; product_part_no: string; quantity: number; unit_price: number; total_price: number }) => (
                <li key={item.id} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-medium text-navy">{item.product_name}</p>
                    <p className="text-sm text-slate-500">
                      {item.product_part_no} &times; {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-navy">{formatCurrency(Number(item.total_price))}</p>
                </li>
              ))}
            </ul>
            <div className="border-t border-slate-200 px-6 py-4">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Subtotal</dt>
                  <dd className="font-medium text-navy">{formatCurrency(Number(order.subtotal))}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">VAT (20%)</dt>
                  <dd className="font-medium text-navy">{formatCurrency(Number(order.vat))}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Shipping</dt>
                  <dd className="font-medium text-navy">{formatCurrency(Number(order.shipping))}</dd>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <dt className="font-semibold text-navy">Total</dt>
                  <dd className="font-semibold text-navy">{formatCurrency(Number(order.total))}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-navy">Customer Notes</h2>
              <p className="mt-2 text-sm text-slate-600">{order.notes}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Status */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Order Status</h2>
            <OrderStatusForm orderId={order.id} currentStatus={order.status} />
          </div>

          {/* Customer */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Customer</h2>
            <p className="mt-2 text-sm text-slate-600">{order.guest_email}</p>
          </div>

          {/* Shipping Address */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-navy">Shipping Address</h2>
            <address className="mt-2 text-sm not-italic text-slate-600">
              {shippingAddress.firstName} {shippingAddress.lastName}<br />
              {shippingAddress.addressLine1}<br />
              {shippingAddress.city}, {shippingAddress.postcode}<br />
              {shippingAddress.country}
            </address>
          </div>
        </div>
      </div>
    </div>
  );
}
