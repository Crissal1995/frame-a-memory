import { describe, expect, it } from 'vitest';
import { strings } from '../config/strings';
import { createEventFormSchema } from './event-form-schema';

const schema = createEventFormSchema(strings.form);

function validInput(overrides: Record<string, string> = {}) {
  return {
    name: 'Jo',
    email: 'jo@example.com',
    phone: '',
    eventType: 'corporate',
    date: '',
    groupSize: '12',
    location: 'Amsterdam',
    gridSize: '',
    message: 'We want to book a team event next month.',
    consent: 'on',
    ...overrides,
  };
}

describe('event form validation', () => {
  it('accepts a valid submission', () => {
    expect(schema.safeParse(validInput()).success).toBe(true);
  });

  it('requires a name of at least 2 characters', () => {
    expect(schema.safeParse(validInput({ name: '' })).success).toBe(false);
    expect(schema.safeParse(validInput({ name: 'J' })).success).toBe(false);
    expect(schema.safeParse(validInput({ name: 'Jo' })).success).toBe(true);
  });

  it('validates the email address', () => {
    expect(schema.safeParse(validInput({ email: 'nope' })).success).toBe(false);
    expect(schema.safeParse(validInput({ email: 'jo@example.com' })).success).toBe(true);
  });

  it('requires an event type, group size and location', () => {
    expect(schema.safeParse(validInput({ eventType: '' })).success).toBe(false);
    expect(schema.safeParse(validInput({ groupSize: '' })).success).toBe(false);
    expect(schema.safeParse(validInput({ location: '' })).success).toBe(false);
  });

  it('requires a message of at least 10 characters', () => {
    expect(schema.safeParse(validInput({ message: 'Too short' })).success).toBe(false);
    expect(schema.safeParse(validInput({ message: 'Long enough' })).success).toBe(true);
  });

  it('requires consent to be checked', () => {
    expect(schema.safeParse(validInput({ consent: '' })).success).toBe(false);
    expect(schema.safeParse(validInput({ consent: 'on' })).success).toBe(true);
  });

  it('trims whitespace from free-text fields', () => {
    const result = schema.safeParse(validInput({ name: '  Jo  ', groupSize: '  12  ' }));
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Jo');
      expect(result.data.groupSize).toBe('12');
    }
  });
});
