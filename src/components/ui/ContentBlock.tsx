import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ContentBlockProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

export const ContentBlock = ({
  children,
  className,
  innerClassName,
}: ContentBlockProps) => {
  return (
    <div
      className={cn(
        "relative bg-transparent group overflow-hidden flex flex-col h-full transition-[border-color,background-color,box-shadow,transform] duration-300",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-full w-full z-10 flex flex-col",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};

export const ContentBody = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "p-0 flex flex-col flex-grow relative z-10",
      className,
    )}
  >
    {children}
  </div>
);
