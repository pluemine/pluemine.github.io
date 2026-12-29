import { formatMonth } from '@/content/dates';
import { readingMinutes } from '@/content/post/reading-time';
import type { Post } from '@/content/schema';

export const hrefOfPost = (id: string) => `/blog/${id}`;

/** The title of a post moves between the pages that show it. */
export const travelNameOf = (id: string) => `post-${id}`;

/** When a post was written, and how long it takes to read. */
export const detailOf = ({ date, body }: Post) =>
  `${formatMonth(date)} · ${readingMinutes(body)} min read`;
