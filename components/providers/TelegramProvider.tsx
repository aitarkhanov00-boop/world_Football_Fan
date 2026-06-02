"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";

import {
  checkIsTelegramMiniApp,
  getTelegramLaunchParams,
  initTelegramSdk,
} from "@/lib/telegram/client";
import { getRawInitData } from "@/lib/telegram/init-data";
import type { TelegramContextValue } from "@/types/app";

const TelegramContext = createContext<TelegramContextValue>({
  isReady: false,
  isTelegram: false,
  launchParams: null,
  initDataRaw: null,
  user: null,
});

export function useTelegram() {
  return useContext(TelegramContext);
}

type TelegramProviderProps = {
  children: ReactNode;
};

export function TelegramProvider({ children }: TelegramProviderProps) {
  const isTelegram = useMemo(() => checkIsTelegramMiniApp(), []);
  const launchParams = useMemo(() => getTelegramLaunchParams(), []);
  const initDataRaw = useMemo(() => getRawInitData(), []);

  useEffect(() => {
    const { cleanup } = initTelegramSdk();
    return cleanup;
  }, []);

  const contextValue = useMemo<TelegramContextValue>(
    () => ({
      isReady: true,
      isTelegram,
      launchParams,
      initDataRaw,
      user: launchParams?.tgWebAppData?.user ?? null,
    }),
    [isTelegram, launchParams, initDataRaw],
  );

  return (
    <TelegramContext.Provider value={contextValue}>
      {children}
    </TelegramContext.Provider>
  );
}
