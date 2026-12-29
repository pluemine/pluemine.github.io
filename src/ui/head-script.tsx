import { storageKey } from './theme/storage-key';

const theme = `try{const t=localStorage.getItem('${storageKey}');if(t==='light'||t==='dark')d.theme=t}catch{}`;

// Things wait to arrive only when motion is wanted. When the page does not start within four
// seconds, they are shown as they are.
const motion = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.motion='waiting';setTimeout(()=>{if(d.motion==='waiting')delete d.motion},4000)}`;

/** Runs before the page is drawn, so that a chosen theme is there from the first moment. */
export function HeadScript() {
  const script = `{const d=document.documentElement.dataset;${theme};${motion}}`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
