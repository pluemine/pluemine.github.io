import type { ReactNode } from 'react';
import { getContent } from '@/content/read';
import type { sectionIds } from '@/content/schema';
import { Header } from '@/ui/header/header';
import { Page } from '@/ui/page/page';
import { SiteFooter } from './site-footer';

type SectionId = (typeof sectionIds)[number];

const hrefOf = (id: SectionId) => `/#${id}`;

/** A page of the site. One without sections names the `section` it belongs to. */
export function SitePage({ section, children }: { section?: SectionId; children: ReactNode }) {
  const { site, profile } = getContent();
  return (
    <Page
      header={
        <Header
          logo={site.logo}
          label={`${profile.name}, home`}
          links={site.sections.map(({ id, title }) => ({ title, href: hrefOf(id) }))}
          {...(section && { current: hrefOf(section) })}
        />
      }
      footer={<SiteFooter />}
    >
      {children}
    </Page>
  );
}
