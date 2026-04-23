'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartHydrated, useCartItemCount } from '../../stores/cart-store';

const navItems = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/shop', label: 'Shop', icon: '🛍️' },
  { href: '/cart', label: 'Cart', icon: '🛒' },
  { href: '/contact', label: 'About', icon: '👤' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const hydrated = useCartHydrated();
  const itemCount = useCartItemCount();
  const badgeCount = hydrated ? itemCount : 0;

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-16 bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-[0_-4px_12px_rgba(100,116,139,0.08)] md:hidden rounded-t-2xl">
      {navItems.map((item) => {
        const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.href === '/cart' ? (badgeCount > 0 ? `Cart, ${badgeCount} items` : 'Cart, empty') : item.label}
            className={`flex flex-col items-center justify-center transition-transform active:scale-90 relative ${
              isActive
                ? 'text-green-600 bg-green-50 rounded-xl px-3 py-1'
                : 'text-slate-400'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
            {item.href === '/cart' && badgeCount > 0 && (
              <span data-testid="mobile-cart-count-badge" className="absolute -top-1 -right-1 bg-orange-500 text-white text-[9px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center border-2 border-white font-bold leading-none">
                {badgeCount > 99 ? '99+' : badgeCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
