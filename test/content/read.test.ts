import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { readContent } from '@/content/read';

const source = join(import.meta.dirname, '../../content');
let directory: string;

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), 'content-'));
  cpSync(source, directory, { recursive: true });
});

afterEach(() => {
  rmSync(directory, { recursive: true });
});

const replaceIn = (file: string, from: string | RegExp, to: string) => {
  const path = join(directory, file);
  const before = readFileSync(path, 'utf8');
  const after = before.replace(from, to);
  expect(after).not.toBe(before);
  writeFileSync(path, after);
};

test('the content of the site has no mistakes', () => {
  expect(readContent(source).projects.length).toBeGreaterThan(0);
});

test('a mistake names the file, the entry and the field', () => {
  replaceIn('projects.json', /"link": "https:/, '"link": "http:');
  expect(() => readContent(directory)).toThrow(
    /projects\.json, "[a-z0-9-]+", link: Must be a full https address/,
  );
});

test('a mistake in a post names its file', () => {
  replaceIn('posts/etf-essentials.md', /^date: .*$/m, 'date: 2024');
  expect(() => readContent(directory)).toThrow('posts/etf-essentials.md, date: ');
});

test('a school and a role cannot share an id', () => {
  const { id } = readContent(source).experience[0] ?? {};
  replaceIn('education.json', /"id": "[a-z0-9-]+"/, `"id": "${id}"`);
  expect(() => readContent(directory)).toThrow(`A role is already called "${id}"`);
});

test('every mistake is listed at once', () => {
  replaceIn('projects.json', /"track": "[a-z-]+"/, '"track": "unknown"');
  replaceIn('certificates.json', /"date": "\d{4}-\d{2}-\d{2}"/, '"date": "2024"');
  expect(() => readContent(directory)).toThrow(/projects\.json[^]*certificates\.json/);
});

test.each([
  ['projects.json', /"role": "[a-z0-9-]+"/, '"role": "nobody"', 'No role is called "nobody"'],
  ['profile.json', /"from": "[a-z0-9-]+"/, '"from": "nowhere"', 'No school or role is called'],
  ['experience.json', /"icon": "[a-z0-9-]+"/, '"icon": "not-an-icon"', 'Not an icon'],
  ['experience.json', /"end": "[0-9-]+"/, '"end": "1999-01"', 'Ends before it starts'],
  ['projects.json', /"title"/, '"titel"', 'titel'],
])('%s: a wrong %s is refused', (file, from, to, message) => {
  replaceIn(file, from, to);
  expect(() => readContent(directory)).toThrow(message);
});

test('an id can be used only once in a file', () => {
  const path = join(directory, 'education.json');
  const schools = JSON.parse(readFileSync(path, 'utf8')) as unknown[];
  writeFileSync(path, JSON.stringify([...schools, schools[0]]));
  expect(() => readContent(directory)).toThrow('is used twice');
});

test('a certificate needs its picture', () => {
  replaceIn('certificates.json', /"id": "[a-z0-9-]+"/, '"id": "without-picture"');
  expect(() => readContent(directory)).toThrow('certificates/without-picture.webp is missing');
});

test('a post needs a header', () => {
  writeFileSync(join(directory, 'posts/plain.md'), 'Only text.\n');
  expect(() => readContent(directory)).toThrow('posts/plain.md: must start with a header');
});

test('an address belongs to one post', () => {
  replaceIn('posts/etf-essentials.md', /^date: /m, "formerIds: ['spdr-sector-etfs']\ndate: ");
  replaceIn('posts/etf-essentials.md', /^formerIds: \['1-.*\n/m, '');
  expect(() => readContent(directory)).toThrow('is already the address of a post');
});
