"use client";

import { cn } from "@/lib/utils";
import { Tabs as HeroTabs } from "@heroui/react";
import type { CSSProperties, Key, ReactNode } from "react";

interface TabOption<T extends string> {
  readonly id: T;
  readonly label: ReactNode;
}

interface TabsProps<T extends string> {
  readonly ariaLabel: string;
  readonly items: readonly TabOption<T>[];
  readonly selectedKey: T;
  readonly onSelectionChange: (key: T) => void;
  readonly className?: string;
  readonly tabClassName?: string;
}

export const Tabs = <T extends string>({
  ariaLabel,
  items,
  selectedKey,
  onSelectionChange,
  className,
  tabClassName,
}: TabsProps<T>) => {
  return (
    <HeroTabs
      className={cn("w-full sm:w-fit", className)}
      selectedKey={selectedKey}
      onSelectionChange={(key: Key) => onSelectionChange(String(key) as T)}
    >
      <HeroTabs.ListContainer className="w-full rounded-full p-1 sm:inline-flex sm:w-auto">
        <HeroTabs.List
          aria-label={ariaLabel}
          className="grid w-full grid-cols-[repeat(var(--tab-count),minmax(0,1fr))] gap-1 sm:flex sm:w-auto"
          style={{ "--tab-count": items.length } as CSSProperties}
        >
          {items.map((item) => (
            <HeroTabs.Tab
              key={item.id}
              id={item.id}
              className={cn(
                "relative flex min-w-0 cursor-pointer items-center justify-center rounded-full px-4 py-2 text-ui text-ink-muted outline-none transition-colors hover:text-ink data-[selected]:text-ink sm:w-auto sm:min-w-max sm:flex-none",
                tabClassName,
              )}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {item.label}
              </span>
              <HeroTabs.Indicator className="absolute inset-0 rounded-full bg-canvas" />
            </HeroTabs.Tab>
          ))}
        </HeroTabs.List>
      </HeroTabs.ListContainer>
    </HeroTabs>
  );
};
