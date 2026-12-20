"use client";

import * as React from "react";
import {
  BookOpen,
  Check,
  Copy,
  Edit3,
  Globe,
  RefreshCw,
  Send,
  ShieldAlert,
  Sparkles,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, SentimentBadge } from "@/components/shared/ticket-badges";
import { generateCopilotAnalysis } from "@/lib/ai-service";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { Ticket } from "@/lib/types";

interface AICopilotPanelProps {
  ticket: Ticket;
  onInsertDraft: (draft: string) => void;
}

export function AICopilotPanel({ ticket, onInsertDraft }: AICopilotPanelProps) {
  const { activeCompany, saveTicketAIAnalysis, t } = useResolveStore();
  const [loading, setLoading] = React.useState(false);
  const [variant, setVariant] = React.useState(0);
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedDraft, setEditedDraft] = React.useState(
    ticket.aiAnalysis?.draftResponse ?? ""
  );
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setIsEditing(false);
    setEditedDraft(ticket.aiAnalysis?.draftResponse ?? "");
  }, [ticket.id, ticket.aiAnalysis?.draftResponse]);

  const handleGenerate = async (nextVariant: number) => {
    setLoading(true);
    try {
      const analysis = await generateCopilotAnalysis(ticket, activeCompany, {
        variant: nextVariant,
      });
      saveTicketAIAnalysis(ticket.id, analysis);
      setEditedDraft(analysis.draftResponse);
      setVariant(nextVariant);
      toast.success(
        nextVariant === 0
          ? "Reply suggestion prepared for review"
          : "Regenerated reply suggestion"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const text = isEditing
      ? editedDraft
      : ticket.aiAnalysis?.draftResponse ?? "";
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Suggestion copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSaveEdit = () => {
    if (!ticket.aiAnalysis) return;
    saveTicketAIAnalysis(ticket.id, {
      ...ticket.aiAnalysis,
      draftResponse: editedDraft,
    });
    setIsEditing(false);
    toast.success("Draft updated");
  };

  const analysis = ticket.aiAnalysis;

  return (
    <aside className="flex h-full flex-col bg-sidebar/60">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15 text-primary">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-semibold text-foreground">
            {t.inbox.copilotTitle}
          </span>
        </div>
        <Badge variant="outline" className="text-[10px]">
          Review required
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
            <Skeleton className="h-36 w-full" />
          </div>
        ) : !analysis ? (
          <div className="rounded-lg border border-dashed border-border bg-background/60 p-5 text-center space-y-3">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Wand2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                No suggestion prepared yet
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Prepare a summary and reply draft grounded in{" "}
                {activeCompany.name}&apos;s knowledge docs. You review and edit
                before sending.
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => handleGenerate(0)}
              className="w-full gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.inbox.generateBtn}
            </Button>
          </div>
        ) : (
          <>
            {/* Human Review Safeguard Banner */}
            {analysis.requiresHumanReview && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{t.inbox.needsReview}</p>
                  <p className="mt-0.5 opacity-90">
                    {analysis.reviewReason ??
                      "Verify account records and policy before sending."}
                  </p>
                </div>
              </div>
            )}

            {/* Ticket Summary */}
            <div className="rounded-lg border border-border bg-card p-3.5 space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Ticket Summary
              </span>
              <p className="text-xs text-foreground leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
                <span className="block text-[11px] text-muted-foreground">
                  Sentiment
                </span>
                <SentimentBadge sentiment={analysis.sentiment} />
              </div>
              <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
                <span className="block text-[11px] text-muted-foreground">
                  Suggested Priority
                </span>
                <PriorityBadge priority={analysis.suggestedPriority} />
              </div>
              <div className="col-span-2 rounded-lg border border-border bg-card p-3 flex items-center justify-between">
                <span className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  Reply Language
                </span>
                <Badge variant="outline">
                  {LANGUAGE_LABELS[analysis.replyLanguage]}
                </Badge>
              </div>
            </div>

            {/* Knowledge Grounding Citation */}
            <div className="rounded-lg border border-border bg-card p-3.5 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                Company Knowledge Reference
              </span>
              {analysis.knowledgeSourceTitle ? (
                <p className="text-xs font-medium text-foreground">
                  {analysis.knowledgeSourceTitle}
                </p>
              ) : (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  No matching company policy found — verify answer manually.
                </p>
              )}
            </div>

            {/* Recommended Next Action */}
            <div className="rounded-lg border border-primary/25 bg-primary/[0.04] p-3.5 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Recommended Next Step
              </span>
              <p className="text-xs text-foreground leading-relaxed">
                {analysis.recommendedAction}
              </p>
            </div>

            {/* Editable Suggested Reply */}
            <div className="rounded-lg border border-border bg-card p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-foreground">
                  {t.inbox.suggestedReplyNote}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleGenerate(variant + 1)}
                    title={t.inbox.regenerateBtn}
                    aria-label={t.inbox.regenerateBtn}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleCopy}
                    title="Copy response"
                    aria-label="Copy response"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setIsEditing((e) => !e)}
                    title="Edit suggestion"
                    aria-label="Edit suggestion"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <Textarea
                    value={editedDraft}
                    onChange={(e) => setEditedDraft(e.target.value)}
                    rows={7}
                    className="text-xs leading-relaxed"
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditedDraft(analysis.draftResponse);
                        setIsEditing(false);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="button" size="sm" onClick={handleSaveEdit}>
                      Save Edit
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="whitespace-pre-line text-xs text-foreground/90 leading-relaxed">
                  {analysis.draftResponse}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleGenerate(variant + 1)}
                  className="text-xs gap-1.5"
                >
                  <RefreshCw className="h-3 w-3" />
                  {t.inbox.regenerateBtn}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    onInsertDraft(isEditing ? editedDraft : analysis.draftResponse);
                    toast.success("Inserted into reply composer for review");
                  }}
                  className="text-xs gap-1.5"
                >
                  <Send className="h-3 w-3" />
                  {t.inbox.useInReplyBtn}
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
