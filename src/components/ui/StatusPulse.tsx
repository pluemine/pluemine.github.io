import { cn } from "@/lib/utils";

interface StatusPulseProps {
  active?: boolean;
  className?: string;
  size?: "xs" | "sm";
}

export const StatusPulse = ({
  active = true,
  className,
  size = "xs",
}: StatusPulseProps) => {
  const sizes = {
    xs: {
      shell: "h-1.5 w-1.5",
      core: "h-1.5 w-1.5",
      pingOuter: "inset-0",
      pingInner: "inset-px",
      shadow: "",
    },
    sm: {
      shell: "h-2 w-2",
      core: "h-2 w-2",
      pingOuter: "-inset-2",
      pingInner: "-inset-1",
      shadow: "",
    },
  };
  const current = sizes[size];

  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center rounded-full",
        current.shell,
        className,
      )}
    >
      {active && (
        <>
          <span
            className={cn(
              "absolute rounded-full bg-accent/25 animate-ping [animation-duration:2.2s] will-change-transform",
              current.pingOuter,
            )}
          />
          <span
            className={cn(
              "absolute rounded-full bg-accent/15 animate-ping [animation-duration:2.2s] [animation-delay:1100ms] will-change-transform",
              current.pingInner,
            )}
          />
        </>
      )}
      <span
        className={cn(
          "relative rounded-full z-10",
          current.core,
          active ? cn("bg-accent", current.shadow) : "bg-ink-disabled",
        )}
      />
    </span>
  );
};
