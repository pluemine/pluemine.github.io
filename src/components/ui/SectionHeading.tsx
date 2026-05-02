import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  as?: "h2" | "h3";
  className?: string;
  description?: ReactNode;
  icon?: ReactNode;
  prefix: ReactNode;
  title: ReactNode;
}

export const SectionHeading = ({
  as: Heading = "h2",
  className,
  description,
  icon,
  prefix,
  title,
}: SectionHeadingProps) => {
  return (
    <div className={cn("section-header", className)}>
      <div className="section-header-prefix">
        {icon && <div>{icon}</div>}
        <span className="section-header-prefix-text">{prefix}</span>
      </div>
      <Heading className="text-h2 max-w-3xl">{title}</Heading>
      {description && (
        <p className="text-body max-w-2xl">{description}</p>
      )}
    </div>
  );
};
