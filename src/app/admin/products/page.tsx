import Link from 'next/link';
import { createServerSupabaseClient } from '../../../lib/supabase/server';
import type { Product } from '../../../types';
import { formatPrice } from '../../../lib/utils';
import DeleteProductButton from './DeleteProductButton';

export const dynamic = 'force-dynamic';

async function getProducts(): Promise<Product[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .order('name', { ascending: true });
  return (data as Product[]) || [];
}

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href="/admin" className="text-sm text-green-600 hover:underline mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold">Products ({products.length})</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
        >
          + Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-lg">No products yet. Add your first product!</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left p-4 font-semibold text-slate-600">Product</th>
                  <th className="text-left p-4 font-semibold text-slate-600">Category</th>
                  <th className="text-right p-4 font-semibold text-slate-600">Price</th>
                  <th className="text-center p-4 font-semibold text-slate-600">Stock</th>
                  <th className="text-center p-4 font-semibold text-slate-600">Status</th>
                  <th className="text-right p-4 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="p-4">
                      <div className="font-medium text-slate-900">{product.name}</div>
                      <div className="text-xs text-slate-400">{product.slug}</div>
                    </td>
                    <td className="p-4 text-slate-600">{product.category}</td>
                    <td className="p-4 text-right font-medium">{formatPrice(product.price)}</td>
                    <td className="p-4 text-center">{product.stock_quantity}</td>
                    <td className="p-4 text-center">
                      {product.in_stock ? (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          In Stock
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Link
                          href={`/admin/products/${product.id}/edit`}
                          className="text-green-600 hover:underline text-xs font-medium"
                        >
                          Edit
                        </Link>
                        <DeleteProductButton productId={product.id} productName={product.name} />
                      </div>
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
