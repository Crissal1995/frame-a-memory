import { z } from 'zod';

/**
 * The subset of the UI strings the form validation needs. This lives in its
 * own module (rather than inside `event-form.ts`) so the validation rules can
 * be unit-tested without a DOM.
 */
export interface EventFormStrings {
  errors: {
    name: string;
    email: string;
    eventType: string;
    groupSize: string;
    location: string;
    message: string;
    consent: string;
    generic: string;
  };
  sending: string;
  success: string;
  error: string;
  submit: string;
}

export function createEventFormSchema(formStrings: EventFormStrings) {
  return z.object({
    name: z.string().trim().min(2, formStrings.errors.name),
    email: z.email(formStrings.errors.email),
    phone: z.string().trim().max(40),
    eventType: z.string().min(1, formStrings.errors.eventType),
    date: z.string(),
    groupSize: z.string().trim().min(1, formStrings.errors.groupSize),
    location: z.string().trim().min(2, formStrings.errors.location),
    gridSize: z.string(),
    message: z.string().trim().min(10, formStrings.errors.message),
    consent: z.literal('on', formStrings.errors.consent),
  });
}
