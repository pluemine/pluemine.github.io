import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { postAfter } from '@/content/arrange';
import { getContent } from '@/content/read';
import { SitePage } from '@/site/frame/site-page';
import { socialPicture } from '@/site/social-picture';
import { PostPage } from '@/site/post/post-page';
import { hrefOfPost } from '@/site/writing/posts';

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => getContent().posts.map(({ id }) => ({ id }));

const findPost = async ({ params }: Props) => {
  const { id } = await params;
  return getContent().posts.find((post) => post.id === id) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id, title, summary, date } = await findPost(props);
  return {
    title,
    description: summary,
    alternates: { canonical: hrefOfPost(id) },
    openGraph: {
      type: 'article',
      title,
      description: summary,
      url: hrefOfPost(id),
      publishedTime: date,
      siteName: getContent().profile.name,
      images: socialPicture,
    },
  };
}

export default async function Page(props: Props) {
  const post = await findPost(props);
  const { posts, profile } = getContent();
  return (
    <SitePage section="writing">
      <PostPage post={post} next={postAfter(posts, post.id)} email={profile.email} />
    </SitePage>
  );
}
