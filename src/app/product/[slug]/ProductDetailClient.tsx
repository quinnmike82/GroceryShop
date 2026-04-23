'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useCartStore } from '../../../stores/cart-store';
import { formatPrice } from '../../../lib/utils';
import type { Product } from '../../../types';

interface Props {
  product: Product;
}

export default function ProductDetailClient({ product }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    if (!product.in_stock) return;
    for (let i = 0; i < quantity; i++) {
      addItem({
        product_id: product.id,
        name: product.name,
        price: product.price,
        unit_label: product.unit_label,
        image_url: product.image_url,
        slug: product.slug,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Product Image */}
      <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-full object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-lg">
            No image available
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-col">
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold uppercase tracking-wider w-fit mb-3">
          {product.category}
        </span>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">{product.name}</h1>

        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</span>
          <span className="text-slate-500">/ {product.unit_label}</span>
          {product.in_stock ? (
            <span className="ml-4 px-2 py-0.5 bg-green-50 text-green-700 font-semibold rounded text-sm">
              In Stock
            </span>
          ) : (
            <span className="ml-4 px-2 py-0.5 bg-red-50 text-red-700 font-semibold rounded text-sm">
              Out of Stock
            </span>
          )}
        </div>

        {/* Cart Actions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Quantity</span>
              <div className="flex items-center bg-slate-50 rounded-full p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-full"
                >
                  −
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-green-600 hover:bg-green-50 rounded-full"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.in_stock}
              className={`w-full h-14 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                !product.in_stock
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : added
                  ? 'bg-green-700 text-white'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-lg active:scale-[0.98]'
              }`}
            >
              {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
            </button>
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-3">Description</h3>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>
          </div>
        )}

        {/* Info Table */}
        <div className="border-t border-slate-100 pt-6">
          <div className="grid grid-cols-2 gap-y-4 text-sm">
            {product.origin && (
              <>
                <div className="text-slate-500">Origin</div>
                <div className="text-slate-900 font-semibold text-right">{product.origin}</div>
              </>
            )}
            {product.storage_info && (
              <>
                <div className="text-slate-500">Storage</div>
                <div className="text-slate-900 font-semibold text-right">{product.storage_info}</div>
              </>
            )}
            <div className="text-slate-500">Unit</div>
            <div className="text-slate-900 font-semibold text-right">{product.unit_label}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
