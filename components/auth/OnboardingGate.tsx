"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { Spinner } from "@/components/ui/Spinner";
import { useProfile } from "@/hooks/useProfile";

type OnboardingGateProps = {
  children: ReactNode;
};

export function OnboardingGate({ children }: OnboardingGateProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoading, isOnboarded, error } = useProfile();

  useEffect(() => {
    if (isLoading || isOnboarded) return;
    if (pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [isLoading, isOnboarded, pathname, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-[50dvh] flex-1 flex-col items-center justify-center gap-3">
        <Spinner className="text-[var(--color-accent)]" />
      </div>
    );
  }

  if (!isOnboarded) {
    return (
      <div className="flex min-h-[50dvh] flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <Spinner className="text-[var(--color-accent)]" />
        {error ? (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return children;
}
