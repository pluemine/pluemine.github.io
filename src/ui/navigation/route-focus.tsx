'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

function focus(element: HTMLElement | null | undefined) {
  if (!element) return;
  // Only a script can bring the focus to a heading.
  if (element.matches('h1, h2')) element.tabIndex = -1;
  element.focus({ preventScroll: true });
}

const headingAt = (hash: string) =>
  document.getElementById(hash.slice(1))?.querySelector<HTMLElement>('h1, h2');

const opensElsewhere = (event: MouseEvent, link: HTMLAnchorElement) =>
  event.metaKey || event.ctrlKey || event.shiftKey || link.target === '_blank';

/**
 * Takes the keyboard where the reader goes: to the title of a page that opens, to the section a
 * link leads to, and, on the way back, to the link that was followed.
 */
export function RouteFocus() {
  const pathname = usePathname();
  const shown = useRef(pathname);
  const isGoingBack = useRef(false);
  /** The last link followed on each page. */
  const followed = useRef(new Map<string, string>());

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.origin !== location.origin || opensElsewhere(event, link)) return;
      followed.current.set(location.pathname, link.getAttribute('href') ?? '');
      if (link.pathname === location.pathname && link.hash) {
        requestAnimationFrame(() => {
          focus(headingAt(link.hash));
        });
      }
    };
    const onPopState = () => {
      isGoingBack.current = location.pathname !== shown.current;
    };
    document.addEventListener('click', onClick);
    addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    const link = isGoingBack.current ? followed.current.get(pathname) : undefined;
    isGoingBack.current = false;
    const opener =
      link === undefined
        ? null
        : document.querySelector<HTMLElement>(`main a[href="${CSS.escape(link)}"]`);
    const title = document.querySelector<HTMLElement>('main h1');
    focus(opener ?? (location.hash ? headingAt(location.hash) : null) ?? title);
  }, [pathname]);

  return null;
}
