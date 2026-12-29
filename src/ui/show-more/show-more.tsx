'use client';

import { useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '../button/button';
import { replay } from '../reveal/reveals';
import styles from './show-more.module.css';

/**
 * Hides everything marked `data-extra` until the reader asks for it. The rest never moves. `count`
 * is how many are hidden, and with none there is no button.
 */
export function ShowMore({ count, children }: { count: number; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const [isWhole, setIsWhole] = useState(count === 0);

  const showAll = () => {
    const extras = list.current?.querySelectorAll<HTMLElement>('[data-extra]') ?? [];
    flushSync(() => {
      setIsWhole(true);
    });
    replay(extras);
    extras[0]?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  };

  return (
    <div ref={list} className={isWhole ? undefined : styles.cut}>
      {children}
      {!isWhole && (
        <Button look="outlined" className={styles.button} onClick={showAll}>
          Show {count} more
        </Button>
      )}
    </div>
  );
}
