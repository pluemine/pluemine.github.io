# Interface

The colours, the type and the parts that pages are made of. Nothing here knows this site or its content, so the folder can be used by another site as it is. A lint rule keeps it that way.

- `styles/tokens.css` holds the values that parts share: colours for light and dark, type, spaces, columns and timing. Change the look here.
- `styles/base.css` styles plain elements, in a layer that components override.
- `styles/motion.css` holds the ways things arrive.
- Every other folder is one part, with its styles beside it.

## Using it

It needs Next.js, React and `lucide`, and `Prose` needs `react-markdown` and `remark-gfm`. In the root layout:

```tsx
import { fontVariables } from '@/ui/fonts';
import { HeadScript } from '@/ui/head-script';
import { PointerEffects } from '@/ui/pointer/pointer-effects';
import { Reveals } from '@/ui/reveal/reveals';
import '@/ui/styles/index.css';

<html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
  <head>
    <HeadScript />
  </head>
  <body>
    {children}
    <PointerEffects />
    <Reveals />
  </body>
</html>;
```

## Arriving

A group plays once, when it comes into view:

```tsx
<div {...revealGroup}>
  <h2 {...enter('rise')}>A title</h2>
  <p {...enter('fade', 120)}>This follows after 120 milliseconds.</p>
</div>
```

## Answering the pointer

`PointerEffects` listens once for the whole page. An element asks for an effect with a marker:

| Marker         | What happens                                                    |
| -------------- | --------------------------------------------------------------- |
| `data-row`     | A light follows the pointer under the row                       |
| `data-tile`    | A light follows the pointer over the part marked `data-lean`    |
| `data-answers` | The icons inside are drawn again when the pointer comes over it |

`Entry`, `ExpandableEntry` and `Tile` set these by themselves.

## Long texts

`Prose` shows Markdown. A code block in a language named in `drawings` is drawn and not shown as code:

```tsx
<Prose drawings={{ chart: ({ source, title }) => <Chart source={source} title={title} /> }}>
  {text}
</Prose>
```

`Travels` moves a title from its place on one page to its place on the next. Both pages give it the same name.
