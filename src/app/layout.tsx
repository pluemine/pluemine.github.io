import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getContent } from '@/content/read';
import { socialPicture } from '@/site/social-picture';
import { fontVariables } from '@/ui/fonts';
import { HeadScript } from '@/ui/head-script';
import { RouteFocus } from '@/ui/navigation/route-focus';
import { PointerEffects } from '@/ui/pointer/pointer-effects';
import { Reveals } from '@/ui/reveal/reveals';
import '@/ui/styles/index.css';

export function generateMetadata(): Metadata {
  const { site, profile } = getContent();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
    description: profile.summary,
    openGraph: { type: 'website', siteName: profile.name, images: socialPicture },
    twitter: { card: 'summary_large_image', images: socialPicture },
  };
}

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
