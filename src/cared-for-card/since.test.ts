import { describe, expect, test } from 'bun:test';
import { formatSinceDay } from './cared-for-card';

describe('the date on the CaredForCard sticker', () => {
  test('a first visit in the year has no year', () => {
    expect(formatSinceDay('2026-03-04', 2026, 'en')).toBe('March 4');
    expect(formatSinceDay('2026-03-04', 2026, 'es')).toBe('4 de marzo');
  });

  test('a first visit in another year shows its year', () => {
    expect(formatSinceDay('2024-10-28', 2026, 'en')).toBe('October 28, 2024');
    expect(formatSinceDay('2024-10-28', 2026, 'es')).toBe('28 de octubre de 2024');
    expect(formatSinceDay('2024-09-28', 2026, 'es')).toBe('28 de septiembre de 2024');
  });

  test('without a year the date stays as before', () => {
    expect(formatSinceDay('2024-10-28', undefined, 'en')).toBe('October 28');
  });

  test('a date that is not YYYY-MM-DD gives no sticker text', () => {
    expect(formatSinceDay('28/10/2024', 2026, 'en')).toBeNull();
  });
});
