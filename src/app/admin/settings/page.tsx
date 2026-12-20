"use client";

import * as React from "react";
import { BookOpen, Globe, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

const ALL_LANGUAGES: SupportedLanguage[] = ["en", "es", "fr", "de"];

export default function AdminSettingsPage() {
  const { activeCompany, updateCompanySettings } = useResolveStore();
  const [companyName, setCompanyName] = React.useState(activeCompany.name);
  const [defaultLang, setDefaultLang] = React.useState<SupportedLanguage>(
    activeCompany.defaultLanguage
  );
  const [newTerm, setNewTerm] = React.useState("");
  const [newNote, setNewNote] = React.useState("");

  React.useEffect(() => {
    setCompanyName(activeCompany.name);
    setDefaultLang(activeCompany.defaultLanguage);
  }, [activeCompany.id, activeCompany.name, activeCompany.defaultLanguage]);

  const toggleLanguage = (lang: SupportedLanguage) => {
    const exists = activeCompany.supportedLanguages.includes(lang);
    const next = exists
      ? activeCompany.supportedLanguages.filter((l) => l !== lang)
      : [...activeCompany.supportedLanguages, lang];
    if (next.length === 0) return;
    updateCompanySettings({ supportedLanguages: next });
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanySettings({
      name: companyName.trim() || activeCompany.name,
      defaultLanguage: defaultLang,
    });
  };

  const handleAddGlossary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTerm.trim()) return;
    updateCompanySettings({
      glossaryTerms: [
        ...activeCompany.glossaryTerms,
        {
          term: newTerm.trim(),
          note: newNote.trim() || "Approved company term",
        },
      ],
    });
    setNewTerm("");
    setNewNote("");
  };

  const handleRemoveGlossary = (term: string) => {
    updateCompanySettings({
      glossaryTerms: activeCompany.glossaryTerms.filter((g) => g.term !== term),
    });
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Company Settings — {activeCompany.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage supported languages, company glossary terminology, and
          permitted knowledge sources for this workspace.
        </p>
      </div>

      {/* General & Language Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            Workspace & Language Support
          </CardTitle>
          <CardDescription>
            Choose supported languages and set the default language for{" "}
            {activeCompany.name}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveGeneral} className="space-y-4 max-w-lg">
            <div className="space-y-1.5">
              <label htmlFor="comp-name" className="text-xs font-medium">
                Company Name
              </label>
              <Input
                id="comp-name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="def-lang" className="text-xs font-medium">
                Default Workspace Language
              </label>
              <Select
                id="def-lang"
                value={defaultLang}
                onChange={(e) =>
                  setDefaultLang(e.target.value as SupportedLanguage)
                }
              >
                {activeCompany.supportedLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-medium block">
                Supported Languages (text labels, no country flags)
              </span>
              <div className="flex flex-wrap gap-2">
                {ALL_LANGUAGES.map((lang) => {
                  const enabled =
                    activeCompany.supportedLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        enabled
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {LANGUAGE_LABELS[lang]} ({lang.toUpperCase()})
                    </button>
                  );
                })}
              </div>
            </div>

            <Button type="submit" size="sm">
              Save Workspace Settings
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Company Terminology / Glossary */}
      <Card>
        <CardHeader>
          <CardTitle>Company Terminology & Glossary</CardTitle>
          <CardDescription>
            Store approved product names, policy terms, and local spellings so
            translations stay consistent.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form
            onSubmit={handleAddGlossary}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2"
          >
            <Input
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value)}
              placeholder="Term (e.g., SAML SSO)"
              className="sm:col-span-4 h-9 text-xs"
            />
            <Input
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Rule (e.g., Keep untranslated)"
              className="sm:col-span-6 h-9 text-xs"
            />
            <Button
              type="submit"
              size="sm"
              className="sm:col-span-2 gap-1"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </Button>
          </form>

          <div className="divide-y divide-border rounded-md border border-border">
            {activeCompany.glossaryTerms.length === 0 ? (
              <p className="p-4 text-xs text-muted-foreground text-center">
                No glossary terms defined for {activeCompany.name} yet.
              </p>
            ) : (
              activeCompany.glossaryTerms.map((item) => (
                <div
                  key={item.term}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-semibold text-foreground">
                      {item.term}
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      — {item.note}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleRemoveGlossary(item.term)}
                    aria-label={`Remove ${item.term}`}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Permitted Company Knowledge Sources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            Permitted Knowledge Sources
          </CardTitle>
          <CardDescription>
            AI reply suggestions only reference documents belonging to{" "}
            {activeCompany.name}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {activeCompany.knowledgeDocs.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              No knowledge documents uploaded for {activeCompany.name}. Unmatched
              topics are flagged for manual review.
            </p>
          ) : (
            activeCompany.knowledgeDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between rounded-md border border-border px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-foreground">{doc.title}</span>
                <Badge variant="secondary">Updated {doc.updatedAt}</Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
