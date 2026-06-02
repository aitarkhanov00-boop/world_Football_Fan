import { retrieveRawInitData } from "@telegram-apps/sdk";

export function getRawInitData(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return retrieveRawInitData() ?? null;
  } catch {
    return null;
  }
}

export const TELEGRAM_AUTH_HEADER = "authorization";

export function buildTelegramAuthHeader(initDataRaw: string): string {
  return `tma ${initDataRaw}`;
}
