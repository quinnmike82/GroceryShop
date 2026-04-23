'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '../../stores/cart-store';
import { formatPrice } from '../../lib/utils';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    if (!product.in_stock) return;
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      unit_label: product.unit_label,
      image_url: product.image_url,
      slug: product.slug,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 flex flex-col group relative overflow-hidden hover:shadow-md transition-shadow">
      {!product.in_stock && (
        <span className="absolute top-2 left-2 bg-slate-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
          OUT OF STOCK
        </span>
      )}
      {product.is_featured && product.in_stock && (
        <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
          FEATURED
        </span>
      )}

      <Link href={`/product/${product.slug}`} className="block">
        <div className="h-32 md:h-40 flex items-center justify-center mb-4 relative">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              width={200}
              height={200}
              className={`h-full w-full object-cover rounded-xl group-hover:scale-105 transition-transform ${!product.in_stock ? 'opacity-50' : ''}`}
            />
          ) : (
            <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
              No image
            </div>
          )}
        </div>
      </Link>

      <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 mb-1">
        {product.category}
      </span>

      <Link href={`/product/${product.slug}`}>
        <h3 className="font-semibold text-slate-900 mb-1 hover:text-green-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
      </Link>

      <p className="text-sm text-slate-500 mb-3">{product.unit_label}</p>

      <div className="mt-auto flex items-center justify-between">
        <span className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</span>
        <button
          onClick={handleAdd}
          disabled={!product.in_stock}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 shadow-md ${
            product.in_stock
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
          aria-label={`Add ${product.name} to cart`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
