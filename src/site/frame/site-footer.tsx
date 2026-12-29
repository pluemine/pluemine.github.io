import { formatMonth, yearOf } from '@/content/dates';
import { getContent } from '@/content/read';
import { getUpdatedDay } from '@/content/updated';
import styles from './site-footer.module.css';

export function SiteFooter() {
  const { profile } = getContent();
  const updated = getUpdatedDay();
  return (
    <footer className="container">
      <div className={styles.footer}>
        <span>
          © {yearOf(new Date().toISOString())} {profile.name}
        </span>
        <span>{profile.place}</span>
        {updated && (
          <span>
            Updated <time dateTime={updated}>{formatMonth(updated)}</time>
          </span>
        )}
      </div>
    </footer>
  );
}
