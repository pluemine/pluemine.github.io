import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cache } from 'react';
import { parse as parseYaml } from 'yaml';
import type { z } from 'zod';
import { contentSchema, type Content } from './schema';

const lists = ['site', 'profile', 'projects', 'experience', 'certificates', 'education'] as const;

function readJson(directory: string, file: string): unknown {
  try {
    return JSON.parse(readFileSync(join(directory, file), 'utf8'));
  } catch (error) {
    throw new Error(`${file}: ${error instanceof Error ? error.message : 'cannot be read'}`, {
      cause: error,
    });
  }
}

/** A post is a YAML header between two lines of `---`, and then its text. */
function readPost(directory: string, file: string): Record<string, unknown> {
  const parts = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(
    readFileSync(join(directory, file), 'utf8'),
  );
  const header: unknown = parts?.[1] && parseYaml(parts[1]);
  if (typeof header !== 'object' || header === null) {
    throw new Error(`posts/${file}: must start with a header between two lines of ---`);
  }
  return { ...header, id: file.replace(/\.md$/, ''), body: parts?.[2] };
}

/** Names the file, the entry and the field of a mistake: `projects.json, "sshell", link: …`. */
function describe(issue: z.core.$ZodIssue, raw: Record<string, unknown>): string {
  const [list, ...path] = issue.path;
  const [index, ...field] = path;
  const items = raw[String(list)];
  const item: unknown = Array.isArray(items) && typeof index === 'number' ? items[index] : null;
  const name = typeof item === 'object' && item !== null && 'id' in item ? item.id : null;
  if (list === 'posts' && typeof name === 'string') {
    return `${[`posts/${name}.md`, ...field].map(String).join(', ')}: ${issue.message}`;
  }
  const file = `${String(list)}.json`;
  const where = typeof name === 'string' ? [`"${name}"`, ...field] : path;
  return `${[file, ...where].map(String).join(', ')}: ${issue.message}`;
}

/** Reads and checks every content file. Throws a list of every mistake found. */
export function readContent(directory: string): Content {
  const posts = join(directory, 'posts');
  const raw: Record<string, unknown> = {
    ...Object.fromEntries(lists.map((name) => [name, readJson(directory, `${name}.json`)])),
    posts: readdirSync(posts)
      .filter((file) => file.endsWith('.md'))
      .sort()
      .map((file) => readPost(posts, file)),
  };

  const result = contentSchema.safeParse(raw);
  const mistakes = result.error?.issues.map((issue) => describe(issue, raw)) ?? [];
  for (const { id } of result.data?.certificates ?? []) {
    if (!existsSync(join(directory, 'certificates', `${id}.webp`))) {
      mistakes.push(`certificates.json, "${id}": its picture certificates/${id}.webp is missing`);
    }
  }
  if (!result.success || mistakes.length > 0) {
    throw new Error(`The content has mistakes:\n${mistakes.map((line) => `- ${line}`).join('\n')}`);
  }
  return result.data;
}

/** The content of the site, read once for each page that is drawn. */
export const getContent = cache(() => readContent(join(process.cwd(), 'content')));
