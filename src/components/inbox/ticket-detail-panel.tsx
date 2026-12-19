"use client";

import * as React from "react";
import {
  ArrowLeft,
  Building2,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { cn, formatDateTime } from "@/lib/utils";
import type { Ticket, TicketPriority, TicketStatus } from "@/lib/types";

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
  const { updateTicketStatus, updateTicketPriority, addTicketMessage } =
    useResolveStore();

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
          <div className="flex items-center gap-2">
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
                AI Copilot
              </Button>
            )}
          </div>
        </div>

        <h2 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
          {ticket.subject}
        </h2>

        {/* Customer Info + Status/Priority Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2.5">
            <Avatar name={ticket.customerName} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {ticket.customerName}
                </span>
                <Badge variant="secondary" className="text-[10px]">
                  {ticket.customerPlan}
                </Badge>
              </div>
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

          <div className="flex items-center gap-2">
            <Select
              aria-label="Ticket status"
              value={ticket.status}
              onChange={(e) =>
                updateTicketStatus(ticket.id, e.target.value as TicketStatus)
              }
              className="h-8 w-28 text-xs"
            >
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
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
              className="h-8 w-28 text-xs"
            >
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>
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
                  "max-w-[85%] rounded-lg border px-4 py-3 text-sm space-y-1",
                  isAgent
                    ? "border-primary/25 bg-primary/[0.06] text-foreground"
                    : "border-border bg-card text-foreground"
                )}
              >
                <div className="flex items-center justify-between gap-4 text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {msg.senderName}{" "}
                    <span className="text-muted-foreground font-normal">
                      ({isAgent ? "Support" : "Customer"})
                    </span>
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
      </div>

      {/* Reply Composer */}
      <form
        onSubmit={handleSendReply}
        className="border-t border-border bg-muted/20 p-4 space-y-2.5"
      >
        <Textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={`Reply to ${ticket.customerName}... (or click "Use in Reply" from AI Copilot)`}
          rows={3}
          className="bg-background text-xs sm:text-sm resize-none"
        />
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">
            Replying marks Open tickets as Pending automatically.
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
