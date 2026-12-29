import { Users, type IconNode, Smile } from 'lucide';
import type { Content } from '@/content/schema';
import { GitHub } from '@/ui/icon/icons';
import { Link } from '@/ui/link/link';
import { Entry, List } from '@/ui/list/list';
import { Section } from '@/ui/section/section';
import styles from './contact.module.css';

type Profile = Content['profile'];
type Service = Profile['links'][number]['service'];

const services: Record<Service, { name: string; icon: IconNode }> = {
  github: { name: 'GitHub', icon: GitHub },
  huggingface: { name: 'HuggingFace', icon: Smile },
  linkedin: { name: 'LinkedIn', icon: Users },
};

/** `https://www.example.com/name/` as people write it. */
const shortened = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, '');

export function Contact({
  title,
  profile: { email, links },
}: {
  title: string;
  profile: Pick<Profile, 'email' | 'links'>;
}) {
  return (
    <Section id="contact" title={title} startsWith="address">
      <Link href={`mailto:${email}`} className={styles.email} data-control="">
        {email}
      </Link>
      <List labels>
        {links.map(({ service, url }) => (
          <Entry
            key={url}
            label={services[service].name}
            icon={services[service].icon}
            title={shortened(url)}
            isHeading={false}
            href={url}
          />
        ))}
      </List>
    </Section>
  );
}
