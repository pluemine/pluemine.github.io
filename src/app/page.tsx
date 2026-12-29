import { Fragment, type ReactNode } from 'react';
import { byDate } from '@/content/arrange';
import { formatMonth } from '@/content/dates';
import { pictureOf, sizeOfPicture } from '@/content/pictures';
import { getContent } from '@/content/read';
import type { Content, Site } from '@/content/schema';
import { About } from '@/site/about/about';
import { CertificateViewer } from '@/site/certificates/certificate-viewer';
import { Certificates } from '@/site/certificates/certificates';
import { Contact } from '@/site/contact/contact';
import { Experience } from '@/site/experience/experience';
import { SitePage } from '@/site/frame/site-page';
import { Facts } from '@/site/home/facts';
import { Hero } from '@/site/home/hero';
import { Projects } from '@/site/projects/projects';
import { Writing } from '@/site/writing/writing';

type SectionId = Site['sections'][number]['id'];

/** What each section shows. One without content is left out. */
const sections: Record<SectionId, (title: string, content: Content) => ReactNode> = {
  projects: (title, { projects }) =>
    projects.length > 0 && <Projects title={title} projects={projects} />,
  experience: (title, content) =>
    content.experience.length > 0 && <Experience title={title} content={content} />,
  about: (title, content) => <About title={title} content={content} />,
  certificates: (title, { certificates }) =>
    certificates.length > 0 && <Certificates title={title} certificates={certificates} />,
  writing: (title, { posts }) => posts.length > 0 && <Writing title={title} posts={posts} />,
  contact: (title, { profile }) => <Contact title={title} profile={profile} />,
};

export default function Home() {
  const content = getContent();
  const { site, profile, certificates } = content;
  return (
    <SitePage>
      <CertificateViewer
        pictures={byDate(certificates).map(({ id, title, issuer, date, text }) => ({
          src: pictureOf(id),
          ...sizeOfPicture(id),
          title,
          detail: `${issuer}, ${formatMonth(date)} · ${text}`,
        }))}
      >
        <Hero profile={profile} sections={site.sections} />
        <Facts facts={profile.facts} />
        {site.sections.map(({ id, title }) => (
          <Fragment key={id}>{sections[id](title, content)}</Fragment>
        ))}
      </CertificateViewer>
    </SitePage>
  );
}
