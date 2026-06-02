"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type CardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  padding?: "none" | "sm" | "md";
};

const paddingClasses = {
  none: "",
  sm: "p-3",
  md: "p-4",
} as const;

export function Card({
  children,
  padding = "md",
  className,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "rounded-2xl border border-[var(--tg-theme-section-separator-color,var(--color-border))]",
        "bg-[var(--tg-theme-section-bg-color,var(--color-surface))]",
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
