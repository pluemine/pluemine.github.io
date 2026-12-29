import { getContent } from '@/content/read';
import { Page } from '@/ui/page/page';
import { revealGroup } from '@/ui/reveal/enter';
import { Words } from '@/ui/words/words';

export default function Home() {
  const { profile } = getContent();
  return (
    <Page>
      <div className="container" {...revealGroup}>
        <h1>
          <Words text={profile.headline} />
        </h1>
      </div>
    </Page>
  );
}
