import { createEventFormSchema, type EventFormStrings } from './event-form-schema';

export interface EventFormConfig {
  endpoint: string;
  accessKey: string;
  configured: boolean;
  formStrings: EventFormStrings;
}

export function initEventForm(): void {
  const form = document.getElementById('event-form') as HTMLFormElement | null;
  const status = document.getElementById('form-status') as HTMLParagraphElement | null;

  if (!form || !status) {
    throw new Error('Event form elements not found.');
  }

  const rawConfig = form.dataset.config;
  if (!rawConfig) {
    throw new Error('Event form config not found.');
  }

  const config = JSON.parse(rawConfig) as EventFormConfig;
  const { endpoint, accessKey, configured, formStrings } = config;

  const formElement = form;
  const statusElement = status;
  const submitButton = formElement.querySelector<HTMLButtonElement>('button[type="submit"]');

  const schema = createEventFormSchema(formStrings);

  function setFieldError(name: string, message: string): void {
    const errorEl = formElement.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (errorEl) errorEl.textContent = message;

    const field = formElement.elements.namedItem(name);
    if (field && !(field instanceof RadioNodeList)) {
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function clearErrors(): void {
    formElement.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => {
      el.textContent = '';
    });
    formElement.querySelectorAll<HTMLElement>('[aria-invalid]').forEach((el) => {
      el.removeAttribute('aria-invalid');
    });
  }

  function setStatus(message: string, kind: 'success' | 'error'): void {
    statusElement.classList.remove('hidden', 'text-sage-600', 'text-terra-700');
    statusElement.classList.add(kind === 'success' ? 'text-sage-600' : 'text-terra-700');
    statusElement.textContent = message;
    statusElement.focus();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!configured) return;

    clearErrors();
    statusElement.classList.add('hidden');

    const raw = Object.fromEntries(new FormData(formElement).entries()) as Record<string, string>;
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const name = String(issue.path[0] ?? '');
        if (name && !formElement.querySelector(`[data-error-for="${name}"]`)?.textContent) {
          setFieldError(name, issue.message);
        }
      }
      setStatus(formStrings.errors.generic, 'error');
      formElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    if (!submitButton) return;
    submitButton.disabled = true;
    const originalLabel = submitButton.textContent ?? formStrings.submit;
    submitButton.textContent = formStrings.sending;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New event inquiry',
          from_name: parsed.data.name,
          ...parsed.data,
          ...(raw.botcheck ? { botcheck: raw.botcheck } : {}),
        }),
      });

      if (!response.ok) {
        throw new Error(`Form service responded with ${response.status}`);
      }

      setStatus(formStrings.success, 'success');
      formElement.reset();
    } catch {
      setStatus(formStrings.error, 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  });
}
