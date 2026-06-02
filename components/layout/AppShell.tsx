import type { ReactNode } from "react";

import { BottomNav } from "@/components/layout/BottomNav";
import { cn } from "@/lib/utils";

type AppShellProps = {
  children: ReactNode;
  className?: string;
};

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col",
        "bg-[var(--tg-theme-bg-color,var(--color-background))]",
        "text-[var(--tg-theme-text-color,var(--color-foreground))]",
        className,
      )}
    >
      <main className="flex flex-1 flex-col">{children}</main>
      <BottomNav />
    </div>
  );
}
