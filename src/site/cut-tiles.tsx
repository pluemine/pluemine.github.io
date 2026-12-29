import type { ReactNode } from 'react';
import { countShown } from '@/ui/show-more/cut-list';
import { ShowMore } from '@/ui/show-more/show-more';
import { Tiles } from '@/ui/tile/tile';

/** Tiles that show the first six, when there are many. */
export function CutTiles<Item>({
  items,
  onPhone,
  render,
}: {
  items: Item[];
  onPhone: 1 | 2;
  render: (item: Item, isExtra: boolean) => ReactNode;
}) {
  const shown = countShown(items.length);
  return (
    <ShowMore count={items.length - shown}>
      <Tiles onPhone={onPhone}>{items.map((item, index) => render(item, index >= shown))}</Tiles>
    </ShowMore>
  );
}
