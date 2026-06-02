import type { ProfileRow } from "@/types/database";
import type { ProfilePublic } from "@/types/onboarding";

export function mapProfileRow(row: ProfileRow): ProfilePublic {
  return {
    id: row.id,
    telegramId: row.telegram_id,
    username: row.username,
    firstName: row.first_name,
    lastName: row.last_name,
    photoUrl: row.photo_url,
    countryCode: row.country_code,
    favoriteTeamId: row.favorite_team_id,
    onboardedAt: row.onboarded_at,
  };
}
