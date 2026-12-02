import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApiSubmit } from '../src/lib/contact/adapters/api';
import type { ContactData } from '../src/lib/contact/schema';

const data: ContactData = {
  name: 'Ada',
  email: 'ada@example.com',
  reason: 'job',
  message: 'A message that is long enough.',
  website: '',
};

const submit = createApiSubmit('https://api.example.com', async () => 'token');

function answer(status: number, body?: unknown) {
  const fetch = vi.fn<typeof globalThis.fetch>(
    async () => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status }),
  );
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('API adapter', () => {
  it('posts exactly the fields the API knows', async () => {
    const fetch = answer(200, '');
    expect(await submit(data)).toEqual({ ok: true });

    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe('https://api.example.com/api/contact');
    expect(init?.method).toBe('POST');
    expect(JSON.parse(String(init?.body))).toEqual({ ...data, turnstileToken: 'token' });
  });

  it.each([
    [403, 'verification'],
    [413, 'validation'],
    [429, 'rate_limit'],
    [503, 'unavailable'],
  ])('understands a %i', async (status, code) => {
    answer(status, { status, code });
    expect(await submit(data)).toEqual({ ok: false, code });
  });

  it('keeps the field errors it knows', async () => {
    answer(400, { code: 'validation', fields: { email: 'email', name: 'odd', other: 'required' } });
    expect(await submit(data)).toEqual({
      ok: false,
      code: 'validation',
      fields: { email: 'email' },
    });
  });

  it.each(['<h1>Bad gateway</h1>', 'null', '{"code":"odd"}'])(
    'treats the unknown answer %s as unavailable',
    async (body) => {
      answer(502, body);
      expect(await submit(data)).toEqual({ ok: false, code: 'unavailable' });
    },
  );

  it('does not call the API without a token', async () => {
    const fetch = answer(200, '');
    const blocked = createApiSubmit('https://api.example.com', () => Promise.reject(new Error()));
    expect(await blocked(data)).toEqual({ ok: false, code: 'verification' });
    expect(fetch).not.toHaveBeenCalled();
  });
});
