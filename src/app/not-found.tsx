import type { Metadata } from 'next';
import { SitePage } from '@/site/frame/site-page';
import { ButtonLink } from '@/ui/button/button';
import { enter, revealGroup } from '@/ui/reveal/enter';
import { Words } from '@/ui/words/words';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <SitePage>
      <div className="container">
        <div className={styles.notice} {...revealGroup}>
          <h1>
            <Words text="There is nothing here to read." />
          </h1>
          <p {...enter('rise', 360)}>This address has no page.</p>
          <ButtonLink href="/">Return home</ButtonLink>
        </div>
      </div>
    </SitePage>
  );
}
