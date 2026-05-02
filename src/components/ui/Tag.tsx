import { cn } from "@/lib/utils";
import type { ThemeVariant } from "@/lib/theme";
import { VARIANT_COLORS } from "@/lib/theme";
import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  className?: string;
  variant?: ThemeVariant | "outline";
  size?: "xs" | "sm" | "md";
}

export const Tag = ({
  children,
  className,
  variant = "default",
  size = "sm",
}: TagProps) => {
  const sizes = {
    xs: "px-2 py-1 text-caption",
    sm: "px-2.5 py-1.5 text-label",
    md: "px-4 py-2 text-body",
  };

  const getVariantStyles = () => {
    if (variant === "outline") {
      return "bg-transparent text-ink-muted border-line";
    }

    const colors = VARIANT_COLORS[variant];
    return `${colors.bg} ${colors.text} ${colors.border}`;
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center border rounded-full whitespace-nowrap",
        getVariantStyles(),
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
};
