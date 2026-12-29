import { getContent } from '@/content/read';
import { SitePage } from '@/site/frame/site-page';
import { revealGroup } from '@/ui/reveal/enter';
import { Words } from '@/ui/words/words';

export default function Home() {
  const { profile } = getContent();
  return (
    <SitePage>
      <div className="container" {...revealGroup}>
        <h1>
          <Words text={profile.headline} />
        </h1>
      </div>
    </SitePage>
  );
}
