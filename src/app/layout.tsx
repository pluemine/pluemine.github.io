import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/ui/fonts';
import '@/ui/styles/index.css';

export const metadata: Metadata = {
  title: 'Suchut Sapsathien',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
