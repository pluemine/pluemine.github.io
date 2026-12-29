import { ViewTransition, type ReactNode } from 'react';
import styles from './travels.module.css';

/**
 * Words shown on two pages, such as a title in a list and at the top of its page. It moves from
 * its place on the first page to its place on the second. `name` is the same on both.
 */
export function Travels({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="auto" default="none">
      <span className={styles.travels}>{children}</span>
    </ViewTransition>
  );
}
