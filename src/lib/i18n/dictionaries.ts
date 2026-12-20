import en from "../../../messages/en.json";
import ta from "../../../messages/ta.json";
import hi from "../../../messages/hi.json";
import de from "../../../messages/de.json";
import fr from "../../../messages/fr.json";
import { validateLocale, type SupportedLocale } from "@/lib/i18n/config";

export type Messages = typeof en;

const DICTIONARIES: Record<SupportedLocale, Messages> = {
  en,
  ta,
  hi,
  de,
  fr,
};

export function getMessages(locale: SupportedLocale | string): Messages {
  const valid = validateLocale(locale);
  return DICTIONARIES[valid];
}
