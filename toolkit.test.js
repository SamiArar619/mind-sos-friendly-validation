import test from 'node:test';
import assert from 'node:assert/strict';
import { convertDigits, formatDate, setLanguage } from './toolkit.js';

test('converts mixed numeral systems without changing surrounding text', () => {
  assert.equal(convertDigits('عمّان 0١۲-9', 'ar-JO'), 'عمّان ٠١٢-٩');
  assert.equal(convertDigits('٠١٢٣٤٥٦٧٨٩', 'en'), '0123456789');
});

test('formats Gregorian dates in a specified time zone', () => {
  const date = new Date('2026-01-01T01:00:00Z');
  assert.equal(formatDate(date, 'en-US', {timeZone:'UTC'}), 'January 1, 2026');
  assert.match(formatDate(date, 'ar', {timeZone:'America/New_York'}), /٢٠٢٥/);
});

test('rejects unsupported locales before touching the document', () => {
  assert.throws(() => setLanguage(null, 'fr'), RangeError);
});
