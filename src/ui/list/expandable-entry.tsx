'use client';

import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { enter, revealGroup } from '../reveal/enter';
import { EntryLabel, type EntryContent } from './list';
import styles from './list.module.css';

interface ExpandableEntryProps
  extends EntryContent, Omit<ComponentProps<'li'>, 'title' | 'children' | 'className'> {
  /** Comes forward the way it does under the pointer. */
  isLit?: boolean;
  children: ReactNode;
}

/** A row that opens to show more under it. */
export function ExpandableEntry({
  label,
  icon,
  title,
  text,
  note,
  detail,
  isLit = false,
  children,
  ...rest
}: ExpandableEntryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  return (
    <li
      {...rest}
      className={styles.entry}
      data-starts-group={label !== undefined}
      data-open={isOpen}
      data-lit={isLit}
      {...revealGroup}
    >
      <i className={styles.rule} {...enter('line')} />
      <h3>
        {/* The whole row can be pressed, but its name is only the title, the line under it and the detail. */}
        <button
          type="button"
          className={styles.row}
          data-row=""
          data-answers=""
          aria-expanded={isOpen}
          aria-controls={`${id}-more`}
          aria-labelledby={`${id}-title ${id}-text ${id}-detail`}
          aria-describedby={note ? `${id}-note` : undefined}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <EntryLabel label={label} icon={icon} />
          <span className={styles.text} {...enter('rise')}>
            <span id={`${id}-title`} className={styles.title}>
              {title}
            </span>
            <span id={`${id}-text`} className={styles.quiet}>
              {text}
            </span>
            {note && (
              <span id={`${id}-note`} className={styles.note}>
                {note}
              </span>
            )}
          </span>
          <span id={`${id}-detail`} className={styles.detail} {...enter('fade', 120)}>
            {detail}
          </span>
          <span className={styles.cross} />
        </button>
      </h3>
      <div id={`${id}-more`} className={styles.more}>
        <div>{children}</div>
      </div>
    </li>
  );
}
