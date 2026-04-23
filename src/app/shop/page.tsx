'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, useCallback, Suspense } from 'react';
import { createClient } from '../../lib/supabase/client';
import type { Product, SortOption } from '../../types';
import { CATEGORIES, SORT_OPTIONS } from '../../types';
import ProductGrid from '../../components/product/ProductGrid';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = (searchParams.get('sort') as SortOption) || 'name-asc';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    let query = supabase.from('products').select('*');

    if (category) {
      query = query.eq('category', category);
    }
    if (search) {
      query = query.ilike('name', `%${search}%`);
    }

    switch (sort) {
      case 'name-asc':
        query = query.order('name', { ascending: true });
        break;
      case 'name-desc':
        query = query.order('name', { ascending: false });
        break;
      case 'price-asc':
        query = query.order('price', { ascending: true });
        break;
      case 'price-desc':
        query = query.order('price', { ascending: false });
        break;
      case 'newest':
        query = query.order('created_at', { ascending: false });
        break;
    }

    const { data } = await query;
    setProducts((data as Product[]) || []);
    setLoading(false);
  }, [category, search, sort]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchProducts();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [fetchProducts]);

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Shop</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            defaultValue={search}
            onChange={(e) => {
              const value = e.target.value;
              if (value.length === 0 || value.length >= 2) {
                updateParams('search', value);
              }
            }}
            className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
        </div>

        {/* Category filter */}
        <select
          value={category}
          onChange={(e) => updateParams('category', e.target.value)}
          className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => updateParams('sort', e.target.value)}
          className="bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Active filters */}
      {(category || search) && (
        <div className="flex gap-2 mb-6 flex-wrap">
          {category && (
            <button
              onClick={() => updateParams('category', '')}
              className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 hover:bg-green-100"
            >
              {category} ✕
            </button>
          )}
          {search && (
            <button
              onClick={() => updateParams('search', '')}
              className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 hover:bg-green-100"
            >
              &quot;{search}&quot; ✕
            </button>
          )}
        </div>
      )}

      {/* Products */}
      {loading ? (
        <div className="text-center py-16 text-slate-500">
          <p className="text-lg">Loading products...</p>
        </div>
      ) : (
        <ProductGrid
          products={products}
          emptyMessage="No products match your search. Try different filters."
        />
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-16 text-center text-slate-500">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
