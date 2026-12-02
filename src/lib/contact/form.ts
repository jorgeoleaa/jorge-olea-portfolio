import {
  contactFields,
  validateContact,
  type ContactData,
  type ContactErrorCode,
  type ContactErrors,
  type ContactField,
} from './schema';
import type { ContactResult, SubmitContact } from './submit';

export interface ContactMessages {
  errors: Record<ContactErrorCode, string>;
  failures: Record<Extract<ContactResult, { ok: false }>['code'], string>;
  submit: string;
  sending: string;
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Connects validation and states to the markup of ContactForm.astro. */
export function setupContactForm(
  root: HTMLElement,
  messages: ContactMessages,
  submit: SubmitContact,
): void {
  const find = <T extends HTMLElement>(selector: string): T => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`Contact form: missing ${selector}`);
    return element;
  };

  const form = find<HTMLFormElement>('form');
  const button = find<HTMLButtonElement>('button[type="submit"]');
  const status = find('[data-form-status]');
  const failure = find('[data-form-failure]');
  const failureText = find('[data-form-failure-text]');
  const success = find('[data-form-success]');
  const control = (field: ContactField) => find<Control>(`[name="${field}"]`);
  let sending = false;

  form.noValidate = true;

  const read = (): ContactData => {
    const value = (name: string) => find<Control>(`[name="${name}"]`).value.trim();
    return {
      name: value('name'),
      email: value('email'),
      reason: value('reason'),
      message: value('message'),
      website: value('website'),
    };
  };

  const showError = (field: ContactField, code: ContactErrorCode | undefined) => {
    const input = control(field);
    const text = find(`#${input.id}-error`);
    text.textContent = code ? messages.errors[code] : '';
    text.hidden = !code;
    if (code) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };

  const showErrors = (errors: ContactErrors) => {
    for (const field of contactFields) showError(field, errors[field]);
    const first = contactFields.find((field) => errors[field]);
    if (first) control(first).focus();
    return Boolean(first);
  };

  const setSending = (value: boolean) => {
    sending = value;
    // aria-disabled instead of disabled, so the button keeps the keyboard focus.
    button.setAttribute('aria-disabled', String(value));
    button.textContent = value ? messages.sending : messages.submit;
    status.textContent = value ? messages.sending : '';
  };

  for (const field of contactFields) {
    const input = control(field);
    input.addEventListener('blur', () => {
      // Tabbing through an empty form should not fill it with errors.
      if (input.value || input.hasAttribute('aria-invalid')) {
        showError(field, validateContact(read())[field]);
      }
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    failure.hidden = true;
    const data = read();
    if (showErrors(validateContact(data))) return;

    setSending(true);
    let result: ContactResult;
    try {
      result = await submit(data);
    } catch {
      result = { ok: false, code: 'unavailable' };
    }
    setSending(false);

    if (result.ok) {
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
      return;
    }

    if (result.fields && showErrors(result.fields)) return;
    failureText.textContent = messages.failures[result.code];
    failure.hidden = false;
    failure.focus();
  });
}
