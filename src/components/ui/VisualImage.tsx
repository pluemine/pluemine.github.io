import { cn } from "@/lib/utils";
import Image from "next/image";
import type { CSSProperties } from "react";

export interface VisualImageMeta {
  readonly src?: string | null;
  readonly alt: string;
  readonly title?: string;
  readonly mark?: string;
}

interface VisualImageProps {
  image: VisualImageMeta;
  className?: string;
  imageClassName?: string;
  markClassName?: string;
  priority?: boolean;
  showMark?: boolean;
  sizes?: string;
}

interface GeneratedPalette {
  readonly base: string;
  readonly a: string;
  readonly b: string;
  readonly c: string;
}

const hashText = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
};

const createPalette = (hash: number): GeneratedPalette => {
  const hueA = hash % 360;
  const hueB = (hueA + 60 + ((hash >>> 8) % 150)) % 360;
  const hueC = (hueA + 150 + ((hash >>> 16) % 140)) % 360;
  const chromaLift = ((hash >>> 24) % 42) / 1000;

  return {
    base: `linear-gradient(135deg, oklch(88% ${0.07 + chromaLift} ${hueA}), oklch(68% ${0.14 + chromaLift} ${hueB}) 48%, oklch(90% ${0.06 + chromaLift} ${hueC}))`,
    a: `oklch(74% ${0.16 + chromaLift} ${hueA} / 0.82)`,
    b: `oklch(80% ${0.12 + chromaLift} ${hueB} / 0.74)`,
    c: `oklch(58% ${0.14 + chromaLift} ${hueC} / 0.56)`,
  };
};

const getComposition = (value: string) => {
  const hash = hashText(value.toLowerCase());

  return {
    palette: createPalette(hash),
    layerA: {
      left: `${-18 + (hash % 24)}%`,
      top: `${-20 + ((hash >> 4) % 24)}%`,
      transform: `rotate(${(hash % 38) - 19}deg) scale(${1 + (hash % 9) / 24})`,
    },
    layerB: {
      right: `${-24 + ((hash >> 8) % 26)}%`,
      bottom: `${-28 + ((hash >> 12) % 24)}%`,
      transform: `rotate(${((hash >> 2) % 44) - 22}deg) scale(${0.95 + ((hash >> 6) % 10) / 28})`,
    },
    layerC: {
      left: `${18 + ((hash >> 14) % 42)}%`,
      top: `${18 + ((hash >> 18) % 34)}%`,
      transform: `rotate(${((hash >> 5) % 52) - 26}deg) scale(${0.8 + ((hash >> 10) % 8) / 26})`,
    },
  } satisfies {
    palette: GeneratedPalette;
    layerA: CSSProperties;
    layerB: CSSProperties;
    layerC: CSSProperties;
  };
};

const deriveMark = (value: string) => {
  const normalized = value
    .replace(/[:|–—-].*$/, "")
    .replace(/\b(the|a|an|and|for|with|of|to|in|on|by)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const tokens = normalized.split(" ").filter(Boolean);
  const metric = tokens.find(
    (token) => /\d/.test(token) && /[a-zA-ZxX]/.test(token),
  );
  const camelSuffix =
    tokens.length > 2
      ? tokens.findLast(
          (token) => /[a-z][A-Z]/.test(token) && token.length <= 10,
        )
      : null;
  const acronym = tokens.find(
    (token) => /[A-Z]{2,}/.test(token) || /^[A-Z0-9.-]{3,}$/.test(token),
  );

  if (metric) return metric;
  if (camelSuffix) return camelSuffix;
  if (acronym) return acronym;
  if (tokens.length >= 3) return `${tokens[0]} ${tokens[tokens.length - 1]}`;
  return normalized || value;
};

export const VisualImage = ({
  image,
  className,
  imageClassName,
  markClassName,
  priority = false,
  showMark = true,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: VisualImageProps) => {
  const seed = image.title?.trim() ?? image.alt;
  const composition = getComposition(seed);
  const { palette } = composition;
  const mark = image.mark ?? deriveMark(seed);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg bg-canvas-overlay",
        className,
      )}
      aria-label={image.alt}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <div className="absolute inset-0" style={{ background: palette.base }}>
          <div
            className="absolute h-[74%] w-[76%] rounded-[42%] blur-2xl"
            style={{ ...composition.layerA, background: palette.a }}
          />
          <div
            className="absolute h-[82%] w-[74%] rounded-[45%] blur-3xl"
            style={{ ...composition.layerB, background: palette.b }}
          />
          <div
            className="absolute h-[50%] w-[58%] rounded-full blur-2xl"
            style={{ ...composition.layerC, background: palette.c }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.52),transparent_38%),linear-gradient(to_bottom,rgba(255,255,255,0.08),rgba(0,0,0,0.1))] mix-blend-soft-light" />
          <div className="absolute inset-0 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-black/10" />
          {showMark && (
            <div className="absolute inset-0 grid place-items-center px-8 text-center">
              <span
                className={cn(
                  "block w-full text-center text-3xl font-semibold leading-tight tracking-normal text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.34)]",
                  markClassName,
                )}
              >
                {mark}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
