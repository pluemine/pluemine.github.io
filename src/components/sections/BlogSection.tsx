import { MediaCard } from "@/components/ui/MediaCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { BlogPost } from "@/lib/blog";
import { BookText } from "lucide-react";

export const BlogSection = ({ posts }: { posts: BlogPost[] }) => {
  if (posts.length === 0) return null;

  return (
    <div className="section-container flex flex-col gap-10 md:gap-14">
      <SectionHeading
        icon={<BookText size={16} className="text-accent" />}
        prefix="Blog"
        title="Notes on engineering, data, and product decisions."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {posts.map((post) => (
          <MediaCard
            key={post.slug}
            href={`/blog/${post.slug}`}
            title={post.title}
            description={post.excerpt}
            meta={post.date}
            tags={post.tags}
            tagLimit={3}
            image={{
              alt: post.title,
              title: post.title,
              mark: post.mark,
            }}
          />
        ))}
      </div>
    </div>
  );
};
