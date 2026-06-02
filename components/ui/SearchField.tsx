import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type SearchFieldProps = InputHTMLAttributes<HTMLInputElement>;

export function SearchField({ className, ...props }: SearchFieldProps) {
  return (
    <label
      className={cn(
        "flex h-11 items-center gap-2 rounded-xl border px-3",
        "border-[var(--color-border)] bg-[var(--color-surface-elevated)]",
        "focus-within:border-[var(--color-accent)] focus-within:ring-1 focus-within:ring-[var(--color-accent)]/40",
        className,
      )}
    >
      <Search className="h-4 w-4 shrink-0 text-[var(--color-muted)]" aria-hidden />
      <input
        type="search"
        className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--color-muted)]"
        {...props}
      />
    </label>
  );
}
