import 'react';

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/consistent-indexed-object-style -- an interface can be extended only this way
  interface CSSProperties {
    /** Custom properties, such as `--delay`, may be set in `style`. */
    [name: `--${string}`]: string | number | undefined;
  }
}
