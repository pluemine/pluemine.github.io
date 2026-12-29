import { expect, test } from 'vitest';
import { formatDay, formatMonth, formatMonths, formatYears } from '@/content/dates';

test('single dates', () => {
  expect(formatMonth('2026-03')).toBe('Mar 2026');
  expect(formatDay('2026-03-01')).toBe('Mar 1, 2026');
});

test('a span names the year once when it starts and ends in the same one', () => {
  expect(formatMonths('2024-04', '2024-06')).toBe('Apr to Jun 2024');
  expect(formatMonths('2021-06', '2024-04')).toBe('Jun 2021 to Apr 2024');
  expect(formatYears('2024-04', '2024-06')).toBe('2024');
  expect(formatYears('2017-08', '2020-05')).toBe('2017 to 2020');
});

test('a span without an end goes on', () => {
  expect(formatMonths('2024-10')).toBe('Oct 2024 to today');
  expect(formatYears('2024-10')).toBe('2024 to today');
});
