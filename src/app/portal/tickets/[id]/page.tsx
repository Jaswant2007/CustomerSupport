"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { cn, formatDateTime } from "@/lib/utils";

export default function CustomerTicketDetailPage() {
  const params = useParams<{ id: string }>();
  const { tickets, addTicketMessage } = useResolveStore();
  const [reply, setReply] = React.useState("");

  const ticket = tickets.find((t) => t.id === params.id);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-3xl p-6 text-center space-y-4">
        <p className="text-base font-semibold">Ticket not found</p>
        <Link href="/portal">
          <Button variant="outline">Return to My Tickets</Button>
        </Link>
      </div>
    );
  }

  const stepIndex =
    ticket.status === "open" ? 0 : ticket.status === "pending" ? 1 : 2;
  const steps = ["Submitted", "In Review", "Resolved"];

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
        Back to My Tickets
      </Link>

      {/* Ticket Header + Tracking Stepper */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {ticket.number}
              </span>
              <Badge variant="outline">{ticket.category}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={ticket.status} />
              <PriorityBadge priority={ticket.priority} />
            </div>
          </div>
          <CardTitle className="text-lg">{ticket.subject}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2 pt-2">
            {steps.map((label, idx) => {
              const reached = idx <= stepIndex;
              return (
                <div key={label} className="space-y-1.5">
                  <div
                    className={cn(
                      "h-1.5 w-full rounded-full transition-colors",
                      reached ? "bg-primary" : "bg-muted"
                    )}
                  />
                  <div className="flex items-center gap-1 text-xs">
                    {reached && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                    )}
                    <span
                      className={
                        reached
                          ? "font-medium text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {label}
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
                    "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1",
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
                    {msg.content}
                  </p>
                </div>
              </div>
            );
          })}

          <form onSubmit={handleReply} className="pt-4 border-t border-border space-y-3">
            <Textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a follow-up message..."
              rows={3}
            />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={!reply.trim()} className="gap-1.5">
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
