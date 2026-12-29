import { parseCompare } from '@/content/post/compare';
import { enter, revealGroup } from '@/ui/reveal/enter';
import styles from './compare-lines.module.css';

/** A `compare` block of a post: results over lines that are as long as what was measured. */
export function CompareLines({ source, title }: { source: string; title: string | undefined }) {
  return (
    <figure className={styles.lines} {...revealGroup}>
      {title && <figcaption>{title}</figcaption>}
      {parseCompare(source).map(({ label, measured, notes, result, marked, length }, index) => {
        const facts = result ? [measured, ...notes] : notes;
        return (
          <div key={label} className={styles.row} data-marked={marked}>
            <div>
              {label}
              {facts.length > 0 && <span className={styles.facts}>{facts.join(' · ')}</span>}
            </div>
            <b>{result ?? measured}</b>
            <i {...enter('line', index * 220, { width: `${length}%` })} />
          </div>
        );
      })}
    </figure>
  );
}
