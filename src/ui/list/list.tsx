import type { IconNode } from 'lucide';
import type { ReactNode } from 'react';
import { classNames } from '../class-names';
import { Icon } from '../icon/icon';
import { Mark, type Destination } from '../icon/mark';
import { Link } from '../link/link';
import { enter, revealGroup } from '../reveal/enter';
import styles from './list.module.css';

/** Rows under one another. With `labels`, the first column names the group a row starts. */
export function List({
  labels = false,
  isNarrow = false,
  isInset = false,
  isUnderLine = false,
  children,
}: {
  labels?: boolean;
  /** In a column of text: a short label, and no room for a detail. */
  isNarrow?: boolean;
  /** Inside something that already draws the line at the end. */
  isInset?: boolean;
  /** Under something that already draws the line at the start. */
  isUnderLine?: boolean;
  children: ReactNode;
}) {
  return (
    <ul
      className={classNames(
        styles.list,
        !labels && styles.plain,
        isNarrow && styles.narrow,
        isInset && styles.inset,
        (isInset || isUnderLine) && styles.underLine,
      )}
    >
      {children}
    </ul>
  );
}

export interface EntryContent {
  /** Names the group that starts with this row. */
  label?: string | undefined;
  icon?: IconNode | undefined;
  title: ReactNode;
  text?: ReactNode;
  note?: ReactNode;
  detail?: ReactNode;
}

interface EntryProps extends EntryContent {
  href?: string;
  leadsTo?: Destination;
  /** Turned off where the title is an address and not a title. */
  isHeading?: boolean;
  /** Hidden until the reader asks for more. */
  isExtra?: boolean;
}

/** The label of a row, and the line above it. */
export function EntryLabel({ label, icon }: Pick<EntryContent, 'label' | 'icon'>) {
  return (
    <span className={styles.label}>
      {icon && <Icon node={icon} size={24} {...enter('draw', 120)} />}
      {label && <span {...enter('fade')}>{label}</span>}
    </span>
  );
}

/** One row. It is a link when it has an address. */
export function Entry({
  label,
  icon,
  title,
  text,
  note,
  detail,
  href,
  leadsTo = 'elsewhere',
  isHeading = true,
  isExtra = false,
}: EntryProps) {
  const Title = isHeading ? 'h3' : 'span';
  const row = (
    <>
      <EntryLabel label={label} icon={icon} />
      <div className={styles.text} {...enter('rise')}>
        <Title className={styles.title}>{title}</Title>
        {text && <span className={styles.quiet}>{text}</span>}
        {note}
      </div>
      <span className={styles.detail} {...enter('fade', 120)}>
        {detail}
      </span>
      {href && <Mark to={leadsTo} className={styles.mark} />}
    </>
  );
  return (
    <li
      className={styles.entry}
      data-starts-group={label !== undefined}
      data-extra={isExtra || undefined}
      {...revealGroup}
    >
      <i className={styles.rule} {...enter('line')} />
      {href ? (
        <Link href={href} className={styles.row} data-row="" data-answers="">
          {row}
        </Link>
      ) : (
        <div className={styles.row}>{row}</div>
      )}
    </li>
  );
}
