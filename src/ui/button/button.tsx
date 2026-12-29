import type { ComponentProps, ReactNode } from 'react';
import { classNames } from '../class-names';
import { Link } from '../link/link';
import styles from './button.module.css';

type Look = 'filled' | 'outlined';

const lookOf = (look: Look, className?: string) =>
  classNames(styles.button, look === 'outlined' && styles.outlined, className);

/** A button does something on the page. */
export function Button({
  look = 'filled',
  className,
  ...props
}: ComponentProps<'button'> & { look?: Look }) {
  return <button type="button" className={lookOf(look, className)} {...props} />;
}

/** The same look, for a link that is the main thing to do. */
export function ButtonLink({
  look = 'filled',
  className,
  ...props
}: ComponentProps<typeof Link> & { look?: Look }) {
  return <Link className={lookOf(look, className)} data-control="" {...props} />;
}

/** A link on its own line, underlined, with an icon before its words. */
export function TextLink({
  icon,
  children,
  className,
  ...props
}: ComponentProps<typeof Link> & { icon?: ReactNode }) {
  return (
    <Link className={classNames(styles.textLink, className)} data-control="" {...props}>
      {icon}
      {children}
    </Link>
  );
}

/** A quiet button, for the edge of a dialog: a word, or an icon with a `label`. */
export function QuietButton({
  label,
  className,
  ...props
}: ComponentProps<'button'> & { label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={classNames(styles.quiet, className)}
      {...props}
    />
  );
}
