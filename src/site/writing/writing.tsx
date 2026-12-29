import { byDate } from '@/content/arrange';
import type { Post } from '@/content/schema';
import { Travels } from '@/ui/navigation/travels';
import { Section } from '@/ui/section/section';
import { Tile } from '@/ui/tile/tile';
import { counted } from '../counted';
import { CutTiles } from '../cut-tiles';
import { PostCover } from './post-cover';
import { detailOf, hrefOfPost, travelNameOf } from './posts';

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
            title={<Travels name={travelNameOf(post.id)}>{post.title}</Travels>}
            text={post.summary}
            detail={detailOf(post)}
            leadsTo="page"
            isExtra={isExtra}
          />
        )}
      />
    </Section>
  );
}
