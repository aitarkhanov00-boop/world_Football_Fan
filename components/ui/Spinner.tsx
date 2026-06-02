"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type SpinnerProps = {
  className?: string;
  size?: "sm" | "md";
};

export function Spinner({ className, size = "md" }: SpinnerProps) {
  return (
    <motion.span
      role="status"
      aria-label="Loading"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      className={cn(
        "inline-block rounded-full border-2 border-current border-t-transparent",
        size === "sm" ? "h-4 w-4" : "h-6 w-6",
        className,
      )}
    />
  );
}
