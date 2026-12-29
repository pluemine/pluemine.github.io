import { enter } from '@/ui/reveal/enter';
import type { Span } from './moments';
import styles from './time-bar.module.css';

const narrowest = 1.5;

/** Where a role stands in all the years. The month that is chosen above is marked on it. */
export function TimeBar({ span: { from, to }, years }: { span: Span; years: number }) {
  const share = (months: number) => (months / (years * 12)) * 100;
  return (
    <span className={styles.bar} aria-hidden="true">
      <i
        {...enter('line', 260, {
          left: `${share(from).toFixed(2)}%`,
          width: `${Math.max(narrowest, share(to - from + 1)).toFixed(2)}%`,
        })}
      />
    </span>
  );
}
