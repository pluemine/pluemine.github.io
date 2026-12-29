import { join } from 'node:path';
import { expect, test } from 'vitest';
import { parseCompare } from '@/content/post/compare';
import { coverOf } from '@/content/post/cover';
import { readingMinutes } from '@/content/post/reading-time';
import { readContent } from '@/content/read';

test('a comparison is measured against its longest line and marks the last one', () => {
  const rows = parseCompare('Before | 8s | 100 MB | 1x\nAfter | 2s | 90 MB | 4x');
  expect(rows).toEqual([
    {
      label: 'Before',
      measured: '8s',
      notes: ['100 MB'],
      result: '1x',
      marked: false,
      length: 100,
    },
    { label: 'After', measured: '2s', notes: ['90 MB'], result: '4x', marked: true, length: 25 },
  ]);
});

test('a star chooses the marked line, and a result may be left out', () => {
  const rows = parseCompare('* First | 1,000 ms\nSecond | 500 ms');
  expect(rows.map((row) => [row.label, row.marked, row.length])).toEqual([
    ['First', true, 100],
    ['Second', false, 50],
  ]);
  expect(rows[0]).not.toHaveProperty('result');
});

test('a comparison without a number, or with two units, is refused', () => {
  expect(() => parseCompare('Before | fast')).toThrow('line 1');
  expect(() => parseCompare('Before | 8s\nAfter | 20 MB')).toThrow('line 2');
});

const codes = (count: number) =>
  `| Code |\n| --- |\n${Array.from({ length: count }, (_, i) => `| \`C${i}\` |`).join('\n')}`;

test('the cover is the first of image, comparison, codes and outline', () => {
  const compare = '```compare Time\nBefore | 8s | 1x\nAfter | 2s | 4x\n```';
  expect(coverOf(`${compare}\n\n![](/a.webp)`)).toEqual({ kind: 'image', src: '/a.webp' });
  expect(coverOf(`${codes(4)}\n\n${compare}`)).toMatchObject({ kind: 'compare', value: '4x' });
  expect(coverOf(codes(4))).toEqual({ kind: 'codes', codes: ['C0', 'C1', 'C2', 'C3'] });
  expect(coverOf('Short.\n\nA longer paragraph.')).toEqual({ kind: 'outline', lengths: [32, 100] });
});

test.each([
  [3, 'outline'],
  [7, 4],
  [13, 12],
  [40, 24],
])('of %i codes only full rows are shown', (count, shown) => {
  const cover = coverOf(codes(count));
  expect(cover.kind === 'codes' ? cover.codes.length : cover.kind).toBe(shown);
});

test('reading time counts words in Thai and English', () => {
  expect(readingMinutes('word '.repeat(660))).toBe(3);
  // Two words each time, written without a space between them.
  expect(readingMinutes('สวัสดีครับ '.repeat(330))).toBe(3);
  expect(readingMinutes('Short.')).toBe(1);
});

test('every post of the site has a cover', () => {
  const { posts } = readContent(join(import.meta.dirname, '../../content'));
  for (const post of posts) expect(() => coverOf(post.body)).not.toThrow();
});
