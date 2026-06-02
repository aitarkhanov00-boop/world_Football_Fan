import { createBrowserClient } from "@supabase/ssr";

import { assertSupabaseEnv, env } from "@/config/env";

export function createClient() {
  assertSupabaseEnv();
  return createBrowserClient(env.supabase.url, env.supabase.anonKey);
}
