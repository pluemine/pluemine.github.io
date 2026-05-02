"use client";

import { useTheme, type Theme } from "@/hooks/useTheme";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useSyncExternalStore } from "react";

const themeOptions: { name: Theme; label: string; icon: LucideIcon }[] = [
  { name: "light", label: "Light", icon: Sun },
  { name: "dark", label: "Dark", icon: Moon },
  { name: "system", label: "System", icon: Monitor },
];

interface ThemeToggleProps {
  variant?: "icon" | "segmented";
}

export const ThemeToggle = ({ variant = "icon" }: ThemeToggleProps) => {
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const displayTheme: Theme = hydrated ? theme : "system";

  const currentIndex = themeOptions.findIndex(
    (option) => option.name === displayTheme,
  );
  const current = themeOptions[currentIndex] ?? themeOptions[2];
  const Icon = current.icon;

  const cycleTheme = () => {
    const next = themeOptions[(currentIndex + 1) % themeOptions.length];
    setTheme(next.name);
  };

  if (variant === "segmented") {
    return (
      <Tabs
        ariaLabel="Theme"
        selectedKey={displayTheme}
        onSelectionChange={setTheme}
        className="w-full"
        items={themeOptions.map((option) => {
          const OptionIcon = option.icon;

          return {
            id: option.name,
            label: (
              <>
              <OptionIcon size={15} strokeWidth={1.8} />
              <span>{option.label}</span>
              </>
            ),
          };
        })}
      />
    );
  }

  return (
    <Button
      isIconOnly
      size="md"
      variant="outline"
      onPress={cycleTheme}
      aria-label={`Theme: ${current.label}. Click to change theme.`}
    >
      <Icon size={16} strokeWidth={1.8} />
    </Button>
  );
};
