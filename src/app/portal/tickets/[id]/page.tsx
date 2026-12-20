"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Paperclip, Send, UserCheck } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { cn, formatDateTime } from "@/lib/utils";
import type { TicketStatus } from "@/lib/types";

const JOURNEY_STEPS: TicketStatus[] = [
  "submitted",
  "received",
  "assigned",
  "waiting_for_customer",
  "resolved",
];

export default function CustomerTicketDetailPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const justSubmitted = searchParams.get("submitted") === "1";

  const { tickets, addTicketMessage, t } = useResolveStore();
  const [reply, setReply] = React.useState("");

  const ticket = tickets.find((tk) => tk.id === params.id);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center space-y-4">
        <p className="text-base font-semibold">Ticket not found</p>
        <p className="text-xs text-muted-foreground">
          This ticket may belong to a different company workspace.
        </p>
        <Link href="/portal">
          <Button variant="outline">Return to {t.nav.myTickets}</Button>
        </Link>
      </div>
    );
  }

  const stepIndex = Math.max(0, JOURNEY_STEPS.indexOf(ticket.status));

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    addTicketMessage(ticket.id, reply, "customer");
    setReply("");
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <Link
        href="/portal"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to {t.nav.myTickets}
      </Link>

      {/* Explicit Submission Confirmation Banner */}
      {justSubmitted && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {t.portal.confirmationTitle} — Reference{" "}
              <span className="font-mono">{ticket.number}</span>
            </span>
          </div>
          <p className="opacity-90">{t.portal.confirmationBody}</p>
        </div>
      )}

      {/* Ticket Header + 5-Stage Explicit Journey Stepper */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs text-muted-foreground">
                {ticket.number}
              </span>
              <Badge variant="outline">{ticket.category}</Badge>
              <Badge variant="secondary">
                {LANGUAGE_LABELS[ticket.customerLanguage]}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
          </div>
          <CardTitle className="text-lg">{ticket.subject}</CardTitle>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-3.5 w-3.5" />
              Assigned owner: <strong className="text-foreground">{ticket.assigneeName}</strong>
            </span>
            <span>Last updated: {formatDateTime(ticket.updatedAt)}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
            {JOURNEY_STEPS.map((statusKey, idx) => {
              const reached = idx <= stepIndex;
              return (
                <div key={statusKey} className="space-y-1.5">
                  <div
                    className={cn(
                      "h-1.5 w-full rounded-full transition-colors",
                      reached ? "bg-primary" : "bg-muted"
                    )}
                  />
                  <div className="flex items-center gap-1 text-[11px]">
                    {reached && (
                      <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                    )}
                    <span
                      className={
                        reached
                          ? "font-medium text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {t.statuses[statusKey]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Conversation History */}
      <Card>
        <CardHeader>
          <CardTitle>Conversation History</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {ticket.messages.map((msg) => {
            const isCustomer = msg.senderRole === "customer";
            return (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3",
                  isCustomer ? "flex-row-reverse" : "flex-row"
                )}
              >
                <Avatar name={msg.senderName} size="sm" className="mt-1" />
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1.5",
                    isCustomer
                      ? "border-primary/25 bg-primary/[0.06]"
                      : "border-border bg-muted/30"
                  )}
                >
                  <div className="flex items-center justify-between gap-4 text-[11px] text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {msg.senderName}
                    </span>
                    <span>{formatDateTime(msg.createdAt)}</span>
                  </div>
                  <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">
                    {msg.originalContent}
                  </p>
                  {msg.attachmentName && (
                    <div className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-2 py-1 text-[11px] text-muted-foreground">
                      <Paperclip className="h-3 w-3" />
                      <span>{msg.attachmentName}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <form
            onSubmit={handleReply}
            className="pt-4 border-t border-border space-y-3"
          >
            <p className="text-xs font-medium text-muted-foreground">
              {t.portal.addMoreInfo}
            </p>
            <Textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a follow-up message..."
              rows={3}
            />
            <div className="flex justify-end">
              <Button
                type="submit"
                size="sm"
                disabled={!reply.trim()}
                className="gap-1.5"
              >
                <Send className="h-3.5 w-3.5" />
                Send Follow-up
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
