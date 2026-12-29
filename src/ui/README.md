# Interface

The colours, the type and the parts that pages are made of. Nothing here knows this site or its content, so the folder can be used by another site as it is. A lint rule keeps it that way.

- `styles/tokens.css` holds the values that parts share: colours for light and dark, type, spaces, columns and timing. Change the look here.
- `styles/base.css` styles plain elements, in a layer that components override.
- Every other folder is one part, with its styles beside it.

## Using it

It needs Next.js, React and `lucide`. In the root layout:

```tsx
import { fontVariables } from '@/ui/fonts';
import { HeadScript } from '@/ui/head-script';
import '@/ui/styles/index.css';

<html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
  <head>
    <HeadScript />
  </head>
  <body>{children}</body>
</html>;
```
