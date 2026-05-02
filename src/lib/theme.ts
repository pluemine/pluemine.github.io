export type ThemeVariant = "accent" | "muted" | "default";

interface VariantColorClasses {
  readonly bg: string;
  readonly text: string;
  readonly border: string;
}

const accentStyles = {
  bg: "bg-accent/10",
  text: "text-accent",
  border: "border-accent/30",
};

export const VARIANT_COLORS: Record<ThemeVariant, VariantColorClasses> = {
  accent: accentStyles,
  muted: {
    bg: "bg-canvas-raised",
    text: "text-ink-muted",
    border: "border-line",
  },
  default: {
    bg: "bg-canvas-raised",
    text: "text-ink-secondary",
    border: "border-line",
  },
};
