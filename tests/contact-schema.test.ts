import { describe, expect, it } from 'vitest';
import { limits, validateContact, type ContactData } from '../src/lib/contact/schema';
import { resolveContactApi, resolveContactMode } from '../src/lib/contact/submit';
import cases from './contact-cases.json';

const valid: ContactData = {
  name: 'Ada',
  email: 'ada@example.com',
  reason: 'job',
  message: 'A message that is long enough.',
  website: '',
};

describe('validateContact', () => {
  it('accepts valid data', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('requires every field', () => {
    expect(validateContact({ name: '', email: '', reason: '', message: '', website: '' })).toEqual({
      name: 'required',
      email: 'required',
      reason: 'required',
      message: 'required',
    });
  });

  it.each(['ada', 'ada@example', '@example.com', 'a da@example.com'])('rejects %s', (email) => {
    expect(validateContact({ ...valid, email })).toEqual({ email: 'email' });
  });

  it('rejects unknown reasons', () => {
    expect(validateContact({ ...valid, reason: 'spam' })).toEqual({ reason: 'required' });
  });

  it('checks the message limits', () => {
    const message = (length: number) => validateContact({ ...valid, message: 'a'.repeat(length) });
    expect(message(limits.messageMin - 1)).toEqual({ message: 'tooShort' });
    expect(message(limits.messageMin)).toEqual({});
    expect(message(limits.messageMax)).toEqual({});
    expect(message(limits.messageMax + 1)).toEqual({ message: 'tooLong' });
  });
});

/** Values in the shared file are texts or `{ repeat: n }`, which means n letters. */
const expand = (value: string | { repeat: number }) =>
  typeof value === 'string' ? value : 'a'.repeat(value.repeat);

describe('rules shared with the API', () => {
  it.each(cases)('$case', ({ change, errors }) => {
    const changes = Object.entries(change).map(([field, value]) => [field, expand(value)]);
    expect(validateContact({ ...valid, ...Object.fromEntries(changes) })).toEqual(errors);
  });
});

describe('resolveContactApi', () => {
  it.each(['https://api.example.com', 'http://localhost:8080'])('accepts %s', (url) => {
    expect(resolveContactApi(url, 'key')).toEqual({ origin: url, turnstileSiteKey: 'key' });
  });

  it.each([
    undefined,
    '',
    'http://api.example.com',
    'https://api.example.com/',
    'https://api.example.com/api/contact',
  ])('rejects the URL %s', (url) => {
    expect(() => resolveContactApi(url, 'key')).toThrow('PUBLIC_CONTACT_API_URL');
  });

  it('requires the Turnstile key', () => {
    expect(() => resolveContactApi('https://api.example.com', '')).toThrow(
      'PUBLIC_TURNSTILE_SITE_KEY',
    );
  });
});

describe('resolveContactMode', () => {
  it('hides the form in production and simulates it in development by default', () => {
    expect(resolveContactMode(undefined, false)).toBe('off');
    expect(resolveContactMode('', false)).toBe('off');
    expect(resolveContactMode(undefined, true)).toBe('mock');
  });

  it('respects the variable and rejects unknown values', () => {
    expect(resolveContactMode('mock', false)).toBe('mock');
    expect(resolveContactMode('off', true)).toBe('off');
    expect(resolveContactMode('api', false)).toBe('api');
    expect(() => resolveContactMode('smtp', false)).toThrow('PUBLIC_CONTACT_MODE');
  });
});
