import { buildTelegramAuthHeader } from "@/lib/telegram/init-data";

export async function telegramFetch(
  input: RequestInfo | URL,
  init?: RequestInit & { initDataRaw?: string | null },
): Promise<Response> {
  const { initDataRaw, headers, ...rest } = init ?? {};
  const nextHeaders = new Headers(headers);

  if (initDataRaw) {
    nextHeaders.set("Authorization", buildTelegramAuthHeader(initDataRaw));
  }

  return fetch(input, { ...rest, headers: nextHeaders });
}
