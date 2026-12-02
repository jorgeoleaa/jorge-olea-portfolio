import type { Locale } from './routes';

const present: Record<Locale, string> = { es: 'actualidad', en: 'present' };

export function formatMonth(date: Date, locale: Locale): string {
  // Content dates are parsed as UTC midnight, so the local time zone must not shift the month.
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatPeriod(start: Date, end: Date | undefined, locale: Locale): string {
  return `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : present[locale]}`;
}
