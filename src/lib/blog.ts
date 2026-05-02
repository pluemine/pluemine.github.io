import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "src/content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
  author?: string;
  readingTime?: string;
  mark?: string;
}

type BlogFrontmatter = Omit<BlogPost, "slug" | "content">;

function parsePostFile(slug: string): BlogPost | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);
  const frontmatter = matterResult.data as BlogFrontmatter;

  return {
    slug,
    ...frontmatter,
    content: matterResult.content,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) return [];

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .flatMap((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const post = parsePostFile(slug);
      return post ? [post] : [];
    });

  // Sort posts by date
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  try {
    return parsePostFile(slug);
  } catch {
    return null;
  }
}
