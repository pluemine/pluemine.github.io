import { coverOf } from '@/content/post/cover';
import type { Post } from '@/content/schema';
import { LightCover, PictureCover } from '@/ui/cover/covers';
import { enter } from '@/ui/reveal/enter';
import styles from './post-cover.module.css';

/** The cover of a post, drawn from its own text. */
export function PostCover({ post: { id, body } }: { post: Post }) {
  const cover = coverOf(body);
  if (cover.kind === 'image') return <PictureCover src={cover.src} />;
  return (
    <LightCover name={id}>
      {cover.kind === 'codes' && (
        <span className={styles.codes} data-many={cover.codes.length > 12}>
          {cover.codes.map((code) => (
            <span key={code}>{code}</span>
          ))}
        </span>
      )}
      {cover.kind === 'compare' && (
        <span className={styles.drawing}>
          <span className={styles.lines}>
            {cover.rows.map(({ label, length, marked }, index) => (
              <i
                key={label}
                data-marked={marked}
                {...enter('line', index * 180, { width: `${length}%` })}
              />
            ))}
          </span>
          <span className={styles.value}>{cover.value}</span>
        </span>
      )}
      {cover.kind === 'outline' && (
        <span className={styles.drawing}>
          <span className={styles.lines}>
            {cover.lengths.map((length, index) => (
              <i key={index} {...enter('line', index * 60, { width: `${length}%` })} />
            ))}
          </span>
        </span>
      )}
    </LightCover>
  );
}
