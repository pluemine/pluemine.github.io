import { storageKey } from './theme/storage-key';

const theme = `try{const t=localStorage.getItem('${storageKey}');if(t==='light'||t==='dark')d.theme=t}catch{}`;

/** Runs before the page is drawn, so that a chosen theme is there from the first moment. */
export function HeadScript() {
  const script = `{const d=document.documentElement.dataset;${theme}}`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
