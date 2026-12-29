import { Clock, CodeXml, House, Star, type IconNode } from 'lucide';
import { groupProjects } from '@/content/arrange';
import { formatMonth } from '@/content/dates';
import type { Project, ProjectTrack } from '@/content/schema';
import { classNames } from '@/ui/class-names';
import { Icon } from '@/ui/icon/icon';
import { Entry, List } from '@/ui/list/list';
import { enter } from '@/ui/reveal/enter';
import { Section } from '@/ui/section/section';
import { countShown } from '@/ui/show-more/cut-list';
import { ShowMore } from '@/ui/show-more/show-more';
import { Tabs } from '@/ui/tabs/tabs';
import { counted } from '../counted';
import styles from './projects.module.css';
import { ReadingDrawing } from './reading-drawing';

const tracks: Record<ProjectTrack, { title: string; icon: IconNode }> = {
  'open-source': { title: 'Open source', icon: CodeXml },
  personal: { title: 'Personal', icon: House },
  'part-time': { title: 'Part-time', icon: Clock },
};

const kinds: Record<Project['kind'], string> = {
  model: 'Model',
  dataset: 'Dataset',
  app: 'App',
  website: 'Website',
  spreadsheet: 'Spreadsheet',
  design: 'Interface design',
};

/** The star stays on the line of the last word. */
function StarredTitle({ title }: { title: string }) {
  const end = title.lastIndexOf(' ') + 1;
  return (
    <>
      {title.slice(0, end)}
      <span className={styles.starred}>
        {title.slice(end)}
        <Icon node={Star} size={18} className={styles.star} {...enter('draw', 420)} />
        <span className="visually-hidden">, highlight</span>
      </span>
    </>
  );
}

function ProjectEntry({ project, isExtra }: { project: Project; isExtra: boolean }) {
  const { title, text, kind, date, tags, link, star, status, drawing } = project;
  return (
    <>
      <Entry
        title={star ? <StarredTitle title={title} /> : title}
        text={text}
        detail={
          <>
            {date ? `${kinds[kind]}, ${formatMonth(date)}` : kinds[kind]}
            {status === 'in-progress' && (
              <>
                {' · '}
                <span className={styles.now}>In progress</span>
              </>
            )}
            <br />
            {tags.join(', ')}
          </>
        }
        href={link}
        isExtra={isExtra}
      />
      {drawing && <ReadingDrawing title={title} drawing={drawing} isExtra={isExtra} />}
    </>
  );
}

function ProjectList({ projects }: { projects: Project[] }) {
  const shown = countShown(projects.length);
  return (
    <div className={classNames(shown < projects.length && styles.cut)}>
      <ShowMore count={projects.length - shown}>
        <List isInset>
          {projects.map((project, index) => (
            <ProjectEntry key={project.id} project={project} isExtra={index >= shown} />
          ))}
        </List>
      </ShowMore>
    </div>
  );
}

export function Projects({ title, projects }: { title: string; projects: Project[] }) {
  return (
    <Section
      id="projects"
      title={title}
      aside={counted(projects.length, 'project')}
      startsWith="row"
    >
      <Tabs
        label="Kind of work"
        tabs={groupProjects(projects).map((group) => ({
          id: group.track,
          title: tracks[group.track].title,
          icon: <Icon node={tracks[group.track].icon} size={24} {...enter('draw', 120)} />,
          count: group.projects.length,
          panel: <ProjectList projects={group.projects} />,
        }))}
      />
    </Section>
  );
}
