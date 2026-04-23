import { describe, it, expect, beforeEach } from 'vitest';
import { selectCartItemCount, useCartStore } from '../../src/stores/cart-store';

// Reset the store before each test
beforeEach(() => {
  useCartStore.setState({ items: [] });
});

const sampleItem = {
  product_id: 'test-1',
  name: 'Test Apple',
  price: 4.99,
  unit_label: 'per kg',
  image_url: 'https://example.com/apple.jpg',
  slug: 'test-apple',
};

describe('Cart Store', () => {
  it('starts with empty cart', () => {
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });

  it('adds an item to cart', () => {
    useCartStore.getState().addItem(sampleItem);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product_id).toBe('test-1');
    expect(items[0].quantity).toBe(1);
  });

  it('increments quantity when adding same item', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().addItem(sampleItem);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('adds different items separately', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2', name: 'Test Banana' });
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(2);
  });

  it('removes an item from cart', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().removeItem('test-1');
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });

  it('updates item quantity', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().updateQuantity('test-1', 5);
    const { items } = useCartStore.getState();
    expect(items[0].quantity).toBe(5);
  });

  it('removes item when quantity set to 0', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().updateQuantity('test-1', 0);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });

  it('clears the cart', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2' });
    useCartStore.getState().clearCart();
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });

  it('calculates item count correctly', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().addItem(sampleItem); // qty 2
    useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2' }); // qty 1
    expect(useCartStore.getState().getItemCount()).toBe(3);
  });

  it('selector returns 0 for empty cart', () => {
    const count = selectCartItemCount(useCartStore.getState());
    expect(count).toBe(0);
  });

  it('selector sums mixed quantities correctly', () => {
    useCartStore.getState().addItem(sampleItem);
    useCartStore.getState().updateQuantity('test-1', 4);
    useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2', name: 'Test Banana' });
    expect(selectCartItemCount(useCartStore.getState())).toBe(5);
  });

  it('count updates through add, increment, decrement, remove, and clear operations', () => {
    const cart = useCartStore.getState();

    cart.addItem(sampleItem);
    expect(cart.getItemCount()).toBe(1);

    cart.addItem(sampleItem);
    expect(cart.getItemCount()).toBe(2);

    cart.updateQuantity('test-1', 1);
    expect(cart.getItemCount()).toBe(1);

    cart.removeItem('test-1');
    expect(cart.getItemCount()).toBe(0);

    cart.addItem(sampleItem);
    cart.clearCart();
    expect(cart.getItemCount()).toBe(0);
  });

  it('calculates total correctly', () => {
    useCartStore.getState().addItem(sampleItem); // 4.99
    useCartStore.getState().addItem(sampleItem); // 4.99 * 2 = 9.98
    useCartStore.getState().addItem({ ...sampleItem, product_id: 'test-2', price: 3.45 }); // 3.45
    expect(useCartStore.getState().getTotal()).toBeCloseTo(13.43);
  });
});
