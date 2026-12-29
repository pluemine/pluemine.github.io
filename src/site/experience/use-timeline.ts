'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import type { ClockHandle } from './clock';
import { createLeadingScroll } from './leading-scroll';
import { isSame, monthAt, yearAt, type Moment, type TimelineData } from './moments';

const slideStart = 5;
const scrollThatLetsGo = 24;
const timeBetweenNames = 90;
const clockStaysAfterTouch = 1100;

interface View {
  /** The month or the year that was chosen last. */
  moment: Moment;
  /** Whether that moment is shown. If not, the line follows the role being read. */
  isChoosing: boolean;
  role: number;
}

interface Told {
  moment: Moment | null;
  isSliding: boolean;
}

/** A press that may still turn into a slide. Nothing changes until it is one or the other. */
interface Press {
  x: number;
  moment: Moment;
  isSecond: boolean;
  isSlide: boolean;
}

/**
 * The state of the years above the roles.
 *
 * Pointing at the years shows a month, and pressing one holds its year. What is held stays until the
 * reader scrolls on, presses it again or leaves. Otherwise the line follows the role under the
 * pointer, or the one being read.
 */
export function useTimeline({ years, last }: TimelineData) {
  const root = useRef<HTMLDivElement>(null);
  const scale = useRef<HTMLDivElement>(null);
  const clock = useRef<ClockHandle>(null);

  const [view, setView] = useState<View>({ moment: monthAt(last), isChoosing: false, role: 0 });
  // The names and the rows keep up a few times a second, so what is only passed over does not flash.
  const [told, setTold] = useState<Told>({ moment: null, isSliding: false });
  const [isClockShown, setIsClockShown] = useState(false);

  const held = useRef<Moment | null>(null);
  const isHeldByKeys = useRef(false);
  const press = useRef<Press | null>(null);
  const isOverYears = useRef(false);
  const pointedRole = useRef<number | null>(null);
  const waiting = useRef<{ timer: ReturnType<typeof setTimeout>; next: Told } | null>(null);
  const clockTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lead = useMemo(() => createLeadingScroll(), []);

  const rows = useCallback(
    () => [...(root.current?.querySelectorAll<HTMLElement>('[data-role]') ?? [])],
    [],
  );

  const turnClock = useCallback((month: number | null) => {
    clearTimeout(clockTimer.current);
    clock.current?.turnTo(month);
    setIsClockShown(month !== null);
  }, []);

  const tell = useCallback((next: Told) => {
    if (next.isSliding) {
      if (waiting.current) {
        waiting.current.next = next;
        return;
      }
      const timer = setTimeout(() => {
        const latest = waiting.current?.next;
        waiting.current = null;
        if (latest) setTold(latest);
      }, timeBetweenNames);
      waiting.current = { timer, next };
      return;
    }
    clearTimeout(waiting.current?.timer);
    waiting.current = null;
    setTold(next);
  }, []);

  const showMoment = useCallback(
    (moment: Moment, isSliding = false) => {
      setView((before) =>
        before.isChoosing && isSame(before.moment, moment)
          ? before
          : { ...before, moment, isChoosing: true },
      );
      tell({ moment, isSliding });
    },
    [tell],
  );

  const roleBeingRead = useCallback(() => {
    const line = innerHeight * 0.4;
    return Math.max(
      0,
      rows().findLastIndex((row) => row.getBoundingClientRect().top < line),
    );
  }, [rows]);

  /** Shows what is held, or else the role under the pointer, or else the one being read. */
  const settle = useCallback(() => {
    if (held.current) {
      showMoment(held.current);
      return;
    }
    const role = pointedRole.current ?? roleBeingRead();
    setView((before) =>
      !before.isChoosing && before.role === role ? before : { ...before, isChoosing: false, role },
    );
    tell({ moment: null, isSliding: false });
  }, [roleBeingRead, showMoment, tell]);

  const letGo = useCallback(() => {
    held.current = null;
    press.current = null;
    turnClock(null);
    settle();
  }, [settle, turnClock]);

  const hold = (moment: Moment, byKeys = false) => {
    held.current = moment;
    isHeldByKeys.current = byKeys;
    showMoment(moment);
  };

  /** Goes to the first role of a moment, unless one of them can already be seen. */
  const goToRoles = ({ from, to }: Moment) => {
    const tops = rows()
      .filter((row) => Number(row.dataset.from) <= to && from <= Number(row.dataset.to))
      .map((row) => row.getBoundingClientRect().top);
    const [first] = tops;
    const clear = scale.current?.getBoundingClientRect().bottom ?? 0;
    const isSeen = tops.some((top) => top >= clear - 4 && top <= innerHeight - 160);
    if (first !== undefined && !isSeen) lead.to(scrollY + first - innerHeight * 0.3);
  };

  /** Where the pointer is, in months. The hands follow it exactly, and the rest by whole months. */
  const monthUnder = (event: PointerEvent) => {
    if (!scale.current) return 0;
    const { left, width } = scale.current.getBoundingClientRect();
    const months = ((event.clientX - left) / width) * years * 12;
    return Math.max(0, Math.min(last + 0.99, months));
  };
  const yearUnder = (event: PointerEvent) => yearAt(Math.floor(monthUnder(event) / 12), last);

  const slide = (event: PointerEvent) => {
    const month = monthUnder(event);
    const moment = monthAt(Math.floor(month));
    turnClock(month - 0.5);
    showMoment(moment, true);
    return moment;
  };

  const scaleEvents = {
    onPointerDown: (event: PointerEvent) => {
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const moment = yearUnder(event);
      const isSecond = held.current !== null && isSame(held.current, moment);
      press.current = { x: event.clientX, moment, isSecond, isSlide: false };
    },
    onPointerMove: (event: PointerEvent) => {
      const current = press.current;
      if (current) {
        if (!current.isSlide && Math.abs(event.clientX - current.x) < slideStart) return;
        current.isSlide = true;
        held.current = slide(event);
        isHeldByKeys.current = false;
        return;
      }
      // A page that moves under a pointer at rest is not a slide.
      const isAtRest = event.movementX === 0 && event.movementY === 0;
      if (event.pointerType === 'touch' || isAtRest) return;
      isOverYears.current = true;
      if (held.current && isSame(held.current, yearUnder(event))) {
        turnClock(null);
        settle();
      } else {
        slide(event);
      }
    },
    onPointerUp: (event: PointerEvent) => {
      const current = press.current;
      press.current = null;
      if (!current) return;
      if (!current.isSlide) {
        if (current.isSecond) {
          letGo();
          return;
        }
        turnClock(null);
        hold(current.moment);
        goToRoles(current.moment);
        return;
      }
      const moment = monthAt(Math.floor(monthUnder(event)));
      hold(moment);
      turnClock(moment.from);
      if (event.pointerType === 'touch') {
        clockTimer.current = setTimeout(turnClock, clockStaysAfterTouch, null);
      }
      goToRoles(moment);
    },
    // A finger that scrolls the page is not a slide.
    onPointerCancel: () => {
      const wasSlide = press.current?.isSlide;
      press.current = null;
      if (wasSlide) letGo();
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType === 'touch' || press.current) return;
      isOverYears.current = false;
      turnClock(null);
      settle();
    },
  };

  const chooseByKeys = (month: number) => {
    const moment = monthAt(Math.max(0, Math.min(last, month)));
    hold(moment, true);
    turnClock(moment.from);
  };

  const inputEvents = {
    onChange: (event: { currentTarget: HTMLInputElement }) => {
      chooseByKeys(event.currentTarget.valueAsNumber);
    },
    onFocus: (event: { currentTarget: HTMLInputElement }) => {
      chooseByKeys(event.currentTarget.valueAsNumber);
    },
    onBlur: letGo,
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'PageUp' || event.key === 'PageDown') {
        event.preventDefault();
        chooseByKeys(event.currentTarget.valueAsNumber + (event.key === 'PageUp' ? 12 : -12));
      } else if (event.key === 'Enter' && held.current) {
        goToRoles(held.current);
      }
    },
  };

  const pointAt = (role: number | null) => {
    pointedRole.current = role;
    if (!held.current && !press.current) settle();
  };

  useEffect(() => {
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    let heldAt = scrollY;
    let frame = 0;

    const follow = () => {
      frame = 0;
      const isLed = lead.isUnderWay();
      if (!held.current) {
        // While the pointer slides over the years, the month under it is shown.
        if (!press.current && !isOverYears.current) settle();
        return;
      }
      if (press.current || isLed || isHeldByKeys.current) heldAt = scrollY;
      else if (Math.abs(scrollY - heldAt) > scrollThatLetsGo) letGo();
    };
    const takeOver = () => {
      lead.stop();
      isHeldByKeys.current = false;
    };
    const isOutside = (event: Event, element: HTMLElement | null) =>
      !(event.target instanceof Node && element?.contains(event.target));

    addEventListener(
      'scroll',
      () => {
        frame ||= requestAnimationFrame(follow);
      },
      options,
    );
    addEventListener('wheel', takeOver, options);
    addEventListener('touchmove', takeOver, options);
    addEventListener(
      'pointerdown',
      (event) => {
        heldAt = scrollY;
        if (held.current && event.pointerType !== 'touch' && isOutside(event, scale.current)) {
          letGo();
        }
      },
      options,
    );
    addEventListener(
      'click',
      (event) => {
        if (held.current && isOutside(event, root.current)) letGo();
      },
      options,
    );
    addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape' && held.current) letGo();
      },
      options,
    );
    frame = requestAnimationFrame(follow);

    return () => {
      listeners.abort();
      cancelAnimationFrame(frame);
      clearTimeout(clockTimer.current);
      clearTimeout(waiting.current?.timer);
    };
  }, [lead, letGo, settle]);

  return { root, scale, clock, view, told, isClockShown, scaleEvents, inputEvents, pointAt };
}
