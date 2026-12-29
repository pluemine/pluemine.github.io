import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide';
import { classNames } from '../class-names';
import { Icon } from './icon';
import styles from './mark.module.css';

/** Where a link leads: another site, the next page, or a larger view. */
export type Destination = 'elsewhere' | 'page' | 'view';

const icons = { elsewhere: ArrowUpRight, page: ArrowRight, view: Maximize2 };

/** The mark at the end of anything that opens. */
export function Mark({
  to,
  size = 18,
  className,
}: {
  to: Destination;
  size?: number;
  className?: string | undefined;
}) {
  return (
    <span className={classNames(styles.mark, className)}>
      <Icon node={icons[to]} size={size} data-leads={to} />
    </span>
  );
}
