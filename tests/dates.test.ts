import { describe, expect, it } from 'vitest';
import { formatMonth, formatPeriod } from '../src/i18n/dates';

const start = new Date('2025-03-01');
const end = new Date('2025-06-01');

describe('dates', () => {
  it('keeps the month of a first-of-month date in both languages', () => {
    expect(formatMonth(start, 'es')).toBe('mar 2025');
    expect(formatMonth(start, 'en')).toBe('Mar 2025');
  });

  it('marks a period without an end as current', () => {
    expect(formatPeriod(start, end, 'en')).toBe('Mar 2025 – Jun 2025');
    expect(formatPeriod(start, undefined, 'en')).toBe('Mar 2025 – present');
    expect(formatPeriod(start, undefined, 'es')).toBe('mar 2025 – actualidad');
  });
});
