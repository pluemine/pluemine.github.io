import { enter } from '../reveal/enter';
import styles from './words.module.css';

/** A heading whose words come up one after another. Words joined by a hard space stay together. */
export function Words({
  text,
  delay = 0,
  step = 55,
}: {
  text: string;
  delay?: number;
  step?: number;
}) {
  return text.split(' ').map((word, index) => (
    <span key={index}>
      {index > 0 && ' '}
      <span className={styles.mask}>
        <span className={styles.word} {...enter('word', delay + index * step)}>
          {word}
        </span>
      </span>
    </span>
  ));
}
