'use client';

import { useEffect, useRef } from 'react';
import { classNames } from '../class-names';
import styles from './light.module.css';

/** The soft light behind the top or the bottom of a page. It moves slowly, and rests out of view. */
export function Light({ at }: { at: 'top' | 'bottom' }) {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = light.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.resting = String(!entry?.isIntersecting);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={light}
      aria-hidden="true"
      className={classNames(styles.light, at === 'bottom' && styles.bottom)}
    />
  );
}
