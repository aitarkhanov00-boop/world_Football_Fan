import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const variants = {
  h1: "text-2xl font-bold tracking-tight",
  h2: "text-xl font-semibold tracking-tight",
  h3: "text-lg font-semibold",
  body: "text-base",
  caption: "text-sm text-[var(--tg-theme-hint-color,var(--color-muted))]",
  label: "text-xs font-medium uppercase tracking-wide",
} as const;

type TextVariant = keyof typeof variants;

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "h1" | "h2" | "h3";
  variant?: TextVariant;
};

export function Text({
  as: Component = "p",
  variant = "body",
  className,
  ...props
}: TextProps) {
  return (
    <Component className={cn(variants[variant], className)} {...props} />
  );
}
