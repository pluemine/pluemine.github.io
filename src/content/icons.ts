import { icons, type IconNode } from 'lucide';

const library: Readonly<Record<string, IconNode | undefined>> = icons;

/** `chart-line`, the name shown on lucide.dev/icons, is stored in the library as `ChartLine`. */
const toLibraryName = (name: string) =>
  name.replace(/(^|-)([a-z0-9])/g, (_, _dash: string, first: string) => first.toUpperCase());

/** The drawing of an icon named in a content file, or `undefined` when there is none. */
export const findIcon = (name: string): IconNode | undefined => library[toLibraryName(name)];
