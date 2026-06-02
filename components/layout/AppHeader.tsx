import type { ReactNode } from "react";

import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/utils";

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
};

export function AppHeader({
  title,
  subtitle,
  action,
  className,
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-[var(--tg-theme-section-separator-color,var(--color-border))]",
        "bg-[var(--tg-theme-bg-color,var(--color-background))]/95 backdrop-blur-sm",
        "pt-[var(--tg-viewport-safe-area-inset-top,env(safe-area-inset-top))]",
        className,
      )}
    >
      <div className="mx-auto flex max-w-lg items-start justify-between gap-3 px-4 py-3">
        <div className="min-w-0 flex-1">
          <Text as="h1" variant="h2" className="truncate">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" className="mt-0.5 truncate">
              {subtitle}
            </Text>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </header>
  );
}
