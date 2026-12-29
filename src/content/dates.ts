/** Content dates are written as `2026-03` or `2026-03-15`. */

const formats = {
  month: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }),
  monthAndYear: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  full: new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }),
};

export const yearOf = (date: string) => date.slice(0, 4);

/** `Mar 2026` */
export const formatMonth = (date: string) => formats.monthAndYear.format(new Date(date));

/** `Mar 15, 2026` */
export const formatDay = (date: string) => formats.full.format(new Date(date));

/** `Apr to Jun 2024`, `Jun 2021 to Apr 2024`, or `Oct 2024 to today` without an end. */
export function formatMonths(start: string, end?: string): string {
  if (end === undefined) return `${formatMonth(start)} to today`;
  const from =
    yearOf(start) === yearOf(end) ? formats.month.format(new Date(start)) : formatMonth(start);
  return `${from} to ${formatMonth(end)}`;
}

/** `2024`, `2017 to 2020`, or `2024 to today` without an end. */
export function formatYears(start: string, end?: string): string {
  if (end === undefined) return `${yearOf(start)} to today`;
  return yearOf(start) === yearOf(end) ? yearOf(start) : `${yearOf(start)} to ${yearOf(end)}`;
}
