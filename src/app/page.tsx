import { Fragment, type ReactNode } from 'react';
import { getContent } from '@/content/read';
import type { Content, Site } from '@/content/schema';
import { SitePage } from '@/site/frame/site-page';
import { Facts } from '@/site/home/facts';
import { Hero } from '@/site/home/hero';
import { Projects } from '@/site/projects/projects';

type SectionId = Site['sections'][number]['id'];

/** What each section shows. One without content is left out. */
const sections: Record<SectionId, (title: string, content: Content) => ReactNode> = {
  projects: (title, { projects }) =>
    projects.length > 0 && <Projects title={title} projects={projects} />,
  experience: () => null,
  about: () => null,
  certificates: () => null,
  writing: () => null,
  contact: () => null,
};

export default function Home() {
  const content = getContent();
  const { site, profile } = content;
  return (
    <SitePage>
      <Hero profile={profile} sections={site.sections} />
      <Facts facts={profile.facts} />
      {site.sections.map(({ id, title }) => (
        <Fragment key={id}>{sections[id](title, content)}</Fragment>
      ))}
    </SitePage>
  );
}
