/** @vitest-environment jsdom */

import { act, render, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import Header from '../../src/components/layout/Header';
import BottomNav from '../../src/components/layout/BottomNav';
import { useCartStore } from '../../src/stores/cart-store';

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/shop',
}));

const sampleItem = {
  product_id: 'test-1',
  name: 'Test Apple',
  price: 4.99,
  unit_label: 'per kg',
  image_url: 'https://example.com/apple.jpg',
  slug: 'test-apple',
};

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('Cart badge rendering', () => {
  it('hides badges when cart is empty', async () => {
    render(<Header />);
    render(<BottomNav />);

    await waitFor(() => {
      expect(screen.queryByTestId('cart-count-badge')).not.toBeInTheDocument();
      expect(screen.queryByTestId('mobile-cart-count-badge')).not.toBeInTheDocument();
    });
  });

  it('shows total quantity in desktop and mobile badges', async () => {
    render(<Header />);
    render(<BottomNav />);

    act(() => {
      useCartStore.getState().addItem(sampleItem);
      useCartStore.getState().addItem(sampleItem);
      useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2', name: 'Test Banana' });
    });

    await waitFor(() => {
      expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('3');
      expect(screen.getByTestId('mobile-cart-count-badge')).toHaveTextContent('3');
    });
  });

  it('caps large badge values at 99+', async () => {
    render(<Header />);
    render(<BottomNav />);

    act(() => {
      useCartStore.setState({
        items: [{ ...sampleItem, quantity: 120 }],
      });
    });

    await waitFor(() => {
      expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('99+');
      expect(screen.getByTestId('mobile-cart-count-badge')).toHaveTextContent('99+');
    });
  });

  it('shows correct count when cart state is restored on load', async () => {
    useCartStore.setState({
      items: [{ ...sampleItem, quantity: 7 }],
    });

    render(<Header />);

    await waitFor(() => {
      expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('7');
    });
  });
});
