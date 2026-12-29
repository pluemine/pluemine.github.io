import { execFileSync } from 'node:child_process';

/** The day the content last changed, as `2026-03-15`, or `null` where the history is missing. */
export function getUpdatedDay(): string | null {
  try {
    const day = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'content'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return day.trim() || null;
  } catch {
    return null;
  }
}
