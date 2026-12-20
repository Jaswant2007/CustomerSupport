"use client";

import * as React from "react";
import { BookOpen, CheckCircle2, Globe, Plus, Search, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { LOCALE_META, SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import type { TicketCategory } from "@/lib/db/schema";

export default function KnowledgeBasePage() {
  const {
    articles,
    activeCompany,
    createArticle,
    translateArticleToLocale,
    verifyArticleTranslation,
    t,
  } = useOrvexaStore();

  const [search, setSearch] = React.useState("");
  const [untranslatedOnly, setUntranslatedOnly] = React.useState(false);
  const [showCreate, setShowCreate] = React.useState(false);

  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [category, setCategory] = React.useState<TicketCategory>("Order & Delivery");
  const [sourceLang, setSourceLang] = React.useState<SupportedLocale>("en");
  const [isApprovedPolicy, setIsApprovedPolicy] = React.useState(true);
  const [attachmentName, setAttachmentName] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      const missingLocales = activeCompany.supportedLanguages.filter(
        (loc) => !a.translations[loc]
      );
      if (untranslatedOnly && missingLocales.length === 0) return false;
      if (q) {
        const allText = [
          a.sourceTitle,
          a.sourceContent,
          ...Object.values(a.translations).map((tr) => `${tr?.title ?? ""} ${tr?.content ?? ""}`),
        ]
          .join(" ")
          .toLowerCase();
        if (!allText.includes(q)) return false;
      }
      return true;
    });
  }, [articles, activeCompany.supportedLanguages, search, untranslatedOnly]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    createArticle({
      title: title.trim(),
      content: content.trim(),
      category,
      sourceLanguage: sourceLang,
      isApprovedPolicy,
      attachmentName: attachmentName || undefined,
    });
    setTitle("");
    setContent("");
    setAttachmentName("");
    setShowCreate(false);
  };

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            {t.knowledge.title} — {activeCompany.name}
          </h1>
          <p className="text-sm text-muted-foreground">{t.knowledge.subtitle}</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate((s) => !s)} className="gap-1.5">
          <Plus className="h-4 w-4" />
          {t.knowledge.newArticle}
        </Button>
      </div>

      {showCreate && (
        <Card>
          <CardHeader>
            <CardTitle>{t.knowledge.newArticle}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-medium">{t.knowledge.articleTitle}</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">{t.knowledge.articleLang}</label>
                  <Select
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value as SupportedLocale)}
                  >
                    {SUPPORTED_LOCALES.map((code) => (
                      <option key={code} value={code}>
                        {LOCALE_META[code].nativeName}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium">{t.portal.categoryLabel}</label>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TicketCategory)}
                  >
                    <option value="Order & Delivery">{t.categories["Order & Delivery"]}</option>
                    <option value="Billing">{t.categories.Billing}</option>
                    <option value="Technical">{t.categories.Technical}</option>
                    <option value="Account">{t.categories.Account}</option>
                    <option value="Security">{t.categories.Security}</option>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium flex items-center gap-1.5">
                    <Upload className="h-3.5 w-3.5" />
                    {t.knowledge.uploadDoc}
                  </label>
                  <Input
                    type="file"
                    accept=".pdf,.txt,.md,.docx"
                    onChange={(e) => setAttachmentName(e.target.files?.[0]?.name ?? "")}
                    className="text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium">{t.knowledge.articleBody}</label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={isApprovedPolicy}
                  onChange={(e) => setIsApprovedPolicy(e.target.checked)}
                />
                <span>{t.knowledge.markApproved}</span>
              </label>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowCreate(false)}>
                  {t.common.cancel}
                </Button>
                <Button type="submit" size="sm">
                  {t.common.save}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.knowledge.searchPlaceholder}
            className="h-9 pl-8 text-xs"
          />
        </div>
        <label className="flex items-center gap-2 text-xs cursor-pointer">
          <input
            type="checkbox"
            checked={untranslatedOnly}
            onChange={(e) => setUntranslatedOnly(e.target.checked)}
          />
          <span>{t.knowledge.untranslatedOnly}</span>
        </label>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-xs text-muted-foreground">
              {t.knowledge.empty}
            </CardContent>
          </Card>
        ) : (
          filtered.map((article) => {
            const missing = activeCompany.supportedLanguages.filter(
              (loc) => !article.translations[loc]
            );

            return (
              <Card key={article.id}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <CardTitle className="text-base">{article.sourceTitle}</CardTitle>
                      <Badge variant="outline">
                        {LOCALE_META[article.sourceLanguage].nativeName}
                      </Badge>
                    </div>
                    <Badge variant={article.isApprovedPolicy ? "success" : "warning"}>
                      {article.isApprovedPolicy
                        ? t.knowledge.approvedBadge
                        : t.knowledge.machineBadge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {article.sourceContent}
                  </p>

                  {/* Existing translations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.values(article.translations).map((tr) => {
                      if (!tr) return null;
                      return (
                        <div
                          key={tr.locale}
                          className="rounded-md border border-border bg-muted/20 p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold flex items-center gap-1.5">
                              <Globe className="h-3.5 w-3.5 text-primary" />
                              {LOCALE_META[tr.locale].nativeName}
                            </span>
                            <Badge variant={tr.isVerifiedPolicy ? "success" : "warning"} className="text-[10px]">
                              {tr.isVerifiedPolicy
                                ? t.common.verifiedPolicy
                                : t.common.unverifiedTranslation}
                            </Badge>
                          </div>
                          <p className="text-xs font-medium">{tr.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">{tr.content}</p>
                          {!tr.isVerifiedPolicy && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => verifyArticleTranslation(article.id, tr.locale)}
                              className="h-7 text-[11px] gap-1"
                            >
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                              {t.knowledge.verifyTranslation}
                            </Button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Missing translations */}
                  {missing.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
                      <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                        {t.knowledge.missingTranslations}:
                      </span>
                      {missing.map((loc) => (
                        <Button
                          key={loc}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => translateArticleToLocale(article.id, loc)}
                          className="h-7 text-[11px]"
                        >
                          + {LOCALE_META[loc].nativeName}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-emerald-600 dark:text-emerald-400">
                      {t.knowledge.allTranslated}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
