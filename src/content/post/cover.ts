import type { Nodes } from 'mdast';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { parseCompare, type CompareRow } from './compare';

export type Cover =
  | { kind: 'image'; src: string }
  | { kind: 'compare'; rows: CompareRow[]; value: string }
  | { kind: 'codes'; codes: string[] }
  | { kind: 'outline'; lengths: number[] };

const markdown = unified().use(remarkParse).use(remarkGfm);

const fewestCodes = 4;
const codesInRowsOfFour = 12;
const codesInRowsOfSix = 24;
const mostParagraphs = 12;
const longestCode = 8;

function codesInTables(tree: Nodes): string[] {
  const codes = new Set<string>();
  visit(tree, 'tableCell', (cell) => {
    visit(cell, 'inlineCode', (code) => {
      if (code.value.length <= longestCode) codes.add(code.value);
    });
  });
  return [...codes];
}

/**
 * The picture of a post, made from its text. It is the first of these that the post has: an image, a
 * `compare` block, short codes in its tables, or else its outline, one line for each paragraph.
 */
export function coverOf(body: string): Cover {
  const tree = markdown.parse(body);

  const images: string[] = [];
  visit(tree, 'image', (image) => {
    images.push(image.url);
  });
  if (images[0] !== undefined) return { kind: 'image', src: images[0] };

  const comparisons: CompareRow[][] = [];
  visit(tree, 'code', (code) => {
    if (code.lang === 'compare') comparisons.push(parseCompare(code.value));
  });
  if (comparisons[0]) {
    const rows = comparisons[0];
    const marked = rows.find((row) => row.marked);
    return { kind: 'compare', rows, value: marked?.result ?? marked?.measured ?? '' };
  }

  const codes = codesInTables(tree);
  if (codes.length >= fewestCodes) {
    // Only full rows are shown.
    const shown =
      codes.length > codesInRowsOfFour
        ? Math.min(codesInRowsOfSix, codes.length - (codes.length % 6))
        : codes.length - (codes.length % 4);
    return { kind: 'codes', codes: codes.slice(0, shown) };
  }

  const paragraphs = tree.children
    .map((block) => toString(block).length)
    .filter((length) => length > 0)
    .slice(0, mostParagraphs);
  const longest = Math.max(...paragraphs, 1);
  return {
    kind: 'outline',
    lengths: paragraphs.map((length) => Math.max(6, Math.round((length / longest) * 100))),
  };
}
