import { getContent } from '@/content/read';
import { SitePage } from '@/site/frame/site-page';
import { Facts } from '@/site/home/facts';
import { Hero } from '@/site/home/hero';

export default function Home() {
  const { site, profile } = getContent();
  return (
    <SitePage>
      <Hero profile={profile} sections={site.sections} />
      <Facts facts={profile.facts} />
    </SitePage>
  );
}
