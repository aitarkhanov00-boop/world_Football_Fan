"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type SelectableOptionProps = {
  label: string;
  sublabel?: string;
  leading?: React.ReactNode;
  selected: boolean;
  onSelect: () => void;
};

export function SelectableOption({
  label,
  sublabel,
  leading,
  selected,
  onSelect,
}: SelectableOptionProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors",
        selected
          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 shadow-[0_0_0_1px_var(--color-accent)]"
          : "border-[var(--color-border)] bg-[var(--color-surface-elevated)] hover:border-[var(--color-primary)]/50",
      )}
    >
      {leading ? <span className="text-2xl leading-none">{leading}</span> : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{label}</span>
        {sublabel ? (
          <span className="block truncate text-xs text-[var(--color-muted)]">
            {sublabel}
          </span>
        ) : null}
      </span>
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
          selected
            ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[#0a1628]"
            : "border-[var(--color-border)] bg-transparent",
        )}
      >
        {selected ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
      </span>
    </motion.button>
  );
}
