"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { SelectableOption } from "@/components/onboarding/SelectableOption";
import { staggerContainer, staggerItem } from "@/components/onboarding/onboarding-motion";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { Text } from "@/components/ui/Text";
import { getCountryByCode } from "@/data/countries";
import {
  nationalTeams,
  sortTeamsWithCountryFirst,
} from "@/data/national-teams";

type TeamStepProps = {
  countryCode: string | null;
  selectedTeamId: string | null;
  onSelect: (teamId: string) => void;
  onBack: () => void;
  onContinue: () => void;
  isSubmitting?: boolean;
};

export function TeamStep({
  countryCode,
  selectedTeamId,
  onSelect,
  onBack,
  onContinue,
  isSubmitting = false,
}: TeamStepProps) {
  const [query, setQuery] = useState("");
  const country = countryCode ? getCountryByCode(countryCode) : null;

  const teams = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const base = sortTeamsWithCountryFirst(nationalTeams, countryCode);
    if (!normalized) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(normalized) ||
        t.shortName.toLowerCase().includes(normalized),
    );
  }, [query, countryCode]);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="space-y-1">
        <Text as="h2" variant="h2">
          Pick your national team
        </Text>
        <Text variant="caption">
          {country
            ? `${country.flag} Teams near ${country.name} appear first`
            : "Choose the nation you support on the pitch"}
        </Text>
      </div>

      <SearchField
        placeholder="Search teams…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search national teams"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="flex-1 space-y-2 overflow-y-auto pb-2"
      >
        {teams.map((team) => (
          <motion.div key={team.id} variants={staggerItem}>
            <SelectableOption
              label={team.name}
              sublabel={`${team.shortName} · ${team.confederation}${team.fifaRank ? ` · #${team.fifaRank}` : ""}`}
              leading={team.flag}
              selected={selectedTeamId === team.id}
              onSelect={() => onSelect(team.id)}
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="flex gap-3 pt-2">
        <Button variant="secondary" className="flex-1" onClick={onBack} disabled={isSubmitting}>
          Back
        </Button>
        <Button
          className="flex-[2] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-pitch)]"
          disabled={!selectedTeamId}
          isLoading={isSubmitting}
          onClick={onContinue}
        >
          Create passport
        </Button>
      </div>
    </div>
  );
}
