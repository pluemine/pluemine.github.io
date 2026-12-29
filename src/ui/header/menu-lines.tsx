import styles from './menu-lines.module.css';

/** Two lines that meet and turn into a cross, and back. */
export function MenuLines({ isCross }: { isCross: boolean }) {
  return (
    <span className={styles.lines} data-cross={isCross} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}
