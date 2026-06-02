import { NextResponse } from "next/server";

import { getCountryByCode } from "@/data/countries";
import { getTeamById } from "@/data/national-teams";
import { mapProfileRow } from "@/lib/profile/map";
import { getProfileByTelegramId } from "@/lib/supabase/admin";
import { extractInitDataFromRequest } from "@/lib/telegram/auth-request";
import { validateTelegramInitData } from "@/lib/telegram/validate";
import type { ProfileResponse } from "@/types/onboarding";

export async function GET(request: Request) {
  try {
    const initDataRaw = extractInitDataFromRequest(request);
    if (!initDataRaw) {
      return NextResponse.json({ error: "Missing Telegram auth" }, { status: 401 });
    }

    const telegramUser = validateTelegramInitData(initDataRaw);
    const profile = await getProfileByTelegramId(telegramUser.id);

    if (!profile) {
      return NextResponse.json({
        onboarded: false,
        profile: null,
      } satisfies ProfileResponse);
    }

    if (
      !getCountryByCode(profile.country_code) ||
      !getTeamById(profile.favorite_team_id)
    ) {
      return NextResponse.json({
        onboarded: false,
        profile: null,
      } satisfies ProfileResponse);
    }

    return NextResponse.json({
      onboarded: true,
      profile: mapProfileRow(profile),
    } satisfies ProfileResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json({ error: message }, { status: 403 });
  }
}
