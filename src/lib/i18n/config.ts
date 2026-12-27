export const SUPPORTED_LOCALES = ["en", "ta", "hi", "ur", "de", "fr"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export interface LocaleMeta {
  code: SupportedLocale;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
  script: "latin" | "tamil" | "devanagari" | "arabic";
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { code: "en", nativeName: "English", englishName: "English", dir: "ltr", script: "latin" },
  ta: { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", dir: "ltr", script: "tamil" },
  hi: { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr", script: "devanagari" },
  ur: { code: "ur", nativeName: "اردو", englishName: "Urdu", dir: "rtl", script: "arabic" },
  de: { code: "de", nativeName: "Deutsch", englishName: "German", dir: "ltr", script: "latin" },
  fr: { code: "fr", nativeName: "Français", englishName: "French", dir: "ltr", script: "latin" },
};

export const DEFAULT_LOCALE: SupportedLocale = "en";
export const LOCALE_STORAGE_KEY = "orvexa_locale";
export const COUNTRY_STORAGE_KEY = "orvexa_country";
export const LOCALE_COOKIE_NAME = "orvexa_locale";
export const COUNTRY_COOKIE_NAME = "orvexa_country";

export function validateLocale(input: unknown): SupportedLocale {
  if (typeof input !== "string") return DEFAULT_LOCALE;
  const normalized = input.toLowerCase().split("-")[0];
  return (SUPPORTED_LOCALES as readonly string[]).includes(normalized)
    ? (normalized as SupportedLocale)
    : DEFAULT_LOCALE;
}

export function isSupportedLocale(input: unknown): input is SupportedLocale {
  return (
    typeof input === "string" &&
    (SUPPORTED_LOCALES as readonly string[]).includes(input.toLowerCase())
  );
}
