import { describe, expect, it } from 'vitest';
import { formatMonth, formatPeriod } from './dates';

describe('formatMonth', () => {
  it('covers the first and the last month', () => {
    expect(formatMonth('2024-01')).toBe('Jan 2024');
    expect(formatMonth('2013-12')).toBe('Dec 2013');
  });
});

describe('formatPeriod', () => {
  it('formats a closed role', () => {
    expect(formatPeriod('2023-01', '2024-07')).toBe('Jan 2023 – Jul 2024');
  });

  it('marks a role without an end as current', () => {
    expect(formatPeriod('2024-08')).toBe('Aug 2024 – present');
  });
});
