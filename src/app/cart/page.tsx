'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartHydrated, useCartStore } from '../../stores/cart-store';
import { formatPrice, calculateSubtotal } from '../../lib/utils';

export default function CartPage() {
  const hydrated = useCartHydrated();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const getTotal = useCartStore((s) => s.getTotal);

  if (!hydrated) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
        <p className="text-slate-500">Loading cart...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-slate-500 mb-8">
          Looks like you haven&apos;t added any items yet. Start shopping to fill your cart!
        </p>
        <Link
          href="/shop"
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors inline-block"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const total = getTotal();

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product_id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex gap-4"
            >
              <Link href={`/product/${item.slug}`} className="shrink-0">
                {item.image_url ? (
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 text-sm">
                    No img
                  </div>
                )}
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.slug}`}>
                  <h3 className="font-semibold text-slate-900 hover:text-green-600 transition-colors">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-sm text-slate-500">{item.unit_label}</p>
                <p className="text-sm font-bold text-slate-900 mt-1">
                  {formatPrice(item.price)} × {item.quantity} = {formatPrice(calculateSubtotal(item.price, item.quantity))}
                </p>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeItem(item.product_id)}
                  className="text-slate-400 hover:text-red-500 transition-colors text-sm"
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-24">
            <h3 className="text-lg font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span className="font-medium">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Delivery</span>
                <span className="font-medium text-green-600">Calculated at checkout</span>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-bold text-lg">{formatPrice(total)}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors block text-center"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="w-full text-green-600 py-3 rounded-xl font-medium hover:bg-green-50 transition-colors block text-center mt-2"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
