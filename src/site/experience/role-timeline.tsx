'use client';

import type { ReactNode } from 'react';
import { ExpandableEntry } from '@/ui/list/expandable-entry';
import { List, type EntryContent } from '@/ui/list/list';
import { overlaps, type TimelineData } from './moments';
import { TimeAxis } from './time-axis';
import { useTimeline } from './use-timeline';

export interface RoleRow extends EntryContent {
  id: string;
  more: ReactNode;
}

/** The years, and the roles under them. Choosing a moment brings its roles forward. */
export function RoleTimeline({ data, rows }: { data: TimelineData; rows: RoleRow[] }) {
  const timeline = useTimeline(data);
  const { root, view, told, pointAt } = timeline;
  const { moment, isChoosing } = view;
  const isMonth = isChoosing && !moment.isYear;

  return (
    <div
      ref={root}
      style={{
        '--marked-month': `${((moment.from + 0.5) / (data.years * 12)) * 100}%`,
        '--marked-month-opacity': isMonth ? 1 : 0,
      }}
    >
      <TimeAxis data={data} timeline={timeline} />
      <List labels isUnderLine>
        {rows.map(({ id, more, ...content }, index) => {
          const role = data.roles[index];
          return (
            <ExpandableEntry
              key={id}
              {...content}
              isLit={role !== undefined && told.moment !== null && overlaps(role, told.moment)}
              data-role=""
              data-from={role?.from}
              data-to={role?.to}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') pointAt(index);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== 'touch') pointAt(null);
              }}
            >
              {more}
            </ExpandableEntry>
          );
        })}
      </List>
    </div>
  );
}
