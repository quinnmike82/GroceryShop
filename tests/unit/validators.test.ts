import { describe, it, expect } from 'vitest';
import {
  checkoutSchema,
  checkoutWithAddressSchema,
  productSchema,
  orderStatusSchema,
} from '../../src/lib/validators';

describe('checkoutSchema', () => {
  it('validates valid checkout data', () => {
    const result = checkoutSchema.safeParse({
      customer_name: 'John Doe',
      phone: '+1 555-123-4567',
      address: '123 Main St',
      fulfillment_type: 'delivery',
      preferred_time: 'Between 2-4 PM',
      note: 'Leave at door',
    });
    expect(result.success).toBe(true);
  });

  it('rejects short name', () => {
    const result = checkoutSchema.safeParse({
      customer_name: 'J',
      phone: '555-1234',
      fulfillment_type: 'delivery',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid phone', () => {
    const result = checkoutSchema.safeParse({
      customer_name: 'John',
      phone: 'abc',
      fulfillment_type: 'delivery',
    });
    expect(result.success).toBe(false);
  });

  it('accepts pickup without address', () => {
    const result = checkoutSchema.safeParse({
      customer_name: 'John Doe',
      phone: '555-1234567',
      fulfillment_type: 'pickup',
    });
    expect(result.success).toBe(true);
  });
});

describe('checkoutWithAddressSchema', () => {
  it('requires address for delivery', () => {
    const result = checkoutWithAddressSchema.safeParse({
      customer_name: 'John Doe',
      phone: '555-1234567',
      fulfillment_type: 'delivery',
      address: '',
    });
    expect(result.success).toBe(false);
  });

  it('does not require address for pickup', () => {
    const result = checkoutWithAddressSchema.safeParse({
      customer_name: 'John Doe',
      phone: '555-1234567',
      fulfillment_type: 'pickup',
      address: '',
    });
    expect(result.success).toBe(true);
  });
});

describe('productSchema', () => {
  it('validates valid product data', () => {
    const result = productSchema.safeParse({
      name: 'Organic Bananas',
      slug: 'organic-bananas',
      description: 'Fresh bananas',
      category: 'Fruits',
      price: 1.50,
      unit_label: 'per kg',
      stock_quantity: 50,
      in_stock: true,
      image_url: 'https://example.com/img.jpg',
      origin: 'Ecuador',
      storage_info: 'Room temp',
      is_featured: false,
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid slug', () => {
    const result = productSchema.safeParse({
      name: 'Test',
      slug: 'Test Product!',
      category: 'Fruits',
      price: 1,
      unit_label: 'ea',
      stock_quantity: 1,
      in_stock: true,
    });
    expect(result.success).toBe(false);
  });

  it('rejects negative price', () => {
    const result = productSchema.safeParse({
      name: 'Test',
      slug: 'test',
      category: 'Fruits',
      price: -5,
      unit_label: 'ea',
      stock_quantity: 1,
      in_stock: true,
    });
    expect(result.success).toBe(false);
  });
});

describe('orderStatusSchema', () => {
  it('accepts valid status', () => {
    expect(orderStatusSchema.safeParse({ status: 'pending' }).success).toBe(true);
    expect(orderStatusSchema.safeParse({ status: 'delivered' }).success).toBe(true);
  });

  it('rejects invalid status', () => {
    expect(orderStatusSchema.safeParse({ status: 'invalid' }).success).toBe(false);
  });
});
