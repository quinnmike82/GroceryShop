import Link from 'next/link';
import { createServerSupabaseClient } from '../lib/supabase/server';
import type { Product } from '../types';
import { CATEGORIES } from '../types';
import ProductGrid from '../components/product/ProductGrid';

export const revalidate = 60;

async function getFeaturedProducts(): Promise<Product[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .eq('in_stock', true)
    .limit(8);
  return (data as Product[]) || [];
}

const categoryIcons: Record<string, string> = {
  Vegetables: '🥬',
  Fruits: '🍎',
  Dairy: '🥛',
  Snacks: '🍪',
  Drinks: '🥤',
  Household: '🧹',
};

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8">
      {/* Hero Banner */}
      <section className="mt-6 rounded-3xl overflow-hidden relative min-h-[360px] md:min-h-[400px] flex items-center bg-gradient-to-r from-green-600 to-green-500 shadow-lg">
        <div className="relative z-10 p-8 md:p-16 max-w-2xl">
          <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block uppercase tracking-wider">
            Fresh &amp; Fast
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Fresh Groceries{' '}
            <span className="text-green-200">Delivered</span> to Your Door
          </h1>
          <p className="text-white/90 text-lg mb-8 max-w-md">
            Quality local produce, organic dairy, and pantry essentials delivered in under 60 minutes.
          </p>
          <Link
            href="/shop"
            className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-orange-600 transition-colors inline-flex items-center gap-2"
          >
            Shop Now →
          </Link>
        </div>
      </section>

      {/* Category Shortcuts */}
      <section className="mt-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Shop by Category</h2>
          <Link href="/shop" className="text-green-600 font-semibold flex items-center gap-1 text-sm">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/shop?category=${encodeURIComponent(cat)}`}
              className="bg-white rounded-2xl p-6 flex flex-col items-center text-center group cursor-pointer hover:shadow-md transition-all border border-slate-100"
            >
              <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                {categoryIcons[cat] || '📦'}
              </span>
              <span className="font-bold text-sm text-slate-900">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Popular Products</h2>
            <Link href="/shop" className="text-green-600 font-semibold flex items-center gap-1 text-sm">
              View All →
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </section>
      )}

      {/* Promo Banner */}
      <section className="mt-16 bg-green-500 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Get 10% off your first order!
          </h2>
          <p className="text-white/90 mb-6 max-w-sm">
            Visit our shop and place your first order. We will confirm it personally.
          </p>
          <Link
            href="/shop"
            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors inline-block"
          >
            Start Shopping
          </Link>
        </div>
      </section>

      {/* Trust Section */}
      <section className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-slate-200 py-12 mb-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-3xl">
            ✅
          </div>
          <h4 className="text-lg font-bold mb-2">Freshness Guaranteed</h4>
          <p className="text-sm text-slate-500">Not happy with the quality? We&apos;ll replace it for free.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-3xl">
            🚚
          </div>
          <h4 className="text-lg font-bold mb-2">Same-Day Delivery</h4>
          <p className="text-sm text-slate-500">Order before 2 PM and get your groceries by evening.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-3xl">
            ⚡
          </div>
          <h4 className="text-lg font-bold mb-2">Simple Ordering</h4>
          <p className="text-sm text-slate-500">Easy checkout and we confirm your order personally.</p>
        </div>
      </section>
    </div>
  );
}
