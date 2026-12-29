'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '../link/link';
import { ThemeButton, ThemeSegments } from '../theme/theme-controls';
import styles from './header.module.css';
import { MenuLines } from './menu-lines';
import { followScroll } from './scroll';

export interface HeaderLink {
  title: string;
  /** Ends with the id of a section, such as `/#projects`. */
  href: string;
}

interface HeaderProps {
  logo: string;
  /** What the logo says to a screen reader. */
  label: string;
  links: HeaderLink[];
  /** The link this page belongs to, when the page has no sections to follow. */
  current?: string;
}

const Logo = ({ logo, label }: Pick<HeaderProps, 'logo' | 'label'>) => (
  <Link href="/" aria-label={label} className={styles.logo} data-control="">
    {logo}
  </Link>
);

/** Stays at the top. It marks the section being read, and shows how far the page has been read. */
export function Header({ logo, label, links, current }: HeaderProps) {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState(current);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!header.current) return;
    return followScroll(header.current, (id) => {
      setSection(current ?? links.find((link) => link.href.endsWith(`#${id}`))?.href);
    });
  }, [current, links]);

  useEffect(() => {
    // The header has room for its links again.
    const wide = matchMedia('(width >= 1024px)');
    const close = () => {
      menu.current?.close();
    };
    wide.addEventListener('change', close);
    return () => {
      wide.removeEventListener('change', close);
    };
  }, []);

  const closeMenu = () => {
    menu.current?.close();
  };

  return (
    <header ref={header} className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Logo logo={logo} label={label} />
        <nav className={styles.links} aria-label="Sections">
          {links.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === section ? 'true' : undefined}
              data-control=""
            >
              {title}
            </Link>
          ))}
          <ThemeButton />
        </nav>
        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => {
            menu.current?.showModal();
            setIsOpen(true);
          }}
        >
          <MenuLines isCross={isOpen} />
        </button>
      </div>
      <div className={styles.read} aria-hidden="true">
        <i />
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className={styles.menu}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        <div className={styles.menuContent}>
          <div className={styles.menuBar}>
            <span className={styles.logo}>{logo}</span>
            <button
              type="button"
              className={styles.menuButton}
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <MenuLines isCross={isOpen} />
            </button>
          </div>
          <ul>
            {links.map(({ title, href }, index) => (
              <li key={href} style={{ '--index': index }}>
                <Link href={href} onClick={closeMenu}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeSegments />
        </div>
      </dialog>
    </header>
  );
}
