"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

import { staggerContainer, staggerItem } from "@/components/onboarding/onboarding-motion";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import type { User } from "@telegram-apps/sdk";

type WelcomeStepProps = {
  user: User | null;
  isTelegram: boolean;
  onContinue: () => void;
};

export function WelcomeStep({ user, isTelegram, onContinue }: WelcomeStepProps) {
  const displayName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(" ")
    : "Fan";

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="flex flex-1 flex-col justify-between gap-8"
    >
      <div className="space-y-6">
        <motion.div variants={staggerItem} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)]">
          <Shield className="h-3.5 w-3.5" aria-hidden />
          Official Fan Passport
        </motion.div>

        <motion.div variants={staggerItem} className="space-y-2">
          <Text as="h1" variant="h1" className="text-3xl leading-tight">
            Welcome,
            <span className="block bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
              {displayName}
            </span>
          </Text>
          <Text variant="caption" className="max-w-sm text-base leading-relaxed">
            Connect via Telegram, pick your country, and claim your national team
            allegiance.
          </Text>
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]/80 p-4 backdrop-blur-sm"
        >
          <Avatar
            src={user?.photo_url}
            alt={displayName}
            fallback={displayName}
            size="lg"
          />
          <div className="min-w-0">
            <p className="truncate font-semibold">{displayName}</p>
            <p className="truncate text-sm text-[var(--color-muted)]">
              {isTelegram
                ? user?.username
                  ? `@${user.username}`
                  : "Telegram authenticated"
                : "Development mode"}
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div variants={staggerItem}>
        <Button fullWidth size="lg" onClick={onContinue}>
          Start onboarding
        </Button>
      </motion.div>
    </motion.div>
  );
}
