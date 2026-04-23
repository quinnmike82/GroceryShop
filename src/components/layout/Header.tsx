'use client';

import Link from 'next/link';
import { useCartHydrated, useCartItemCount } from '../../stores/cart-store';

export default function Header() {
  const hydrated = useCartHydrated();
  const itemCount = useCartItemCount();
  const badgeCount = hydrated ? itemCount : 0;

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 h-16 md:px-8 bg-white border-b border-slate-100 shadow-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-green-600">
          FreshMarket
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-slate-500 hover:text-green-600 font-medium transition-colors">
            Home
          </Link>
          <Link href="/shop" className="text-slate-500 hover:text-green-600 font-medium transition-colors">
            Shop
          </Link>
          <Link href="/contact" className="text-slate-500 hover:text-green-600 font-medium transition-colors">
            About
          </Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/cart"
          className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors"
          aria-label={badgeCount > 0 ? `Shopping cart, ${badgeCount} items` : 'Shopping cart, empty'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          {badgeCount > 0 && (
            <span data-testid="cart-count-badge" className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {badgeCount > 99 ? '99+' : badgeCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
