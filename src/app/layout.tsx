import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/ui/fonts';
import { HeadScript } from '@/ui/head-script';
import { RouteFocus } from '@/ui/navigation/route-focus';
import { PointerEffects } from '@/ui/pointer/pointer-effects';
import { Reveals } from '@/ui/reveal/reveals';
import '@/ui/styles/index.css';

export const metadata: Metadata = {
  title: 'Suchut Sapsathien',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script changes attributes of this element before React starts.
    <html
      lang="en"
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <HeadScript />
      </head>
      <body>
        {children}
        <Reveals />
        <RouteFocus />
        <PointerEffects />
      </body>
    </html>
  );
}
