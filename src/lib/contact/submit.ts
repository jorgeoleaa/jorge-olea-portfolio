import type { ContactData, ContactErrors } from './schema';

export type ContactResult =
  | { ok: true }
  | { ok: false; code: 'validation' | 'rate_limit' | 'unavailable'; fields?: ContactErrors };

/**
 * Extension point: the form only knows this function. To send messages for real, write an adapter
 * that posts to /api/contact, add its mode below and pass it to the form in ContactForm.astro.
 */
export type SubmitContact = (data: ContactData) => Promise<ContactResult>;

const modes = ['off', 'mock'] as const;
export type ContactMode = (typeof modes)[number];

/** Production hides the form unless told otherwise, so nobody believes a message was sent. */
export function resolveContactMode(value: string | undefined, isDev: boolean): ContactMode {
  if (!value) return isDev ? 'mock' : 'off';

  const mode = modes.find((candidate) => candidate === value);
  if (!mode) throw new Error(`PUBLIC_CONTACT_MODE must be one of: ${modes.join(', ')}`);
  return mode;
}
