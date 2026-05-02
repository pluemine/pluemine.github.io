"use client";

import { ContentBlock, ContentBody } from "@/components/ui/ContentBlock";
import { Tag } from "@/components/ui/Tag";
import { VisualImage } from "@/components/ui/VisualImage";
import { useTheme } from "@/hooks/useTheme";
import { BlogPost } from "@/lib/blog";
import { ArrowLeft, Calendar, UserPen } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const { resolvedTheme } = useTheme();

  return (
    <main className="min-h-screen text-ink pt-28 pb-24 relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas-raised px-4 py-2 text-ui text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft size={16} />
              Back
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <Tag key={tag} variant="outline" size="sm">
                    {tag}
                  </Tag>
                ))}
              </div>
              <h1 className="text-h1 max-w-4xl">{post.title}</h1>
              <p className="text-body mt-6 max-w-2xl">{post.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-caption text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <Calendar size={14} className="text-accent" />
                  {post.date}
                </span>
                {post.readingTime && <span>{post.readingTime}</span>}
              </div>
            </div>

            <div className="lg:col-span-5">
              <VisualImage
                image={{
                  alt: post.title,
                  title: post.title,
                  mark: post.mark,
                }}
                priority
                className="aspect-[4/3] lg:aspect-[0.9] w-full"
              />
            </div>
          </div>

          <ContentBlock>
            <ContentBody className="p-6 md:p-10 lg:p-12">
              <article
                className={`prose ${resolvedTheme === "dark" ? "prose-invert" : "prose-zinc"} max-w-none
                 prose-headings:font-semibold prose-headings:tracking-normal prose-headings:text-ink
                 prose-h1:text-h1 prose-h1:mb-8
                 prose-h2:text-h2 prose-h2:mt-12 prose-h2:mb-5
                 prose-h3:text-h3 prose-h3:mt-8 prose-h3:mb-4
                 prose-p:text-body prose-p:mb-6
                 prose-strong:text-accent prose-strong:font-semibold
                 prose-blockquote:border-l prose-blockquote:border-accent prose-blockquote:bg-canvas-overlay prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:text-ink-secondary prose-blockquote:italic
                 prose-ul:list-disc prose-ul:marker:text-accent prose-li:text-ink-secondary
                 prose-table:border-none
                 prose-th:bg-canvas-overlay prose-th:p-4 prose-th:text-ink prose-th:text-caption
                 prose-td:p-4 prose-td:border-t border-line prose-td:border-line prose-td:text-body-sm
                 prose-code:text-accent prose-code:font-semibold prose-code:before:content-none prose-code:after:content-none
               `}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    table: ({ ...props }) => (
                      <div className="overflow-x-auto w-full my-8 border border-line rounded-lg">
                        <table {...props} className="min-w-full" />
                      </div>
                    ),
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </article>

              <div className="mt-16 pt-10 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas-overlay text-accent">
                    <UserPen size={20} />
                  </div>
                  <div>
                    <p className="text-ui text-ink">
                      {post.author || "Suchut Sapsathien"}
                    </p>
                    <p className="text-caption text-ink-muted">{post.date}</p>
                  </div>
                </div>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-ui text-accent"
                >
                  Return home <ArrowLeft size={14} className="rotate-180" />
                </Link>
              </div>
            </ContentBody>
          </ContentBlock>
        </div>
      </div>
    </main>
  );
}
