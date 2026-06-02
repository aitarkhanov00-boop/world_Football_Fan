"use client";

import type { ReactNode } from "react";

import { TelegramProvider } from "@/components/providers/TelegramProvider";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return <TelegramProvider>{children}</TelegramProvider>;
}
