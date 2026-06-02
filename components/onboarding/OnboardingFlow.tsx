"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

import { CompleteStep } from "@/components/onboarding/CompleteStep";
import { CountryStep } from "@/components/onboarding/CountryStep";
import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import { StepTransition } from "@/components/onboarding/StepTransition";
import { TeamStep } from "@/components/onboarding/TeamStep";
import { WelcomeStep } from "@/components/onboarding/WelcomeStep";
import { Spinner } from "@/components/ui/Spinner";
import { Text } from "@/components/ui/Text";
import { getTeamsForCountry } from "@/data/national-teams";
import { useOnboardingSubmit } from "@/hooks/useOnboardingSubmit";
import { useProfile } from "@/hooks/useProfile";
import { useTelegram } from "@/hooks/useTelegram";
import type {
  OnboardingFormState,
  OnboardingStep,
  ProfilePublic,
} from "@/types/onboarding";

const stepOrder: OnboardingStep[] = ["welcome", "country", "team", "complete"];

export function OnboardingFlow() {
  const router = useRouter();
  const { user, isTelegram, isReady } = useTelegram();
  const { isLoading: isProfileLoading, isOnboarded } = useProfile();
  const { submit, isSubmitting, error: submitError } = useOnboardingSubmit();

  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<OnboardingFormState>({
    countryCode: null,
    favoriteTeamId: null,
  });
  const [savedProfile, setSavedProfile] = useState<ProfilePublic | null>(null);

  const goTo = useCallback((next: OnboardingStep, dir: number) => {
    setDirection(dir);
    setStep(next);
  }, []);

  const handleCountrySelect = useCallback((countryCode: string) => {
    setForm((prev) => {
      const teamsForCountry = getTeamsForCountry(countryCode);
      const autoTeam =
        teamsForCountry.length === 1 ? teamsForCountry[0].id : prev.favoriteTeamId;

      return {
        countryCode,
        favoriteTeamId:
          autoTeam && teamsForCountry.some((t) => t.id === autoTeam)
            ? autoTeam
            : prev.favoriteTeamId &&
                teamsForCountry.some((t) => t.id === prev.favoriteTeamId)
              ? prev.favoriteTeamId
              : null,
      };
    });
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!form.countryCode || !form.favoriteTeamId) return;

    const result = await submit({
      countryCode: form.countryCode,
      favoriteTeamId: form.favoriteTeamId,
    });

    if (result?.profile) {
      setSavedProfile(result.profile);
      goTo("complete", 1);
    }
  }, [form.countryCode, form.favoriteTeamId, submit, goTo]);

  const content = useMemo(() => {
    switch (step) {
      case "welcome":
        return (
          <WelcomeStep
            user={user}
            isTelegram={isTelegram}
            onContinue={() => goTo("country", 1)}
          />
        );
      case "country":
        return (
          <CountryStep
            selectedCode={form.countryCode}
            onSelect={handleCountrySelect}
            onBack={() => goTo("welcome", -1)}
            onContinue={() => goTo("team", 1)}
          />
        );
      case "team":
        return (
          <TeamStep
            countryCode={form.countryCode}
            selectedTeamId={form.favoriteTeamId}
            onSelect={(favoriteTeamId) =>
              setForm((prev) => ({ ...prev, favoriteTeamId }))
            }
            onBack={() => goTo("country", -1)}
            onContinue={() => void handleSubmit()}
            isSubmitting={isSubmitting}
          />
        );
      case "complete":
        return savedProfile ? (
          <CompleteStep
            profile={savedProfile}
            onEnterApp={() => router.replace("/")}
          />
        ) : null;
      default:
        return null;
    }
  }, [
    step,
    user,
    isTelegram,
    form,
    savedProfile,
    isSubmitting,
    goTo,
    handleCountrySelect,
    handleSubmit,
    router,
  ]);

  if (!isReady || isProfileLoading) {
    return (
      <OnboardingShell>
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          <Spinner className="text-[var(--color-accent)]" />
          <Text variant="caption">Preparing your passport…</Text>
        </div>
      </OnboardingShell>
    );
  }

  if (isOnboarded && step !== "complete") {
    router.replace("/");
    return null;
  }

  return (
    <OnboardingShell>
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 pb-6 pt-[max(1rem,var(--tg-viewport-safe-area-inset-top,env(safe-area-inset-top)))]">
        <header className="mb-6 space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                FanPassport
              </p>
              <p className="text-sm text-[var(--color-muted)]">
                Step {stepOrder.indexOf(step) + 1} of {stepOrder.length}
              </p>
            </div>
          </div>
          <OnboardingProgress currentStep={step} />
        </header>

        <StepTransition stepKey={step} direction={direction}>
          {content}
        </StepTransition>

        {submitError ? (
          <p className="mt-3 text-center text-sm text-red-400" role="alert">
            {submitError}
          </p>
        ) : null}
      </div>
    </OnboardingShell>
  );
}
