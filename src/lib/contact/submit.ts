import type { ContactData, ContactErrors } from './schema';

export type ContactResult =
  | { ok: true }
  | {
      ok: false;
      code: 'validation' | 'verification' | 'rate_limit' | 'unavailable';
      fields?: ContactErrors;
    };

/** The form only knows this function. Each adapter implements it. */
export type SubmitContact = (data: ContactData) => Promise<ContactResult>;

const modes = ['off', 'mock', 'api'] as const;
export type ContactMode = (typeof modes)[number];

/** Production hides the form unless told otherwise, so nobody believes a message was sent. */
export function resolveContactMode(value: string | undefined, isDev: boolean): ContactMode {
  if (!value) return isDev ? 'mock' : 'off';

  const mode = modes.find((candidate) => candidate === value);
  if (!mode) throw new Error(`PUBLIC_CONTACT_MODE must be one of: ${modes.join(', ')}`);
  return mode;
}

export interface ContactApi {
  /** Origin of portfolio-contact-api. */
  origin: string;
  turnstileSiteKey: string;
}

/** Fails the build instead of publishing a form that cannot send anything. */
export function resolveContactApi(
  url: string | undefined,
  siteKey: string | undefined,
): ContactApi {
  if (!url || !/^(https:\/\/[^/?#@\s]+|http:\/\/localhost(:\d+)?)$/.test(url)) {
    throw new Error(
      'PUBLIC_CONTACT_API_URL must be an https origin (or http://localhost) without path or trailing slash',
    );
  }
  if (!siteKey) throw new Error('PUBLIC_TURNSTILE_SITE_KEY is missing');
  return { origin: new URL(url).origin, turnstileSiteKey: siteKey };
}
