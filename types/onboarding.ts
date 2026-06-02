export type OnboardingStep = "welcome" | "country" | "team" | "complete";

export type OnboardingFormState = {
  countryCode: string | null;
  favoriteTeamId: string | null;
};

export type OnboardingSubmitPayload = {
  countryCode: string;
  favoriteTeamId: string;
};

export type ProfileResponse = {
  onboarded: boolean;
  profile: ProfilePublic | null;
};

export type ProfilePublic = {
  id: string;
  telegramId: number;
  username: string | null;
  firstName: string | null;
  lastName: string | null;
  photoUrl: string | null;
  countryCode: string;
  favoriteTeamId: string;
  onboardedAt: string;
};

export type OnboardingApiError = {
  error: string;
};
