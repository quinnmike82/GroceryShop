import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createServerSupabaseClient } from '../../../../lib/supabase/server';
import type { OrderWithItems } from '../../../../types';
import { formatPrice, formatDate, getStatusLabel, getStatusColor } from '../../../../lib/utils';
import OrderStatusUpdater from './OrderStatusUpdater';

interface Props {
  params: Promise<{ id: string }>;
}

async function getOrder(id: string): Promise<OrderWithItems | null> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .eq('id', id)
    .single();
  return data as OrderWithItems | null;
}

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const order = await getOrder(id);

  if (!order) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <Link href="/admin/orders" className="text-sm text-green-600 hover:underline mb-2 inline-block">
        ← Back to Orders
      </Link>
      <div className="flex items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">Order Details</h1>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
          {getStatusLabel(order.status)}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Customer Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-4">Customer Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Name</span>
              <span className="font-medium">{order.customer_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Phone</span>
              <span className="font-medium">{order.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Type</span>
              <span className="font-medium capitalize">{order.fulfillment_type}</span>
            </div>
            {order.address && (
              <div className="flex justify-between">
                <span className="text-slate-500">Address</span>
                <span className="font-medium text-right max-w-[200px]">{order.address}</span>
              </div>
            )}
            {order.preferred_time && (
              <div className="flex justify-between">
                <span className="text-slate-500">Preferred Time</span>
                <span className="font-medium">{order.preferred_time}</span>
              </div>
            )}
            {order.note && (
              <div>
                <span className="text-slate-500 block mb-1">Notes</span>
                <p className="bg-slate-50 p-3 rounded-lg text-slate-700">{order.note}</p>
              </div>
            )}
          </div>
        </div>

        {/* Order Meta */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-4">Order Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Order ID</span>
              <code className="text-xs bg-slate-100 px-2 py-1 rounded">{order.id}</code>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date</span>
              <span className="font-medium">{formatDate(order.created_at)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total</span>
              <span className="font-bold text-lg">{formatPrice(order.total_amount)}</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            <h4 className="text-sm font-semibold mb-3">Update Status</h4>
            <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4">Items</h3>
        <div className="divide-y divide-slate-100">
          {order.order_items.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-3">
              <div>
                <p className="font-medium">{item.product_name_snapshot}</p>
                <p className="text-sm text-slate-500">
                  {formatPrice(item.unit_price)} × {item.quantity}
                </p>
              </div>
              <span className="font-bold">{formatPrice(item.subtotal)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-200 pt-4 mt-4 flex justify-between">
          <span className="text-lg font-bold">Total</span>
          <span className="text-lg font-bold">{formatPrice(order.total_amount)}</span>
        </div>
      </div>
    </div>
  );
}
