"use client";

import * as React from "react";
import { ArrowLeft, Globe, Send, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { LOCALE_META, SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn, formatDateTime } from "@/lib/utils";
import type { Ticket, TicketPriority, TicketStatus } from "@/lib/db/schema";

interface TicketDetailPanelProps {
  ticket: Ticket;
  replyText: string;
  setReplyText: React.Dispatch<React.SetStateAction<string>>;
  onBackMobile?: () => void;
  onToggleAIMobile?: () => void;
}

export function TicketDetailPanel({
  ticket,
  replyText,
  setReplyText,
  onBackMobile,
  onToggleAIMobile,
}: TicketDetailPanelProps) {
  const {
    updateTicketStatus,
    updateTicketPriority,
    updateTicketLanguage,
    sendReply,
    locale,
    t,
  } = useOrvexaStore();

  const [viewMode, setViewMode] = React.useState<"translated" | "original">("translated");
  const [replyLang, setReplyLang] = React.useState<SupportedLocale>(locale);
  const [sending, setSending] = React.useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setSending(true);
    try {
      await sendReply(ticket.id, replyText, "agent", replyLang);
      setReplyText("");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="border-b border-border px-4 sm:px-6 py-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {onBackMobile && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="lg:hidden"
                onClick={onBackMobile}
                aria-label={t.common.back}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <span className="font-mono text-xs text-muted-foreground">{ticket.number}</span>
            <Badge variant="outline">{t.categories[ticket.category]}</Badge>
          </div>
          {onToggleAIMobile && (
            <Button
              variant="outline"
              size="sm"
              className="xl:hidden h-8 text-xs gap-1.5"
              onClick={onToggleAIMobile}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {t.inbox.aiTitle}
            </Button>
          )}
        </div>

        <h2 className="text-base sm:text-lg font-semibold leading-snug">{ticket.subject}</h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Avatar name={ticket.customerName} size="md" />
            <div>
              <p className="text-xs font-semibold">{ticket.customerName}</p>
              <p className="text-[11px] text-muted-foreground">{ticket.customerEmail}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label="Status"
              value={ticket.status}
              onChange={(e) => updateTicketStatus(ticket.id, e.target.value as TicketStatus)}
              className="h-8 w-36 text-xs"
            >
              <option value="submitted">{t.statuses.submitted}</option>
              <option value="received">{t.statuses.received}</option>
              <option value="assigned">{t.statuses.assigned}</option>
              <option value="waiting_for_customer">{t.statuses.waiting_for_customer}</option>
              <option value="resolved">{t.statuses.resolved}</option>
            </Select>

            <Select
              aria-label="Priority"
              value={ticket.priority}
              onChange={(e) => updateTicketPriority(ticket.id, e.target.value as TicketPriority)}
              className="h-8 w-24 text-xs"
            >
              <option value="urgent">{t.priorities.urgent}</option>
              <option value="high">{t.priorities.high}</option>
              <option value="medium">{t.priorities.medium}</option>
              <option value="low">{t.priorities.low}</option>
            </Select>
          </div>
        </div>

        {/* Language detection + Original / Translated switch */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/30 px-3 py-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{t.inbox.detectedLanguage}:</span>
            <Select
              aria-label={t.inbox.detectedLanguage}
              value={ticket.detectedLanguage}
              onChange={(e) =>
                updateTicketLanguage(ticket.id, e.target.value as SupportedLocale)
              }
              className="h-7 w-auto text-xs"
            >
              {SUPPORTED_LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_META[code].nativeName} ({LOCALE_META[code].englishName})
                </option>
              ))}
            </Select>
          </div>

          <div className="inline-flex rounded-md border border-border bg-background p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("original")}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer",
                viewMode === "original"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.inbox.viewOriginal}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("translated")}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer",
                viewMode === "translated"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.inbox.viewTranslated}
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>({ticket.messages.length})</span>
          <div className="flex items-center gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        {ticket.messages.map((msg) => {
          const isAgent = msg.senderRole === "agent";
          const showTranslated =
            viewMode === "translated" &&
            Boolean(msg.translatedContent) &&
            msg.translationStatus !== "unavailable";

          return (
            <div
              key={msg.id}
              className={cn("flex gap-3", isAgent ? "flex-row-reverse" : "flex-row")}
            >
              <Avatar name={msg.senderName} size="sm" className="mt-1" />
              <div
                className={cn(
                  "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1.5",
                  isAgent ? "border-primary/25 bg-primary/[0.06]" : "border-border bg-card"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">{msg.senderName}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] py-0">
                      {showTranslated
                        ? `${t.common.translated}: ${LOCALE_META[msg.targetLanguage ?? "en"].nativeName}`
                        : `${t.common.original}: ${LOCALE_META[msg.sourceLanguage].nativeName}`}
                    </Badge>
                    <span>{formatDateTime(msg.createdAt)}</span>
                  </div>
                </div>

                <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                  {showTranslated ? msg.translatedContent : msg.originalContent}
                </p>

                {msg.translationStatus === "unavailable" && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400">
                    {t.inbox.translationFallback}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bidirectional Reply Composer */}
      <form onSubmit={handleSend} className="border-t border-border bg-muted/20 p-4 space-y-2.5">
        <Textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={t.inbox.replyPlaceholder}
          rows={3}
          className="bg-background text-xs sm:text-sm resize-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <Select
              aria-label="Reply writing language"
              value={replyLang}
              onChange={(e) => setReplyLang(e.target.value as SupportedLocale)}
              className="h-7 w-auto text-xs"
            >
              {SUPPORTED_LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_META[code].nativeName}
                </option>
              ))}
            </Select>
            <span>
              → {t.inbox.willDeliverIn}{" "}
              <strong>{LOCALE_META[ticket.customerLanguage].nativeName}</strong>
            </span>
          </div>

          <Button type="submit" size="sm" disabled={!replyText.trim() || sending} className="gap-1.5">
            <Send className="h-3.5 w-3.5" />
            {t.inbox.sendReply}
          </Button>
        </div>
      </form>
    </div>
  );
}
