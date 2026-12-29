import { groupRoles } from '@/content/arrange';
import { formatMonths } from '@/content/dates';
import type { Content, Role } from '@/content/schema';
import { Section } from '@/ui/section/section';
import { counted } from '../counted';
import { createTimeline } from './moments';
import { RoleDetails } from './role-details';
import { RoleTimeline } from './role-timeline';
import { TimeBar } from './time-bar';

const types: Record<Role['type'], string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  internship: 'Internship',
  bootcamp: 'Bootcamp',
};

/** The day the site is built. */
const getToday = () => new Date().toISOString().slice(0, 10);

export function Experience({ title, content }: { title: string; content: Content }) {
  const labelled = groupRoles(content.experience).flatMap(({ year, roles }) =>
    roles.map((role, index) => ({ role, label: index === 0 ? (year ?? 'Today') : undefined })),
  );
  const timeline = createTimeline(
    labelled.map(({ role }) => role),
    content.education,
    getToday(),
  );

  return (
    <Section id="experience" title={title} aside={counted(labelled.length, 'role')}>
      <RoleTimeline
        data={timeline}
        rows={labelled.map(({ role, label }, index) => {
          const span = timeline.roles[index];
          return {
            id: role.id,
            label,
            title: role.title,
            text: `${role.company}\u00a0· ${types[role.type]}`,
            note: role.result,
            detail: (
              <>
                {formatMonths(role.start, role.end)}
                {span && <TimeBar span={span} years={timeline.years} />}
              </>
            ),
            more: <RoleDetails role={role} content={content} />,
          };
        })}
      />
    </Section>
  );
}
