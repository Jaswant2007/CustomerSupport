"use client";

import { Badge } from "@/components/ui/badge";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import type { Sentiment, TicketPriority, TicketStatus } from "@/lib/db/schema";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: TicketStatus }) {
  const { t } = useOrvexaStore();
  const config: Record<
    TicketStatus,
    { label: string; dot: string; variant: "info" | "warning" | "success" | "secondary" | "default" }
  > = {
    submitted: { label: t.statuses.submitted, dot: "bg-slate-400", variant: "secondary" },
    received: { label: t.statuses.received, dot: "bg-sky-500", variant: "info" },
    assigned: { label: t.statuses.assigned, dot: "bg-indigo-500", variant: "default" },
    waiting_for_customer: {
      label: t.statuses.waiting_for_customer,
      dot: "bg-amber-500",
      variant: "warning",
    },
    resolved: { label: t.statuses.resolved, dot: "bg-emerald-500", variant: "success" },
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
  const { t } = useOrvexaStore();
  const variantMap: Record<
    TicketPriority,
    "danger" | "warning" | "default" | "secondary"
  > = {
    urgent: "danger",
    high: "warning",
    medium: "default",
    low: "secondary",
  };
  return <Badge variant={variantMap[priority]}>{t.priorities[priority]}</Badge>;
}

export function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
  const { t } = useOrvexaStore();
  const variantMap: Record<Sentiment, "danger" | "warning" | "secondary" | "success"> = {
    Urgent: "danger",
    Frustrated: "warning",
    Neutral: "secondary",
    Positive: "success",
  };
  return <Badge variant={variantMap[sentiment]}>{t.sentiments[sentiment]}</Badge>;
}
