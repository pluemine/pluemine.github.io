import type { ReactNode } from 'react';
import { ButtonLink } from '../button/button';
import { Light } from '../light/light';
import styles from './page.module.css';

/** The frame of every page: the light, the header, what the page is about, and the footer. */
export function Page({
  header,
  footer,
  children,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <ButtonLink href="#main" className={styles.skip}>
        Skip to content
      </ButtonLink>
      <Light at="top" />
      <Light at="bottom" />
      {header}
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      {footer}
    </div>
  );
}
