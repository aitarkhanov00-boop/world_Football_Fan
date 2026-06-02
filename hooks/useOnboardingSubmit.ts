"use client";

import { useCallback, useState } from "react";

import { useTelegram } from "@/hooks/useTelegram";
import { telegramFetch } from "@/lib/api/telegram-fetch";
import { getRawInitData } from "@/lib/telegram/init-data";
import type {
  OnboardingSubmitPayload,
  ProfileResponse,
} from "@/types/onboarding";

type SubmitResult = {
  success: boolean;
  profile: ProfileResponse["profile"];
};

export function useOnboardingSubmit() {
  const { initDataRaw } = useTelegram();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (payload: OnboardingSubmitPayload): Promise<SubmitResult | null> => {
      const auth =
        initDataRaw ??
        getRawInitData() ??
        (process.env.NEXT_PUBLIC_ALLOW_DEV_AUTH === "true" ? "dev:999001" : null);

      if (!auth) {
        setError("Telegram authentication required");
        return null;
      }

      setIsSubmitting(true);
      setError(null);

      try {
        const response = await telegramFetch("/api/onboarding", {
          method: "POST",
          initDataRaw: auth,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = (await response.json()) as ProfileResponse | { error: string };

        if (!response.ok) {
          throw new Error("error" in data ? data.error : "Failed to save profile");
        }

        const result = data as ProfileResponse;
        return { success: true, profile: result.profile };
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save profile");
        return null;
      } finally {
        setIsSubmitting(false);
      }
    },
    [initDataRaw],
  );

  return { submit, isSubmitting, error };
}
