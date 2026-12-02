import type { SubmitContact } from '../submit';

/** Sends nothing. Emails starting with "error@" or "limit@" show the failure states. */
export const submitMock: SubmitContact = async ({ email }) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (email.startsWith('error@')) return { ok: false, code: 'unavailable' };
  if (email.startsWith('limit@')) return { ok: false, code: 'rate_limit' };
  return { ok: true };
};
