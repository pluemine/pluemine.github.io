import { expect, test } from 'vitest';
import { countShown } from '@/ui/show-more/cut-list';

test('a list is cut only when enough of it would be hidden', () => {
  expect(countShown(3)).toBe(3);
  expect(countShown(8)).toBe(8);
  expect(countShown(9)).toBe(6);
  expect(countShown(20)).toBe(6);
});
