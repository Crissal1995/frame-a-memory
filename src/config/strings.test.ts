import { describe, expect, it } from 'vitest';
import { strings } from './strings';

function assertNoEmptyStrings(value: unknown, path: string): void {
  if (typeof value === 'string') {
    expect(value.length, `empty string at ${path}`).toBeGreaterThan(0);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => assertNoEmptyStrings(item, `${path}[${i}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assertNoEmptyStrings(child, `${path}.${key}`);
    }
  }
}

describe('strings', () => {
  it('has no empty user-facing strings', () => {
    assertNoEmptyStrings(strings, 'strings');
  });

  it('defines all primary navigation labels', () => {
    const labels = Object.values(strings.nav);
    expect(labels.length).toBeGreaterThanOrEqual(6);
    for (const label of labels) {
      expect(label.length).toBeGreaterThan(0);
    }
  });

  it('describes the three how-it-works steps', () => {
    expect(strings.howItWorks.steps).toHaveLength(3);
    for (const step of strings.howItWorks.steps) {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.description.length).toBeGreaterThan(0);
    }
  });

  it('defines form event types and error messages', () => {
    expect(Object.keys(strings.form.eventTypes).length).toBeGreaterThanOrEqual(4);
    for (const message of Object.values(strings.form.errors)) {
      expect(message.length).toBeGreaterThan(0);
    }
  });

  it('defines the pricing table column labels', () => {
    expect(Object.values(strings.pricing.cols)).toHaveLength(4);
    for (const label of Object.values(strings.pricing.cols)) {
      expect(label.length).toBeGreaterThan(0);
    }
  });
});
