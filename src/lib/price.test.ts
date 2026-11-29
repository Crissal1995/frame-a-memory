import { describe, expect, it } from 'vitest';
import { formatPrice } from './price';

describe('formatPrice', () => {
  it('formats whole euros with two decimals and a € sign', () => {
    expect(formatPrice(129)).toBe('€129.00');
    expect(formatPrice(0)).toBe('€0.00');
  });

  it('formats fractional amounts', () => {
    expect(formatPrice(29.5)).toBe('€29.50');
    expect(formatPrice(199)).toBe('€199.00');
  });

  it('keeps cents precision', () => {
    expect(formatPrice(129.05)).toBe('€129.05');
    expect(formatPrice(999.99)).toBe('€999.99');
  });
});
