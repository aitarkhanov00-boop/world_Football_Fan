"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { SelectableOption } from "@/components/onboarding/SelectableOption";
import { staggerContainer, staggerItem } from "@/components/onboarding/onboarding-motion";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { Text } from "@/components/ui/Text";
import {
  countries,
  regionLabels,
  type Country,
  type CountryRegion,
} from "@/data/countries";

type CountryStepProps = {
  selectedCode: string | null;
  onSelect: (code: string) => void;
  onBack: () => void;
  onContinue: () => void;
};

export function CountryStep({
  selectedCode,
  onSelect,
  onBack,
  onContinue,
}: CountryStepProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        c.code.toLowerCase().includes(normalized),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const map = new Map<string, Country[]>();
    for (const country of filtered) {
      const list = map.get(country.region) ?? [];
      list.push(country);
      map.set(country.region, list);
    }
    return map;
  }, [filtered]);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="space-y-1">
        <Text as="h2" variant="h2">
          Select your country
        </Text>
        <Text variant="caption">Where do you call home?</Text>
      </div>

      <SearchField
        placeholder="Search countries…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search countries"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="flex-1 space-y-5 overflow-y-auto pb-2"
      >
        {[...grouped.entries()].map(([region, list]) => (
          <section key={region}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
              {regionLabels[region as CountryRegion]}
            </p>
            <div className="space-y-2">
              {list.map((country) => (
                <motion.div key={country.code} variants={staggerItem}>
                  <SelectableOption
                    label={country.name}
                    sublabel={country.code}
                    leading={country.flag}
                    selected={selectedCode === country.code}
                    onSelect={() => onSelect(country.code)}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </motion.div>

      <div className="flex gap-3 pt-2">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          Back
        </Button>
        <Button
          className="flex-[2]"
          disabled={!selectedCode}
          onClick={onContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
