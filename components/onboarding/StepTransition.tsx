"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

import { onboardingEase, stepVariants } from "@/components/onboarding/onboarding-motion";

type StepTransitionProps = {
  stepKey: string;
  direction: number;
  children: ReactNode;
};

export function StepTransition({
  stepKey,
  direction,
  children,
}: StepTransitionProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
        custom={direction}
        variants={stepVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.35, ease: onboardingEase }}
        className="flex flex-1 flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
