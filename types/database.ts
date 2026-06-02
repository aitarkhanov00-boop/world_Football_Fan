export type ProfileRow = {
  id: string;
  telegram_id: number;
  username: string | null;
  first_name: string | null;
  last_name: string | null;
  photo_url: string | null;
  language_code: string | null;
  country_code: string;
  favorite_team_id: string;
  onboarded_at: string;
  created_at: string;
  updated_at: string;
};

export type ProfileInsert = Pick<
  ProfileRow,
  | "telegram_id"
  | "username"
  | "first_name"
  | "last_name"
  | "photo_url"
  | "language_code"
  | "country_code"
  | "favorite_team_id"
>;

export type ProfileUpdate = Partial<
  Pick<ProfileRow, "country_code" | "favorite_team_id" | "username" | "photo_url">
>;
