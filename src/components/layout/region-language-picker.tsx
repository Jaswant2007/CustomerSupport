"use client";

import * as React from "react";
import { Check, ChevronDown, Globe, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  COUNTRIES,
  SUGGESTED_COUNTRY_CODE,
  getVisibleLanguagesForCountry,
} from "@/lib/i18n/regions";
import { LOCALE_META, type SupportedLocale } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn } from "@/lib/utils";

export function RegionLanguagePicker({ className }: { className?: string }) {
  const { locale, setLocale, countryCode, setCountryCode, t } = useOrvexaStore();
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState<"country" | "language">("country");
  const [selectedCountry, setSelectedCountry] = React.useState(countryCode);
  const [query, setQuery] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setSelectedCountry(countryCode);
  }, [countryCode]);

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("keydown", onEsc);
    }
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const activeCountryObj =
    COUNTRIES.find((c) => c.code === selectedCountry) ?? COUNTRIES[0];

  const filteredCountries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      // Only show countries that have at least one visible language
      if (getVisibleLanguagesForCountry(c.code).length === 0) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.nativeName.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const visibleLanguages = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return getVisibleLanguagesForCountry(selectedCountry).filter((l) => {
      if (!q) return true;
      return (
        l.nativeName.toLowerCase().includes(q) ||
        l.englishName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
      );
    });
  }, [selectedCountry, query]);

  const activeMeta = LOCALE_META[locale];

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      <Button
        type="button"
        variant="outline"
        onClick={() => {
          setOpen((o) => !o);
          setStep("country");
          setQuery("");
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t.picker.buttonLabel}
        className="min-h-[44px] h-11 px-3 gap-2 text-xs font-medium"
      >
        <Globe className="h-4 w-4 text-primary shrink-0" />
        <span className="truncate max-w-[140px]">
          {activeCountryObj.name} · {activeMeta.nativeName}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
      </Button>

      {open && (
        <div
          role="dialog"
          aria-label={t.picker.buttonLabel}
          className="absolute right-0 mt-2 w-72 sm:w-80 rounded-lg border border-border bg-popover text-popover-foreground shadow-lg z-50 overflow-hidden"
        >
          {/* Step Tabs: Country -> Language */}
          <div className="grid grid-cols-2 border-b border-border bg-muted/40 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep("country");
                setQuery("");
              }}
              className={cn(
                "min-h-[44px] px-3 py-2 font-medium transition-colors cursor-pointer",
                step === "country"
                  ? "border-b-2 border-primary text-foreground bg-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              1. {t.picker.selectCountry}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("language");
                setQuery("");
              }}
              className={cn(
                "min-h-[44px] px-3 py-2 font-medium transition-colors cursor-pointer",
                step === "language"
                  ? "border-b-2 border-primary text-foreground bg-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              2. {t.picker.selectLanguage}
            </button>
          </div>

          {/* Search */}
          <div className="p-2.5 border-b border-border">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  step === "country"
                    ? t.picker.searchCountry
                    : t.picker.searchLanguage
                }
                className="min-h-[44px] h-11 pl-8 text-xs"
                autoFocus
              />
            </div>
          </div>

          {/* List */}
          <div className="max-h-64 overflow-y-auto divide-y divide-border/60">
            {step === "country" ? (
              filteredCountries.length === 0 ? (
                <p className="p-4 text-center text-xs text-muted-foreground">
                  {t.picker.noMatches}
                </p>
              ) : (
                filteredCountries.map((country) => {
                  const isSuggested = country.code === SUGGESTED_COUNTRY_CODE;
                  const isCurrent = country.code === selectedCountry;
                  return (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => {
                        setSelectedCountry(country.code);
                        setCountryCode(country.code);
                        setStep("language");
                        setQuery("");
                      }}
                      className="flex w-full min-h-[44px] items-center justify-between px-3.5 py-2.5 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {country.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {country.nativeName}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {isSuggested && (
                          <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {t.picker.suggested}
                          </span>
                        )}
                        {isCurrent && <Check className="h-3.5 w-3.5 text-primary" />}
                      </div>
                    </button>
                  );
                })
              )
            ) : visibleLanguages.length === 0 ? (
              <p className="p-4 text-center text-xs text-muted-foreground">
                {t.picker.noMatches}
              </p>
            ) : (
              visibleLanguages.map((lang) => {
                const isSelected = lang.code === locale;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setCountryCode(selectedCountry);
                      setLocale(lang.code as SupportedLocale);
                      setOpen(false);
                    }}
                    className="flex w-full min-h-[44px] items-center justify-between px-3.5 py-2.5 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {lang.nativeName}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {lang.englishName}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {lang.status === "beta" && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                          {t.picker.beta}
                        </span>
                      )}
                      {isSelected && <Check className="h-3.5 w-3.5 text-primary" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
