import en from "../../../messages/en.json";
import ta from "../../../messages/ta.json";
import hi from "../../../messages/hi.json";
import ur from "../../../messages/ur.json";
import de from "../../../messages/de.json";
import fr from "../../../messages/fr.json";
import { validateLocale, type SupportedLocale } from "@/lib/i18n/config";

export type Messages = typeof en;

function mergeWithFallback<T extends Record<string, unknown>>(
  base: T,
  override: Record<string, unknown>
): T {
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(base)) {
    const baseVal = base[key];
    const ovVal = override[key];
    if (
      baseVal &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal) &&
      ovVal &&
      typeof ovVal === "object" &&
      !Array.isArray(ovVal)
    ) {
      result[key] = mergeWithFallback(
        baseVal as Record<string, unknown>,
        ovVal as Record<string, unknown>
      );
    } else if (ovVal !== undefined) {
      result[key] = ovVal;
    }
  }
  return result as T;
}

const RAW_DICTIONARIES: Record<SupportedLocale, Record<string, unknown>> = {
  en: en as unknown as Record<string, unknown>,
  ta: ta as unknown as Record<string, unknown>,
  hi: hi as unknown as Record<string, unknown>,
  ur: ur as unknown as Record<string, unknown>,
  de: de as unknown as Record<string, unknown>,
  fr: fr as unknown as Record<string, unknown>,
};

export function getMessages(locale: SupportedLocale | string): Messages {
  const valid = validateLocale(locale);
  if (valid === "en") return en;
  return mergeWithFallback(en, RAW_DICTIONARIES[valid]);
}
