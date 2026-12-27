import regionsData from "../../../data/regions.json";

export type LanguageStatus = "reviewed" | "beta" | "unavailable";

export interface RegionLanguage {
  code: string;
  nativeName: string;
  englishName: string;
  status: LanguageStatus;
  dir: "ltr" | "rtl";
  script: string;
}

export interface RegionCountry {
  code: string;
  name: string;
  nativeName: string;
  languages: RegionLanguage[];
}

export const SUGGESTED_COUNTRY_CODE: string = regionsData.suggestedCountry;
export const COUNTRIES: RegionCountry[] = regionsData.countries as RegionCountry[];

/**
 * Return only visible languages (reviewed or beta); hide unavailable.
 */
export function getVisibleLanguagesForCountry(countryCode: string): RegionLanguage[] {
  const country = COUNTRIES.find((c) => c.code === countryCode);
  if (!country) return [];
  return country.languages.filter((l) => l.status !== "unavailable");
}

export function getAllVisibleLanguages(): RegionLanguage[] {
  const seen = new Set<string>();
  const result: RegionLanguage[] = [];
  for (const country of COUNTRIES) {
    for (const lang of country.languages) {
      if (lang.status !== "unavailable" && !seen.has(lang.code)) {
        seen.add(lang.code);
        result.push(lang);
      }
    }
  }
  return result;
}

export function findCountryForLanguage(langCode: string): string {
  const found = COUNTRIES.find((c) =>
    c.languages.some((l) => l.code === langCode && l.status !== "unavailable")
  );
  return found?.code ?? SUGGESTED_COUNTRY_CODE;
}
