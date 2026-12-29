'use client';

import { Moon, Sun, type IconNode } from 'lucide';
import { useRef } from 'react';
import { Icon } from '../icon/icon';
import { HalfCircle } from '../icon/icons';
import { setTheme, useNextTheme, useTheme, type Theme } from './theme';
import styles from './theme-controls.module.css';

const choices: { theme: Theme; label: string; icon: IconNode }[] = [
  { theme: 'light', label: 'Light', icon: Sun },
  { theme: 'dark', label: 'Dark', icon: Moon },
  { theme: 'auto', label: 'Auto', icon: HalfCircle },
];

/** One button that goes through the themes. Its icon shows the choice, not the look of the page. */
export function ThemeButton() {
  const button = useRef<HTMLButtonElement>(null);
  const theme = useTheme();
  const next = useNextTheme();
  const label = `Theme: ${theme}${next ? `. Change to ${next}` : ''}`;

  const change = () => {
    if (!next) return;
    setTheme(next);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    button.current?.querySelector(`[data-icon=${next}]`)?.animate(
      [
        { transform: 'rotate(-90deg) scale(0.6)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 620, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  };

  return (
    <button
      ref={button}
      type="button"
      className={styles.button}
      aria-label={label}
      title={label}
      onClick={change}
    >
      {/* All three are on the page and CSS shows one, so the right one is there before React is. */}
      {choices.map(({ theme: name, icon }) => (
        <span key={name} data-icon={name} className={styles[name]}>
          <Icon node={icon} size={18} />
        </span>
      ))}
    </button>
  );
}

/** The three themes side by side, where there is room. */
export function ThemeSegments() {
  const theme = useTheme();
  return (
    <div className={styles.segments} role="group" aria-label="Theme">
      {choices.map(({ theme: name, label, icon }) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === theme}
          onClick={() => {
            setTheme(name);
          }}
        >
          <Icon node={icon} size={18} />
          {label}
        </button>
      ))}
    </div>
  );
}
