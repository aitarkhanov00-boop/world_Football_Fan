import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const variants = {
  default:
    "bg-[var(--tg-theme-secondary-bg-color,var(--color-surface))] text-[var(--tg-theme-text-color,var(--color-foreground))]",
  accent:
    "bg-[var(--tg-theme-button-color,var(--color-primary))]/15 text-[var(--tg-theme-link-color,var(--color-primary))]",
} as const;

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
};

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
