"use client";

import * as React from "react";
import { Globe, Inbox, Search, Sparkles, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { TicketDetailPanel } from "@/components/inbox/ticket-detail-panel";
import { AICopilotPanel } from "@/components/inbox/ai-copilot-panel";
import { LANGUAGE_LABELS } from "@/lib/i18n";
import { useResolveStore } from "@/hooks/use-resolve-store";
import { cn } from "@/lib/utils";
import type { TicketPriority } from "@/lib/types";

const PRIORITY_WEIGHT: Record<TicketPriority, number> = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export default function SmartInboxPage() {
  const { tickets, selectedTicketId, setSelectedTicketId, t } =
    useResolveStore();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [priorityFilter, setPriorityFilter] = React.useState<string>("all");
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all");
  const [sortBy, setSortBy] = React.useState<"newest" | "oldest" | "priority">(
    "newest"
  );
  const [replyText, setReplyText] = React.useState("");
  const [mobileShowDetail, setMobileShowDetail] = React.useState(false);
  const [mobileCopilotOpen, setMobileCopilotOpen] = React.useState(false);

  const filteredTickets = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets
      .filter((tk) => {
        if (statusFilter !== "all" && tk.status !== statusFilter) return false;
        if (priorityFilter !== "all" && tk.priority !== priorityFilter)
          return false;
        if (categoryFilter !== "all" && tk.category !== categoryFilter)
          return false;
        if (q) {
          const hay =
            `${tk.number} ${tk.subject} ${tk.customerName} ${tk.customerCompany} ${tk.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "priority") {
          return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
        }
        const tA = new Date(a.updatedAt).getTime();
        const tB = new Date(b.updatedAt).getTime();
        return sortBy === "newest" ? tB - tA : tA - tB;
      });
  }, [tickets, search, statusFilter, priorityFilter, categoryFilter, sortBy]);

  const activeTicket =
    filteredTickets.find((tk) => tk.id === selectedTicketId) ??
    filteredTickets[0] ??
    null;

  React.useEffect(() => {
    setReplyText("");
  }, [activeTicket?.id]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setCategoryFilter("all");
    setSortBy("newest");
  };

  return (
    <div className="flex h-[calc(100vh-5.5rem)] w-full overflow-hidden">
      {/* Left: Ticket Queue + Filters */}
      <section
        className={cn(
          "flex w-full lg:w-[340px] xl:w-[360px] shrink-0 flex-col border-r border-border bg-card",
          mobileShowDetail ? "hidden lg:flex" : "flex"
        )}
      >
        <div className="border-b border-border p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h1 className="text-sm font-semibold text-foreground">
              {t.inbox.title} ({filteredTickets.length})
            </h1>
            {(search ||
              statusFilter !== "all" ||
              priorityFilter !== "all" ||
              categoryFilter !== "all") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] text-primary hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.inbox.searchPlaceholder}
              className="h-8 pl-8 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-8 text-xs"
            >
              <option value="all">All Statuses</option>
              <option value="submitted">{t.statuses.submitted}</option>
              <option value="received">{t.statuses.received}</option>
              <option value="assigned">{t.statuses.assigned}</option>
              <option value="waiting_for_customer">
                {t.statuses.waiting_for_customer}
              </option>
              <option value="resolved">{t.statuses.resolved}</option>
            </Select>

            <Select
              aria-label="Filter by priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="h-8 text-xs"
            >
              <option value="all">All Priorities</option>
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </Select>

            <Select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-8 text-xs"
            >
              <option value="all">All Categories</option>
              <option value="Billing">Billing</option>
              <option value="Technical">Technical</option>
              <option value="API & Webhooks">API & Webhooks</option>
              <option value="Security">Security</option>
              <option value="Account">Account</option>
              <option value="Feature Request">Feature Request</option>
            </Select>

            <Select
              aria-label="Sort tickets"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "newest" | "oldest" | "priority")
              }
              className="h-8 text-xs"
            >
              <option value="newest">Sort: Newest</option>
              <option value="priority">Sort: Priority</option>
              <option value="oldest">Sort: Oldest</option>
            </Select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border">
          {filteredTickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center">
              <Inbox className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm font-medium text-foreground">
                {t.inbox.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t.inbox.emptyBody}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={resetFilters}
                className="mt-4"
              >
                {t.inbox.clearFilters}
              </Button>
            </div>
          ) : (
            filteredTickets.map((ticket) => {
              const selected = activeTicket?.id === ticket.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => {
                    setSelectedTicketId(ticket.id);
                    setMobileShowDetail(true);
                  }}
                  className={cn(
                    "w-full p-3.5 text-left transition-colors hover:bg-accent/50 cursor-pointer",
                    selected && "bg-primary/[0.06] border-l-2 border-l-primary"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {ticket.number} · {ticket.customerCompany}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      <RelativeTime date={ticket.updatedAt} />
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-foreground line-clamp-1">
                    {ticket.subject}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                    {ticket.description}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <StatusBadge status={ticket.status} />
                      <PriorityBadge priority={ticket.priority} />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                      <Globe className="h-3 w-3" />
                      {LANGUAGE_LABELS[ticket.detectedLanguage]}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Center: Ticket Detail Side Panel */}
      <section
        className={cn(
          "min-w-0 flex-1",
          mobileShowDetail ? "flex flex-col" : "hidden lg:flex lg:flex-col"
        )}
      >
        {activeTicket ? (
          <TicketDetailPanel
            ticket={activeTicket}
            replyText={replyText}
            setReplyText={setReplyText}
            onBackMobile={() => setMobileShowDetail(false)}
            onToggleCopilotMobile={() => setMobileCopilotOpen(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
            Select a ticket from the queue to view details.
          </div>
        )}
      </section>

      {/* Right: Reply Suggestions Panel (Desktop) */}
      {activeTicket && (
        <section className="hidden xl:block w-[360px] shrink-0 border-l border-border">
          <AICopilotPanel
            ticket={activeTicket}
            onInsertDraft={(draft) => setReplyText(draft)}
          />
        </section>
      )}

      {/* Mobile/Tablet Reply Suggestions Drawer */}
      {mobileCopilotOpen && activeTicket && (
        <div
          className="fixed inset-0 z-50 flex justify-end xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Reply Suggestions"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileCopilotOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-border bg-background shadow-2xl">
            <div className="flex items-center justify-end border-b border-border px-3 py-2">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobileCopilotOpen(false)}
                aria-label="Close panel"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-hidden">
              <AICopilotPanel
                ticket={activeTicket}
                onInsertDraft={(draft) => {
                  setReplyText(draft);
                  setMobileCopilotOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
