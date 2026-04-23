import Link from 'next/link';
import { createServerSupabaseClient } from '../../../lib/supabase/server';
import type { Order } from '../../../types';
import { formatPrice, formatDate, getStatusLabel, getStatusColor } from '../../../lib/utils';

export const dynamic = 'force-dynamic';

async function getOrders(): Promise<Order[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  return (data as Order[]) || [];
}

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-green-600 hover:underline mb-2 inline-block">
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold">Orders ({orders.length})</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-lg">No orders yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left p-4 font-semibold text-slate-600">Order</th>
                  <th className="text-left p-4 font-semibold text-slate-600">Customer</th>
                  <th className="text-left p-4 font-semibold text-slate-600">Type</th>
                  <th className="text-right p-4 font-semibold text-slate-600">Total</th>
                  <th className="text-center p-4 font-semibold text-slate-600">Status</th>
                  <th className="text-right p-4 font-semibold text-slate-600">Date</th>
                  <th className="text-right p-4 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="p-4">
                      <code className="text-xs bg-slate-100 px-2 py-1 rounded">
                        {order.id.slice(0, 8)}...
                      </code>
                    </td>
                    <td className="p-4">
                      <div className="font-medium">{order.customer_name}</div>
                      <div className="text-xs text-slate-400">{order.phone}</div>
                    </td>
                    <td className="p-4 capitalize text-slate-600">{order.fulfillment_type}</td>
                    <td className="p-4 text-right font-medium">{formatPrice(order.total_amount)}</td>
                    <td className="p-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="p-4 text-right text-slate-500 text-xs">{formatDate(order.created_at)}</td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-green-600 hover:underline text-xs font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
