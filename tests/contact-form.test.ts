// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setupContactForm, type ContactMessages } from '../src/lib/contact/form';
import type { ContactResult, SubmitContact } from '../src/lib/contact/submit';

const messages: ContactMessages = {
  errors: { required: 'Required', email: 'Bad email', tooShort: 'Short', tooLong: 'Long' },
  failures: {
    validation: 'Invalid',
    verification: 'Not verified',
    rate_limit: 'Too many',
    unavailable: 'Unavailable',
  },
  submit: 'Send',
  sending: 'Sending',
};

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const field = (name: string) => $<HTMLInputElement>(`[name="${name}"]`);
const send = () => $('form').dispatchEvent(new Event('submit', { cancelable: true }));

function setup(submit: SubmitContact) {
  setupContactForm($('#root'), messages, submit);
}

function fillIn() {
  field('name').value = ' Ada ';
  field('email').value = 'ada@example.com';
  field('reason').value = 'job';
  field('message').value = 'A message that is long enough.';
}

beforeEach(() => {
  document.body.innerHTML = `
    <div id="root">
      <form>
        ${['name', 'email', 'reason', 'message']
          .map((name) => `<input id="${name}" name="${name}"><p id="${name}-error" hidden></p>`)
          .join('')}
        <input name="website">
        <div data-form-failure tabindex="-1" hidden><p data-form-failure-text></p></div>
        <button type="submit">Send</button>
        <p data-form-status></p>
      </form>
      <div data-form-success tabindex="-1" hidden></div>
    </div>`;
});

describe('contact form', () => {
  it('shows errors, focuses the first one and does not submit', () => {
    const submit = vi.fn<SubmitContact>();
    setup(submit);
    fillIn();
    field('email').value = 'nope';
    field('message').value = 'short';
    send();

    expect(submit).not.toHaveBeenCalled();
    expect($('#email-error').textContent).toBe('Bad email');
    expect($('#email-error').hidden).toBe(false);
    expect(field('email').getAttribute('aria-invalid')).toBe('true');
    expect($('#name-error').hidden).toBe(true);
    expect(document.activeElement).toBe(field('email'));
  });

  it('validates on blur only once there is something to check', () => {
    setup(vi.fn<SubmitContact>());
    field('email').dispatchEvent(new Event('blur'));
    expect($('#email-error').hidden).toBe(true);

    field('email').value = 'nope';
    field('email').dispatchEvent(new Event('blur'));
    expect($('#email-error').hidden).toBe(false);

    field('email').value = 'ada@example.com';
    field('email').dispatchEvent(new Event('blur'));
    expect($('#email-error').hidden).toBe(true);
  });

  it('sends once with trimmed data, then shows the success state', async () => {
    let finish!: (result: ContactResult) => void;
    const submit = vi.fn<SubmitContact>(() => new Promise((resolve) => (finish = resolve)));
    setup(submit);
    fillIn();
    send();
    send();

    expect(submit).toHaveBeenCalledTimes(1);
    expect(submit.mock.calls[0]?.[0].name).toBe('Ada');
    expect($('button').textContent).toBe('Sending');
    expect($('button').getAttribute('aria-disabled')).toBe('true');
    expect($('[data-form-status]').textContent).toBe('Sending');

    finish({ ok: true });
    await vi.waitFor(() => expect($('[data-form-success]').hidden).toBe(false));
    expect($('form').hidden).toBe(true);
  });

  it.each<[string, SubmitContact, string]>([
    ['rate limit', async () => ({ ok: false, code: 'rate_limit' }), 'Too many'],
    ['network error', () => Promise.reject(new Error('offline')), 'Unavailable'],
  ])('keeps what was written after a %s', async (_name, submit, expected) => {
    setup(submit);
    fillIn();
    send();

    await vi.waitFor(() => expect($('[data-form-failure]').hidden).toBe(false));
    expect($('[data-form-failure-text]').textContent).toBe(expected);
    expect(field('email').value).toBe('ada@example.com');
    expect($('button').textContent).toBe('Send');
  });

  it('shows field errors returned by the server', async () => {
    setup(async () => ({ ok: false, code: 'validation', fields: { email: 'email' } }));
    fillIn();
    send();

    await vi.waitFor(() => expect($('#email-error').hidden).toBe(false));
    expect($('[data-form-failure]').hidden).toBe(true);
  });
});
