'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCartStore } from '../../stores/cart-store';
import { checkoutWithAddressSchema, type CheckoutInput } from '../../lib/validators';
import { formatPrice, calculateSubtotal } from '../../lib/utils';
import { placeOrder } from './actions';
import Link from 'next/link';

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => setMounted(true), []);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutWithAddressSchema) as never,
    defaultValues: {
      fulfillment_type: 'delivery',
      customer_name: '',
      phone: '',
      address: '',
      preferred_time: '',
      note: '',
    },
  });

  const fulfillmentType = watch('fulfillment_type');

  const onSubmit = async (formData: CheckoutInput) => {
    setSubmitting(true);
    setError('');
    try {
      const result = await placeOrder({ formData, items });
      if (result.success && result.orderId) {
        clearCart();
        router.push(`/order-success?id=${result.orderId}`);
      } else {
        setError(result.error || 'Something went wrong');
      }
    } catch {
      setError('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-slate-500 mb-8">Add some items before checking out.</p>
        <Link href="/shop" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors inline-block">
          Browse Products
        </Link>
      </div>
    );
  }

  const total = getTotal();

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-4">Your Information</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    {...register('customer_name')}
                    className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
                    placeholder="John Doe"
                  />
                  {errors.customer_name && (
                    <p className="text-red-500 text-xs mt-1">{errors.customer_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input
                    {...register('phone')}
                    className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-4">Delivery Method</h3>

              <div className="flex gap-4 mb-4">
                <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                  fulfillmentType === 'delivery' ? 'border-green-500 bg-green-50' : 'border-slate-200'
                }`}>
                  <input {...register('fulfillment_type')} type="radio" value="delivery" className="sr-only" />
                  <div className="text-2xl mb-1">🚚</div>
                  <div className="font-semibold text-sm">Delivery</div>
                </label>
                <label className={`flex-1 p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                  fulfillmentType === 'pickup' ? 'border-green-500 bg-green-50' : 'border-slate-200'
                }`}>
                  <input {...register('fulfillment_type')} type="radio" value="pickup" className="sr-only" />
                  <div className="text-2xl mb-1">🏪</div>
                  <div className="font-semibold text-sm">Pickup</div>
                </label>
              </div>

              {fulfillmentType === 'delivery' && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Delivery Address *</label>
                  <textarea
                    {...register('address')}
                    rows={3}
                    className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none resize-none"
                    placeholder="123 Main St, Apt 4, City, State ZIP"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                  )}
                </div>
              )}

              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Time</label>
                <input
                  {...register('preferred_time')}
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
                  placeholder="e.g., Between 2-4 PM"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Order Notes</label>
                <textarea
                  {...register('note')}
                  rows={2}
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none resize-none"
                  placeholder="Any special instructions..."
                />
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
              <p className="text-sm text-yellow-800">
                <strong>📞 Note:</strong> After you place this order, our team will review it and contact you to confirm. No payment is required online — you pay on delivery or pickup.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              {submitting ? 'Placing Order...' : `Place Order — ${formatPrice(total)}`}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-24">
            <h3 className="text-lg font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product_id} className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium">{formatPrice(calculateSubtotal(item.price, item.quantity))}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold text-lg">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
