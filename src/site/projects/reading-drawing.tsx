'use client';

import { ArrowRight } from 'lucide';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReadingDrawing as Drawing } from '@/content/schema';
import { classNames } from '@/ui/class-names';
import { Icon } from '@/ui/icon/icon';
import { enter, revealGroup } from '@/ui/reveal/enter';
import styles from './reading-drawing.module.css';

const squareSize = 20;
const timeToLook = 1900;
const timeForLetter = 620;

const letters = new Intl.Segmenter('th', { granularity: 'grapheme' });

/** Which letter is being read. Before the first one, the whole picture is looked at. */
const looking = -1;

/**
 * Shows how text is read from a picture: a word on a sheet of small squares is written out, one
 * letter at a time. It plays once when it comes into view, again for each word that is chosen, and
 * rests on the finished text.
 */
export function ReadingDrawing({
  title,
  drawing: { samples, say },
  isExtra,
}: {
  title: string;
  drawing: Drawing;
  isExtra: boolean;
}) {
  const [sample, setSample] = useState(samples[0] ?? '');
  const word = useMemo(() => [...letters.segment(sample)].map(({ segment }) => segment), [sample]);
  const [letter, setLetter] = useState<number | null>(null);
  const [spot, setSpot] = useState({ left: 0, width: 0 });
  const box = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLSpanElement>(null);

  const isReading = letter !== null && letter >= 0;
  const step = letter === null ? 2 : letter === looking ? 0 : 1;

  const play = (next: string) => {
    setSample(next);
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLetter(isCalm ? null : looking);
  };

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setLetter(looking);
      },
      { threshold: 0.6 },
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (letter === null) return;
    const goOn = () => {
      const next = letter + 1;
      const target = picture.current?.children[next];
      if (!(target instanceof HTMLElement) || !picture.current) {
        setLetter(null);
        return;
      }
      // The spot covers whole squares of the sheet.
      const sheet = picture.current.parentElement?.getBoundingClientRect().left ?? 0;
      const { left, right } = target.getBoundingClientRect();
      const first = Math.floor((left - sheet) / squareSize) * squareSize;
      const last = Math.ceil((right - sheet) / squareSize) * squareSize;
      setSpot({ left: first, width: last - first });
      setLetter(next);
    };
    const timer = setTimeout(goOn, letter === looking ? timeToLook : timeForLetter);
    return () => {
      clearTimeout(timer);
    };
  }, [letter, sample]);

  return (
    <li data-extra={isExtra || undefined} {...revealGroup}>
      <div
        ref={box}
        role="group"
        aria-label={`How ${title} works`}
        className={styles.stage}
        {...enter('rise')}
      >
        <p className="visually-hidden">{say.join(' ')}</p>
        <div className={styles.run} aria-hidden="true">
          <div className={styles.sheet}>
            {letter === looking && <i key={sample} className={styles.look} />}
            <i
              className={classNames(styles.spot, isReading && styles.visible)}
              style={{ left: spot.left, width: spot.width }}
            />
            <span ref={picture} className={styles.word} lang="th">
              {word.map((part, index) => (
                <span
                  key={index}
                  className={isReading && index !== letter ? styles.dim : undefined}
                >
                  {part}
                </span>
              ))}
            </span>
          </div>
          <Icon node={ArrowRight} className={styles.arrow} />
          <span className={styles.output} lang="th">
            {word.map((part, index) => (
              <span
                key={index}
                className={letter !== null && index > letter ? styles.unread : undefined}
              >
                {part}
              </span>
            ))}
          </span>
        </div>
        <p className={styles.say} aria-hidden="true">
          {say.map((line, index) => (
            <span key={line} className={index === step ? styles.current : undefined}>
              {line}
            </span>
          ))}
        </p>
        {samples.length > 1 && (
          <div className={styles.samples} lang="th">
            {samples.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === sample}
                onClick={() => {
                  play(name);
                }}
              >
                <span>{name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
