import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string };

/** One link for every address: a page of this site, another site in a new tab, or an email. */
export function Link({ href, ...props }: LinkProps) {
  if (href.startsWith('/')) return <NextLink href={href} {...props} />;
  const elsewhere = href.startsWith('https:') ? { target: '_blank', rel: 'noopener' } : {};
  return <a href={href} {...elsewhere} {...props} />;
}
