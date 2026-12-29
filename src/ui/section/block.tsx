import type { ReactNode } from 'react';
import { enter, revealGroup } from '../reveal/enter';
import styles from './block.module.css';

/** A part of a section: its name on a line of its own, then the content across the full width. */
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className={styles.title} {...revealGroup}>
        <i {...enter('line')} />
        <h3 {...enter('fade')}>{title}</h3>
      </div>
      {children}
    </div>
  );
}
