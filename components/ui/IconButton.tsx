"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type IconButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: ReactNode;
  label: string;
  size?: "sm" | "md";
};

export function IconButton({
  children,
  label,
  size = "md",
  className,
  ...props
}: IconButtonProps) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "inline-flex items-center justify-center rounded-full",
        "bg-[var(--tg-theme-secondary-bg-color,var(--color-surface))]",
        "text-[var(--tg-theme-text-color,var(--color-foreground))]",
        size === "sm" ? "h-9 w-9" : "h-11 w-11",
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
