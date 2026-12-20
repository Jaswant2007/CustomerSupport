"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LOCALE_META, SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";

export default function LanguageAnalyticsPage() {
  const { tickets, articles, activeCompany, t } = useOrvexaStore();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  // Compute every metric directly from real activeCompany records (zero fake stats)
  const rows = React.useMemo(() => {
    return SUPPORTED_LOCALES.map((code) => {
      const langTickets = tickets.filter((tk) => tk.detectedLanguage === code);
      const timed = langTickets.filter((tk) => typeof tk.resolutionTimeMinutes === "number");
      const avgRes =
        timed.length > 0
          ? Math.round(
              timed.reduce((s, tk) => s + (tk.resolutionTimeMinutes ?? 0), 0) /
                timed.length
            )
          : null;

      const rated = langTickets.filter((tk) => typeof tk.satisfactionScore === "number");
      const avgCsat =
        rated.length > 0
          ? (
              rated.reduce((s, tk) => s + (tk.satisfactionScore ?? 0), 0) /
              rated.length
            ).toFixed(1)
          : null;

      const translatedMsgs = langTickets
        .flatMap((tk) => tk.messages)
        .filter((m) => Boolean(m.translatedContent)).length;

      const aiDrafts = langTickets.filter((tk) => Boolean(tk.aiSuggestion)).length;

      return {
        code,
        language: `${LOCALE_META[code].nativeName} (${LOCALE_META[code].englishName})`,
        tickets: langTickets.length,
        avgRes,
        avgCsat,
        translatedMsgs,
        aiDrafts,
      };
    });
  }, [tickets]);

  const totalTranslated = rows.reduce((s, r) => s + r.translatedMsgs, 0);
  const totalAi = rows.reduce((s, r) => s + r.aiDrafts, 0);
  const untranslatedKb = articles.filter((a) =>
    activeCompany.supportedLanguages.some((loc) => !a.translations[loc])
  ).length;
  const topLang = [...rows].sort((a, b) => b.tickets - a.tickets)[0];

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          {t.analytics.title} — {activeCompany.name}
        </h1>
        <p className="text-sm text-muted-foreground">{t.analytics.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">{t.analytics.topLanguage}</p>
            <p className="mt-2 text-lg font-semibold">
              {topLang && topLang.tickets > 0 ? topLang.language : t.common.noData}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">{t.analytics.translationUsage}</p>
            <p className="mt-2 text-2xl font-semibold">{totalTranslated}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">{t.analytics.untranslatedItems}</p>
            <p className="mt-2 text-2xl font-semibold">{untranslatedKb}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-muted-foreground">{t.analytics.aiUsage}</p>
            <p className="mt-2 text-2xl font-semibold">{totalAi}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.analytics.ticketsByLang}</CardTitle>
        </CardHeader>
        <CardContent className="h-[240px]">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} className="text-border opacity-60" />
                <XAxis dataKey="code" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="tickets" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-[11px] uppercase text-muted-foreground">
                <tr>
                  <th className="px-5 py-3">{t.analytics.tableLang}</th>
                  <th className="px-4 py-3">{t.analytics.tableTickets}</th>
                  <th className="px-4 py-3">{t.analytics.tableAvgRes}</th>
                  <th className="px-4 py-3">{t.analytics.tableCsat}</th>
                  <th className="px-4 py-3">{t.analytics.tableTranslations}</th>
                  <th className="px-5 py-3">{t.analytics.tableAiUsed}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => (
                  <tr key={r.code}>
                    <td className="px-5 py-3 text-xs font-medium">{r.language}</td>
                    <td className="px-4 py-3 text-xs tabular-nums">{r.tickets}</td>
                    <td className="px-4 py-3 text-xs tabular-nums">
                      {r.avgRes !== null ? `${r.avgRes}m` : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums">
                      {r.avgCsat !== null ? `${r.avgCsat} / 5` : "—"}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums">{r.translatedMsgs}</td>
                    <td className="px-5 py-3 text-xs tabular-nums">{r.aiDrafts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
