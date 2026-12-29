'use client';

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { classNames } from '@/ui/class-names';
import icon from '@/ui/icon/icon.module.css';
import styles from './clock.module.css';

export interface ClockHandle {
  /** Turns the hands to a month, or back to twelve. */
  turnTo: (month: number | null) => void;
}

const stiffness = 90;
const damping = 11;
/** The hands come from this many months away, so that they are seen to turn. */
const headStart = 7;
const longestFrame = 0.032;

/** The short hand is the month, with one turn a year. Twelve is the end of December. */
const hourAt = (month: number) => (month + 1) * 30;

/** A clock whose hands have weight: they run on a little before they stop. */
export function Clock({ isShown, ref }: { isShown: boolean; ref: Ref<ClockHandle> }) {
  const hour = useRef<SVGPathElement>(null);
  const minute = useRef<SVGPathElement>(null);
  const hands = useRef({ at: -1, speed: 0, goal: -1, isUsed: false, frame: 0 });

  useImperativeHandle(ref, () => {
    const draw = () => {
      const angle = hourAt(hands.current.at);
      if (hour.current) hour.current.style.transform = `rotate(${angle}deg)`;
      if (minute.current) minute.current.style.transform = `rotate(${angle * 4}deg)`;
    };

    const run = () => {
      let last = performance.now();
      const step = (now: number) => {
        const state = hands.current;
        const time = Math.min(longestFrame, Math.max(0, now - last) / 1000);
        last = now;
        state.speed += ((state.goal - state.at) * stiffness - state.speed * damping) * time;
        state.at += state.speed * time;
        const isAtRest = Math.abs(state.goal - state.at) < 0.01 && Math.abs(state.speed) < 0.05;
        if (isAtRest) {
          state.at = state.goal;
          state.speed = 0;
        }
        draw();
        state.frame = isAtRest ? 0 : requestAnimationFrame(step);
      };
      hands.current.frame = requestAnimationFrame(step);
    };

    return {
      turnTo(month) {
        const state = hands.current;
        if (month !== null && !state.isUsed) {
          state.at = month - headStart;
          state.speed = 0;
        }
        state.isUsed = month !== null;
        state.goal = month ?? Math.round((state.at + 1) / 12) * 12 - 1;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          state.at = state.goal;
          draw();
        } else if (state.frame === 0) {
          run();
        }
      },
    };
  }, []);

  useEffect(() => {
    const state = hands.current;
    return () => {
      cancelAnimationFrame(state.frame);
      state.frame = 0;
    };
  }, []);

  return (
    <svg
      viewBox="0 0 24 24"
      width={22}
      height={22}
      aria-hidden="true"
      className={classNames(icon.icon, styles.clock)}
      data-shown={isShown}
    >
      <circle cx="12" cy="12" r="10" pathLength="1" />
      <path className={styles.marks} d="M12 4v.6M20 12h-.6M12 20v-.6M4 12h.6" />
      <path ref={hour} className={styles.hand} d="M12 12V8" />
      <path ref={minute} className={styles.hand} strokeWidth={1} d="M12 12V6" />
    </svg>
  );
}
