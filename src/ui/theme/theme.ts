import { useSyncExternalStore } from 'react';
import { storageKey } from './storage-key';

/** `auto` follows the device, and is what a visitor sees until they choose. */
export type Theme = 'light' | 'dark' | 'auto';

const fadeTime = 320;
const listeners = new Set<() => void>();

const deviceIsDark = () => matchMedia('(prefers-color-scheme: dark)');

function readTheme(): Theme {
  const { theme } = document.documentElement.dataset;
  return theme === 'light' || theme === 'dark' ? theme : 'auto';
}

/**
 * Where one button leads. From `auto` it is the look the device does not have, so that the first
 * press always shows, then the other one, then `auto` again.
 */
function readNextTheme(): Theme {
  const [device, other] = deviceIsDark().matches
    ? (['dark', 'light'] as const)
    : (['light', 'dark'] as const);
  const theme = readTheme();
  if (theme === 'auto') return other;
  return theme === other ? device : 'auto';
}

function subscribe(listener: () => void) {
  const device = deviceIsDark();
  listeners.add(listener);
  device.addEventListener('change', listener);
  return () => {
    listeners.delete(listener);
    device.removeEventListener('change', listener);
  };
}

export const useTheme = (): Theme => useSyncExternalStore(subscribe, readTheme, () => 'auto');

/** `null` until the page is running, since only the device knows its own look. */
export const useNextTheme = (): Theme | null =>
  useSyncExternalStore(subscribe, readNextTheme, () => null);

/** Covers the page with its old colour and lets that fade, so that every colour changes at once. */
function fadeFromOldColour() {
  const veil = document.createElement('div');
  veil.style.cssText = 'position: fixed; inset: 0; z-index: 100; pointer-events: none';
  veil.style.background = getComputedStyle(document.documentElement).backgroundColor;
  // An open dialog is above everything on the page.
  (document.querySelector('dialog[open]') ?? document.body).append(veil);
  veil.animate({ opacity: [1, 0] }, { duration: fadeTime, easing: 'ease-out' }).onfinish = () => {
    veil.remove();
  };
}

export function setTheme(theme: Theme) {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) fadeFromOldColour();
  if (theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'auto') localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, theme);
  } catch {
    // Storage can be turned off. The choice then lasts until the page is closed.
  }
  listeners.forEach((listener) => {
    listener();
  });
}
