import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: ReactNode;
  className?: string;
};

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-lg px-4 py-4",
        "pb-[calc(var(--bottom-nav-height)+var(--tg-viewport-safe-area-inset-bottom,0px)+1rem)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
