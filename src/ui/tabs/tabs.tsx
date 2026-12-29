'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { redraw } from '../icon/redraw';
import { enter, revealGroup } from '../reveal/enter';
import { replayIn } from '../reveal/reveals';
import styles from './tabs.module.css';

export interface Tab {
  id: string;
  title: string;
  icon: ReactNode;
  count: number;
  panel: ReactNode;
}

const targetOf = (key: string, index: number, last: number) => {
  if (key === 'ArrowRight' || key === 'ArrowDown') return index === last ? 0 : index + 1;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return index === 0 ? last : index - 1;
  if (key === 'Home') return 0;
  return key === 'End' ? last : undefined;
};

/** One group at a time, always in the same place. The names of the groups stand in the label column. */
export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [selected, setSelected] = useState(tabs[0]?.id);
  const root = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const buttons = useRef<HTMLDivElement>(null);
  const id = useId();

  const select = (index: number) => {
    const tab = tabs[index];
    const stage = panels.current;
    if (!tab || !stage || tab.id === selected) return;
    const from = stage.offsetHeight;
    flushSync(() => {
      setSelected(tab.id);
    });

    const panel = stage.children[index];
    if (panel) replayIn(panel);
    const icon = buttons.current?.children[index]?.querySelector('svg');
    if (icon) redraw(icon);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // The page below follows the height, and nothing above moves.
      stage.animate(
        { height: [`${from}px`, `${stage.offsetHeight}px`] },
        { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
    // Far down a long group, the next one starts from its first row.
    const section = root.current?.closest('section');
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView();
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const target = targetOf(event.key, index, tabs.length - 1);
    if (target === undefined) return;
    event.preventDefault();
    const button = buttons.current?.children[target];
    if (button instanceof HTMLElement) button.focus({ preventScroll: true });
    select(target);
  };

  return (
    <div ref={root} className={styles.tabs}>
      <div {...revealGroup}>
        <i className={styles.rule} {...enter('line')} />
        <div ref={buttons} role="tablist" aria-label={label} className={styles.list}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${id}-${tab.id}`}
              aria-controls={`${id}-${tab.id}-panel`}
              aria-selected={tab.id === selected}
              tabIndex={tab.id === selected ? 0 : -1}
              onClick={() => {
                select(index);
              }}
              onKeyDown={(event) => {
                onKeyDown(event, index);
              }}
            >
              {tab.icon}
              <span className={styles.title}>{tab.title}</span>
              <span className={styles.count}>{tab.count}</span>
            </button>
          ))}
        </div>
      </div>
      <div ref={panels} className={styles.panels}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`${id}-${tab.id}-panel`}
            aria-labelledby={`${id}-${tab.id}`}
            hidden={tab.id !== selected}
          >
            {tab.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
