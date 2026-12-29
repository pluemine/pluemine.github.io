import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { postAfter } from '@/content/arrange';
import { getContent } from '@/content/read';
import { Notice } from '@/site/frame/notice';
import { SitePage } from '@/site/frame/site-page';
import { socialPicture } from '@/site/social-picture';
import { PostPage } from '@/site/post/post-page';
import { hrefOfPost } from '@/site/writing/posts';
import { ButtonLink } from '@/ui/button/button';

interface Props {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  getContent().posts.flatMap((post) => [post.id, ...post.formerIds].map((id) => ({ id })));

const findPost = async ({ params }: Props) => {
  const { id } = await params;
  const { posts } = getContent();
  return posts.find((post) => post.id === id || post.formerIds.includes(id)) ?? notFound();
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
  if ((await props.params).id !== post.id) {
    const href = hrefOfPost(post.id);
    return (
      <SitePage section="writing">
        <meta httpEquiv="refresh" content={`0; url=${href}`} />
        <Notice title="This post has a new address." text={post.title}>
          <ButtonLink href={href}>Read the post</ButtonLink>
        </Notice>
      </SitePage>
    );
  }
  const { posts, profile } = getContent();
  return (
    <SitePage section="writing">
      <PostPage post={post} next={postAfter(posts, post.id)} email={profile.email} />
    </SitePage>
  );
}
