function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optionalEnv(value: string | undefined): string | undefined {
  return value?.trim() || undefined;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;

export const env = {
  supabase: {
    url: supabaseUrl ?? "",
    anonKey: supabaseAnonKey ?? "",
    serviceRoleKey: supabaseServiceRoleKey ?? "",
  },
  app: {
    url: optionalEnv(process.env.NEXT_PUBLIC_APP_URL) ?? "http://localhost:3000",
    name: optionalEnv(process.env.NEXT_PUBLIC_APP_NAME) ?? "FanPassport",
    allowDevAuth: process.env.NEXT_PUBLIC_ALLOW_DEV_AUTH === "true",
  },
  telegram: {
    botUsername: optionalEnv(process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME),
    botToken: telegramBotToken ?? "",
  },
} as const;

export function assertSupabaseEnv(): void {
  requireEnv("NEXT_PUBLIC_SUPABASE_URL", supabaseUrl);
  requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", supabaseAnonKey);
}

export function assertSupabaseServiceEnv(): void {
  assertSupabaseEnv();
  requireEnv("SUPABASE_SERVICE_ROLE_KEY", supabaseServiceRoleKey);
}

export function assertTelegramBotEnv(): void {
  requireEnv("TELEGRAM_BOT_TOKEN", telegramBotToken);
}

export type Env = typeof env;
