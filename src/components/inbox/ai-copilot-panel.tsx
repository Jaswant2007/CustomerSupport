"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Edit3,
  RefreshCw,
  Send,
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
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { Ticket } from "@/lib/types";

interface AICopilotPanelProps {
  ticket: Ticket;
  onInsertDraft: (draft: string) => void;
}

export function AICopilotPanel({ ticket, onInsertDraft }: AICopilotPanelProps) {
  const { saveTicketAIAnalysis } = useResolveStore();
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
      const analysis = await generateCopilotAnalysis(ticket, {
        variant: nextVariant,
      });
      saveTicketAIAnalysis(ticket.id, analysis);
      setEditedDraft(analysis.draftResponse);
      setVariant(nextVariant);
      toast.success(
        nextVariant === 0
          ? "AI Copilot analysis generated"
          : "Regenerated response draft"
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
    toast.success("Response copied to clipboard");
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
            Resolution Copilot
          </span>
        </div>
        <Badge variant="secondary" className="text-[10px] font-mono">
          Simulated AI
        </Badge>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-16 w-full" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-36" />
              <Skeleton className="h-36 w-full" />
            </div>
          </div>
        ) : !analysis ? (
          <div className="rounded-lg border border-dashed border-border bg-background/60 p-5 text-center space-y-3">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Wand2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                No AI analysis generated yet
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Run Copilot to summarize this complaint, detect sentiment, and
                draft a ready-to-send reply.
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => handleGenerate(0)}
              className="w-full gap-1.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Generate response
            </Button>
          </div>
        ) : (
          <>
            {/* Complaint Summary */}
            <div className="rounded-lg border border-border bg-card p-3.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Complaint Summary
                </span>
                <span className="text-[11px] font-mono text-primary">
                  {analysis.confidence}% match
                </span>
              </div>
              <p className="text-xs text-foreground leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
                <span className="block text-[11px] text-muted-foreground">
                  Detected Sentiment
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
                <span className="text-[11px] text-muted-foreground">
                  Predicted Category
                </span>
                <Badge variant="outline">{analysis.predictedCategory}</Badge>
              </div>
            </div>

            {/* Recommended Next Action */}
            <div className="rounded-lg border border-primary/25 bg-primary/[0.04] p-3.5 space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Recommended Next Action
              </span>
              <p className="text-xs text-foreground leading-relaxed">
                {analysis.recommendedAction}
              </p>
            </div>

            {/* AI-Generated Response Draft */}
            <div className="rounded-lg border border-border bg-card p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Response Draft
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleGenerate(variant + 1)}
                    title="Regenerate draft"
                    aria-label="Regenerate draft"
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
                    title="Edit response"
                    aria-label="Edit response"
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
                      Save Draft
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
                  Regenerate
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    onInsertDraft(isEditing ? editedDraft : analysis.draftResponse);
                    toast.success("Draft inserted into reply composer");
                  }}
                  className="text-xs gap-1.5"
                >
                  <Send className="h-3 w-3" />
                  Use in Reply
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
