"use client";

import * as React from "react";
import { BookOpen, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LOCALE_META } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function CustomerHelpArticlesPage() {
  const { articles, locale, activeCompany, t } = useOrvexaStore();
  const [query, setQuery] = React.useState("");

  const visibleArticles = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles
      .filter((a) => a.isApprovedPolicy)
      .filter((a) => {
        if (!q) return true;
        const tr = a.translations[locale];
        const text = `${tr?.title ?? a.sourceTitle} ${tr?.content ?? a.sourceContent}`.toLowerCase();
        return text.includes(q);
      });
  }, [articles, locale, query]);

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          {t.portal.helpTitle} — {activeCompany.name}
        </h1>
        <p className="text-sm text-muted-foreground">{t.portal.helpSubtitle}</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.knowledge.searchPlaceholder}
          className="h-9 pl-8 text-xs"
        />
      </div>

      <div className="space-y-4">
        {visibleArticles.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-xs text-muted-foreground">
              {t.knowledge.empty}
            </CardContent>
          </Card>
        ) : (
          visibleArticles.map((article) => {
            const tr = article.translations[locale];
            const title = tr?.title ?? article.sourceTitle;
            const content = tr?.content ?? article.sourceContent;
            const displayLang = tr ? tr.locale : article.sourceLanguage;

            return (
              <Card key={article.id}>
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <BookOpen className="h-4 w-4 text-primary" />
                      {title}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{LOCALE_META[displayLang].nativeName}</Badge>
                      {tr && !tr.isVerifiedPolicy && (
                        <Badge variant="warning">{t.common.unverifiedTranslation}</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {content}
                  </p>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
