import { createClient } from "@supabase/supabase-js";

import { assertSupabaseServiceEnv, env } from "@/config/env";
import type { ProfileInsert, ProfileRow } from "@/types/database";

export function createAdminClient() {
  assertSupabaseServiceEnv();

  return createClient(env.supabase.url, env.supabase.serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function upsertProfile(data: ProfileInsert): Promise<ProfileRow> {
  const supabase = createAdminClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .upsert(data, { onConflict: "telegram_id" })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return profile as ProfileRow;
}

export async function getProfileByTelegramId(
  telegramId: number,
): Promise<ProfileRow | null> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("telegram_id", telegramId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as ProfileRow | null;
}
