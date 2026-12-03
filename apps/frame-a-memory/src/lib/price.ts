const eurFormatter = new Intl.NumberFormat('en-NL', {
  style: 'currency',
  currency: 'EUR',
});

export function formatPrice(value: number): string {
  return eurFormatter.format(value);
}
