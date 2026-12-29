'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

const waiting = '[data-reveal=""]';
const longestWaitForFonts = 900;
const visited = new Set<string>();
let observer: IntersectionObserver | undefined;

const mayMove = () => document.documentElement.dataset.motion !== undefined;

function play(group: HTMLElement) {
  group.dataset.reveal = 'playing';
  const movements = group.getAnimations({ subtree: true }).map((movement) => movement.finished);
  void Promise.allSettled(movements).then(() => {
    if (group.dataset.reveal === 'playing') group.dataset.reveal = 'done';
  });
}

/** Plays each group when it comes into view. */
function watch(groups: Iterable<HTMLElement>) {
  observer ??= new IntersectionObserver(
    (entries, self) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        self.unobserve(target);
        play(target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const group of groups) observer.observe(group);
}

const groupsIn = (root: ParentNode, selector: string) =>
  root.querySelectorAll<HTMLElement>(selector);

/** Lets groups arrive again, one after another. */
export function replay(groups: Iterable<HTMLElement>) {
  if (!mayMove()) return;
  const step = 45;
  const all = [...groups];
  all.forEach((group, index) => {
    group.style.setProperty('--group-delay', `${Math.min(index, 8) * step}ms`);
    group.dataset.reveal = '';
  });
  watch(all);
}

export const replayIn = (root: ParentNode) => {
  replay(groupsIn(root, '[data-reveal]'));
};

/** Plays the groups of every page once. A page that was seen before is simply there. */
export function Reveals() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (!mayMove()) return;
    // Tells the script in the head that the page is running.
    document.documentElement.dataset.motion = 'ready';

    if (visited.has(pathname)) {
      for (const group of groupsIn(document, waiting)) group.dataset.reveal = 'done';
      return;
    }

    let left = false;
    const fonts = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, longestWaitForFonts)),
    ]);
    void fonts.then(() => {
      if (left) return;
      visited.add(pathname);
      watch(groupsIn(document, waiting));
    });
    return () => {
      left = true;
    };
  }, [pathname]);

  return null;
}
