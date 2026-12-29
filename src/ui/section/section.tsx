import type { ReactNode } from 'react';
import { revealGroup } from '../reveal/enter';
import { Words } from '../words/words';
import styles from './section.module.css';

interface SectionProps {
  id: string;
  title: string;
  /** A short line under the title, such as how many things there are. */
  aside?: string;
  /** What the first line of the content is, so that the title can stand on the same line. */
  startsWith?: 'row' | 'tile' | 'statement' | 'address' | 'line';
  children: ReactNode;
}

/** A part of a page: its title on the left, which stays in view, and its content on the right. */
export function Section({ id, title, aside, startsWith = 'line', children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={styles.section}>
      <div className={`container ${styles.columns}`}>
        <div className={styles.title} data-beside={startsWith} {...revealGroup}>
          <h2 id={titleId}>
            <Words text={title} />
          </h2>
          {aside && <span className={styles.aside}>{aside}</span>}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  );
}
