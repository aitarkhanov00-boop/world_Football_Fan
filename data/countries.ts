export type Country = {
  code: string;
  name: string;
  flag: string;
  region: CountryRegion;
};

export type CountryRegion =
  | "europe"
  | "south_america"
  | "north_america"
  | "africa"
  | "asia"
  | "oceania";

export const countries: Country[] = [
  { code: "AR", name: "Argentina", flag: "🇦🇷", region: "south_america" },
  { code: "AU", name: "Australia", flag: "🇦🇺", region: "oceania" },
  { code: "AT", name: "Austria", flag: "🇦🇹", region: "europe" },
  { code: "BE", name: "Belgium", flag: "🇧🇪", region: "europe" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", region: "south_america" },
  { code: "CM", name: "Cameroon", flag: "🇨🇲", region: "africa" },
  { code: "CA", name: "Canada", flag: "🇨🇦", region: "north_america" },
  { code: "CL", name: "Chile", flag: "🇨🇱", region: "south_america" },
  { code: "CO", name: "Colombia", flag: "🇨🇴", region: "south_america" },
  { code: "HR", name: "Croatia", flag: "🇭🇷", region: "europe" },
  { code: "CZ", name: "Czech Republic", flag: "🇨🇿", region: "europe" },
  { code: "DK", name: "Denmark", flag: "🇩🇰", region: "europe" },
  { code: "EC", name: "Ecuador", flag: "🇪🇨", region: "south_america" },
  { code: "EG", name: "Egypt", flag: "🇪🇬", region: "africa" },
  { code: "ENG", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", region: "europe" },
  { code: "FR", name: "France", flag: "🇫🇷", region: "europe" },
  { code: "DE", name: "Germany", flag: "🇩🇪", region: "europe" },
  { code: "GH", name: "Ghana", flag: "🇬🇭", region: "africa" },
  { code: "GR", name: "Greece", flag: "🇬🇷", region: "europe" },
  { code: "HN", name: "Honduras", flag: "🇭🇳", region: "north_america" },
  { code: "IS", name: "Iceland", flag: "🇮🇸", region: "europe" },
  { code: "IR", name: "Iran", flag: "🇮🇷", region: "asia" },
  { code: "IT", name: "Italy", flag: "🇮🇹", region: "europe" },
  { code: "JP", name: "Japan", flag: "🇯🇵", region: "asia" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", region: "asia" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", region: "north_america" },
  { code: "MA", name: "Morocco", flag: "🇲🇦", region: "africa" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", region: "europe" },
  { code: "NG", name: "Nigeria", flag: "🇳🇬", region: "africa" },
  { code: "NO", name: "Norway", flag: "🇳🇴", region: "europe" },
  { code: "PL", name: "Poland", flag: "🇵🇱", region: "europe" },
  { code: "PT", name: "Portugal", flag: "🇵🇹", region: "europe" },
  { code: "QA", name: "Qatar", flag: "🇶🇦", region: "asia" },
  { code: "RO", name: "Romania", flag: "🇷🇴", region: "europe" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", region: "asia" },
  { code: "SN", name: "Senegal", flag: "🇸🇳", region: "africa" },
  { code: "RS", name: "Serbia", flag: "🇷🇸", region: "europe" },
  { code: "ES", name: "Spain", flag: "🇪🇸", region: "europe" },
  { code: "SE", name: "Sweden", flag: "🇸🇪", region: "europe" },
  { code: "CH", name: "Switzerland", flag: "🇨🇭", region: "europe" },
  { code: "TN", name: "Tunisia", flag: "🇹🇳", region: "africa" },
  { code: "TR", name: "Turkey", flag: "🇹🇷", region: "europe" },
  { code: "UA", name: "Ukraine", flag: "🇺🇦", region: "europe" },
  { code: "US", name: "United States", flag: "🇺🇸", region: "north_america" },
  { code: "UY", name: "Uruguay", flag: "🇺🇾", region: "south_america" },
  { code: "VE", name: "Venezuela", flag: "🇻🇪", region: "south_america" },
  { code: "WAL", name: "Wales", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", region: "europe" },
];

export const countryByCode = new Map(countries.map((c) => [c.code, c]));

export function getCountryByCode(code: string): Country | undefined {
  return countryByCode.get(code);
}

export const regionLabels: Record<CountryRegion, string> = {
  europe: "Europe",
  south_america: "South America",
  north_america: "North America",
  africa: "Africa",
  asia: "Asia",
  oceania: "Oceania",
};
