"use client";

import { Badge } from "@/components/ui/badge";
import { useResolveStore } from "@/hooks/use-resolve-store";
import type { Sentiment, TicketPriority, TicketStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: TicketStatus }) {
  const { t } = useResolveStore();

  const config: Record<
    TicketStatus,
    { label: string; dot: string; variant: "info" | "warning" | "success" | "secondary" | "default" }
  > = {
    submitted: {
      label: t.statuses.submitted,
      dot: "bg-slate-400",
      variant: "secondary",
    },
    received: {
      label: t.statuses.received,
      dot: "bg-sky-500",
      variant: "info",
    },
    assigned: {
      label: t.statuses.assigned,
      dot: "bg-indigo-500",
      variant: "default",
    },
    waiting_for_customer: {
      label: t.statuses.waiting_for_customer,
      dot: "bg-amber-500",
      variant: "warning",
    },
    resolved: {
      label: t.statuses.resolved,
      dot: "bg-emerald-500",
      variant: "success",
    },
  };

  const c = config[status];
  return (
    <Badge variant={c.variant} className="gap-1.5">
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {c.label}
    </Badge>
  );
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const config: Record<
    TicketPriority,
    { label: string; variant: "danger" | "warning" | "default" | "secondary" }
  > = {
    urgent: { label: "Urgent", variant: "danger" },
    high: { label: "High", variant: "warning" },
    medium: { label: "Medium", variant: "default" },
    low: { label: "Low", variant: "secondary" },
  };
  const c = config[priority];
  return <Badge variant={c.variant}>{c.label}</Badge>;
}

export function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
  const config: Record<
    Sentiment,
    "danger" | "warning" | "secondary" | "success"
  > = {
    Urgent: "danger",
    Frustrated: "warning",
    Neutral: "secondary",
    Positive: "success",
  };
  return <Badge variant={config[sentiment]}>{sentiment}</Badge>;
}
