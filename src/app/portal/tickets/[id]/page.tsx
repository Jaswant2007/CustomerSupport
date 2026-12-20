"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { LOCALE_META } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn, formatDateTime } from "@/lib/utils";
import type { TicketStatus } from "@/lib/db/schema";

const STEPS: TicketStatus[] = [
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

  const { tickets, sendReply, locale, t } = useOrvexaStore();
  const [reply, setReply] = React.useState("");
  const [showOriginal, setShowOriginal] = React.useState(false);

  const ticket = tickets.find((tk) => tk.id === params.id);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center space-y-4">
        <p className="text-base font-semibold">{t.common.noData}</p>
        <Link href="/portal">
          <Button variant="outline">{t.common.back}</Button>
        </Link>
      </div>
    );
  }

  const stepIndex = Math.max(0, STEPS.indexOf(ticket.status));

  const handleFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    await sendReply(ticket.id, reply, "customer", locale);
    setReply("");
  };

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-6 space-y-6">
      <Link
        href="/portal"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.common.back}
      </Link>

      {justSubmitted && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 space-y-1">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              {t.portal.confirmationTitle} — <span className="font-mono">{ticket.number}</span>
            </span>
          </div>
          <p>{t.portal.confirmationBody}</p>
        </div>
      )}

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">{ticket.number}</span>
              <Badge variant="outline">{LOCALE_META[ticket.customerLanguage].nativeName}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
          </div>
          <CardTitle className="text-lg">{ticket.subject}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {STEPS.map((s, idx) => {
              const reached = idx <= stepIndex;
              return (
                <div key={s} className="space-y-1.5">
                  <div className={cn("h-1.5 w-full rounded-full", reached ? "bg-primary" : "bg-muted")} />
                  <span className={cn("block text-[11px]", reached ? "font-medium text-foreground" : "text-muted-foreground")}>
                    {t.statuses[s]}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{t.nav.myTickets}</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowOriginal((v) => !v)}
            className="h-7 text-xs"
          >
            {showOriginal ? t.inbox.viewTranslated : t.inbox.viewOriginal}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {ticket.messages.map((msg) => {
            const isCustomer = msg.senderRole === "customer";
            const text =
              !showOriginal && msg.senderRole === "agent" && msg.translatedContent
                ? msg.translatedContent
                : msg.originalContent;

            return (
              <div key={msg.id} className={cn("flex gap-3", isCustomer ? "flex-row-reverse" : "flex-row")}>
                <Avatar name={msg.senderName} size="sm" className="mt-1" />
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1",
                    isCustomer ? "border-primary/25 bg-primary/[0.06]" : "border-border bg-muted/30"
                  )}
                >
                  <div className="flex items-center justify-between gap-4 text-[11px] text-muted-foreground">
                    <span className="font-medium text-foreground">{msg.senderName}</span>
                    <span>{formatDateTime(msg.createdAt)}</span>
                  </div>
                  <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            );
          })}

          <form onSubmit={handleFollowUp} className="pt-4 border-t border-border space-y-3">
            <p className="text-xs font-medium text-muted-foreground">{t.portal.addFollowUp}</p>
            <Textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={3} />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={!reply.trim()} className="gap-1.5">
                <Send className="h-3.5 w-3.5" />
                {t.portal.sendFollowUp}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
