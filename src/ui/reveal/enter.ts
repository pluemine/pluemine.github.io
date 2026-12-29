import type { CSSProperties } from 'react';

/** Rises, fades, comes up from behind a line, grows to the right or upwards, or is drawn. */
export type Entrance = 'rise' | 'fade' | 'word' | 'line' | 'column' | 'draw';

/** The group whose parts arrive together, when it comes into view. */
export const revealGroup = { 'data-reveal': '' };

/** How one part of a group arrives, and after how many milliseconds. */
export const enter = (how: Entrance, delay = 0, style?: CSSProperties) => ({
  'data-enter': how,
  style: { ...style, '--delay': `${delay}ms` },
});
