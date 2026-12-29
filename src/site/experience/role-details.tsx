import { findIcon } from '@/content/icons';
import { pictureOf } from '@/content/pictures';
import { madeIn } from '@/content/arrange';
import type { Content, Role } from '@/content/schema';
import { classNames } from '@/ui/class-names';
import { Icon } from '@/ui/icon/icon';
import { Mark } from '@/ui/icon/mark';
import { Link } from '@/ui/link/link';
import { CertificateLink } from '../certificates/certificate-viewer';
import { hrefOfPost } from '../writing/writing';
import styles from './role-details.module.css';

const linesOf = (text: string | string[]) => (typeof text === 'string' ? [text] : text);

/** What was done in a role, with which tools, and what came out of it on this site. */
export function RoleDetails({ role, content }: { role: Role; content: Content }) {
  const { projects, posts, certificates } = madeIn(content, role.id);
  const hasTitles = role.points.some(({ title }) => title);
  const hasIcons = role.points.some(({ icon }) => icon);
  const hasLinks = projects.length + posts.length + certificates.length > 0;

  return (
    <div className={styles.details}>
      <ul className={classNames(styles.points, hasTitles && styles.titled)}>
        {role.points.map(({ icon, title, text }) => {
          const node = icon && findIcon(icon);
          const lines = linesOf(text);
          return (
            <li key={title ?? lines[0]} className={classNames(hasIcons && styles.marked)}>
              {hasIcons && (
                <span className={styles.icon}>{node && <Icon node={node} size={22} />}</span>
              )}
              <div>
                {title && <strong>{title}</strong>}
                <div className={styles.lines}>
                  {lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      {role.tools.length > 0 && <p className={styles.tools}>{role.tools.join(', ')}</p>}
      {hasLinks && (
        <div className={styles.links}>
          <span className={styles.tools}>From this role</span>
          {projects.map(({ id, title, link }) => (
            <Link key={id} href={link} data-answers="">
              {title}
              <Mark to="elsewhere" size={16} />
            </Link>
          ))}
          {posts.map(({ id, title }) => (
            <Link key={id} href={hrefOfPost(id)} data-answers="">
              {title}
              <Mark to="page" size={16} />
            </Link>
          ))}
          {certificates.map(({ id, title }) => (
            <CertificateLink key={id} href={pictureOf(id)} data-answers="">
              {title}
              <Mark to="view" size={16} />
            </CertificateLink>
          ))}
        </div>
      )}
    </div>
  );
}
