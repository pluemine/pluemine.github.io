import { Medal } from 'lucide';
import { formatYears, yearOf } from '@/content/dates';
import { bioSteps } from '@/content/arrange';
import type { Content, WordGroup } from '@/content/schema';
import { Icon } from '@/ui/icon/icon';
import { Entry, List } from '@/ui/list/list';
import { enter } from '@/ui/reveal/enter';
import { Block } from '@/ui/section/block';
import { Section } from '@/ui/section/section';
import styles from './about.module.css';
import { Path } from './path';
import { WordGroups } from './word-groups';

const Words = ({ title, groups }: { title: string; groups: WordGroup[] }) =>
  groups.length > 0 && (
    <Block title={title}>
      <WordGroups groups={groups} />
    </Block>
  );

export function About({ title, content }: { title: string; content: Content }) {
  const { profile, education } = content;
  return (
    <Section id="about" title={title} startsWith="statement">
      <p className={styles.statement}>{profile.about}</p>
      <Path
        steps={bioSteps(content).map(({ text, place }) => ({
          text,
          place: place && {
            name: place.name,
            years: formatYears(place.start, place.end),
            goesOn: place.end === undefined,
          },
        }))}
      />
      <div className={styles.blocks}>
        <Words title="Focus" groups={profile.focus} />
        <Words title="Stack" groups={profile.stack} />
        {education.length > 0 && (
          <Block title="Education">
            <List>
              {education.map(({ id, school, degree, honors, start, end }) => (
                <Entry
                  key={id}
                  title={school}
                  text={degree}
                  note={
                    honors && (
                      <span className={styles.honors}>
                        <Icon node={Medal} size={22} {...enter('draw', 300)} />
                        {honors}
                      </span>
                    )
                  }
                  detail={`${yearOf(start)} to ${yearOf(end)}`}
                />
              ))}
            </List>
          </Block>
        )}
      </div>
    </Section>
  );
}
