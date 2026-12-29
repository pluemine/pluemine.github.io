import type { ReactNode } from 'react';
import { enter, revealGroup } from '@/ui/reveal/enter';
import { Words } from '@/ui/words/words';
import styles from './notice.module.css';

/** A page that only says one thing, and where to go from there. */
export function Notice({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="container">
      <div className={styles.notice} {...revealGroup}>
        <h1>
          <Words text={title} />
        </h1>
        <p {...enter('rise', 360)}>{text}</p>
        {children}
      </div>
    </div>
  );
}
