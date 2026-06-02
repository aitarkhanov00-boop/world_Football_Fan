import { OnboardingGate } from "@/components/auth/OnboardingGate";
import { AppShell } from "@/components/layout/AppShell";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppShell>
      <OnboardingGate>{children}</OnboardingGate>
    </AppShell>
  );
}
