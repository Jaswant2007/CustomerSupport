"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LanguageSelector } from "@/components/layout/language-selector";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function CustomerProfileSettingsPage() {
  const { currentUser, locale, updateProfile, t } = useOrvexaStore();
  const [name, setName] = React.useState(currentUser?.name ?? "");
  const [email, setEmail] = React.useState(currentUser?.email ?? "");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, preferredLanguage: locale });
  };

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{t.nav.profileSettings}</h1>
        <p className="text-sm text-muted-foreground">{t.settings.subtitle}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.portal.preferredLangLabel}</CardTitle>
        </CardHeader>
        <CardContent>
          <LanguageSelector />
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium">{t.auth.fullNameLabel}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium">{t.auth.emailLabel}</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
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
