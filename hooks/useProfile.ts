"use client";

import { useCallback, useEffect, useState } from "react";

import { useTelegram } from "@/hooks/useTelegram";
import { telegramFetch } from "@/lib/api/telegram-fetch";
import { getRawInitData } from "@/lib/telegram/init-data";
import type { ProfileResponse } from "@/types/onboarding";

type UseProfileResult = {
  isLoading: boolean;
  isOnboarded: boolean;
  profile: ProfileResponse["profile"];
  error: string | null;
  refresh: () => Promise<void>;
};

function resolveInitData(
  initDataRaw: string | null,
): string | null {
  if (initDataRaw) return initDataRaw;
  if (process.env.NEXT_PUBLIC_ALLOW_DEV_AUTH === "true") {
    return "dev:999001";
  }
  return null;
}

async function fetchProfile(
  initDataRaw: string,
): Promise<ProfileResponse> {
  const response = await telegramFetch("/api/profile", { initDataRaw });
  const data = (await response.json()) as ProfileResponse | { error: string };

  if (!response.ok) {
    throw new Error("error" in data ? data.error : "Failed to load profile");
  }

  return data as ProfileResponse;
}

export function useProfile(): UseProfileResult {
  const { initDataRaw, isReady } = useTelegram();
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [profile, setProfile] = useState<ProfileResponse["profile"]>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const auth = resolveInitData(initDataRaw ?? getRawInitData());
    if (!auth) {
      setIsLoading(false);
      setError("Telegram authentication required");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const profileData = await fetchProfile(auth);
      setIsOnboarded(profileData.onboarded);
      setProfile(profileData.profile);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load profile");
      setIsOnboarded(false);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, [initDataRaw]);

  useEffect(() => {
    if (!isReady) return;

    let cancelled = false;

    const load = async () => {
      const auth = resolveInitData(initDataRaw ?? getRawInitData());
      if (!auth) {
        if (!cancelled) {
          setIsLoading(false);
          setError("Telegram authentication required");
        }
        return;
      }

      try {
        const profileData = await fetchProfile(auth);
        if (!cancelled) {
          setIsOnboarded(profileData.onboarded);
          setProfile(profileData.profile);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load profile");
          setIsOnboarded(false);
          setProfile(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [isReady, initDataRaw]);

  return { isLoading, isOnboarded, profile, error, refresh };
}
