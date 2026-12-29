import type { Metadata } from 'next';
import { Notice } from '@/site/frame/notice';
import { SitePage } from '@/site/frame/site-page';
import { ButtonLink } from '@/ui/button/button';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <SitePage>
      <Notice title="There is nothing here to read." text="This address has no page.">
        <ButtonLink href="/">Return home</ButtonLink>
      </Notice>
    </SitePage>
  );
}
