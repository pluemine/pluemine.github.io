import { expect, test } from 'vitest';
import {
  createTimeline,
  describe as describeMoment,
  monthAt,
  nameOf,
  yearAt,
} from '@/site/experience/moments';

const timeline = createTimeline(
  [
    { title: 'Engineer', company: 'Second', start: '2022-03' },
    { title: 'Intern', company: 'First', start: '2021-06', end: '2021-08' },
    { title: 'Assistant', company: 'Third', start: '2022-05', end: '2022-05' },
  ],
  [{ school: 'University', start: '2018-08', end: '2021-09' }],
  '2022-10-15',
);

test('counts months from January of the first year, up to today', () => {
  expect(timeline).toMatchObject({ firstYear: 2021, years: 2, last: 21 });
  expect(timeline.roles.map(({ from, to }) => [from, to])).toEqual([
    [14, 21],
    [5, 7],
    [16, 16],
  ]);
});

test('names a month and a year', () => {
  expect(nameOf(monthAt(14), 2021)).toBe('Mar 2022');
  expect(nameOf(yearAt(1, timeline.last), 2021)).toBe('2022');
});

test('the current year ends today', () => {
  expect(yearAt(0, timeline.last)).toMatchObject({ from: 0, to: 11 });
  expect(yearAt(1, timeline.last)).toMatchObject({ from: 12, to: 21 });
});

test('says what was going on: roles first, then a school, then nothing', () => {
  expect(describeMoment(monthAt(6), timeline)).toBe('Intern, First');
  expect(describeMoment(monthAt(16), timeline)).toBe('Engineer, Second + Assistant, Third');
  expect(describeMoment(monthAt(8), timeline)).toBe('Studying at University');
  expect(describeMoment(monthAt(10), timeline)).toBe('Between roles');
});
