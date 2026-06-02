"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { bottomNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t",
        "border-[var(--tg-theme-section-separator-color,var(--color-border))]",
        "bg-[var(--tg-theme-bg-color,var(--color-background))]/95 backdrop-blur-md",
        "pb-[var(--tg-viewport-safe-area-inset-bottom,env(safe-area-inset-bottom))]",
      )}
      style={{ height: "var(--bottom-nav-height)" }}
    >
      <ul className="mx-auto grid h-full max-w-lg grid-cols-4 px-2">
        {bottomNavItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                className={cn(
                  "relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors",
                  isActive
                    ? "text-[var(--tg-theme-link-color,var(--color-primary))]"
                    : "text-[var(--tg-theme-hint-color,var(--color-muted))]",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="bottom-nav-indicator"
                    className="absolute inset-x-2 top-1 h-8 rounded-xl bg-[var(--tg-theme-button-color,var(--color-primary))]/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                ) : null}
                <Icon className="relative z-10 h-5 w-5" aria-hidden />
                <span className="relative z-10">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
