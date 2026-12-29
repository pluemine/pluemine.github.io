import { formatMonth, yearOf } from '@/content/dates';

/** Months are counted from January of the first year. Both ends belong to the span. */
export interface Span {
  from: number;
  to: number;
}

/** A month or a whole year that the reader chose. */
export interface Moment extends Span {
  isYear: boolean;
}

export interface TimelineRole extends Span {
  title: string;
  company: string;
}

export interface TimelineData {
  firstYear: number;
  years: number;
  /** The month of today. Nothing after it can be chosen. */
  last: number;
  roles: TimelineRole[];
  schools: (Span & { name: string })[];
}

interface Dated {
  start: string;
  end?: string | undefined;
}

/** Puts dated things on one line of years, from the first role to today. */
export function createTimeline(
  roles: readonly (Dated & { title: string; company: string })[],
  schools: readonly (Dated & { school: string })[],
  today: string,
): TimelineData {
  const firstYear = Math.min(...roles.map(({ start }) => Number(yearOf(start))));
  const monthOf = (date: string) =>
    (Number(yearOf(date)) - firstYear) * 12 + Number(date.slice(5, 7)) - 1;
  const spanOf = ({ start, end = today }: Dated) => ({ from: monthOf(start), to: monthOf(end) });
  return {
    firstYear,
    years: Number(yearOf(today)) - firstYear + 1,
    last: monthOf(today),
    roles: roles.map((role) => ({ title: role.title, company: role.company, ...spanOf(role) })),
    schools: schools.map((school) => ({ name: school.school, ...spanOf(school) })),
  };
}

export const monthAt = (month: number): Moment => ({ from: month, to: month, isYear: false });

/** The year with this number, counted from the first. The current one ends today. */
export const yearAt = (year: number, last: number): Moment => ({
  from: year * 12,
  to: Math.min(year * 12 + 11, last),
  isYear: true,
});

export const isSame = (a: Moment, b: Moment) => a.from === b.from && a.isYear === b.isYear;

export const overlaps = (a: Span, b: Span) => a.from <= b.to && b.from <= a.to;

/** `2024`, or `Mar 2024`. */
export function nameOf({ from, isYear }: Moment, firstYear: number): string {
  const year = firstYear + Math.floor(from / 12);
  return isYear ? String(year) : formatMonth(`${year}-${String((from % 12) + 1).padStart(2, '0')}`);
}

/** What was going on at a moment: the roles, else the school, else nothing. */
export function describe(moment: Moment, { roles, schools }: TimelineData): string {
  const names = roles
    .filter((role) => overlaps(role, moment))
    .map(({ title, company }) => `${title}, ${company}`);
  if (names.length > 0) return names.join(' + ');
  const school = schools.find((item) => overlaps(item, moment));
  return school ? `Studying at ${school.name}` : 'Between roles';
}
