import { FileText } from 'lucide';
import type { Profile, Site } from '@/content/schema';
import { ButtonLink, TextLink } from '@/ui/button/button';
import { Icon } from '@/ui/icon/icon';
import { enter, revealGroup } from '@/ui/reveal/enter';
import { Words } from '@/ui/words/words';
import styles from './hero.module.css';

/** The first screen: who this is, what they do, and where to go next. */
export function Hero({ profile, sections }: { profile: Profile; sections: Site['sections'] }) {
  const { name, role, place, headline, summary, resume } = profile;
  const [first] = sections;
  const [city] = place.split(',');
  return (
    <section className="container">
      <div className={styles.hero} {...revealGroup}>
        <div className={styles.opening}>
          <p className={styles.who} {...enter('rise')}>
            <span>{name}</span>
            <span className={styles.quiet}>
              {role}, {city}
            </span>
          </p>
          <h1 className={styles.headline}>
            <Words text={headline} delay={120} />
          </h1>
        </div>
        <div className={styles.base}>
          <i className={styles.rule} {...enter('line')} />
          <p className={styles.quiet} {...enter('rise', 420)}>
            {summary}
          </p>
          <div className={styles.actions} {...enter('rise', 500)}>
            {first && (
              <ButtonLink href={`/#${first.id}`}>See {first.title.toLowerCase()}</ButtonLink>
            )}
            <TextLink href={resume} icon={<Icon node={FileText} size={18} />}>
              Resume
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
