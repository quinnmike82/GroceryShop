import { describe, it, expect } from 'vitest';
import {
  formatPrice,
  calculateCartTotal,
  calculateSubtotal,
  slugify,
  getStatusLabel,
  getStatusColor,
  clamp,
  cn,
} from '../../src/lib/utils';

describe('formatPrice', () => {
  it('formats whole dollar amounts', () => {
    expect(formatPrice(5)).toBe('$5.00');
  });

  it('formats cents correctly', () => {
    expect(formatPrice(4.99)).toBe('$4.99');
  });

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('formats large numbers with commas', () => {
    expect(formatPrice(1234.56)).toBe('$1,234.56');
  });
});

describe('calculateCartTotal', () => {
  it('returns 0 for empty array', () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it('calculates total for single item', () => {
    expect(calculateCartTotal([{ price: 4.99, quantity: 2 }])).toBeCloseTo(9.98);
  });

  it('calculates total for multiple items', () => {
    const items = [
      { price: 4.99, quantity: 2 },
      { price: 3.45, quantity: 1 },
      { price: 1.50, quantity: 3 },
    ];
    expect(calculateCartTotal(items)).toBeCloseTo(17.93);
  });
});

describe('calculateSubtotal', () => {
  it('multiplies price by quantity', () => {
    expect(calculateSubtotal(4.99, 3)).toBeCloseTo(14.97);
  });

  it('handles single quantity', () => {
    expect(calculateSubtotal(3.45, 1)).toBe(3.45);
  });

  it('returns 0 for zero quantity', () => {
    expect(calculateSubtotal(10, 0)).toBe(0);
  });
});

describe('slugify', () => {
  it('converts text to slug', () => {
    expect(slugify('Honeycrisp Apples')).toBe('honeycrisp-apples');
  });

  it('removes special characters', () => {
    expect(slugify('Milk 2% (1L)')).toBe('milk-2-1l');
  });

  it('handles multiple spaces', () => {
    expect(slugify('Fresh   Tomatoes')).toBe('fresh-tomatoes');
  });
});

describe('getStatusLabel', () => {
  it('returns human-readable label', () => {
    expect(getStatusLabel('pending')).toBe('Pending');
    expect(getStatusLabel('confirmed')).toBe('Confirmed');
    expect(getStatusLabel('delivered')).toBe('Delivered');
  });

  it('returns original value for unknown status', () => {
    expect(getStatusLabel('unknown')).toBe('unknown');
  });
});

describe('getStatusColor', () => {
  it('returns correct classes for known statuses', () => {
    expect(getStatusColor('pending')).toContain('yellow');
    expect(getStatusColor('delivered')).toContain('gray');
    expect(getStatusColor('cancelled')).toContain('red');
  });

  it('returns default classes for unknown status', () => {
    expect(getStatusColor('unknown')).toContain('gray');
  });
});

describe('clamp', () => {
  it('clamps within range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('clamps below minimum', () => {
    expect(clamp(-1, 0, 10)).toBe(0);
  });

  it('clamps above maximum', () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });
});

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('filters falsy values', () => {
    expect(cn('foo', false, null, undefined, 'bar')).toBe('foo bar');
  });
});
