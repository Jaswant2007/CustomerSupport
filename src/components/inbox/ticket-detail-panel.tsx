"use client";

import * as React from "react";
import {
  ArrowLeft,
  Building2,
  Globe,
  Mail,
  Paperclip,
  Send,
  Sparkles,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { cn, formatDateTime } from "@/lib/utils";
import type {
  SupportedLanguage,
  Ticket,
  TicketPriority,
  TicketStatus,
} from "@/lib/types";

interface TicketDetailPanelProps {
  ticket: Ticket;
  replyText: string;
  setReplyText: React.Dispatch<React.SetStateAction<string>>;
  onBackMobile?: () => void;
  onToggleCopilotMobile?: () => void;
}

export function TicketDetailPanel({
  ticket,
  replyText,
  setReplyText,
  onBackMobile,
  onToggleCopilotMobile,
}: TicketDetailPanelProps) {
  const {
    updateTicketStatus,
    updateTicketPriority,
    updateTicketLanguage,
    addTicketMessage,
    t,
  } = useResolveStore();

  // Switch between original message and translated view while always preserving original
  const [messageView, setMessageView] = React.useState<"translated" | "original">(
    "translated"
  );

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addTicketMessage(ticket.id, replyText, "agent");
    setReplyText("");
  };

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Detail Header */}
      <div className="border-b border-border px-4 sm:px-6 py-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            {onBackMobile && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="lg:hidden"
                onClick={onBackMobile}
                aria-label="Back to ticket list"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <span className="font-mono text-xs font-medium text-muted-foreground">
              {ticket.number}
            </span>
            <Badge variant="outline">{ticket.category}</Badge>
          </div>

          <div className="flex items-center gap-2">
            {onToggleCopilotMobile && (
              <Button
                variant="outline"
                size="sm"
                className="xl:hidden h-8 text-xs gap-1.5"
                onClick={onToggleCopilotMobile}
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {t.inbox.copilotTitle}
              </Button>
            )}
          </div>
        </div>

        <h2 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
          {ticket.subject}
        </h2>

        {/* Customer Info + Status/Priority/Language Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2.5">
            <Avatar name={ticket.customerName} size="md" />
            <div>
              <span className="text-xs font-semibold text-foreground">
                {ticket.customerName}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3 w-3" />
                  {ticket.customerCompany}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  {ticket.customerEmail}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label="Ticket status"
              value={ticket.status}
              onChange={(e) =>
                updateTicketStatus(ticket.id, e.target.value as TicketStatus)
              }
              className="h-8 w-36 text-xs"
            >
              <option value="submitted">{t.statuses.submitted}</option>
              <option value="received">{t.statuses.received}</option>
              <option value="assigned">{t.statuses.assigned}</option>
              <option value="waiting_for_customer">
                {t.statuses.waiting_for_customer}
              </option>
              <option value="resolved">{t.statuses.resolved}</option>
            </Select>

            <Select
              aria-label="Ticket priority"
              value={ticket.priority}
              onChange={(e) =>
                updateTicketPriority(
                  ticket.id,
                  e.target.value as TicketPriority
                )
              }
              className="h-8 w-24 text-xs"
            >
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
          </div>
        </div>

        {/* Language Detection & Original/Translated Switch */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-muted/30 px-3 py-2 text-xs">
          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">
              {t.inbox.detectedLanguage}:
            </span>
            <Select
              aria-label="Correct detected language"
              value={ticket.detectedLanguage}
              onChange={(e) =>
                updateTicketLanguage(
                  ticket.id,
                  e.target.value as SupportedLanguage
                )
              }
              className="h-7 w-24 text-xs"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </Select>
          </div>

          <div className="inline-flex rounded-md border border-border bg-background p-0.5">
            <button
              type="button"
              onClick={() => setMessageView("original")}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                messageView === "original"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.inbox.originalLabel}
            </button>
            <button
              type="button"
              onClick={() => setMessageView("translated")}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                messageView === "translated"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.inbox.translatedLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground pb-1">
          <span>Conversation History ({ticket.messages.length})</span>
          <div className="flex items-center gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        {ticket.messages.map((msg) => {
          const isAgent = msg.senderRole === "agent";
          const hasTranslation = Boolean(msg.translatedContent);
          const showTranslated = messageView === "translated" && hasTranslation;

          return (
            <div
              key={msg.id}
              className={cn(
                "flex gap-3",
                isAgent ? "flex-row-reverse" : "flex-row"
              )}
            >
              <Avatar name={msg.senderName} size="sm" className="mt-1" />
              <div
                className={cn(
                  "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1.5",
                  isAgent
                    ? "border-primary/25 bg-primary/[0.06] text-foreground"
                    : "border-border bg-card text-foreground"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {msg.senderName}{" "}
                    <span className="text-muted-foreground font-normal">
                      ({isAgent ? "Support" : "Customer"})
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] py-0">
                      {showTranslated
                        ? `Translated (${LANGUAGE_LABELS[msg.translatedLanguage ?? "en"]}) from ${LANGUAGE_LABELS[msg.originalLanguage]}`
                        : `Original (${LANGUAGE_LABELS[msg.originalLanguage]})`}
                    </Badge>
                    <span>{formatDateTime(msg.createdAt)}</span>
                  </div>
                </div>

                <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                  {showTranslated ? msg.translatedContent : msg.originalContent}
                </p>

                {msg.translationStatus === "needs_review" && showTranslated && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400">
                    Translation marked for review — verify against original
                    message.
                  </p>
                )}

                {msg.attachmentName && (
                  <div className="inline-flex items-center gap-1.5 rounded border border-border bg-muted/40 px-2.5 py-1 text-[11px] text-muted-foreground">
                    <Paperclip className="h-3 w-3" />
                    <span>{msg.attachmentName} (signed access)</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Reply Composer */}
      <form
        onSubmit={handleSendReply}
        className="border-t border-border bg-muted/20 p-4 space-y-2.5"
      >
        <Textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={`Reply to ${ticket.customerName} in ${LANGUAGE_LABELS[ticket.customerLanguage]}...`}
          rows={3}
          className="bg-background text-xs sm:text-sm resize-none"
        />
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-muted-foreground">
            Preferred reply language:{" "}
            <strong>{LANGUAGE_LABELS[ticket.customerLanguage]}</strong>
          </span>
          <Button
            type="submit"
            size="sm"
            disabled={!replyText.trim()}
            className="gap-1.5"
          >
            <Send className="h-3.5 w-3.5" />
            Send Reply
          </Button>
        </div>
      </form>
    </div>
  );
}
