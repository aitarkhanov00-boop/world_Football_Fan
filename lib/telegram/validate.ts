import { isValid, parse, validate } from "@telegram-apps/init-data-node";

import { assertTelegramBotEnv, env } from "@/config/env";

export type ValidatedTelegramUser = {
  id: number;
  firstName: string;
  lastName?: string;
  username?: string;
  photoUrl?: string;
  languageCode?: string;
};

export function validateTelegramInitData(initDataRaw: string): ValidatedTelegramUser {
  if (env.app.allowDevAuth && initDataRaw.startsWith("dev:")) {
    const id = Number(initDataRaw.slice(4));
    if (!Number.isFinite(id)) {
      throw new Error("Invalid dev auth payload");
    }
    return {
      id,
      firstName: "Dev",
      lastName: "Fan",
      username: "dev_fan",
    };
  }

  assertTelegramBotEnv();
  validate(initDataRaw, env.telegram.botToken, { expiresIn: 86400 });

  const parsed = parse(initDataRaw);
  const user = parsed.user;
  if (!user) {
    throw new Error("Telegram user not found in init data");
  }

  return {
    id: user.id,
    firstName: String(user.firstName),
    lastName: user.lastName ? String(user.lastName) : undefined,
    username: user.username ? String(user.username) : undefined,
    photoUrl: user.photoUrl ? String(user.photoUrl) : undefined,
    languageCode: user.languageCode ? String(user.languageCode) : undefined,
  };
}

export function isTelegramInitDataValid(initDataRaw: string): boolean {
  if (env.app.allowDevAuth && initDataRaw.startsWith("dev:")) {
    return Number.isFinite(Number(initDataRaw.slice(4)));
  }

  if (!env.telegram.botToken) {
    return false;
  }

  return isValid(initDataRaw, env.telegram.botToken, { expiresIn: 86400 });
}
