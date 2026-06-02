import {
  bindMiniAppCssVars,
  bindThemeParamsCssVars,
  bindViewportCssVars,
  init,
  isTMA,
  miniAppReady,
  mountMiniApp,
  mountThemeParams,
  mountViewport,
  retrieveLaunchParams,
} from "@telegram-apps/sdk";

export type TelegramInitResult = {
  isTelegram: boolean;
  cleanup: VoidFunction;
};

export function checkIsTelegramMiniApp(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return isTMA();
  } catch {
    return false;
  }
}

export function getTelegramLaunchParams() {
  try {
    return retrieveLaunchParams();
  } catch {
    return null;
  }
}

export function initTelegramSdk(): TelegramInitResult {
  const isTelegram = checkIsTelegramMiniApp();

  if (!isTelegram) {
    return { isTelegram: false, cleanup: () => undefined };
  }

  const cleanupInit = init({ acceptCustomStyles: true });

  mountMiniApp();
  mountThemeParams();
  mountViewport();

  bindMiniAppCssVars();
  bindThemeParamsCssVars();
  bindViewportCssVars();

  miniAppReady();

  return {
    isTelegram: true,
    cleanup: () => {
      cleanupInit();
    },
  };
}
