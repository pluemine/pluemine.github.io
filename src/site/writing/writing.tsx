import { byDate } from '@/content/arrange';
import { formatMonth } from '@/content/dates';
import { readingMinutes } from '@/content/post/reading-time';
import type { Post } from '@/content/schema';
import { Section } from '@/ui/section/section';
import { Tile } from '@/ui/tile/tile';
import { counted } from '../counted';
import { CutTiles } from '../cut-tiles';
import { PostCover } from './post-cover';

export const hrefOfPost = (id: string) => `/blog/${id}`;

export function Writing({ title, posts }: { title: string; posts: Post[] }) {
  return (
    <Section id="writing" title={title} aside={counted(posts.length, 'post')} startsWith="tile">
      <CutTiles
        onPhone={1}
        items={byDate(posts)}
        render={(post, isExtra) => (
          <Tile
            key={post.id}
            href={hrefOfPost(post.id)}
            cover={<PostCover post={post} />}
            title={post.title}
            text={post.summary}
            detail={`${formatMonth(post.date)} · ${readingMinutes(post.body)} min read`}
            leadsTo="page"
            isExtra={isExtra}
          />
        )}
      />
    </Section>
  );
}
