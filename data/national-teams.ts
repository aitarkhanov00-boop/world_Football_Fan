export type NationalTeam = {
  id: string;
  name: string;
  shortName: string;
  countryCode: string;
  flag: string;
  confederation: Confederation;
  fifaRank?: number;
};

export type Confederation =
  | "UEFA"
  | "CONMEBOL"
  | "CONCACAF"
  | "CAF"
  | "AFC"
  | "OFC";

export const nationalTeams: NationalTeam[] = [
  { id: "argentina", name: "Argentina", shortName: "ARG", countryCode: "AR", flag: "🇦🇷", confederation: "CONMEBOL", fifaRank: 1 },
  { id: "france", name: "France", shortName: "FRA", countryCode: "FR", flag: "🇫🇷", confederation: "UEFA", fifaRank: 2 },
  { id: "spain", name: "Spain", shortName: "ESP", countryCode: "ES", flag: "🇪🇸", confederation: "UEFA", fifaRank: 3 },
  { id: "england", name: "England", shortName: "ENG", countryCode: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", confederation: "UEFA", fifaRank: 4 },
  { id: "brazil", name: "Brazil", shortName: "BRA", countryCode: "BR", flag: "🇧🇷", confederation: "CONMEBOL", fifaRank: 5 },
  { id: "portugal", name: "Portugal", shortName: "POR", countryCode: "PT", flag: "🇵🇹", confederation: "UEFA", fifaRank: 6 },
  { id: "netherlands", name: "Netherlands", shortName: "NED", countryCode: "NL", flag: "🇳🇱", confederation: "UEFA", fifaRank: 7 },
  { id: "belgium", name: "Belgium", shortName: "BEL", countryCode: "BE", flag: "🇧🇪", confederation: "UEFA", fifaRank: 8 },
  { id: "germany", name: "Germany", shortName: "GER", countryCode: "DE", flag: "🇩🇪", confederation: "UEFA", fifaRank: 9 },
  { id: "croatia", name: "Croatia", shortName: "CRO", countryCode: "HR", flag: "🇭🇷", confederation: "UEFA", fifaRank: 10 },
  { id: "italy", name: "Italy", shortName: "ITA", countryCode: "IT", flag: "🇮🇹", confederation: "UEFA", fifaRank: 11 },
  { id: "morocco", name: "Morocco", shortName: "MAR", countryCode: "MA", flag: "🇲🇦", confederation: "CAF", fifaRank: 12 },
  { id: "colombia", name: "Colombia", shortName: "COL", countryCode: "CO", flag: "🇨🇴", confederation: "CONMEBOL", fifaRank: 13 },
  { id: "uruguay", name: "Uruguay", shortName: "URU", countryCode: "UY", flag: "🇺🇾", confederation: "CONMEBOL", fifaRank: 14 },
  { id: "mexico", name: "Mexico", shortName: "MEX", countryCode: "MX", flag: "🇲🇽", confederation: "CONCACAF", fifaRank: 15 },
  { id: "usa", name: "United States", shortName: "USA", countryCode: "US", flag: "🇺🇸", confederation: "CONCACAF", fifaRank: 16 },
  { id: "japan", name: "Japan", shortName: "JPN", countryCode: "JP", flag: "🇯🇵", confederation: "AFC", fifaRank: 17 },
  { id: "senegal", name: "Senegal", shortName: "SEN", countryCode: "SN", flag: "🇸🇳", confederation: "CAF", fifaRank: 18 },
  { id: "switzerland", name: "Switzerland", shortName: "SUI", countryCode: "CH", flag: "🇨🇭", confederation: "UEFA", fifaRank: 19 },
  { id: "iran", name: "Iran", shortName: "IRN", countryCode: "IR", flag: "🇮🇷", confederation: "AFC", fifaRank: 20 },
  { id: "denmark", name: "Denmark", shortName: "DEN", countryCode: "DK", flag: "🇩🇰", confederation: "UEFA", fifaRank: 21 },
  { id: "south-korea", name: "South Korea", shortName: "KOR", countryCode: "KR", flag: "🇰🇷", confederation: "AFC", fifaRank: 22 },
  { id: "ecuador", name: "Ecuador", shortName: "ECU", countryCode: "EC", flag: "🇪🇨", confederation: "CONMEBOL", fifaRank: 23 },
  { id: "austria", name: "Austria", shortName: "AUT", countryCode: "AT", flag: "🇦🇹", confederation: "UEFA", fifaRank: 24 },
  { id: "turkey", name: "Turkey", shortName: "TUR", countryCode: "TR", flag: "🇹🇷", confederation: "UEFA", fifaRank: 25 },
  { id: "australia", name: "Australia", shortName: "AUS", countryCode: "AU", flag: "🇦🇺", confederation: "AFC", fifaRank: 26 },
  { id: "canada", name: "Canada", shortName: "CAN", countryCode: "CA", flag: "🇨🇦", confederation: "CONCACAF", fifaRank: 27 },
  { id: "ukraine", name: "Ukraine", shortName: "UKR", countryCode: "UA", flag: "🇺🇦", confederation: "UEFA", fifaRank: 28 },
  { id: "poland", name: "Poland", shortName: "POL", countryCode: "PL", flag: "🇵🇱", confederation: "UEFA", fifaRank: 29 },
  { id: "wales", name: "Wales", shortName: "WAL", countryCode: "WAL", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", confederation: "UEFA", fifaRank: 30 },
  { id: "serbia", name: "Serbia", shortName: "SRB", countryCode: "RS", flag: "🇷🇸", confederation: "UEFA", fifaRank: 31 },
  { id: "cameroon", name: "Cameroon", shortName: "CMR", countryCode: "CM", flag: "🇨🇲", confederation: "CAF", fifaRank: 32 },
  { id: "nigeria", name: "Nigeria", shortName: "NGA", countryCode: "NG", flag: "🇳🇬", confederation: "CAF", fifaRank: 33 },
  { id: "egypt", name: "Egypt", shortName: "EGY", countryCode: "EG", flag: "🇪🇬", confederation: "CAF", fifaRank: 34 },
  { id: "chile", name: "Chile", shortName: "CHI", countryCode: "CL", flag: "🇨🇱", confederation: "CONMEBOL", fifaRank: 35 },
  { id: "sweden", name: "Sweden", shortName: "SWE", countryCode: "SE", flag: "🇸🇪", confederation: "UEFA", fifaRank: 36 },
  { id: "czech-republic", name: "Czech Republic", shortName: "CZE", countryCode: "CZ", flag: "🇨🇿", confederation: "UEFA", fifaRank: 37 },
  { id: "norway", name: "Norway", shortName: "NOR", countryCode: "NO", flag: "🇳🇴", confederation: "UEFA", fifaRank: 38 },
  { id: "romania", name: "Romania", shortName: "ROU", countryCode: "RO", flag: "🇷🇴", confederation: "UEFA", fifaRank: 39 },
  { id: "ghana", name: "Ghana", shortName: "GHA", countryCode: "GH", flag: "🇬🇭", confederation: "CAF", fifaRank: 40 },
  { id: "greece", name: "Greece", shortName: "GRE", countryCode: "GR", flag: "🇬🇷", confederation: "UEFA", fifaRank: 41 },
  { id: "tunisia", name: "Tunisia", shortName: "TUN", countryCode: "TN", flag: "🇹🇳", confederation: "CAF", fifaRank: 42 },
  { id: "saudi-arabia", name: "Saudi Arabia", shortName: "KSA", countryCode: "SA", flag: "🇸🇦", confederation: "AFC", fifaRank: 43 },
  { id: "qatar", name: "Qatar", shortName: "QAT", countryCode: "QA", flag: "🇶🇦", confederation: "AFC", fifaRank: 44 },
  { id: "venezuela", name: "Venezuela", shortName: "VEN", countryCode: "VE", flag: "🇻🇪", confederation: "CONMEBOL", fifaRank: 45 },
  { id: "iceland", name: "Iceland", shortName: "ISL", countryCode: "IS", flag: "🇮🇸", confederation: "UEFA", fifaRank: 46 },
  { id: "honduras", name: "Honduras", shortName: "HON", countryCode: "HN", flag: "🇭🇳", confederation: "CONCACAF", fifaRank: 47 },
];

export const teamById = new Map(nationalTeams.map((t) => [t.id, t]));

export function getTeamById(id: string): NationalTeam | undefined {
  return teamById.get(id);
}

export function getTeamsForCountry(countryCode: string): NationalTeam[] {
  return nationalTeams.filter((t) => t.countryCode === countryCode);
}

export function sortTeamsWithCountryFirst(
  teams: NationalTeam[],
  countryCode: string | null,
): NationalTeam[] {
  if (!countryCode) {
    return [...teams].sort((a, b) => (a.fifaRank ?? 999) - (b.fifaRank ?? 999));
  }

  return [...teams].sort((a, b) => {
    const aMatch = a.countryCode === countryCode ? 0 : 1;
    const bMatch = b.countryCode === countryCode ? 0 : 1;
    if (aMatch !== bMatch) return aMatch - bMatch;
    return (a.fifaRank ?? 999) - (b.fifaRank ?? 999);
  });
}
