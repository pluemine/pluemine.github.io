import type { ComponentType, ReactNode } from 'react';
import { Mark, type Destination } from '../icon/mark';
import { Link } from '../link/link';
import { enter, revealGroup } from '../reveal/enter';
import styles from './tile.module.css';

/** Things to look at or to read, side by side. `onPhone` is how many fit there. */
export function Tiles({ onPhone, children }: { onPhone: 1 | 2; children: ReactNode }) {
  return (
    <ul className={styles.tiles} data-on-phone={onPhone}>
      {children}
    </ul>
  );
}

interface TileProps {
  href: string;
  cover: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  detail: ReactNode;
  leadsTo: Destination;
  isExtra?: boolean;
  /** What to use instead of a plain link. */
  as?: ComponentType<Parameters<typeof Link>[0]>;
}

/** A cover, a title and a fact. The mark is always there, so it is clear that the tile opens. */
export function Tile({
  href,
  cover,
  title,
  text,
  detail,
  leadsTo,
  isExtra = false,
  as: Anchor = Link,
}: TileProps) {
  return (
    <li className={styles.tile} data-extra={isExtra || undefined} {...revealGroup}>
      <Anchor href={href} className={styles.card} data-tile="" data-answers="">
        <div className={styles.cover} {...enter('fade')}>
          {cover}
        </div>
        <div className={styles.text} {...enter('rise', 120)}>
          <h3>{title}</h3>
          {text && <span className={styles.quiet}>{text}</span>}
          <span className={styles.detail}>{detail}</span>
        </div>
        <Mark to={leadsTo} className={styles.mark} />
      </Anchor>
    </li>
  );
}
