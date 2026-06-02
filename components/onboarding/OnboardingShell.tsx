import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type OnboardingShellProps = {
  children: ReactNode;
  className?: string;
};

export function OnboardingShell({ children, className }: OnboardingShellProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-dvh flex-col overflow-hidden",
        "bg-[var(--color-background)] text-[var(--color-foreground)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 0%, var(--color-primary) 0%, transparent 45%), radial-gradient(circle at 80% 100%, var(--color-pitch) 0%, transparent 40%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 39px, var(--color-accent) 39px, var(--color-accent) 40px)",
        }}
      />
      <div className="relative z-10 flex min-h-dvh flex-col">{children}</div>
    </div>
  );
}
