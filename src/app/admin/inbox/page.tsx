"use client";

import * as React from "react";
import { Globe, Inbox, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { PriorityBadge, StatusBadge } from "@/components/shared/ticket-badges";
import { RelativeTime } from "@/components/shared/relative-time";
import { TicketDetailPanel } from "@/components/inbox/ticket-detail-panel";
import { AIAssistantPanel } from "@/components/inbox/ai-assistant-panel";
import { LOCALE_META, SUPPORTED_LOCALES } from "@/lib/i18n/config";
import { useOrvexaStore } from "@/hooks/use-orvexa-store";
import { cn } from "@/lib/utils";

export default function MultilingualInboxPage() {
  const { tickets, selectedTicketId, setSelectedTicketId, t } = useOrvexaStore();
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [langFilter, setLangFilter] = React.useState("all");
  const [replyText, setReplyText] = React.useState("");
  // Mobile split view: "list" | "conversation" | "ai"
  const [mobilePane, setMobilePane] = React.useState<"list" | "conversation" | "ai">("list");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((tk) => {
      if (statusFilter !== "all" && tk.status !== statusFilter) return false;
      if (langFilter !== "all" && tk.detectedLanguage !== langFilter) return false;
      if (q) {
        const hay = `${tk.number} ${tk.subject} ${tk.customerName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tickets, search, statusFilter, langFilter]);

  const activeTicket =
    filtered.find((tk) => tk.id === selectedTicketId) ?? filtered[0] ?? null;

  React.useEffect(() => {
    setReplyText("");
  }, [activeTicket?.id]);

  return (
    <div className="flex flex-col h-[calc(100vh-5.5rem)] w-full overflow-hidden">
      {/* Mobile / Tablet 3-way split bar */}
      <div className="grid grid-cols-3 border-b border-border bg-muted/40 lg:hidden shrink-0">
        {(
          [
            { id: "list", label: t.inbox.tabList },
            { id: "conversation", label: t.inbox.tabConversation },
            { id: "ai", label: t.inbox.tabAI },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobilePane(tab.id)}
            className={cn(
              "min-h-[44px] px-2 text-xs font-medium border-b-2 transition-colors cursor-pointer",
              mobilePane === tab.id
                ? "border-primary text-foreground bg-background"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        {/* Pane 1: Ticket List */}
        <section
          className={cn(
            "flex w-full lg:w-[340px] shrink-0 flex-col border-r border-border bg-card",
            mobilePane === "list" ? "flex" : "hidden lg:flex"
          )}
        >
          <div className="border-b border-border p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <h1 className="text-sm font-semibold">
                {t.inbox.title} ({filtered.length})
              </h1>
              {(search || statusFilter !== "all" || langFilter !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                    setLangFilter("all");
                  }}
                  className="text-xs text-primary hover:underline cursor-pointer min-h-[32px] px-2"
                >
                  {t.common.reset}
                </button>
              )}
            </div>

            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.inbox.searchPlaceholder}
                className="min-h-[44px] sm:min-h-[36px] pl-8 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Select
                aria-label={t.inbox.allStatuses}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="min-h-[44px] sm:min-h-[36px] text-xs"
              >
                <option value="all">{t.inbox.allStatuses}</option>
                <option value="submitted">{t.statuses.submitted}</option>
                <option value="received">{t.statuses.received}</option>
                <option value="assigned">{t.statuses.assigned}</option>
                <option value="waiting_for_customer">{t.statuses.waiting_for_customer}</option>
                <option value="resolved">{t.statuses.resolved}</option>
              </Select>

              <Select
                aria-label={t.inbox.allLanguages}
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="min-h-[44px] sm:min-h-[36px] text-xs"
              >
                <option value="all">{t.inbox.allLanguages}</option>
                {SUPPORTED_LOCALES.map((code) => (
                  <option key={code} value={code}>
                    {LOCALE_META[code].nativeName}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <Inbox className="h-8 w-8 text-muted-foreground/50 mb-2" />
                <p className="text-sm font-medium">{t.inbox.emptyTitle}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t.inbox.emptyDesc}</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                    setLangFilter("all");
                  }}
                  className="mt-4 min-h-[44px]"
                >
                  {t.inbox.clearFilters}
                </Button>
              </div>
            ) : (
              filtered.map((tk) => (
                <button
                  key={tk.id}
                  type="button"
                  onClick={() => {
                    setSelectedTicketId(tk.id);
                    setMobilePane("conversation");
                  }}
                  className={cn(
                    "w-full min-h-[64px] p-3.5 text-left transition-colors hover:bg-accent/50 cursor-pointer",
                    activeTicket?.id === tk.id &&
                      "bg-primary/[0.06] border-l-2 border-l-primary"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {tk.number} · {tk.customerName}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      <RelativeTime date={tk.updatedAt} />
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-foreground line-clamp-1">
                    {tk.subject}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <StatusBadge status={tk.status} />
                      <PriorityBadge priority={tk.priority} />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground shrink-0">
                      <Globe className="h-3 w-3" />
                      {LOCALE_META[tk.detectedLanguage].nativeName}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </section>

        {/* Pane 2: Conversation */}
        <section
          className={cn(
            "min-w-0 flex-1",
            mobilePane === "conversation" ? "flex flex-col" : "hidden lg:flex lg:flex-col"
          )}
        >
          {activeTicket ? (
            <TicketDetailPanel
              ticket={activeTicket}
              replyText={replyText}
              setReplyText={setReplyText}
              onBackMobile={() => setMobilePane("list")}
              onToggleAIMobile={() => setMobilePane("ai")}
            />
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-sm text-muted-foreground">
              {t.inbox.emptyTitle}
            </div>
          )}
        </section>

        {/* Pane 3: AI Assistant */}
        {activeTicket && (
          <section
            className={cn(
              "w-full xl:w-[360px] lg:w-[320px] shrink-0 border-l border-border",
              mobilePane === "ai" ? "flex flex-col" : "hidden lg:flex lg:flex-col"
            )}
          >
            <AIAssistantPanel
              ticket={activeTicket}
              onInsertDraft={(draft) => {
                setReplyText(draft);
                setMobilePane("conversation");
              }}
            />
          </section>
        )}
      </div>
    </div>
  );
}
