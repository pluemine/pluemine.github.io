const share = (value: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (value - from) / (to - from)));

/**
 * Tells the header where the reader is, through three properties from 0 to 1: `--solid` for its
 * surface, `--lit` for the light under it, and `--read` for how much of the page has been read. All
 * three follow the scroll, so nothing switches on or off near the top.
 *
 * `onSection` is called with the id of the section being read, or `undefined` above the first one.
 */
export function followScroll(
  header: HTMLElement,
  onSection: (id: string | undefined) => void,
): () => void {
  const page = document.documentElement;
  const main = document.querySelector('main');
  let sections: { id: string; top: number }[] = [];
  let pageEnd = 0;
  let readingEnd = 0;
  let frame = 0;

  const follow = () => {
    frame = 0;
    const line = scrollY + innerHeight * 0.4;
    const isAtEnd = pageEnd > 0 && scrollY >= pageEnd - 4;
    const section = isAtEnd ? sections.at(-1) : sections.findLast(({ top }) => top < line);
    onSection(section?.id);

    // The surface is solid before any text can pass under it, and the light comes after.
    header.style.setProperty('--solid', String(share(scrollY, 0, 24)));
    header.style.setProperty('--lit', String(share(scrollY, 24, 160)));
    header.style.setProperty('--read', String(share(scrollY, 0, readingEnd)));
  };

  // Places are measured when the page changes size, and not while it scrolls.
  const measure = () => {
    sections = [...document.querySelectorAll('main section[id]')].map((section) => ({
      id: section.id,
      top: section.getBoundingClientRect().top + scrollY,
    }));
    pageEnd = page.scrollHeight - innerHeight;
    // A text has been read when it ends, and not when the page does.
    const text = document.querySelector('[data-reading]')?.getBoundingClientRect();
    const textEnd = text ? text.bottom + scrollY - innerHeight * 0.8 : pageEnd;
    readingEnd = Math.max(1, Math.min(pageEnd, textEnd));
    follow();
  };

  const onScroll = () => {
    frame ||= requestAnimationFrame(follow);
  };

  const resizes = new ResizeObserver(measure);
  if (main) resizes.observe(main);
  addEventListener('resize', measure);
  addEventListener('scroll', onScroll, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    resizes.disconnect();
    removeEventListener('resize', measure);
    removeEventListener('scroll', onScroll);
  };
}
