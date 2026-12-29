import type { Element } from 'hast';
import type { ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from '../link/link';
import styles from './prose.module.css';

/** Draws a code block. `title` is what follows the language on its first line. */
export type DrawBlock = (block: { source: string; title: string | undefined }) => ReactNode;

/** The language, the title and the text of a code block, from the `pre` around it. */
function readBlock(pre: Element | undefined) {
  const code = pre?.children[0];
  if (code?.type !== 'element') return;
  const { className } = code.properties;
  const [language = ''] = Array.isArray(className) ? className : [];
  const text = code.children[0];
  return {
    language: language.replace(/^language-/, ''),
    title: code.data?.meta ?? undefined,
    source: text?.type === 'text' ? text.value : '',
  };
}

/**
 * A long text, written in Markdown. The title of the page is not part of it, so its headings start
 * at the second level. `drawings` names the code blocks that are drawn and not shown as code.
 */
export function Prose({
  children,
  drawings = {},
}: {
  children: string;
  drawings?: Record<string, DrawBlock>;
}) {
  const components: Components = {
    h1: ({ children: title }) => <h2>{title}</h2>,
    hr: () => null,
    a: ({ href = '', children: words }) => <Link href={href}>{words}</Link>,
    img: ({ src, alt = '' }) => <img src={src} alt={alt} loading="lazy" />,
    // What is wider than the text scrolls by itself, also with the keyboard.
    table: ({ children: rows }) => (
      <div className={styles.table} role="region" aria-label="Table" tabIndex={0}>
        <table>{rows}</table>
      </div>
    ),
    pre: ({ node, children: code }) => {
      const block = readBlock(node);
      if (block && Object.hasOwn(drawings, block.language))
        return drawings[block.language]?.(block);
      return (
        <pre role="region" aria-label={block?.title ?? 'Code'} tabIndex={0}>
          {code}
        </pre>
      );
    },
  };
  return (
    <div className={styles.prose} data-reading="">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
