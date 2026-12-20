"use client";

import * as React from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  RefreshCw,
  Send,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { LOCALE_META } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import type { AISuggestion, Ticket } from "@/lib/db/schema";

interface AIAssistantPanelProps {
  ticket: Ticket;
  onInsertDraft: (draft: string) => void;
}

export function AIAssistantPanel({
  ticket,
  onInsertDraft,
}: AIAssistantPanelProps) {
  const { activeCompany, articles, saveAISuggestion, t } = useOrvexaStore();
  const [loading, setLoading] = React.useState(false);
  const [editedDraft, setEditedDraft] = React.useState(
    ticket.aiSuggestion?.draftResponse ?? ""
  );
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setEditedDraft(ticket.aiSuggestion?.draftResponse ?? "");
  }, [ticket.id, ticket.aiSuggestion?.draftResponse]);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticket,
          companyName: activeCompany.name,
          aiInstructions: activeCompany.aiInstructions,
          articles,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as AISuggestion;
      saveAISuggestion(ticket.id, data);
      setEditedDraft(data.draftResponse);
      toast.success(t.inbox.aiTitle);
    } catch {
      toast.error(t.common.noData);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!editedDraft) return;
    await navigator.clipboard.writeText(editedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const suggestion = ticket.aiSuggestion;

  return (
    <aside className="flex h-full flex-col bg-sidebar/60">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">{t.inbox.aiTitle}</span>
        </div>
        <Badge variant="outline" className="text-[10px]">
          {t.inbox.aiReviewBadge}
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-28 w-full" />
          </div>
        ) : !suggestion ? (
          <div className="rounded-lg border border-dashed border-border p-5 text-center space-y-3">
            <p className="text-xs text-muted-foreground">
              {t.inbox.customerPreferred}:{" "}
              <strong>{LOCALE_META[ticket.customerLanguage].nativeName}</strong>
            </p>
            <Button size="sm" onClick={handleGenerate} className="w-full gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              {t.inbox.aiGenerate}
            </Button>
          </div>
        ) : (
          <>
            {suggestion.requiresHumanApproval && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{t.inbox.aiUncertainty}</p>
                  <p className="mt-0.5">
                    {suggestion.sensitiveActionFlag
                      ? t.inbox.aiSensitiveWarning
                      : suggestion.uncertaintyNote}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-lg border border-border bg-card p-3 space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase">
                {t.inbox.aiSummary}
              </span>
              <p className="text-xs text-foreground">{suggestion.summary}</p>
            </div>

            <div className="rounded-lg border border-border bg-card p-3 space-y-1">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                {t.inbox.aiKnowledge}
              </span>
              {suggestion.knowledgeArticleTitle ? (
                <p className="text-xs font-medium text-foreground">
                  {suggestion.knowledgeArticleTitle}
                </p>
              ) : (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  {t.inbox.aiNoKnowledge}
                </p>
              )}
            </div>

            {suggestion.translatedDraftForAgent && (
              <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {t.common.translated} (English)
                </span>
                <p className="whitespace-pre-line text-xs text-muted-foreground">
                  {suggestion.translatedDraftForAgent}
                </p>
              </div>
            )}

            <div className="rounded-lg border border-border bg-card p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <Badge variant="default" className="text-[10px]">
                  {LOCALE_META[suggestion.replyLanguage].nativeName}
                </Badge>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleGenerate}
                    title={t.inbox.aiRegenerate}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleCopy}
                    title="Copy"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </div>
              </div>

              <Textarea
                value={editedDraft}
                onChange={(e) => setEditedDraft(e.target.value)}
                rows={6}
                className="text-xs leading-relaxed"
              />

              <Button
                type="button"
                size="sm"
                onClick={() => onInsertDraft(editedDraft)}
                className="w-full gap-1.5 text-xs"
              >
                <Send className="h-3.5 w-3.5" />
                {suggestion.requiresHumanApproval
                  ? t.inbox.aiApproveAction
                  : t.inbox.aiInsert}
              </Button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
