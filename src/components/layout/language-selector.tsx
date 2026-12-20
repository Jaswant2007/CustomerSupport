"use client";

import { Globe } from "lucide-react";
import { Select } from "@/components/ui/select";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  className?: string;
  availableLocales?: readonly SupportedLocale[];
  value?: SupportedLocale;
  onChange?: (locale: SupportedLocale) => void;
  ariaLabel?: string;
}

export function LanguageSelector({
  className,
  availableLocales = SUPPORTED_LOCALES,
  value,
  onChange,
  ariaLabel = "Select language",
}: LanguageSelectorProps) {
  const { locale, setLocale } = useOrvexaStore();
  const activeValue = value ?? locale;

  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <Globe className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
      <Select
        aria-label={ariaLabel}
        value={activeValue}
        onChange={(e) => {
          const next = e.target.value as SupportedLocale;
          if (onChange) onChange(next);
          else setLocale(next);
        }}
        className="h-8 w-auto min-w-[116px] text-xs"
      >
        {availableLocales.map((code) => {
          const meta = LOCALE_META[code];
          return (
            <option key={code} value={code}>
              {meta.nativeName} ({meta.englishName})
            </option>
          );
        })}
      </Select>
    </div>
  );
}
