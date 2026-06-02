"use client";

import { motion } from "framer-motion";

import type { OnboardingStep } from "@/types/onboarding";
import { cn } from "@/lib/utils";

const steps: OnboardingStep[] = ["welcome", "country", "team", "complete"];

type OnboardingProgressProps = {
  currentStep: OnboardingStep;
};

export function OnboardingProgress({ currentStep }: OnboardingProgressProps) {
  const currentIndex = steps.indexOf(currentStep);

  return (
    <div className="flex items-center gap-2 px-1" aria-label="Onboarding progress">
      {steps.map((step, index) => {
        const isActive = index <= currentIndex;
        return (
          <div key={step} className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--color-border)]">
            <motion.div
              className={cn(
                "h-full rounded-full",
                isActive
                  ? "bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
                  : "bg-transparent",
              )}
              initial={{ width: "0%" }}
              animate={{ width: isActive ? "100%" : "0%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        );
      })}
    </div>
  );
}
