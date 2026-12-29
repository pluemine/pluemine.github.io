const wordsPerMinute = 220;
const segmenter = new Intl.Segmenter(['th', 'en'], { granularity: 'word' });

/** Whole minutes to read a text in Thai or English, at least one. */
export function readingMinutes(text: string): number {
  const words = [...segmenter.segment(text)].filter((segment) => segment.isWordLike).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
