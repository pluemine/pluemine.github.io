import type { Fact } from '@/content/schema';
import { enter, revealGroup } from '@/ui/reveal/enter';
import styles from './facts.module.css';

const width = 400;
const height = 96;
const dotsInRow = 50;

/** Upright lines, one for each thing counted. */
const Lines = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <path
      key={index}
      className={styles.upright}
      d={`M${(index * width) / (count - 1)} 0V${height}`}
      {...enter('column', index * 22)}
    />
  ));

/** Dots in rows, one for each thing counted. */
const Dots = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => {
    const column = index % dotsInRow;
    return (
      <circle
        key={index}
        className={styles.dot}
        cx={2 + column * 8.08}
        cy={6 + Math.floor(index / dotsInRow) * 16.8}
        r={1.3}
        {...enter('fade', column * 14)}
      />
    );
  });

/** Two lines at the same scale, before and after. */
const Compare = ({ before, after }: { before: number; after: number }) => {
  const longest = Math.max(before, after);
  const line = (value: number, y: number) => `M0 ${y}H${(width * value) / longest}`;
  return (
    <>
      <path className={styles.before} d={line(before, 30)} {...enter('line')} />
      <path className={styles.after} d={line(after, 66)} {...enter('line', 500)} />
    </>
  );
};

function Drawing({ drawing, label }: { drawing: Fact['drawing']; label: string }) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      // Lines may stretch with the column. Dots stay round.
      preserveAspectRatio={drawing.kind === 'dots' ? 'xMinYMid meet' : 'none'}
      role="img"
      aria-label={label}
    >
      {drawing.kind === 'lines' && <Lines count={drawing.count} />}
      {drawing.kind === 'dots' && <Dots count={drawing.count} />}
      {drawing.kind === 'compare' && <Compare before={drawing.before} after={drawing.after} />}
    </svg>
  );
}

/** Figures, each under a drawing made to scale. */
export function Facts({ facts }: { facts: readonly Fact[] }) {
  if (facts.length === 0) return null;
  return (
    <section className="container" aria-label="In numbers">
      <ul className={styles.facts}>
        {facts.map((fact) => (
          <li key={fact.value} className={styles.fact} {...revealGroup}>
            <Drawing drawing={fact.drawing} label={fact.note} />
            <b className={styles.value}>
              {fact.upTo && <small>Up to </small>}
              {fact.value}
            </b>
            <p>{fact.text}</p>
            <span className={styles.note}>{fact.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
