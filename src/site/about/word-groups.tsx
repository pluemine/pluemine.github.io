import { findIcon } from '@/content/icons';
import type { WordGroup } from '@/content/schema';
import { Icon } from '@/ui/icon/icon';
import { enter, revealGroup } from '@/ui/reveal/enter';
import styles from './word-groups.module.css';

/** Three columns, or four where three would leave a row unfinished and four would not. */
const columnsFor = (count: number) => (count % 4 === 0 && count % 3 !== 0 ? 4 : 3);

/** Groups of short words in columns: an icon, a name, and the words. */
export function WordGroups({ groups }: { groups: WordGroup[] }) {
  const columns = columnsFor(groups.length);
  return (
    <ul className={styles.groups} data-columns={columns}>
      {groups.map(({ icon, title, items }, index) => {
        const node = icon && findIcon(icon);
        const delay = (index % columns) * 80;
        return (
          <li key={title} {...revealGroup}>
            <div className={styles.heading}>
              {node && <Icon node={node} size={24} className={styles.icon} {...enter('draw')} />}
              <h4 {...enter('rise', delay)}>{title}</h4>
            </div>
            <ul className={styles.words} {...enter('rise', delay + 120)}>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
