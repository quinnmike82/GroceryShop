'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-8 py-16 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h1 className="text-3xl font-bold text-slate-900 mb-4">Order Placed Successfully!</h1>
      <p className="text-slate-600 mb-2">
        Thank you for your order. We&apos;ve received it and will review it shortly.
      </p>
      {orderId && (
        <p className="text-sm text-slate-500 mb-6">
          Order ID: <code className="bg-slate-100 px-2 py-1 rounded">{orderId}</code>
        </p>
      )}

      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-left">
        <h3 className="font-bold text-green-800 mb-3">What happens next?</h3>
        <ol className="list-decimal list-inside space-y-2 text-sm text-green-700">
          <li>Our team will review your order</li>
          <li>We&apos;ll call or message you to confirm</li>
          <li>Your order will be prepared with care</li>
          <li>We&apos;ll deliver it or have it ready for pickup</li>
          <li>You pay on delivery/pickup (cash or card)</li>
        </ol>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/shop"
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="bg-white text-slate-700 px-8 py-3 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
