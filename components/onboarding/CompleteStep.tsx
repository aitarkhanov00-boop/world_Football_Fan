"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

import { staggerContainer, staggerItem } from "@/components/onboarding/onboarding-motion";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { getCountryByCode } from "@/data/countries";
import { getTeamById } from "@/data/national-teams";
import type { ProfilePublic } from "@/types/onboarding";

type CompleteStepProps = {
  profile: ProfilePublic;
  onEnterApp: () => void;
};

export function CompleteStep({ profile, onEnterApp }: CompleteStepProps) {
  const country = getCountryByCode(profile.countryCode);
  const team = getTeamById(profile.favoriteTeamId);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="flex flex-1 flex-col items-center justify-center gap-8 text-center"
    >
      <motion.div
        variants={staggerItem}
        className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-surface-elevated)]"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-[var(--color-primary)]/50"
        />
        <Trophy className="h-12 w-12 text-[var(--color-accent)]" aria-hidden />
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-2">
        <Text as="h2" variant="h1" className="text-3xl">
          Passport issued!
        </Text>
        <Text variant="caption" className="mx-auto max-w-xs text-base">
          You&apos;re officially registered as a fan of{" "}
          <span className="font-semibold text-[var(--color-accent)]">
            {team?.flag} {team?.name ?? "your team"}
          </span>{" "}
          from {country?.flag} {country?.name ?? "your country"}.
        </Text>
      </motion.div>

      <motion.div variants={staggerItem} className="w-full max-w-sm">
        <Button fullWidth size="lg" onClick={onEnterApp}>
          Enter FanPassport
        </Button>
      </motion.div>
    </motion.div>
  );
}
