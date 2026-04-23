import Link from 'next/link';
import { Suspense } from 'react';
import OrderSuccessContent from './OrderSuccessContent';

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="max-w-2xl mx-auto px-4 md:px-8 py-16 text-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
