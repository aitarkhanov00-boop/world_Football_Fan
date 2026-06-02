import type { LaunchParams, User } from "@telegram-apps/sdk";

export type TelegramContextValue = {
  isReady: boolean;
  isTelegram: boolean;
  launchParams: LaunchParams | null;
  initDataRaw: string | null;
  user: User | null;
};

export type AppPageProps = {
  params?: Promise<Record<string, string>>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};
