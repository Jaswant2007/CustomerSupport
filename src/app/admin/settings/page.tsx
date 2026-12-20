"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LanguageSelector } from "@/components/layout/language-selector";
import { LOCALE_META, SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function AdminSettingsPage() {
  const { activeCompany, updateCompanySettings, t } = useOrvexaStore();
  const [defaultLang, setDefaultLang] = React.useState<SupportedLocale>(
    activeCompany.defaultLanguage
  );
  const [aiInstructions, setAiInstructions] = React.useState(
    activeCompany.aiInstructions
  );

  React.useEffect(() => {
    setDefaultLang(activeCompany.defaultLanguage);
    setAiInstructions(activeCompany.aiInstructions);
  }, [activeCompany.id, activeCompany.defaultLanguage, activeCompany.aiInstructions]);

  const toggleLanguage = (code: SupportedLocale) => {
    const exists = activeCompany.supportedLanguages.includes(code);
    const next = exists
      ? activeCompany.supportedLanguages.filter((l) => l !== code)
      : [...activeCompany.supportedLanguages, code];
    if (next.length === 0) return;
    updateCompanySettings({ supportedLanguages: next });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanySettings({ defaultLanguage: defaultLang, aiInstructions });
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          {t.settings.title} — {activeCompany.name}
        </h1>
        <p className="text-sm text-muted-foreground">{t.settings.subtitle}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.settings.userLang}</CardTitle>
        </CardHeader>
        <CardContent>
          <LanguageSelector />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{activeCompany.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="space-y-1.5 max-w-xs">
              <label className="text-xs font-medium">{t.settings.companyDefaultLang}</label>
              <Select
                value={defaultLang}
                onChange={(e) => setDefaultLang(e.target.value as SupportedLocale)}
              >
                {activeCompany.supportedLanguages.map((code) => (
                  <option key={code} value={code}>
                    {LOCALE_META[code].nativeName} ({LOCALE_META[code].englishName})
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-medium block">{t.settings.supportedLangs}</span>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_LOCALES.map((code) => {
                  const enabled = activeCompany.supportedLanguages.includes(code);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => toggleLanguage(code)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        enabled
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      {LOCALE_META[code].nativeName} ({LOCALE_META[code].englishName})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium">{t.settings.aiInstructions}</label>
              <Textarea
                value={aiInstructions}
                onChange={(e) => setAiInstructions(e.target.value)}
                rows={3}
              />
            </div>

            <Button type="submit" size="sm">
              {t.common.save}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
