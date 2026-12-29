'use client';

import { ChevronLeft, ChevronRight } from 'lucide';
import {
  createContext,
  use,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type TouchEvent,
} from 'react';
import { flushSync } from 'react-dom';
import { QuietButton } from '@/ui/button/button';
import { Icon } from '@/ui/icon/icon';
import styles from './certificate-viewer.module.css';

export interface CertificatePicture {
  src: string;
  width: number;
  height: number;
  title: string;
  detail: string;
}

const fadeTime = 160;
const swipeDistance = 48;

const ViewerContext = createContext<(src: string) => void>(() => undefined);

const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Where the small picture is, as seen from the large one: both have their top edge in common. */
function over(small: DOMRect, large: DOMRect): Keyframe {
  const scale = Math.max(small.width / large.width, small.height / large.height);
  const side = (large.width - small.width / scale) / 2;
  const bottom = large.height - small.height / scale;
  const x = small.left - large.left - side * scale;
  const y = small.top - large.top;
  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(0 ${side}px ${bottom}px ${side}px round ${12 / scale}px)`,
  };
}

const whole: Keyframe = { transform: 'none', clipPath: 'inset(0 0 0 0 round 8px)' };

/** The small picture on the page, when it can be seen. */
function placeOnPage(src: string): DOMRect | undefined {
  const picture = document.querySelector(`main a[href="${src}"] [data-picture]`);
  const place = picture?.getBoundingClientRect();
  return place && place.width > 0 && place.bottom > 0 && place.top < innerHeight
    ? place
    : undefined;
}

/**
 * Shows a certificate alone on the screen. It grows out of its small picture and goes back into it.
 * Any `CertificateLink` inside opens it.
 */
export function CertificateViewer({
  pictures,
  children,
}: {
  pictures: CertificatePicture[];
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const isLeaving = useRef(false);
  const touchStart = useRef<number | null>(null);
  /** Where quick steps lead to, before the picture of the last one is there. */
  const goal = useRef(0);
  const [index, setIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const picture = pictures[index];

  /** Fades what is around the picture. */
  const fadeAround = (opacity: [number, number], duration: number) => {
    const options = { duration, easing: 'ease-out' };
    dialog.current?.querySelectorAll('[data-bar]').forEach((bar) => {
      bar.animate({ opacity }, options);
    });
    dialog.current?.animate(
      { opacity },
      { ...options, pseudoElement: '::backdrop', fill: 'forwards' },
    );
  };

  const open = (src: string) => {
    const next = pictures.findIndex((item) => item.src === src);
    if (next < 0 || !dialog.current) return;
    goal.current = next;
    flushSync(() => {
      setIndex(next);
    });
    dialog.current.showModal();
    dialog.current.focus();
    if (isCalm() || !image.current) return;
    const small = placeOnPage(src);
    fadeAround([0, 1], 280);
    image.current.animate(
      small
        ? [over(small, image.current.getBoundingClientRect()), whole]
        : { opacity: [0, 1], transform: ['translateY(12px)', 'none'] },
      { duration: 480, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  };

  const close = () => {
    if (isLeaving.current || !picture || !image.current) return;
    if (isCalm()) {
      dialog.current?.close();
      return;
    }
    isLeaving.current = true;
    const small = placeOnPage(picture.src);
    fadeAround([1, 0], 260);
    image.current.animate(
      small ? [whole, over(small, image.current.getBoundingClientRect())] : { opacity: [1, 0] },
      small
        ? { duration: 340, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' }
        : { duration: 200, easing: 'ease-out' },
    ).onfinish = () => {
      isLeaving.current = false;
      dialog.current?.close();
    };
  };

  const step = async (by: 1 | -1) => {
    const next = (goal.current + by + pictures.length) % pictures.length;
    const src = pictures[next]?.src;
    if (src === undefined) return;
    goal.current = next;
    setIsChanging(true);
    const loaded = new Image();
    loaded.src = src;
    await Promise.allSettled([
      loaded.decode(),
      new Promise((resolve) => setTimeout(resolve, isCalm() ? 0 : fadeTime)),
    ]);
    if (goal.current !== next) return;
    setIndex(next);
    setIsChanging(false);
  };

  const onTouchEnd = (event: TouchEvent) => {
    const end = event.changedTouches[0]?.clientX;
    const distance =
      touchStart.current === null || end === undefined ? 0 : end - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) > swipeDistance) void step(distance < 0 ? 1 : -1);
  };

  return (
    <ViewerContext value={open}>
      {children}
      {picture && (
        <dialog
          ref={dialog}
          tabIndex={-1}
          aria-label="Certificate"
          className={styles.viewer}
          onCancel={(event) => {
            event.preventDefault();
            close();
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') void step(1);
            if (event.key === 'ArrowLeft') void step(-1);
          }}
          onTouchStart={({ touches }) => {
            touchStart.current = touches.length === 1 ? (touches[0]?.clientX ?? null) : null;
          }}
          onTouchEnd={onTouchEnd}
          onClick={(event) => {
            const isEmpty =
              event.target instanceof Element && !event.target.closest('img, button, h2, p, span');
            if (isEmpty) close();
          }}
        >
          <div className={styles.content}>
            <div className={styles.bar} data-bar="">
              <span className={styles.detail}>
                {index + 1} of {pictures.length}
              </span>
              <QuietButton className={styles.close} onClick={close}>
                Close
              </QuietButton>
            </div>
            <img
              ref={image}
              src={picture.src}
              width={picture.width}
              height={picture.height}
              alt={`Certificate: ${picture.title}`}
              loading="lazy"
              data-changing={isChanging}
            />
            <div className={styles.bar} data-bar="">
              <div aria-live="polite">
                <h2>{picture.title}</h2>
                <p className={styles.detail}>{picture.detail}</p>
              </div>
              <div className={styles.steps}>
                <QuietButton label="Previous" onClick={() => void step(-1)}>
                  <Icon node={ChevronLeft} />
                </QuietButton>
                <QuietButton label="Next" onClick={() => void step(1)}>
                  <Icon node={ChevronRight} />
                </QuietButton>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </ViewerContext>
  );
}

/** A link to the picture of a certificate. It opens the viewer, or the picture itself in a new tab. */
export function CertificateLink({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  const open = use(ViewerContext);
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        open(href);
      }}
    />
  );
}
