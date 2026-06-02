import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Onboarding · FanPassport",
  description: "Set up your FanPassport profile",
};

export default function OnboardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
