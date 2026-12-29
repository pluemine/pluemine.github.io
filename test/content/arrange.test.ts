import { expect, test } from 'vitest';
import { bioSteps, byDate, groupProjects, groupRoles, postAfter } from '@/content/arrange';
import type { Content, Post, Project, Role } from '@/content/schema';

const project = (id: string, more: Partial<Project> = {}): Project => ({
  id,
  title: id,
  track: 'personal',
  kind: 'app',
  text: 'Text',
  link: 'https://example.com',
  tags: [],
  star: false,
  status: 'done',
  ...more,
});

const role = (id: string, start: string, end?: string): Role => ({
  id,
  title: id,
  company: 'Company',
  type: 'full-time',
  start,
  end,
  result: 'Result',
  points: [{ text: 'Text' }],
  tools: [],
});

test('projects: starred, then newest, then undated, then as typed', () => {
  const [group] = groupProjects([
    project('undated-1'),
    project('old', { date: '2024-01' }),
    project('undated-2'),
    project('new', { date: '2025-04' }),
    project('starred', { date: '2023-01', star: true }),
  ]);
  expect(group?.projects.map((item) => item.id)).toEqual([
    'starred',
    'new',
    'old',
    'undated-1',
    'undated-2',
  ]);
});

test('tracks keep their order, and an empty one is left out', () => {
  const groups = groupProjects([
    project('a', { track: 'part-time' }),
    project('b', { track: 'open-source' }),
  ]);
  expect(groups.map((group) => group.track)).toEqual(['open-source', 'part-time']);
});

test('roles: current ones first, then by the year they started in', () => {
  const groups = groupRoles([
    role('first', '2020-06', '2020-08'),
    role('current', '2019-01'),
    role('spring', '2024-04', '2024-06'),
    role('summer', '2024-08', '2024-09'),
  ]);
  expect(groups.map((group) => [group.year, group.roles.map((item) => item.id)])).toEqual([
    [null, ['current']],
    ['2024', ['summer', 'spring']],
    ['2020', ['first']],
  ]);
});

test('dates are compared across years, and one day keeps the order typed', () => {
  const items = ['2024-10-01', '2025-04-01', '2024-10-01'].map((date, index) => ({ date, index }));
  expect(byDate(items).map((item) => item.index)).toEqual([1, 0, 2]);
});

test('the biography runs through time only when every step names a school or a role', () => {
  const steps = (bio: Content['profile']['bio']) =>
    bioSteps({
      profile: { bio },
      experience: [role('job', '2024-10')],
      education: [{ id: 'school', school: 'School', degree: '', start: '2017-08', end: '2020-05' }],
    }).map((step) => [step.text, step.place?.name]);

  const job = { from: 'job', text: 'Work' };
  const school = { from: 'school', text: 'Study' };
  expect(steps([job, school])).toEqual([
    ['Study', 'School'],
    ['Work', 'Company'],
  ]);
  expect(steps([job, { text: 'Between' }, school])).toEqual([
    ['Work', 'Company'],
    ['Between', undefined],
    ['Study', 'School'],
  ]);
});

test('posts: the next one is older, and the oldest leads back to the newest', () => {
  const post = (id: string, date: string): Post => ({
    id,
    date,
    title: id,
    summary: 'Summary',
    tags: [],
    formerIds: [],
    body: 'Text',
  });
  const posts = [
    post('old', '2024-01-10'),
    post('new', '2024-10-05'),
    post('middle', '2024-03-01'),
  ];
  expect(postAfter(posts, 'new')?.id).toBe('middle');
  expect(postAfter(posts, 'old')?.id).toBe('new');
  expect(postAfter(posts.slice(0, 1), 'old')).toBeUndefined();
});
