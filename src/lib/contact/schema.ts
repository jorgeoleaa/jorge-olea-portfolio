// Same rules as ContactValidator in portfolio-contact-api. Both test them with contact-cases.json.

export const reasons = ['job', 'project', 'other'] as const;
export const contactFields = ['name', 'email', 'reason', 'message'] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactErrorCode = 'required' | 'email' | 'tooShort' | 'tooLong';
export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export type ContactData = Record<ContactField, string> & {
  /** Honeypot. People never see it, so the server must discard messages that fill it in. */
  website: string;
};

export const limits = { name: 100, email: 254, messageMin: 20, messageMax: 2000 };

export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};

  if (!data.name) errors.name = 'required';
  else if (data.name.length > limits.name) errors.name = 'tooLong';

  if (!data.email) errors.email = 'required';
  else if (data.email.length > limits.email) errors.email = 'tooLong';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'email';

  if (!reasons.some((reason) => reason === data.reason)) errors.reason = 'required';

  if (!data.message) errors.message = 'required';
  else if (data.message.length < limits.messageMin) errors.message = 'tooShort';
  else if (data.message.length > limits.messageMax) errors.message = 'tooLong';

  return errors;
}
