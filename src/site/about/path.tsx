import { classNames } from '@/ui/class-names';
import { enter, revealGroup } from '@/ui/reveal/enter';
import styles from './path.module.css';

interface PathStep {
  text: string;
  place?: { name: string; years: string; goesOn: boolean } | undefined;
}

/** Up to three stand side by side. Four make two pairs. */
const columnsFor = (count: number) => (count === 4 ? 2 : Math.min(count, 3));

/** Text between two pairs of asterisks is strong. */
const Marked = ({ text }: { text: string }) =>
  text.split('**').map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part));

/** Steps through time, joined by a line. The line of a step that goes on has no end. */
export function Path({ steps }: { steps: PathStep[] }) {
  const columns = columnsFor(steps.length);
  return (
    <ol className={styles.path} style={{ '--count': columns }}>
      {steps.map(({ text, place }, index) => {
        const delay = (index % columns) * 260;
        return (
          <li
            key={text}
            className={classNames(
              place && styles.dated,
              place?.goesOn && styles.goesOn,
              (index + 1) % columns === 0 && styles.last,
            )}
            {...revealGroup}
          >
            {place && (
              <>
                <i className={styles.line} {...enter('line', delay)} />
                <i className={styles.point} {...enter('fade', delay)} />
              </>
            )}
            <div {...enter('rise', delay + 120)}>
              {place && (
                <>
                  <h3>{place.years}</h3>
                  <span className={styles.place}>{place.name}</span>
                </>
              )}
              <p>
                <Marked text={text} />
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
