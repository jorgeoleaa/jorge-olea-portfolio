import { contactFields, type ContactErrorCode, type ContactErrors } from '../schema';
import type { ContactResult, SubmitContact } from '../submit';

type Failure = Extract<ContactResult, { ok: false }>;

const failureCodes: readonly Failure['code'][] = [
  'validation',
  'verification',
  'rate_limit',
  'unavailable',
];
const errorCodes: readonly ContactErrorCode[] = ['required', 'email', 'tooShort', 'tooLong'];

/** Long, because a free host can need most of a minute to wake up. */
const TIMEOUT = 60_000;

/** Sends to portfolio-contact-api. `getToken` gives a new Turnstile token for each attempt. */
export function createApiSubmit(origin: string, getToken: () => Promise<string>): SubmitContact {
  return async (data) => {
    let turnstileToken: string;
    try {
      turnstileToken = await getToken();
    } catch {
      return { ok: false, code: 'verification' };
    }

    const response = await fetch(`${origin}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, turnstileToken }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (response.ok) return { ok: true };
    return toFailure(await response.json().catch(() => null));
  };
}

/** Hosts and proxies can answer with their own errors, so nothing in the body is taken for granted. */
function toFailure(body: unknown): Failure {
  const { code, fields } = (body ?? {}) as { code?: unknown; fields?: unknown };
  const known = failureCodes.find((candidate) => candidate === code) ?? 'unavailable';
  if (known !== 'validation' || typeof fields !== 'object' || !fields) {
    return { ok: false, code: known };
  }

  const errors: ContactErrors = {};
  for (const field of contactFields) {
    const value = (fields as Record<string, unknown>)[field];
    const error = errorCodes.find((candidate) => candidate === value);
    if (error) errors[field] = error;
  }
  return { ok: false, code: known, fields: errors };
}

/** Starts a sleeping host while the visitor writes. The answer does not matter. */
export function wakeUp(origin: string): void {
  fetch(`${origin}/actuator/health`, { mode: 'no-cors' }).catch(() => {});
}
