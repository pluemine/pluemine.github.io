import type { ReactNode } from 'react';
import styles from './covers.module.css';

/** A picture of a sheet of paper, seen from its top edge. */
export function PictureCover({ src }: { src: string }) {
  return (
    <span className={styles.picture} data-picture="">
      <img src={src} alt="" width={400} height={283} loading="lazy" decoding="async" />
    </span>
  );
}

/** A place for the light, always the same for the same name. */
function placeOf(name: string) {
  let number = 7;
  for (let index = 0; index < name.length; index += 1) {
    number = (number * 31 + name.charCodeAt(index)) >>> 0;
  }
  return { '--home-x': `${12 + (number % 70)}%`, '--home-y': `${8 + ((number >>> 8) % 50)}%` };
}

/** A drawing on the two lights of the site. Each `name` has them in its own place. */
export function LightCover({ name, children }: { name: string; children: ReactNode }) {
  return (
    <span className={styles.light} style={placeOf(name)} data-lean="" aria-hidden="true">
      {children}
    </span>
  );
}
