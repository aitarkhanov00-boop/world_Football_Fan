import { NextResponse } from "next/server";

import { getCountryByCode } from "@/data/countries";
import { getTeamById } from "@/data/national-teams";
import { mapProfileRow } from "@/lib/profile/map";
import { upsertProfile } from "@/lib/supabase/admin";
import { extractInitDataFromRequest } from "@/lib/telegram/auth-request";
import { validateTelegramInitData } from "@/lib/telegram/validate";
import type { OnboardingSubmitPayload, ProfileResponse } from "@/types/onboarding";

function parseBody(body: unknown): OnboardingSubmitPayload | null {
  if (!body || typeof body !== "object") return null;
  const { countryCode, favoriteTeamId } = body as Record<string, unknown>;
  if (typeof countryCode !== "string" || typeof favoriteTeamId !== "string") {
    return null;
  }
  return { countryCode, favoriteTeamId };
}

export async function POST(request: Request) {
  try {
    const initDataRaw = extractInitDataFromRequest(request);
    if (!initDataRaw) {
      return NextResponse.json({ error: "Missing Telegram auth" }, { status: 401 });
    }

    const body = parseBody(await request.json());
    if (!body) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const country = getCountryByCode(body.countryCode);
    const team = getTeamById(body.favoriteTeamId);

    if (!country) {
      return NextResponse.json({ error: "Invalid country" }, { status: 400 });
    }

    if (!team) {
      return NextResponse.json({ error: "Invalid national team" }, { status: 400 });
    }

    const telegramUser = validateTelegramInitData(initDataRaw);

    const profile = await upsertProfile({
      telegram_id: telegramUser.id,
      username: telegramUser.username ?? null,
      first_name: telegramUser.firstName,
      last_name: telegramUser.lastName ?? null,
      photo_url: telegramUser.photoUrl ?? null,
      language_code: telegramUser.languageCode ?? null,
      country_code: body.countryCode,
      favorite_team_id: body.favoriteTeamId,
    });

    return NextResponse.json({
      onboarded: true,
      profile: mapProfileRow(profile),
    } satisfies ProfileResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save profile";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
