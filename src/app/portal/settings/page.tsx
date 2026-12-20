"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { SupportedLanguage } from "@/lib/types";

export default function CustomerProfileSettingsPage() {
  const { currentUser, uiLanguage, activeCompany, updateProfile, t } =
    useResolveStore();
  const [name, setName] = React.useState(
    currentUser.role === "customer" ? currentUser.name : "Marcus Vance"
  );
  const [email, setEmail] = React.useState(
    currentUser.role === "customer"
      ? currentUser.email
      : "marcus@client-org.example"
  );
  const [preferredLanguage, setPreferredLanguage] =
    React.useState<SupportedLanguage>(uiLanguage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, preferredLanguage });
  };

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t.nav.profileSettings}
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your contact details and preferred portal & reply language.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account & Language Preferences</CardTitle>
          <CardDescription>
            Changes apply immediately to your portal interface and new tickets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="cust-name" className="text-xs font-medium">
                Full Name
              </label>
              <Input
                id="cust-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cust-email" className="text-xs font-medium">
                Email Address
              </label>
              <Input
                id="cust-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cust-lang" className="text-xs font-medium">
                {t.portal.preferredLanguage}
              </label>
              <Select
                id="cust-lang"
                value={preferredLanguage}
                onChange={(e) =>
                  setPreferredLanguage(e.target.value as SupportedLanguage)
                }
              >
                {activeCompany.supportedLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </Select>
            </div>

            <Button type="submit" size="sm">
              Save Preferences
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
