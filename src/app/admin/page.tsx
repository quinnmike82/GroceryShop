import Link from 'next/link';
import { createServerSupabaseClient } from '../../lib/supabase/server';
import { redirect } from 'next/navigation';

async function getStats() {
  const supabase = await createServerSupabaseClient();

  const { count: productCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  const { count: orderCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  const { count: pendingCount } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');

  return {
    products: productCount || 0,
    orders: orderCount || 0,
    pending: pendingCount || 0,
  };
}

export default async function AdminDashboard() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const stats = await getStats();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <AdminLogout />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Total Products</p>
          <p className="text-3xl font-bold text-slate-900">{stats.products}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Total Orders</p>
          <p className="text-3xl font-bold text-slate-900">{stats.orders}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">Pending Orders</p>
          <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/products"
          className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
        >
          <h3 className="text-xl font-bold mb-2">📦 Manage Products</h3>
          <p className="text-slate-500">Add, edit, or remove products from your store.</p>
        </Link>
        <Link
          href="/admin/orders"
          className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
        >
          <h3 className="text-xl font-bold mb-2">📋 Manage Orders</h3>
          <p className="text-slate-500">View and update order statuses.</p>
        </Link>
      </div>
    </div>
  );
}

function AdminLogout() {
  return (
    <form action="/api/admin/logout" method="POST">
      <button
        type="submit"
        className="text-sm text-slate-500 hover:text-red-600 transition-colors"
      >
        Sign Out
      </button>
    </form>
  );
}
