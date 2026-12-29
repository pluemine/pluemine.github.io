'use client';

import { classNames } from '@/ui/class-names';
import list from '@/ui/list/list.module.css';
import { enter, revealGroup } from '@/ui/reveal/enter';
import { Clock } from './clock';
import { describe, nameOf, overlaps, yearAt, type Moment, type TimelineData } from './moments';
import styles from './time-axis.module.css';
import type { useTimeline } from './use-timeline';

const mostYearNames = 7;

/** The role held at a moment, or how many there were. */
function Told({ moment, data }: { moment: Moment | null; data: TimelineData }) {
  if (!moment) return 'Slide, or press a year';
  const roles = data.roles.filter((role) => overlaps(role, moment));
  const [role] = roles;
  if (roles.length > 1) return `${roles.length} roles ${moment.isYear ? 'that year' : 'at once'}`;
  if (!role) return describe(moment, data);
  return (
    <>
      <span>{role.title}</span>
      <span>, {role.company}</span>
    </>
  );
}

/** The line of years. A mark on it glides to the role being read, and follows a chosen moment. */
export function TimeAxis({
  data,
  timeline: { scale, clock, view, told, isClockShown, scaleEvents, inputEvents },
}: {
  data: TimelineData;
  timeline: ReturnType<typeof useTimeline>;
}) {
  const { moment, isChoosing, role } = view;
  const { firstYear, years, last } = data;
  const months = years * 12;
  const span = (isChoosing ? moment : data.roles[role]) ?? moment;
  const nameEvery = Math.ceil(years / mostYearNames);
  const name = nameOf(moment, firstYear);
  const toldKey = told.moment ? describe(told.moment, data) : '';

  return (
    <div
      className={classNames(list.columns, styles.axis)}
      data-choosing={isChoosing}
      data-clock={isClockShown}
      {...revealGroup}
    >
      <span className={styles.when} aria-hidden="true">
        <Clock ref={clock} isShown={isClockShown} />
        <span className={styles.moment}>{name}</span>
      </span>
      <span className={styles.who} aria-hidden="true">
        <span key={toldKey} className={classNames(!told.isSliding && styles.fresh)}>
          <Told moment={told.moment} data={data} />
        </span>
      </span>
      <div ref={scale} className={styles.scale} {...scaleEvents}>
        {Array.from({ length: years }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className={classNames(styles.year, overlaps(yearAt(index, months), span) && styles.on)}
          >
            {index % nameEvery === 0 && `’${String(firstYear + index).slice(2)}`}
          </span>
        ))}
        <input
          type="range"
          min={0}
          max={last}
          value={moment.to}
          aria-label="A moment in these years"
          aria-valuetext={`${name}: ${describe(moment, data)}`}
          {...inputEvents}
        />
        <i
          className={styles.span}
          style={{
            transform: `translateX(${(span.from / months) * 100}%) scaleX(${(span.to - span.from + 1) / months})`,
          }}
        />
      </div>
      <i className={styles.rule} {...enter('line')} />
    </div>
  );
}
