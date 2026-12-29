'use client';

import { useEffect } from 'react';
import { redraw } from '../icon/redraw';

const closest = (event: Event, selector: string) =>
  event.target instanceof Element ? event.target.closest<HTMLElement>(selector) : null;

/** The light under a row stands where the pointer is. */
function lightRow(event: PointerEvent) {
  const row = closest(event, '[data-row]');
  if (!row) return;
  const start = row.getBoundingClientRect().left;
  const lightStart = parseFloat(getComputedStyle(row, '::before').left);
  row.style.setProperty('--pointer-x', `${Math.round(event.clientX - start - lightStart)}px`);
}

/** The light in a cover leans towards the pointer. */
function leanCover(event: PointerEvent) {
  const cover = closest(event, '[data-tile]')?.querySelector<HTMLElement>('[data-lean]');
  if (!cover) return;
  const { left, top, width, height } = cover.getBoundingClientRect();
  const share = (value: number, size: number) =>
    `${Math.min(100, Math.max(0, (value / size) * 100)).toFixed(1)}%`;
  cover.style.setProperty('--lean-x', share(event.clientX - left, width));
  cover.style.setProperty('--lean-y', share(event.clientY - top, height));
}

const isInside = (element: Element, target: EventTarget | null) =>
  target instanceof Node && element.contains(target);

/**
 * Lets rows and tiles answer a mouse. One set of listeners serves the whole page, so the rows and
 * tiles themselves need no script. An element marked `data-answers` draws its icons again.
 */
export function PointerEffects() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };

    addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        lightRow(event);
        if (!calm.matches) leanCover(event);
      },
      options,
    );
    addEventListener(
      'pointerover',
      (event) => {
        if (event.pointerType === 'touch') return;
        const host = closest(event, '[data-answers]');
        if (!host || isInside(host, event.relatedTarget)) return;
        host.querySelectorAll('svg').forEach(redraw);
      },
      options,
    );
    addEventListener(
      'pointerout',
      (event) => {
        const tile = closest(event, '[data-tile]');
        if (!tile || isInside(tile, event.relatedTarget)) return;
        const cover = tile.querySelector<HTMLElement>('[data-lean]');
        cover?.style.removeProperty('--lean-x');
        cover?.style.removeProperty('--lean-y');
      },
      options,
    );
    // Safari on a phone shows `:active` only when something listens for touches.
    addEventListener('touchstart', () => undefined, options);

    return () => {
      listeners.abort();
    };
  }, []);

  return null;
}
