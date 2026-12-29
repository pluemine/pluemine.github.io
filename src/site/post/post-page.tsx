import { ArrowLeft, Mail, PenLine } from 'lucide';
import type { Post } from '@/content/schema';
import { TextLink } from '@/ui/button/button';
import { Icon } from '@/ui/icon/icon';
import { Entry, List } from '@/ui/list/list';
import { Travels } from '@/ui/navigation/travels';
import { Prose } from '@/ui/prose/prose';
import { detailOf, hrefOfPost, travelNameOf } from '../writing/posts';
import { CompareLines } from './compare-lines';
import styles from './post-page.module.css';

/** One post: its title, its text, and where to go after it. */
export function PostPage({
  post,
  next,
  email,
}: {
  post: Post;
  next: Post | undefined;
  email: string;
}) {
  return (
    <article className="container">
      <div className={styles.post}>
        <TextLink href="/#writing" icon={<Icon node={ArrowLeft} size={18} />}>
          All writing
        </TextLink>
        <h1>
          <Travels name={travelNameOf(post.id)}>{post.title}</Travels>
        </h1>
        <p className={styles.summary}>{post.summary}</p>
        <p className={styles.facts}>
          {[detailOf(post), post.tags.join(', ')].filter(Boolean).join(' · ')}
        </p>
        <div className={styles.text}>
          <Prose drawings={{ compare: (block) => <CompareLines {...block} /> }}>{post.body}</Prose>
        </div>
        <nav aria-label="After this post">
          <List labels isNarrow>
            {next && (
              <Entry
                label="Next"
                icon={PenLine}
                title={<Travels name={travelNameOf(next.id)}>{next.title}</Travels>}
                text={next.summary}
                isHeading={false}
                href={hrefOfPost(next.id)}
                leadsTo="page"
              />
            )}
            <Entry
              label="Contact"
              icon={Mail}
              title={email}
              isHeading={false}
              href={`mailto:${email}`}
              leadsTo="page"
            />
          </List>
        </nav>
      </div>
    </article>
  );
}
